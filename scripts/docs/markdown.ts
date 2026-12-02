import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import type { NgdAreaEntry, NgdDocClass, NgdDocs, NgdExampleContent, NgdOverviewNode } from '../../packages/docs/src/app/docs.model.ts'
import { slug } from '../../packages/docs/src/pages.ts'

/**
 * The docs as Markdown, for agents and other tools that read text: a `.md` file beside each page, `llms.txt` listing
 * them, and a link to each page's Markdown in its HTML. A component's tabs are one file: its description, each
 * example's code once, its API and its theme variables, without the live examples. Links between pages lead to their
 * Markdown.
 */

interface Entry {
    type: string
    name: string
    source?: string | string[]
    block?: string
    children?: Entry[]
}

/** A page of the docs as Markdown: where it's read, its title, what it's about, and its text. */
interface MarkdownPage {
    /** The page's route, e.g. `components/global/chart`; its tabs' routes are under it. */
    route: string
    title: string
    area: string
    section?: string
    summary: string
    text: string
}

const FENCES: Record<string, string> = { '.ts': 'ts', '.html': 'html', '.scss': 'scss', '.css': 'css', '.json': 'json' }

export function writeMarkdown(options: { dist: string, publicDir: string, structure: NgdAreaEntry[], siteUrl: string }): number {
    const { dist, publicDir, structure, siteUrl } = options
    const docs = JSON.parse(readFileSync(join(publicDir, 'output.json'), 'utf8')) as NgdDocs
    const classes = new Map(docs.classes.map((docClass) => [docClass.name, docClass]))
    const pages = new Array<MarkdownPage>()

    const article = (source: string) => readFileSync(join(publicDir, 'articles', source), 'utf8').trim()
    const exampleFile = (path: string) => {
        const file = join(publicDir, 'assets', 'examples', path)
        return existsSync(file) ? readFileSync(file, 'utf8').trimEnd() : undefined
    }

    /** An example's code, each file once a page: the files already shown are named only. */
    const exampleText = (example: NgdExampleContent, shown: Set<string>) => {
        const parts = [`### Example: ${example.name}`]
        for (const file of example.files ?? []) {
            if (shown.has(file)) {
                parts.push(`\`${file}\`, as above.`)
                continue
            }
            const code = exampleFile(file)
            if (code === undefined) {
                continue
            }
            shown.add(file)
            const excerpt = example.firstLine !== undefined ? code.split('\n').slice(example.firstLine - 1, example.lastLine).join('\n') : code
            parts.push(`\`${file}\`:\n\n\`\`\`${FENCES[extname(file)] ?? ''}\n${excerpt}\n\`\`\``)
        }
        return parts.join('\n\n')
    }

    /** A class: its description with its examples' code, its API and its theme variables. */
    const classText = (docClass: NgdDocClass, shown: Set<string>) => {
        const parts = [`## ${docClass.name}`]
        const overview: NgdOverviewNode[] = docClass.overview?.length ? docClass.overview : [{ type: 'text', content: docClass.description }]
        for (const node of overview) {
            parts.push(node.type === 'text' ? node.content : exampleText(node.content, shown))
        }
        const visible = docClass.props.filter((prop) => !prop.isDocsPrivate)
        for (const [kind, heading] of [['input', 'Inputs'], ['output', 'Outputs'], ['property', 'Properties']] as const) {
            const props = visible.filter((prop) => prop.kind === kind)
            if (props.length) {
                parts.push(`### ${heading}\n\n${props.map((prop) => `- \`${prop.name}\`: \`${prop.type}\`${describe(prop.shortDescription, prop.description)}`).join('\n')}`)
            }
        }
        const methods = docClass.methods.filter((method) => !method.isDocsPrivate && method.name !== 'constructor')
        if (methods.length) {
            parts.push(
                `### Methods\n\n${methods
                    .map((method) => {
                        const params = method.params.map((param) => `${param.name}: ${param.type}`).join(', ')
                        const paramText = method.params
                            .filter((param) => param.description || param.shortDescription)
                            .map((param) => `\n  - \`${param.name}\`: ${param.description || param.shortDescription}`)
                            .join('')
                        return `- \`${method.isStatic ? 'static ' : ''}${method.name}(${params}): ${method.type.filter(Boolean).join(' | ')}\`${describe(method.shortDescription, method.description)}${paramText}`
                    })
                    .join('\n')}`
            )
        }
        for (const group of docClass.styles ?? []) {
            if (group.styles.length) {
                parts.push(
                    `### Theme variables\n\n${group.shortDescription ? `${group.shortDescription}\n\n` : ''}${group.styles
                        .map((style) => `- \`${style.name}\`${style.value !== undefined ? `: \`${String(style.value)}\`` : ''}${style.parent ? `, following \`${style.parent}\`` : ''}${style.description ? `: ${style.description}` : ''}`)
                        .join('\n')}`
                )
            }
        }
        return parts.join('\n\n')
    }

    /** A page's blocks: articles as they are, classes, a theme's variables, and a note for what's interactive. */
    const blocksText = (entry: Entry, route: string) => {
        const shown = new Set<string>()
        return (entry.children ?? [])
            .map((block) => {
                switch (block.block) {
                    case 'markdown':
                        return article(String(block.source))
                    case 'component': {
                        const docClass = classes.get(String(block.source))
                        return docClass ? classText(docClass, shown) : ''
                    }
                    case 'theme': {
                        const theme = docs.themes[String(block.source)]
                        return theme
                            ? `## Variables of the ${block.name ?? theme.name} theme${theme.parent ? `, over ${theme.parent}` : ''}\n\n${Object.values(theme.data)
                                .map((prop) => `- \`${prop.name}\`: \`${String(prop.value)}\`${prop.parents[0] ? `, following \`${prop.parents[0].prop}\`` : ''}`)
                                .join('\n')}`
                            : ''
                    }
                    default:
                        return `This part of the page is interactive: ${siteUrl}${route}/`
                }
            })
            .filter(Boolean)
            .join('\n\n')
    }

    const visit = (entries: Entry[], prefix: string, area: string, section?: string) => {
        for (const entry of entries) {
            const route = `${prefix}/${slug(entry.name)}`
            if (entry.type === 'section') {
                visit(entry.children ?? [], route, area, entry.name)
            } else if (entry.type === 'tabs') {
                const sources = (Array.isArray(entry.source) ? entry.source : [entry.source]).map((name) => classes.get(String(name))).filter((one): one is NgdDocClass => !!one)
                const shown = new Set<string>()
                pages.push({
                    route,
                    title: entry.name,
                    area,
                    section,
                    summary: firstSentence(sources[0]?.shortDescription || sources[0]?.description || overviewText(sources[0])),
                    text: sources.map((docClass) => classText(docClass, shown)).join('\n\n')
                })
            } else if (entry.type === 'page') {
                const text = blocksText(entry, route)
                // Its first sentence of text, not a heading or a rule; an interactive page has none to give.
                const prose = text.replace(/^(#.*|-{3,}|This part of the page is interactive: .*)$/gm, '').trim()
                pages.push({ route, title: entry.name, area, section, summary: firstSentence(prose), text })
            }
        }
    }
    for (const area of structure) {
        visit(area.children as Entry[], area.path, area.name)
    }

    // Links between pages lead to their Markdown: a page's route, or one of a component's tabs, e.g. `…/chart/api`.
    const routes = new Map(pages.map((page) => [page.route, page]))
    const mdUrl = (page: MarkdownPage) => `${siteUrl}${page.route}.md`
    const linked = (text: string) =>
        text.replace(/\]\((?!https?:|#|mailto:)\/?([^)#\s]+)(#[^)\s]*)?\)/g, (whole, target: string, hash = '') => {
            const route = target.replace(/^lyra\//, '').replace(/\/$/, '')
            const page = routes.get(route) ?? routes.get(route.split('/').slice(0, -1).join('/'))
            return page ? `](${mdUrl(page)}${hash})` : whole
        })

    for (const page of pages) {
        const file = join(dist, `${page.route}.md`)
        mkdirSync(dirname(file), { recursive: true })
        const heading = page.text.startsWith('# ') ? '' : `# ${page.title}\n\n`
        writeFileSync(file, `${heading}${linked(page.text)}\n\nThis page on the web: ${siteUrl}${page.route}/\n`)
        // Each of its pages in HTML names it, for a tool that reads the page.
        for (const html of [join(dist, page.route, 'index.html'), ...['overview', 'api', 'theme', 'examples'].map((tab) => join(dist, page.route, tab, 'index.html'))]) {
            if (existsSync(html)) {
                const content = readFileSync(html, 'utf8')
                if (!content.includes('type="text/markdown"') && !/http-equiv="refresh"/.test(content)) {
                    writeFileSync(html, content.replace('</head>', `<link rel="alternate" type="text/markdown" href="${mdUrl(page)}"></head>`))
                }
            }
        }
    }

    // llms.txt: what Lyra is, and every page's Markdown, by area and section.
    const lines = [
        '# Lyra',
        '',
        '> An Angular UI library: components, themes as CSS variables, authentication and security, and a design kit for Sketch. Each page of its docs is here as Markdown, with its examples\' code and its API.',
        '',
        'Start with the install guide and the components\' pages. A component\'s page has its description, examples, inputs, outputs, methods and theme variables.',
        ''
    ]
    for (const area of structure) {
        const inArea = pages.filter((page) => page.area === area.name)
        const sections = [...new Set(inArea.map((page) => page.section))]
        for (const section of sections) {
            lines.push(`## ${section ? `${area.name}: ${section}` : area.name}`, '')
            for (const page of inArea.filter((one) => one.section === section)) {
                lines.push(`- [${page.title}](${mdUrl(page)})${page.summary ? `: ${page.summary}` : ''}`)
            }
            lines.push('')
        }
    }
    writeFileSync(join(dist, 'llms.txt'), lines.join('\n'))
    return pages.length
}

/** A class's description, from its overview's text. */
function overviewText(docClass: NgdDocClass | undefined): string {
    return (docClass?.overview ?? []).find((node) => node.type === 'text')?.content ?? ''
}

/** A member's description after its type: its short one, else the first paragraph of its long one. */
function describe(short: string | undefined, long: string | undefined): string {
    const text = (short || long?.split('\n\n')[0] || '').replace(/\s+/g, ' ').trim()
    return text ? ` — ${text}` : ''
}

/** A text's first sentence, on one line, without its Markdown links' targets. */
function firstSentence(text: string): string {
    const plain = text.replace(/```[\s\S]*?```/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim()
    const match = /^(.+?[.!?:])(\s|$)/.exec(plain)
    return (match?.[1] ?? plain).slice(0, 200)
}
