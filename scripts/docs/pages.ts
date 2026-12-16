import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix, relative, resolve } from 'node:path'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import type {
    NgdAreaEntry,
    NgdDocClass,
    NgdDocMethod,
    NgdDocParam,
    NgdDocProp,
    NgdPreparedComponent,
    NgdBlockEntry,
    NgdDocs,
    NgdIndexArea,
    NgdIndexEntry,
    NgdPageEntry,
    NgdSectionChildEntry,
    NgdTabsEntry
} from '../../packages/docs/src/app/docs.model.ts'
import { pageTabs, type NgdMdSection, type NgdPageFrame } from '../../packages/docs/src/app/documentation/page-data.ts'
import { slug } from '../../packages/docs/src/pages.ts'
import { LIVE_EXAMPLES } from '../../packages/docs/src/app/live-examples/generated/live-examples.ts'
import { structure } from '../../packages/docs/src/structure.ts'
import { collectSourceFiles, extractApi } from './api.ts'
import { exportThemes } from './themes.ts'
import { withVersion } from './version.ts'

/**
 * The docs pages, each a folder of its own under documentation/generated, which git ignores: `data.ts` with all the
 * page shows, its articles split into sections and its classes' API, overview, theme variables and examples, and
 * `page.ts`, a component showing it with only the blocks it has, which its routes load. Beside them, each area's
 * routes, and the index the menu and the pager list. `docs:prepare` writes them, from the structure (src/structure.ts),
 * the API data and the articles, so a page loads its own code and data alone, and is prerendered with them. On its own,
 * as `lint` runs it, it writes them from the API data `docs:prepare` wrote, or else from the sources, without the files
 * of the examples, which only a page's code tabs show.
 */

const root = resolve(import.meta.dirname, '..', '..')
export const PAGES_DIR = join(root, 'packages', 'docs', 'src', 'app', 'documentation', 'generated')
const ARTICLES = join(root, 'packages', 'docs', 'public', 'articles')
// The examples' files, which docs:prepare copies from the playground before it writes the pages.
const EXAMPLES = join(root, 'packages', 'docs', 'public', 'assets', 'examples')
const HEADER = '// Written by scripts/docs/pages.ts from the docs structure, the API data and the articles; git ignores it.\n'

/** Where the generated files import the app's from, relative to the app's folder. */
const GENERATED = 'documentation/generated'

/** Each block's component: its class, module and selector. */
const BLOCKS: Record<string, { name: string, module: string, selector: string }> = {
    'markdown': { name: 'NgdMdBLockComponent', module: 'blocks/components/md-block/md-block.component', selector: 'ngd-md-block' },
    'component': { name: 'NgdComponentBlockComponent', module: 'blocks/components/component-block/component-block.component', selector: 'ngd-component-block' },
    'theme': { name: 'NgdThemeComponent', module: 'blocks/components/theme-block/theme-block.component', selector: 'ngd-theme-block' },
    'tabbed': { name: 'NgdTabbedBlockComponent', module: 'blocks/components/tabbed-block/tabbed-block.component', selector: 'ngd-tabbed-block' },
    'components-overview': {
        name: 'NgdComponentsOverviewBlockComponent',
        module: 'blocks/components/components-overview-block/components-overview-block.component',
        selector: 'ngd-components-overview-block'
    },
    'icons': { name: 'NgdIconsBlockComponent', module: 'blocks/components/icons-block/icons-block.component', selector: 'ngd-icons-block' },
    'theme-editor': {
        name: 'NgdThemeEditorBlockComponent',
        module: 'blocks/components/theme-editor-block/theme-editor-block.component',
        selector: 'ngd-theme-editor-block'
    },
    'example-gallery': {
        name: 'NgdExampleGalleryBlockComponent',
        module: 'blocks/components/example-gallery-block/example-gallery-block.component',
        selector: 'ngd-example-gallery-block'
    }
}

/** The blocks that the table of contents beside a page lists the sections of. */
const LISTED = ['markdown', 'component', 'tabbed', 'icons']

/** A page of the structure, with where it is. */
interface Page {
    area: string
    /** Its route's segments after the area, e.g. `['forms', 'button']`. */
    segments: string[]
    entry: NgdPageEntry | NgdTabsEntry
}

/** Writes the pages' files, those that changed, and removes those no longer made; returns how many there are. */
export function writePages(docs: NgdDocs): number {
    const files = pageFiles(docs)
    for (const [name, content] of files) {
        const path = join(PAGES_DIR, name)
        if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
            mkdirSync(dirname(path), { recursive: true })
            writeFileSync(path, content)
        }
    }
    const written = readdirSync(PAGES_DIR, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile())
    for (const entry of written) {
        const path = join(entry.parentPath, entry.name)
        if (!files.has(relative(PAGES_DIR, path).split('\\').join('/'))) {
            rmSync(path)
        }
    }
    return files.size
}

/** The generated files, by their paths under documentation/generated. */
export function pageFiles(docs: NgdDocs): Map<string, string> {
    const files = new Map<string, string>()
    const pages = structure.flatMap(areaPages)
    for (const page of pages) {
        const dir = [page.area, ...page.segments].join('/')
        const { data, component } = page.entry.type === 'tabs' ? tabsPage(page, page.entry, docs) : articlePage(page, page.entry, docs)
        files.set(`${dir}/data.ts`, data)
        files.set(`${dir}/page.ts`, component)
    }
    for (const area of structure) {
        files.set(`${area.path}.routes.ts`, areaRoutes(area, pages.filter((page) => page.area === area.path), docs))
    }
    files.set('index.ts', index(docs))
    files.set('areas.ts', areaList())
    return files
}

function areaPages(area: NgdAreaEntry): Page[] {
    const pages = (children: NgdSectionChildEntry[], parent: string[]) =>
        children.flatMap((entry) =>
            entry.type === 'group' ? [] : [{ area: area.path, segments: [...parent, slug(entry.name)], entry }])
    return area.children.flatMap((child) => (child.type === 'section' ? pages(child.children, [slug(child.name)]) : pages([child], [])))
}

/** Imports from the app's folder, by the path of the file importing them. */
function importFrom(dir: string, module: string): string {
    const path = posix.relative(posix.join(GENERATED, dir), module)
    return path.startsWith('.') ? path : `./${path}`
}

/** The page's element, e.g. `ngd-components-forms-button-page`. */
function selectorOf(page: Page): string {
    return `ngd-${[page.area, ...page.segments].join('-').toLowerCase().replace(/[^a-z0-9-]+/g, '-')}-page`
}

function className(page: Page): string {
    const words = [page.area, ...page.segments].join('-').split(/[^a-zA-Z0-9]+/)
    return `Ngd${words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('')}Page`
}

function constant(name: string, type: string, value: unknown): string {
    return `export const ${name}: ${type} = ${JSON.stringify(value, null, 4)}\n`
}

/** A tabs entry's classes, as their page shows them, and its tabs. */
function tabsOf(entry: NgdTabsEntry, docs: NgdDocs) {
    const components = entry.source.map((name) => {
        const cls = docs.classes.find((candidate) => candidate.name === name)
        if (!cls) {
            throw new Error(`structure.ts names ${name}, which the API docs don't have.`)
        }
        return prepareComponent(cls)
    })
    return { components, tabs: pageTabs(components) }
}

function tabsPage(page: Page, entry: NgdTabsEntry, docs: NgdDocs) {
    const dir = [page.area, ...page.segments].join('/')
    const { components, tabs } = tabsOf(entry, docs)
    const examples = pageExamples(components)
    // A component's summary is the first text of its overview.
    const summary = components[0]?.overview.find((node) => node.type === 'text')
    const frame: NgdPageFrame = {
        type: 'tabs',
        name: entry.name,
        slag: page.segments.join('_'),
        description: summary?.type === 'text' ? summary.content.map((section) => section.source).join('\n\n') : undefined,
        tabs,
        toc: { selector: '.ngd-section-title', title: 'Overview' }
    }
    const data = [
        HEADER,
        `import type { NgdPreparedComponent } from '${importFrom(dir, 'docs.model')}'`,
        `import type { NgdPageFrame } from '${importFrom(dir, 'documentation/page-data')}'`,
        '',
        constant('frame', 'NgdPageFrame', frame),
        constant('components', 'NgdPreparedComponent[]', components),
        ...examplesConstant(examples)
    ].join('\n')
    const block = BLOCKS['tabbed']
    const component = pageComponent(page, [block], ['components'], [
        `<${block.selector} [source]="components" [tabs]="frame.tabs" [tab]="tab" />`
    ], examples)
    return { data, component }
}

function articlePage(page: Page, entry: NgdPageEntry, docs: NgdDocs) {
    const dir = [page.area, ...page.segments].join('/')
    const constants = new Array<string>()
    const types = new Set<string>()
    const markup = new Array<string>()
    // The classes its component blocks show, whose examples it has.
    const shown = new Array<NgdPreparedComponent>()
    let article: string | undefined
    entry.children.forEach((child: NgdBlockEntry, i) => {
        const { selector } = BLOCKS[child.block]
        switch (child.block) {
            case 'markdown': {
                const sections = mdToSections(withVersion(readFileSync(join(ARTICLES, child.source), 'utf8')))
                article ??= sections.map((section) => section.source).join('\n\n')
                constants.push(constant(`sections${i}`, 'NgdMdSection[]', sections))
                types.add('NgdMdSection')
                markup.push(`<${selector} [sections]="sections${i}" />`)
                break
            }
            case 'component': {
                const cls = docs.classes.find((candidate) => candidate.name === child.source)
                if (!cls) {
                    throw new Error(`structure.ts names ${child.source}, which the API docs don't have.`)
                }
                const prepared = prepareComponent(cls)
                shown.push(prepared)
                constants.push(constant(`component${i}`, 'NgdPreparedComponent', prepared))
                types.add('NgdPreparedComponent')
                markup.push(`<${selector} [source]="component${i}" />`)
                break
            }
            case 'theme': {
                const theme = docs.themes[child.source] as NgdDocs['themes'][string] | undefined
                if (!theme) {
                    throw new Error(`structure.ts names the ${child.source} theme, which the docs don't have.`)
                }
                constants.push(constant(`theme${i}`, 'NgdThemeBlock', { ...child, source: theme }))
                types.add('NgdThemeBlock')
                markup.push(`<${selector} [block]="theme${i}" />`)
                break
            }
            default:
                markup.push(`<${selector} />`)
        }
    })
    const kinds = entry.children.map((child) => child.block)
    const frame: NgdPageFrame = {
        type: 'page',
        name: entry.name,
        slag: page.segments.join('_'),
        description: entry.description ?? article,
        toc: kinds.some((kind) => LISTED.includes(kind))
            ? {
                selector: entry.toc === 'headings' ? 'ngd-md-block h2' : '.ngd-section-title',
                title: kinds.includes('icons') ? 'Categories' : 'Overview'
            }
            : undefined
    }
    const examples = pageExamples(shown)
    const modelTypes = [...types].filter((type) => type !== 'NgdMdSection')
    const data = [
        HEADER,
        ...(modelTypes.length ? [`import type { ${modelTypes.join(', ')} } from '${importFrom(dir, 'docs.model')}'`] : []),
        `import type { ${['NgdPageFrame', ...(types.has('NgdMdSection') ? ['NgdMdSection'] : [])].sort().join(', ')} } from '${importFrom(dir, 'documentation/page-data')}'`,
        '',
        constant('frame', 'NgdPageFrame', frame),
        ...constants,
        ...examplesConstant(examples)
    ].join('\n')
    const blocks = [...new Set(kinds)].map((kind) => BLOCKS[kind])
    const names = constants.map((text) => /^export const (\w+)/.exec(text)?.[1] ?? '')
    return { data, component: pageComponent(page, blocks, names, markup, examples) }
}

/** A page's examples: the folders of those it shows in itself, and the sources of all their files. */
interface PageExamples {
    folders: string[]
    sources: Record<string, string>
}

/** The examples the classes a page shows have, in their overviews and examples, if any. */
function pageExamples(components: NgdPreparedComponent[]): PageExamples | undefined {
    const nodes = components.flatMap((component) => [
        ...component.overview.filter((node) => node.type !== 'text'),
        ...component.liveExamples
    ])
    if (!nodes.length) {
        return undefined
    }
    const folders = [...new Set(nodes.map(({ content }) => content.id).filter((id) => LIVE_EXAMPLES.has(id)).map((id) => id.split('/')[0]))]
    const sources: Record<string, string> = {}
    // On its own, as lint runs it, docs:prepare hasn't resolved the examples' files, nor copied them.
    for (const file of nodes.flatMap(({ content }) => content.files as string[] | undefined ?? [])) {
        const path = join(EXAMPLES, file)
        if (existsSync(path)) {
            sources[file] = readFileSync(path, 'utf8')
        }
    }
    return { folders, sources }
}

function examplesConstant(examples?: PageExamples): string[] {
    return examples ? [constant('sources', 'Readonly<Record<string, string>>', examples.sources)] : []
}

/** A folder's examples' component, which live-examples.ts writes, e.g. `NgdButtonGroupExamplesComponent`. */
function folderComponent(folder: string): string {
    return `Ngd${folder.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase())}ExamplesComponent`
}

/**
 * The page's component: its frame around its blocks, with what they show, and the template that shows its examples, with
 * their folders' code bundled with the page's.
 */
function pageComponent(page: Page, blocks: Array<(typeof BLOCKS)[string]>, names: string[], markup: string[], examples?: PageExamples): string {
    const dir = [page.area, ...page.segments].join('/')
    const tabs = page.entry.type === 'tabs'
    const folders = examples?.folders ?? []
    const live = folders.length ? ['NgdPageExamplesDirective', 'providePageExamples'] : ['providePageExamples']
    const imports = [
        'import { Component } from \'@angular/core\'',
        `import { NgdPageComponent${tabs ? ', routeTab' : ''} } from '${importFrom(dir, 'documentation/page/page.component')}'`,
        ...blocks.map((block) => `import { ${block.name} } from '${importFrom(dir, block.module)}'`),
        ...(examples ? [`import { ${live.join(', ')} } from '${importFrom(dir, 'live-examples/page-examples')}'`] : []),
        ...folders.map((folder) => `import { ${folderComponent(folder)} } from '${importFrom(dir, `live-examples/generated/${folder}.examples`)}'`),
        `import { ${['frame', ...names, ...(examples ? ['sources'] : [])].join(', ')} } from './data'`
    ]
    const frameInputs = tabs ? '[frame]="frame" [tab]="tab"' : '[frame]="frame"'
    const template = folders.length
        ? `<ng-template ngdPageExamples let-id let-host="host">
            @switch (id.split('/')[0]) {
${folders.map((folder) => `                @case ('${folder}') {\n                    <ngd-${folder}-examples [id]="id" [host]="host" />\n                }`).join('\n')}
            }
        </ng-template>
        `
        : ''
    const componentImports = ['NgdPageComponent', ...blocks.map((block) => block.name), ...(folders.length ? ['NgdPageExamplesDirective'] : []), ...folders.map(folderComponent)]
    return `${HEADER}${imports.join('\n')}

/** The ${page.entry.name} page${tabs ? ', on the tab its route names' : ''}. */
@Component({
    // Its own, as pages alike, e.g. of one block, would otherwise have the same component ID.
    selector: '${selectorOf(page)}',
    // As if the page's frame were the router's, the outlet's next element.
    host: { style: 'display: contents' },
    imports: [${componentImports.join(', ')}],${examples ? '\n    providers: [providePageExamples(sources)],' : ''}
    template: \`
        ${template}<ngd-page ${frameInputs}>
            ${markup.join('\n            ')}
        </ngd-page>
    \`
})
export default class ${className(page)} {
    protected readonly frame = frame
${names.map((name) => `    protected readonly ${name} = ${name}\n`).join('')}${tabs ? '    protected readonly tab = routeTab()\n' : ''}}
`
}

/** The tab a component page opens on: its first, of those it has. */
function firstTab(entry: NgdTabsEntry, docs: NgdDocs): string | undefined {
    return Object.entries(tabsOf(entry, docs).tabs).find(([, shown]) => shown)?.[0]
}

/** Where a page's own path leads: to itself, or a component page to its first tab. */
function pageUrl(page: Page, docs: NgdDocs): string {
    const tab = page.entry.type === 'tabs' ? firstTab(page.entry, docs) : undefined
    return `/${[page.area, ...page.segments, ...(tab ? [tab] : [])].join('/')}`
}

/**
 * An area's routes: a route for each page, each of a component page's tabs, and redirects from the area's, each
 * section's and each component page's own path to the page or tab they open.
 */
function areaRoutes(area: NgdAreaEntry, pages: Page[], docs: NgdDocs): string {
    const routes = new Array<string>()
    for (const child of area.children) {
        if (child.type === 'section') {
            const first = pages.find((page) => page.segments.length === 2 && page.segments[0] === slug(child.name))
            if (first) {
                routes.push(`{ path: '${slug(child.name)}', pathMatch: 'full', redirectTo: redirectTo('${pageUrl(first, docs)}') }`)
            }
        }
    }
    for (const page of pages) {
        const path = page.segments.join('/')
        const load = `loadComponent: () => import('./${[page.area, ...page.segments].join('/')}/page')`
        if (page.entry.type === 'tabs') {
            routes.push(`{ path: '${path}', pathMatch: 'full', redirectTo: redirectTo('${pageUrl(page, docs)}') }`)
            const { tabs } = tabsOf(page.entry, docs)
            for (const [tab, shown] of Object.entries(tabs)) {
                if (shown) {
                    routes.push(`{ path: '${path}/${tab}', data: { tab: '${tab}' }, ${load} }`)
                }
            }
        } else {
            routes.push(`{ path: '${path}', ${load} }`)
        }
    }
    const [opening] = pages
    return `${HEADER}import { Routes } from '@angular/router'
import { documentationRoutes, redirectTo } from '../documentation.routes'

/** The ${area.name} area's pages, and the paths that lead to them. */
export const routes: Routes = documentationRoutes(${opening ? `'${pageUrl(opening, docs)}'` : '\'/\''}, [
    ${routes.join(',\n    ')}
])
`
}

/** The docs' index: the structure without what the pages show, but whether a component page has each tab. */
function index(docs: NgdDocs): string {
    const entry = (child: NgdSectionChildEntry, parent?: string): NgdIndexEntry => {
        const own = slug(child.name)
        const slag = parent ? `${parent}_${own}` : own
        switch (child.type) {
            case 'page':
                return { type: 'page', name: child.name, slag }
            case 'tabs':
                return { type: 'tabs', name: child.name, icon: child.icon, slag, tabs: tabsOf(child, docs).tabs }
            case 'group':
                return child
        }
    }
    const indexed: NgdIndexArea[] = structure.map((area) => ({
        type: 'area',
        name: area.name,
        path: area.path,
        children: area.children.map((child) =>
            child.type === 'section'
                ? {
                    type: 'section',
                    name: child.name,
                    children: child.children.map((page) => entry(page, slug(child.name)) as Exclude<NgdIndexEntry, { type: 'section' }>)
                }
                : entry(child))
    }))
    return `${HEADER}import type { NgdIndexArea } from '../../docs.model'

/** The docs' areas, with their sections and pages, for the menu and the pager. */
${constant('NGD_INDEX', 'NgdIndexArea[]', indexed)}`
}

/** The docs' areas, for the header and the app's routes, with a loader of their routes. */
function areaList(): string {
    const list = structure.map(
        (area) => `    { name: ${JSON.stringify(area.name)}, path: '${area.path}', routes: () => import('./${area.path}.routes').then((m) => m.routes) }`
    )
    return `${HEADER}import type { Routes } from '@angular/router'

/** The docs' areas, each at \`/<path>\` with its own sidebar, and a loader of its routes. */
export const NGD_AREAS: Array<{ name: string, path: string, routes: () => Promise<Routes> }> = [
${list.join(',\n')}
]
`
}

const TITLE_MASK = /^#{1,6}[^#]?(.+)\n/i
// Markdown's syntax and HTML tags, for the words of a section without a heading.
const STRIP_MARKDOWN = /<\/?[^>]+(>|$)|[#*_`>[\]()]/g

/** Markdown's sections, between its rules, `---`; one in code or a list doesn't split it. */
export function mdToSections(markdown: string): NgdMdSection[] {
    const rules = unified()
        .use(remarkParse)
        .parse(markdown)
        .children.filter((node) => node.type === 'thematicBreak')
        .map(({ position }) => [position?.start.offset ?? 0, position?.end.offset ?? 0])
    const ends = [...rules, [markdown.length, markdown.length]]
    return ends
        .map(([start], i) => markdown.slice(i ? ends[i - 1][1] : 0, start))
        .filter((section) => section.trim())
        .map((section) => {
            const source = section.trim()
            const title = TITLE_MASK.exec(source)?.[1] ?? firstTwoWords(source)
            return { source, title, fragment: slug(title) }
        })
}

function firstTwoWords(section: string) {
    return section.replace(STRIP_MARKDOWN, '').trim().split(/\s+/g).slice(0, 2).join(' ')
}

/**
 * A class as its page shows it: its overview's text in sections, opening with the class's name as its heading, which a
 * class on several pages gets on each.
 */
export function prepareComponent(component: NgdDocClass): NgdPreparedComponent {
    const firstText = component.overview.find((node) => node.type === 'text')
    // The fields the model has, without those the API data has besides, which no page shows, e.g. a member's platform.
    const { kind, name, selector, module, playground, providers, projects, description, shortDescription, styles, liveExamples } = component
    return {
        kind,
        name,
        selector,
        module,
        playground,
        providers,
        projects,
        description,
        shortDescription,
        styles,
        liveExamples,
        props: component.props.map((prop): NgdDocProp => ({
            name: prop.name,
            isDocsPrivate: prop.isDocsPrivate,
            inherited: prop.inherited,
            shortDescription: prop.shortDescription,
            description: prop.description,
            kind: prop.kind,
            type: prop.type,
            isStatic: prop.isStatic,
            required: prop.required,
            control: prop.control,
            default: prop.default,
            property: prop.property,
            sample: prop.sample
        })),
        methods: component.methods.map((method): NgdDocMethod => ({
            name: method.name,
            isDocsPrivate: method.isDocsPrivate,
            inherited: method.inherited,
            shortDescription: method.shortDescription,
            description: method.description,
            type: method.type,
            isStatic: method.isStatic,
            params: method.params.map((param): NgdDocParam => ({
                name: param.name,
                type: param.type,
                shortDescription: param.shortDescription,
                description: param.description
            }))
        })),
        slag: slug(component.name),
        overview: component.overview.map((node) => {
            if (node.type === 'text') {
                const content = node === firstText ? `## ${component.name}\n\n${node.content}` : node.content
                return { type: node.type, content: mdToSections(content) }
            }
            return node
        })
    }
}

if (import.meta.main) {
    const output = join(root, 'packages', 'docs', 'public', 'output.json')
    const docs = existsSync(output)
        ? JSON.parse(readFileSync(output, 'utf8')) as NgdDocs
        : {
            // As docs:prepare has them, but for the examples' files, which only add to the pages' code tabs.
            classes: extractApi(root, collectSourceFiles(join(root, 'packages'))) as unknown as NgdDocs['classes'],
            themes: exportThemes(join(root, 'packages', 'docs', 'src', 'themes.scss')).themes as NgdDocs['themes']
        }
    console.log(`Wrote ${writePages(docs)} files of the docs pages to ${PAGES_DIR}`)
}
