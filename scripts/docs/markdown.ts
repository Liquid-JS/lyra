import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import type { NgdAreaEntry, NgdDocClass, NgdDocs, NgdExampleContent, NgdOverviewNode } from '../../packages/docs/src/app/docs.model.ts'
import { slug } from '../../packages/docs/src/pages.ts'
import { NGD_ICON_CATEGORIES } from '../../packages/docs/src/app/blocks/components/icons-block/icon-categories.ts'
import { NB_ICONS } from '../../packages/icons/src/generated/icons.ts'
import { LYRA_VERSION, withVersion } from './version.ts'

/**
 * The docs as Markdown, for agents and other tools that read text: a `.md` file beside each page, `llms.txt` listing
 * them, and a link to each page's Markdown in its HTML. A component's tabs are one file: its description, each
 * example's code once, its API and its theme variables, without the live examples. Links between pages lead to their
 * Markdown.
 */

interface Entry {
    type: string
    name: string
    description?: string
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
    /** The selectors of the components and directives it documents, e.g. `nb-tabset` and `nb-route-tabset`. */
    selectors?: string[]
    text: string
}

/** Where the design kit's files are: the GitHub release of the version the docs are for, which has its kit. */
export const DESIGN_KIT_RELEASE = `https://github.com/Liquid-JS/lyra/releases/tag/v${LYRA_VERSION}`
const DESIGN_KIT_FILES = `https://github.com/Liquid-JS/lyra/releases/download/v${LYRA_VERSION}/`

/** What llms.txt lists before the pages: how to get Lyra, its code and its design kit, and its tools. */
function resources(siteUrl: string): string[] {
    const npm = (name: string) => `https://www.npmjs.com/package/@liquid-js/${name}`
    return [
        '## Resources',
        '',
        '- Install: `ng add @liquid-js/lyra` in an Angular CLI project; [Install Lyra](' + siteUrl + 'docs/guides/install-lyra.md) has the rest.',
        `- Packages on npm: [@liquid-js/lyra](${npm('lyra')}) (the \`ng add\` schematic, and where to start), [@liquid-js/lyr-core](${npm('lyr-core')}) (components and themes), [@liquid-js/lyr-icons](${npm('lyr-icons')}), [@liquid-js/lyr-auth](${npm('lyr-auth')}), [@liquid-js/lyr-security](${npm('lyr-security')}), [@liquid-js/lyr-extras](${npm('lyr-extras')}) (charts, QR codes, markdown, pickers, masks), [@liquid-js/lyr-native](${npm('lyr-native')}) (platform looks for apps on phones and desktops)`,
        '- Source, issues and releases: [github.com/Liquid-JS/lyra](https://github.com/Liquid-JS/lyra), MIT licensed',
        `- Design kit for Sketch: [Lyra-design-kit.zip](${DESIGN_KIT_FILES}Lyra-design-kit.zip), the kit, its plugin, lyra-kit.json, tokens.json and a README; on their own, [lyra-kit.json](${DESIGN_KIT_FILES}lyra-kit.json) (every symbol, style and colour variable mapped to code) and [tokens.json](${DESIGN_KIT_FILES}tokens.json) (the default theme as design tokens); all on this version's GitHub release, [v${LYRA_VERSION}](${DESIGN_KIT_RELEASE})`,
        `- Tools in the browser: the [theme editor](${siteUrl}theme/theme-editor/) makes a theme and exports it as Sass, CSS variables or for the design kit; the [playground](${siteUrl}playground/) has every component's stories`,
        `- Every page below in one file: [llms-full.txt](${siteUrl}llms-full.txt)`,
        ''
    ]
}

/**
 * Context7's search over the docs, which an agent can ask a question: the site's key, which also verifies the site with
 * the tag in its pages' heads, and the section llms.txt has after its resources, llms-full.txt after its title and each
 * page's Markdown at its end.
 */
export const CONTEXT7_ASK = 'ask_07396f525468877340e2e259'
const SEARCH = [
    '## Search',
    '',
    `This site has a search endpoint: \`https://context7.com/api/v2/ask?siteKey=${CONTEXT7_ASK}&query=<URL-encoded question>\`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.`
].join('\n')

const FENCES: Record<string, string> = { '.ts': 'ts', '.html': 'html', '.scss': 'scss', '.css': 'css', '.json': 'json' }

export function writeMarkdown(options: { dist: string, publicDir: string, structure: NgdAreaEntry[], siteUrl: string }): number {
    const { dist, publicDir, structure, siteUrl } = options
    const docs = JSON.parse(readFileSync(join(publicDir, 'output.json'), 'utf8')) as NgdDocs
    const classes = new Map(docs.classes.map((docClass) => [docClass.name, docClass]))
    const pages = new Array<MarkdownPage>()

    const article = (source: string) => withVersion(readFileSync(join(publicDir, 'articles', source), 'utf8')).trim()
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
                    case 'theme-editor':
                        return THEME_EDITOR
                    case 'icons':
                        return iconsText()
                    case 'example-gallery':
                        return exampleAppsText(publicDir)
                    case 'components-overview':
                        // Listed once every page is known.
                        return COMPONENTS_LIST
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
                    selectors: [...new Set(sources.flatMap((docClass) => (docClass.selector ? [docClass.selector] : [])))],
                    text: sources.map((docClass) => classText(docClass, shown)).join('\n\n')
                })
            } else if (entry.type === 'page') {
                // A page that's one interactive block says what it's for, as its description does.
                const prose = (entry.children ?? []).some((block) => block.block === 'markdown' || block.block === 'component')
                const text = [prose ? '' : (entry.description ?? ''), blocksText(entry, route)].filter(Boolean).join('\n\n')
                // Its first sentence of text, not a heading or a rule.
                const first = text.replace(/^(#.*|-{3,}|This part of the page is interactive: .*)$/gm, '').trim()
                pages.push({ route, title: entry.name, area, section, summary: firstSentence(first), text })
            }
        }
    }
    for (const area of structure) {
        visit(area.children as Entry[], area.path, area.name)
    }
    // The components' pages, by their sections, for the page that lists them; services aren't components.
    const components = pages.filter((page) => page.route.startsWith('components/') && page.section && page.section !== 'Services' && !page.text.includes(COMPONENTS_LIST))
    const componentsList = [...new Set(components.map((page) => page.section))]
        .map((section) => `## ${section}\n\n${components.filter((page) => page.section === section).map((page) => `- [${page.title}](/${page.route})${page.summary ? `: ${page.summary}` : ''}`).join('\n')}`)
        .join('\n\n')
    for (const page of pages) {
        page.text = page.text.replace(COMPONENTS_LIST, componentsList)
    }

    // Links between pages lead to their Markdown: a page's route, or one of a component's tabs, e.g. `…/chart/api`.
    const routes = new Map(pages.map((page) => [page.route, page]))
    const mdUrl = (page: MarkdownPage) => `${siteUrl}${page.route}.md`
    const linked = (text: string) =>
        text.replace(/\]\((?!https?:|#|mailto:)\/?([^)#\s]+)(#[^)\s]*)?\)/g, (whole, target: string, hash = '') => {
            const route = target.replace(/^lyra\//, '').replace(/\/$/, '')
            const page = routes.get(route) ?? routes.get(route.split('/').slice(0, -1).join('/'))
            return page ? `](${mdUrl(page)}${hash})` : whole
        }).replace(/(<a\s[^>]*?href=")(?!https?:|#|mailto:)\/?([^"#\s]+)(#[^"\s]*)?"/g, (whole, start: string, target: string, hash = '') => {
            // A link in HTML, e.g. a note's, the same way.
            const route = target.replace(/^lyra\//, '').replace(/\/$/, '')
            const page = routes.get(route) ?? routes.get(route.split('/').slice(0, -1).join('/'))
            return page ? `${start}${mdUrl(page)}${hash}"` : whole
        })

    for (const page of pages) {
        const file = join(dist, `${page.route}.md`)
        mkdirSync(dirname(file), { recursive: true })
        const heading = page.text.startsWith('# ') ? '' : `# ${page.title}\n\n`
        writeFileSync(file, `${heading}${linked(page.text)}\n\nThis page on the web: ${siteUrl}${page.route}/\n\n${SEARCH}\n`)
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
        '',
        ...resources(siteUrl),
        SEARCH,
        ''
    ]
    for (const area of structure) {
        const inArea = pages.filter((page) => page.area === area.name)
        const sections = [...new Set(inArea.map((page) => page.section))]
        for (const section of sections) {
            lines.push(`## ${section ? `${area.name}: ${section}` : area.name}`, '')
            for (const page of inArea.filter((one) => one.section === section)) {
                // The selectors too, to find a page by the component's tag, e.g. the route tabset's on the Tabs page.
                const selectors = page.selectors?.length ? ` (${page.selectors.flatMap((selector) => selector.split(',')).map((selector) => `\`${selector.trim()}\``).join(', ')})` : ''
                lines.push(`- [${page.title}](${mdUrl(page)})${page.summary ? `: ${page.summary}` : ''}${selectors}`)
            }
            lines.push('')
        }
    }
    writeFileSync(join(dist, 'llms.txt'), lines.join('\n'))
    // llms-full.txt: every page's Markdown in one file, in llms.txt's order, for tools that index the docs whole.
    const full = structure.flatMap((area) => pages.filter((page) => page.area === area.name))
        .map((page) => readFileSync(join(dist, `${page.route}.md`), 'utf8').replace(SEARCH, '').trim())
    writeFileSync(join(dist, 'llms-full.txt'), [`${lines.slice(0, 3).join('\n')}\n\n${SEARCH}`, ...full].join('\n\n---\n\n') + '\n')
    return pages.length
}

/** Where the All Components page lists them, once every page is known. */
const COMPONENTS_LIST = '<!-- components -->'

/** What the Theme Editor makes, for a tool that can't use it. */
const THEME_EDITOR = [
    'The editor starts from one of Lyra\'s themes and changes its colours (the primary, each status and the greys), its fonts, its corners and its text sizes, showing them on Lyra\'s components and on the example apps as you go. It names a status whose text reads poorly on its backgrounds, and can give it shades that read.',
    'It gives the theme as a Sass theme to register and as plain CSS, the component defaults it uses as TypeScript, a Google Fonts link for its fonts, and a script that gives it to the design kit in Sketch.',
    'To write a theme by hand instead, see [Create custom theme](/theme/customization/create-custom-theme), [Enable customizable theme](/theme/customization/enable-customizable-theme) and [Component defaults](/theme/customization/component-defaults).'
].join('\n\n')

/** The icons Lyra comes with, by the icons page's categories: each in two looks, filled and with `-outline`. */
function iconsText(): string {
    const bases = [...new Set(Object.keys(NB_ICONS).map((name) => name.replace(/-outline$/, '')))]
    const listed = new Set(NGD_ICON_CATEGORIES.flatMap(({ icons }) => icons))
    const categories = [...NGD_ICON_CATEGORIES, { name: 'More', icons: bases.filter((base) => !listed.has(base)) }]
    return [
        `Lyra comes with ${bases.length} icons. Each is \`<nb-icon icon="name" />\` filled and \`<nb-icon icon="name-outline" />\` outlined, where it has both.`,
        ...categories
            .map(({ name, icons }) => ({ name, icons: icons.filter((icon) => icon in NB_ICONS || `${icon}-outline` in NB_ICONS) }))
            .filter(({ icons }) => icons.length)
            .map(({ name, icons }) => `## ${name}\n\n${icons.map((icon) => `\`${icon}\``).join(', ')}`)
    ].join('\n\n')
}

/** The example apps, by their names and summaries in the gallery's sources, in the order the gallery has them. */
function exampleAppsText(publicDir: string): string {
    const gallery = join(publicDir, '..', 'src', 'app', 'blocks', 'components', 'example-gallery-block')
    const sources = [join(gallery, 'example-apps.ts'), ...['portfolio', 'pulse', 'book', 'summit', 'relay', 'hub', 'learn', 'wallet', 'stay'].map((name) => join(gallery, 'showcases', `${name}.ts`))]
    const apps = sources
        .filter((file) => existsSync(file))
        .flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/\bname: '([^']+)',\s*(?:brand: '[^']*',\s*)?summary:\s*(['"])((?:(?!\2)[^\\]|\\.)*)\2/g)])
        .map(([, name, , summary]) => `- **${name}**: ${summary.replace(/\\(['"])/g, '$1')}`)
    return [
        'Apps made with Lyra, each with its screens, its code and the theme it looks best in, for a phone, a laptop or both. Their code is in the playground: https://github.com/Liquid-JS/lyra/tree/master/packages/playground/src/playground.',
        apps.join('\n')
    ].join('\n\n')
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
    // Not at an abbreviation's dot, e.g. this one's: its dots are kept apart while the sentence's end is found.
    const kept = plain.replace(/\b(e\.g|i\.e)\./g, (abbreviation) => abbreviation.replaceAll('.', '\u2024'))
    const match = /^(.+?[.!?:])(\s|$)/.exec(kept)
    return (match?.[1] ?? kept).replaceAll('\u2024', '.').slice(0, 200)
}
