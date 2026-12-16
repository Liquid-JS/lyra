import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join, relative, resolve } from 'node:path'
import * as ts from 'typescript'

/**
 * Writes the docs' live examples from the playground's routes: for each folder of examples in `with-layout`, and the
 * folders of `without-layout` whose examples have a layout of their own, a component that shows any of them by id,
 * with the providers their routes give them, which the pages that show them bundle (see pages.ts), and the list of
 * them. A prerendered page has the examples' markup, which the browser hydrates rather than renders again.
 *
 * An example with routes of its own, or that follows the address, has a router of its own, which starts at the
 * example's address, and whose routes have the components the page bundles rather than load them; the others' links
 * don't navigate. The folders listed below, and the apps in `without-layout`,
 * are shown in a frame instead; the playground's tests aren't shown. With `--check`, it fails instead when the files
 * aren't up to date.
 */
const root = resolve(import.meta.dirname, '..', '..')
const withLayout = join(root, 'packages/playground/src/playground/with-layout')
const withoutLayout = join(root, 'packages/playground/src/playground/without-layout')
const output = join(root, 'packages/docs/src/app/live-examples/generated')
const check = process.argv.includes('--check')

/** Folders shown in a frame: they change the app's sign-in, or are the Theme Editor's. */
const FRAMED_FOLDERS = new Set(['oauth2', 'oauth2-password', 'theme-editor'])

/** Providers the docs give a folder's examples beside their routes', from the folder of the generated files. */
const DOCS_PROVIDERS: Record<string, { name: string, from: string }> = {
    // A theme service of their own, whose theme is the example's block's.
    'theme-select': { name: 'provideExampleTheme', from: '../example-theme' }
}

/** Examples that follow the address, e.g. its query, without routes of their own, which a router of their own shows. */
const ROUTED_EXAMPLES = new Set([
    'breadcrumbs/breadcrumbs-showcase.component',
    'button-group/button-group-links.component',
    'layout/layout-adaptive.component'
])

/**
 * Folders in `without-layout` whose examples have a layout of their own, which shows in the page with the layout's
 * services of its own (see `provideExampleLayout`); the others there are apps, shown in a frame.
 */
const LAYOUT_FOLDERS = new Set(['context-menu', 'layout', 'search', 'sidebar'])

/** The examples that are the playground's tests rather than the docs', e.g. `popover/popover-test.component`. */
const isTest = (id: string) => /-test\.component(\/|$)/.test(id)

interface Example {
    id: string
    className: string
    file: string
    selector: string
    /** Whether a router of its own shows it, at its address. */
    routed: boolean
    /**
     * A routed example's components, its own and its routes', by the paths from the folder's routes to theirs, e.g.
     * `route-tabset-showcase.component/tab1`, which its router has rather than loads.
     */
    components: Array<{ path: string, file: string, className: string }>
    /**
     * Whether it scrolls the window, with an infinite list's `listenWindowScroll`, which a box of its own scrolls in
     * place of (see `NgdExampleScrollDirective`).
     */
    scrolls: boolean
    /**
     * Whether it opens dialogs, windows or toasts, which are in its box (see `NgdExampleOverlayService`), as tall as a
     * layout's, so they have room in it.
     */
    overlays: boolean
}

interface Folder {
    name: string
    /** The folder of the playground's examples it's in, `with-layout` or `without-layout`. */
    dir: string
    examples: Example[]
    /** The routes' constant, which a routed example's router has. */
    routes: string
    /** The routes' constant and the index of the route around the examples, whose providers they get. */
    providers?: { constant: string, index: number }
}

const pascal = (name: string) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase())
const property = (node: ts.ObjectLiteralExpression, name: string) =>
    node.properties.find((p): p is ts.PropertyAssignment => ts.isPropertyAssignment(p) && p.name.getText() === name)
        ?.initializer

/** The file and class a route's `loadComponent: () => import('./file').then((m) => m.Class)` loads. */
function loaded(initializer: ts.Expression, routes: string): { file: string, className: string } {
    const text = initializer.getText()
    const match = /import\('\.\/([^']+)'\)\.then\(\(m\) => m\.(\w+)\)/.exec(text)
    if (!match) {
        throw new Error(`${routes}: can't read the component a route loads: ${text}`)
    }
    return { file: match[1], className: match[2] }
}

/** The element selector of a class's `@Component`. */
function selectorOf(file: string, className: string): string {
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
    for (const statement of source.statements) {
        if (!ts.isClassDeclaration(statement) || statement.name?.text !== className) {
            continue
        }
        for (const decorator of ts.getDecorators(statement) ?? []) {
            const call = decorator.expression
            const options = ts.isCallExpression(call) ? call.arguments[0] : undefined
            const selector = options && ts.isObjectLiteralExpression(options) ? property(options, 'selector') : undefined
            if (selector && ts.isStringLiteral(selector) && /^[a-z][a-z0-9-]*$/.test(selector.text)) {
                return selector.text
            }
        }
    }
    throw new Error(`${file}: ${className} needs an element selector, e.g. selector: 'nb-${basename(file, '.ts').replace(/\.component$/, '')}'`)
}

function readFolder(dir: string, name: string): Folder | undefined {
    const routes = join(dir, name, `${name}.routes.ts`)
    if (FRAMED_FOLDERS.has(name) || !existsSync(routes)) {
        return undefined
    }
    const source = ts.createSourceFile(routes, readFileSync(routes, 'utf8'), ts.ScriptTarget.Latest, true)
    let constant = ''
    let list: ts.ArrayLiteralExpression | undefined
    for (const statement of source.statements) {
        if (ts.isVariableStatement(statement)) {
            for (const declaration of statement.declarationList.declarations) {
                if (declaration.initializer && ts.isArrayLiteralExpression(declaration.initializer)) {
                    constant = declaration.name.getText()
                    list = declaration.initializer
                }
            }
        }
    }
    if (!list) {
        throw new Error(`${routes}: no routes`)
    }
    const folder: Folder = { name, dir, examples: [], routes: constant }
    const components = (route: ts.ObjectLiteralExpression, path: string): Example['components'] => {
        const load = property(route, 'loadComponent')
        const children = property(route, 'children')
        return [
            ...(load ? [{ path, ...loaded(load, routes) }] : []),
            ...(children && ts.isArrayLiteralExpression(children)
                ? children.elements.filter(ts.isObjectLiteralExpression).flatMap((child) => {
                    const childPath = property(child, 'path')
                    return components(child, `${path}/${childPath && ts.isStringLiteral(childPath) ? childPath.text : ''}`)
                })
                : [])
        ]
    }
    const add = (route: ts.ObjectLiteralExpression, parent?: string) => {
        const path = property(route, 'path')
        const load = property(route, 'loadComponent')
        if (!path || !ts.isStringLiteral(path) || !load) {
            return
        }
        const id = `${name}/${path.text}`
        if (isTest(id)) {
            return
        }
        const { file, className } = loaded(load, routes)
        const component = join(dir, name, `${file}.ts`)
        const routed = ROUTED_EXAMPLES.has(id) || !!property(route, 'children')
        const html = component.replace(/\.ts$/, '.html')
        const sources = [component, html].filter((candidate) => existsSync(candidate)).map((candidate) => readFileSync(candidate, 'utf8'))
        const scrolls = sources.some((text) => text.includes('listenWindowScroll'))
        const overlays = sources.some((text) => /\bNb(Dialog|Window|Toastr)Service\b/.test(text))
        folder.examples.push({
            id,
            className,
            file: component,
            selector: routed ? '' : selectorOf(component, className),
            routed,
            components: routed
                ? components(route, parent === undefined ? path.text : `${parent}/${path.text}`)
                    .map((c) => ({ ...c, file: join(dir, name, `${c.file}.ts`) }))
                : [],
            scrolls,
            overlays
        })
    }
    for (const [index, element] of list.elements.entries()) {
        if (!ts.isObjectLiteralExpression(element)) {
            continue
        }
        const children = property(element, 'children')
        const path = property(element, 'path')
        if (path && ts.isStringLiteral(path) && path.text === '' && children && ts.isArrayLiteralExpression(children)) {
            if (property(element, 'providers')) {
                folder.providers = { constant, index }
            }
            children.elements.filter(ts.isObjectLiteralExpression).forEach((child) => add(child, ''))
        } else if (property(element, 'providers')) {
            throw new Error(`${routes}: providers on an example's own route; give them to a route around the examples`)
        } else {
            add(element)
        }
    }
    return folder.examples.length ? folder : undefined
}

function importPath(file: string): string {
    const path = relative(output, file).replace(/\.ts$/, '')
    return path.startsWith('.') ? path : `./${path}`
}

const HEADER = '// Written by scripts/docs/live-examples.ts from the playground\'s routes; run it after adding an example.\n'

function folderFile(folder: Folder): string {
    const name = `Ngd${pascal(folder.name)}ExamplesComponent`
    const routes = join(folder.dir, folder.name, `${folder.name}.routes.ts`)
    const own = folder.examples.filter((e) => !e.routed)
    const routed = folder.examples.some((e) => e.routed)
    const routedComponents = folder.examples.flatMap((e) => e.components)
    // Each file's classes in one import, each once, e.g. a file's several children's.
    const importsByFile = new Map<string, Set<string>>()
    for (const { file, className } of [...own, ...routedComponents]) {
        importsByFile.set(file, (importsByFile.get(file) ?? new Set()).add(className))
    }
    const scrolling = folder.examples.some((e) => e.scrolls)
    const docsProviders = folder.dir === withoutLayout
        ? { name: 'provideExampleLayout', from: '../example-layout' }
        : (DOCS_PROVIDERS[folder.name] as { name: string, from: string } | undefined)
    const constants = [...new Set([...(folder.providers ? [folder.providers.constant] : []), ...(routed ? [folder.routes] : [])])]
    const imports = [
        'import { Component, input } from \'@angular/core\'',
        ...(routed ? ['import { RouterOutlet, Routes } from \'@angular/router\''] : []),
        ...(constants.length ? [`import { ${constants.join(', ')} } from '${importPath(routes)}'`] : []),
        ...[...importsByFile].map(([file, classes]) => `import { ${[...classes].join(', ')} } from '${importPath(file)}'`),
        'import { NgdExampleEnvironmentDirective } from \'../example-environment.directive\'',
        ...(scrolling ? ['import { NgdExampleScrollDirective } from \'../example-scroll.directive\''] : []),
        ...(docsProviders ? [`import { ${docsProviders.name} } from '${docsProviders.from}'`] : []),
        ...(routed ? ['import { NgdExampleRouterDirective, withComponents } from \'../example-router\''] : [])
    ]
    const routeProviders = folder.providers ? `${folder.providers.constant}[${folder.providers.index}].providers ?? []` : '[]'
    const ownProviders = docsProviders ? `${docsProviders.name}()` : undefined
    const providers = ownProviders && folder.providers ? `[...${ownProviders}, ...(${routeProviders})]` : (ownProviders ?? routeProviders)
    const markup = (e: Example) => e.routed
        ? `<ng-container *ngdExampleRouter="routes; url: '/${e.id}'"><router-outlet /></ng-container>`
        : e.scrolls ? `<div ngdExampleScroll><${e.selector} /></div>` : `<${e.selector} />`
    return `${HEADER}${imports.join('\n')}

/** The ${folder.name} examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-${folder.name}-examples',
    host: { ${folder.examples.some((e) => e.overlays) ? '\'class\': \'ngd-examples\', \'[class.ngd-examples-overlays]\': \'overlays.has(id())\'' : 'class: \'ngd-examples\''} },
    template: \`
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
${folder.examples.map((e) => `        @case ('${e.id}') {\n          ${markup(e)}\n        }`).join('\n')}
      }
    </ng-container>
  \`,
    imports: [
        NgdExampleEnvironmentDirective,
${[...(scrolling ? ['NgdExampleScrollDirective'] : []), ...(routed ? ['NgdExampleRouterDirective', 'RouterOutlet'] : []), ...own.map((e) => e.className)].map((c) => `        ${c}`).join(',\n')}
    ]
})
export class ${name} {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = ${providers}
${folder.examples.some((e) => e.overlays) ? `    /** The examples that open dialogs, windows or toasts, which have room for them. */
    protected readonly overlays: ReadonlySet<string> = new Set([
${folder.examples.filter((e) => e.overlays).map((e) => `        '${e.id}'`).join(',\n')}
    ])
` : ''}${routed ? `    /**
     * The examples' routes, at the address they have in the playground, which their routers start at, with the
     * components the page bundles: they show as it hydrates, rather than once they load.
     */
    protected readonly routes: Routes = [{
        path: '${folder.name}',
        children: withComponents(${folder.routes}, {
${routedComponents.map((c) => `            '${c.path}': ${c.className}`).join(',\n')}
        })
    }]
` : ''}}
`
}

function indexFile(list: Folder[]): string {
    const ids = list.flatMap((f) => f.examples.map((e) => e.id))
    return `${HEADER}
/**
 * The examples a docs page shows in itself rather than in a frame, by id, e.g. \`button/button-showcase.component\`:
 * each page bundles their folders' components, e.g. \`NgdButtonExamplesComponent\` (see scripts/docs/pages.ts).
 */
export const LIVE_EXAMPLES: ReadonlySet<string> = new Set([
${ids.map((id) => `    '${id}'`).join(',\n')}
])
`
}

const folders = [
    ...readdirSync(withLayout, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => readFolder(withLayout, entry.name)),
    ...[...LAYOUT_FOLDERS].map((name) => readFolder(withoutLayout, name))
]
    .filter((folder): folder is Folder => !!folder)
    .sort((a, b) => a.name.localeCompare(b.name))

const files = new Map<string, string>([
    ...folders.map((folder): [string, string] => [`${folder.name}.examples.ts`, folderFile(folder)]),
    ['live-examples.ts', indexFile(folders)]
])

const stale = [
    ...[...files].filter(([name, text]) => !existsSync(join(output, name)) || readFileSync(join(output, name), 'utf8') !== text).map(([name]) => name),
    ...(existsSync(output) ? readdirSync(output).filter((name) => !files.has(name)) : [])
]
if (check) {
    if (stale.length) {
        console.error(`The docs' live examples aren't up to date (${stale.join(', ')}); run node scripts/docs/live-examples.ts`)
        process.exit(1)
    }
} else {
    rmSync(output, { recursive: true, force: true })
    mkdirSync(output, { recursive: true })
    for (const [name, text] of files) {
        writeFileSync(join(output, name), text)
    }
    const count = folders.reduce((sum, folder) => sum + folder.examples.length, 0)
    console.log(`Wrote ${count} live examples in ${folders.length} folders to ${relative(root, output)}`)
}
