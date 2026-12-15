import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix, relative, resolve } from 'node:path'
import * as ts from 'typescript'
import { playgroundData } from '../../packages/docs/src/app/playground/playground-data.ts'
import { structure } from '../../packages/docs/src/structure.ts'
import type { NgdDocs } from '../../packages/docs/src/app/docs.model.ts'
import { collectSourceFiles, extractApi, undocumentedApi, type DocClass } from './api.ts'
import { exportThemes } from './themes.ts'
import { writeStories } from './stories.ts'
import { PAGES_DIR, writePages } from './pages.ts'
import type { ExampleContent, OverviewNode } from './examples.ts'

/**
 * Prepares everything the docs app needs before `ng build docs`:
 *  - the API JSON extracted from the library sources, and the playground's part of it,
 *  - the docs pages, each with what it shows (see pages.ts),
 *  - the playground examples copied under the docs assets,
 *  - the theme variable tables exported from Sass,
 *  - the version metadata shown in the version switcher.
 *
 * It writes only the files whose content changed, and removes those no longer made, so the docs dev server, which
 * reloads the page as its files change, reloads only when something did, e.g. as `yarn docs:serve --watch` runs it
 * again.
 */

const root = resolve(import.meta.dirname, '..', '..')
const docsSrc = join(root, 'packages', 'docs', 'src')
const playground = join(root, 'packages', 'playground', 'src', 'playground')
const docsPublic = join(root, 'packages', 'docs', 'public')
const examplesDir = join(docsPublic, 'assets', 'examples')
const output = join(docsPublic, 'output.json')
const themeValuesDir = join(docsPublic, 'theme-values')
const EXTENSIONS = ['ts', 'html', 'scss']

console.log('Extracting API documentation')
const classes = extractApi(root, collectSourceFiles(join(root, 'packages')))
const pages = validateStructure(classes)
// An input or output without a doc comment is left out of its component's page, so an app can't find it there.
const undocumented = undocumentedApi(classes).filter((member) => pages.has(member.split('.')[0]))
if (undocumented.length) {
    throw new Error(`Inputs and outputs, or their types, without a doc comment, which the docs would leave out:\n  ${undocumented.join('\n  ')}`)
}
validateNotes()
writeStories(classes)

console.log('Copying playground examples')
const examples = new Map<string, Buffer>()
for (const entry of readdirSync(playground, { withFileTypes: true })) {
    if (entry.isFile()) {
        examples.set(entry.name, readFileSync(join(playground, entry.name)))
    }
}
for (const dir of ['with-layout', 'without-layout']) {
    for (const file of listFiles(join(playground, dir))) {
        examples.set(relative(join(playground, dir), file), readFileSync(file))
    }
}
syncFiles(examplesDir, new Map([...examples].map(([name, content]) => [name, stripHeader(content)])))
for (const cls of classes) {
    validateExamples(cls)
    cls.overview = cls.overview.map(unfold)
    cls.liveExamples = cls.liveExamples.map(unfold)
}

console.log('Exporting themes')
const { themes, completeThemes, themeValues } = exportThemes(join(docsSrc, 'themes.scss'))

// The style tables show each variable's value in the default theme and the variable it follows, so the app doesn't
// need the theme's data for them.
const defaultTheme = completeThemes['default'].data
for (const cls of classes) {
    for (const group of cls.styles) {
        for (const style of group.styles) {
            const prop = defaultTheme[style.name]
            if (prop?.value != null) {
                style.value = String(prop.value)
            }
            const parent = prop?.parents[0]?.prop
            if (parent) {
                style.parent = parent
            }
        }
    }
}

const docs = JSON.stringify({ metadata: { language: 'typescript', generator: 'typedoc', framework: 'angular' }, classes, themes })
writeIfChanged(output, docs)
console.log(`Wrote ${classes.length} classes to ${output}`)

// The docs pages, each with what it shows, from the data as the app would read it.
console.log(`Wrote ${writePages(JSON.parse(docs) as NgdDocs)} files of the docs pages to ${PAGES_DIR}`)

// The playground's part of it, which the playground loads in place of the whole (see playground-data.ts).
const playgroundOutput = join(docsPublic, 'playground.json')
const forPlayground = playgroundData(classes, structure)
writeIfChanged(playgroundOutput, JSON.stringify(forPlayground))
console.log(`Wrote ${forPlayground.classes.length} classes to ${playgroundOutput}`)

// A theme's values are only needed to start a theme from it, so each is a file of its own, loaded then.
syncFiles(themeValuesDir, new Map(Object.entries(themeValues).map(([name, values]) => [`${name}.json`, JSON.stringify(values)])))
console.log(`Wrote ${Object.keys(themeValues).length} themes' values to ${themeValuesDir}`)

// Lyra's version is the release's, in lerna.json; packages a release didn't change keep an earlier one.
const version = JSON.parse(readFileSync(join(root, 'lerna.json'), 'utf8')).version as string
writeIfChanged(join(docsSrc, 'version.ts'), `export const VERSION_NAME = '${version}'\n`)
writeIfChanged(
    join(docsPublic, 'versions.json'),
    JSON.stringify([{ checkoutTarget: 'master', name: version, path: '/lyra/', isCurrent: true }], null, 4) + '\n'
)

// Without a leading licence header comment, so examples read cleanly in the docs; other files, e.g. pictures, as they are.
function stripHeader(content: Buffer): Buffer | string {
    const text = content.toString('utf8')
    const stripped = text.replace(/\/\*\*.*?\*\/\n\s*\n/s, '')
    return stripped === text ? content : stripped
}

function writeIfChanged(file: string, content: Buffer | string) {
    const bytes = typeof content === 'string' ? Buffer.from(content) : content
    if (!existsSync(file) || !readFileSync(file).equals(bytes)) {
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, bytes)
    }
}

// Makes a folder hold these files, by their paths in it: writes those that changed, and removes the others.
function syncFiles(dir: string, files: Map<string, Buffer | string>) {
    for (const [name, content] of files) {
        writeIfChanged(join(dir, name), content)
    }
    if (existsSync(dir)) {
        for (const file of listFiles(dir)) {
            if (!files.has(relative(dir, file))) {
                rmSync(file)
            }
        }
    }
}

function listFiles(dir: string): string[] {
    return readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
}

function exampleFiles(id: string): string[] {
    if (EXTENSIONS.some((extension) => id.endsWith(`.${extension}`))) {
        return [id]
    }
    const own = (base: string) => EXTENSIONS.map((extension) => `${base}.${extension}`).filter((file) => existsSync(join(examplesDir, file)))
    const files = own(id)
    // The example's own parts it imports, e.g. a custom calendar cell, which a reader needs to make it.
    const script = files.find((file) => file.endsWith('.ts'))
    if (script) {
        for (const [, path] of readFileSync(join(examplesDir, script), 'utf8').matchAll(/from '(\.{1,2}\/[^']+)'/g)) {
            const base = posix.join(posix.dirname(id), path)
            files.push(...own(base).filter((file) => !files.includes(file)))
        }
    }
    return files
}

// A page whose `source` names a class the API doesn't have breaks the whole docs app at runtime, so fail here instead,
// e.g. when a statement between a class and its doc comment leaves the class undocumented.
/** Checks that each class structure.ts lists is documented, and returns them: the classes with a page. */
function validateStructure(documented: DocClass[]): Set<string> {
    const names = new Set(documented.map((cls) => cls.name))
    const file = join(docsSrc, 'structure.ts')
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest)
    const missing = new Array<string>()
    const listed = new Set<string>()
    const visit = (node: ts.Node) => {
        const isSourceList =
            ts.isPropertyAssignment(node) &&
            node.name.getText(source) === 'source' &&
            ts.isArrayLiteralExpression(node.initializer)
        if (isSourceList) {
            for (const element of node.initializer.elements) {
                if (ts.isStringLiteral(element)) {
                    listed.add(element.text)
                    if (!names.has(element.text)) {
                        missing.push(element.text)
                    }
                }
            }
        }
        ts.forEachChild(node, visit)
    }
    visit(source)
    if (missing.length) {
        throw new Error(
            `structure.ts names classes without API documentation (is their doc comment right above them?):\n${missing.join('\n')}`
        )
    }
    return listed
}

// The docs render an article's HTML as it is, so Markdown inside a note's HTML shows raw, e.g. a link's brackets, or
// vanishes, e.g. a tag in backticks: a note is written in HTML throughout.
function validateNotes() {
    const markdown = /\]\(|`|\*\*/
    const found = listFiles(join(docsPublic, 'articles'))
        .filter((file) => file.endsWith('.md'))
        .flatMap((file) =>
            [...readFileSync(file, 'utf8').matchAll(/<div class="note-body">([\s\S]*?)<\/div>/g)]
                .filter(([, body]) => markdown.test(body))
                .map(([, body]) => `${file.slice(docsPublic.length + 1)}: ${body.trim().slice(0, 60)}`)
        )
    if (found.length) {
        throw new Error(`These notes have Markdown inside their HTML, which shows raw; write it in HTML, e.g. <a href> and <code>:\n${found.join('\n')}`)
    }
}

function validateExamples(cls: DocClass) {
    const missing = cls.overview
        .filter((node) => node.type !== 'text')
        .map((node) => node.content as ExampleContent)
        .filter(({ id }) => exampleFiles(id).every((file) => !existsSync(join(examplesDir, file))))
    if (missing.length) {
        throw new Error(`Can't resolve examples referenced by ${cls.name}:\n${missing.map(({ name, id }) => `${name}, ${id}`).join('\n')}`)
    }
}

function unfold(node: OverviewNode): OverviewNode {
    if (node.type === 'text') {
        return node
    }
    const content = node.content as ExampleContent
    const files = exampleFiles(content.id)
    const id = EXTENSIONS.some((extension) => content.id.endsWith(`.${extension}`))
        ? content.id.replace(/\.(ts|html|scss)$/, '')
        : content.id
    return { ...node, content: { ...content, files, id } }
}
