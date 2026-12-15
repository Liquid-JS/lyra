import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, normalize, relative, resolve } from 'node:path'
import * as ts from 'typescript'

/**
 * Keeps `@liquid-js/lyr-core`'s entry points in order. Each component folder is an entry point of its own
 * (`@liquid-js/lyr-core/card`), so an app's bundler can put a component's code in the chunk of the route that uses it;
 * the package root re-exports them all.
 *
 * Writes what follows from the list below: the package's `exports`, which name the entry points for the library builder,
 * their paths in `tsconfig.json` and `tsconfig.dist.json`, and the root `public-api.ts`. With `--check`, it fails
 * instead when one isn't up to date, and in both modes when a file other than an entry file imports one of the
 * package's entry points (it imports the file that declares what it uses, so it loads only that), or when an entry point
 * a page with buttons alone loads reaches `@angular/forms` through the files it imports.
 *
 * The library builder puts the files several entry points import in chunks they share.
 */
const root = resolve(import.meta.dirname, '..')
const src = join(root, 'packages/core/src')
const PACKAGE = '@liquid-js/lyr-core'

/** Folders whose entry point has another name: the tag folder's list and input are `tag-list`. */
const MERGED: Record<string, string> = { tag: 'tag-list' }

/**
 * Entry points a page with buttons, tags or a plain `nbInput` alone loads, which mustn't reach `@angular/forms`: the
 * files an entry point imports load with it, so a form control's import there loads the forms on every such page, when
 * another page uses forms.
 */
const WITHOUT_FORMS = ['base', 'icon', 'button', 'input', 'tag']

/** Entry points besides the component folders: their entry file, and the files they hold (folders end with `/`). */
const SPECIAL: Record<string, { entry: string, include: string[] }> = {
    'base': {
        entry: 'base.public-api.ts',
        include: [
            'services/',
            'theme.options.ts',
            'components/shared/',
            'components/cdk/bidi/',
            'components/cdk/collections/',
            'components/cdk/keycodes/',
            'components/cdk/platform/'
        ]
    },
    'theme': { entry: 'theme.public-api.ts', include: ['theme.providers.ts'] },
    'cdk': {
        entry: 'components/cdk/public-api.ts',
        include: ['components/cdk/a11y/', 'components/cdk/adapter/', 'components/cdk/overlay/']
    },
    'cdk-table': { entry: 'components/cdk/table/public-api.ts', include: ['components/cdk/table/'] },
    // A tag alone, e.g. in a page's text or a select's chips, without the tag list's forms.
    // Sorting by column headers, which a table and a tree grid share.
    'sort': {
        entry: 'components/tree-grid/sort.public-api.ts',
        include: ['components/tree-grid/tree-grid-sort.component.ts']
    },
    'tag': {
        entry: 'components/tag/public-api.ts',
        include: ['components/tag/tag.component.ts', 'components/tag/tag-list-size.ts']
    }
}

function entryPoints(): Map<string, { entry: string, include: string[] }> {
    const result = new Map(
        Object.entries(SPECIAL).map(([name, value]) => [name, { ...value, include: [...value.include] }])
    )
    const folders = readdirSync(join(src, 'components'))
        .filter((name) => !['cdk', 'shared'].includes(name))
        .filter((name) => statSync(join(src, 'components', name)).isDirectory())
        .sort()
    for (const folder of folders) {
        const name = MERGED[folder] ?? folder
        const existing = result.get(name)
        if (existing) {
            existing.include.push(`components/${folder}/`)
        } else {
            const merged = Object.values(MERGED).includes(name)
            result.set(name, {
                entry: merged ? `components/${name}.public-api.ts` : `components/${folder}/public-api.ts`,
                include: [`components/${folder}/`]
            })
        }
    }
    return result
}

const eps = entryPoints()

/** The entry point a file belongs to, by its path in `src`; shared files in `components` are in `base`. */
function entryPointOf(file: string): string | undefined {
    if (/^components\/[^/]+\.ts$/.test(file) && !file.endsWith('.public-api.ts')) {
        return 'base'
    }
    let best: [string, number] | undefined
    for (const [name, { entry, include }] of eps) {
        if (file === entry) {
            return name
        }
        for (const prefix of include) {
            if ((file === prefix || (prefix.endsWith('/') && file.startsWith(prefix))) && (!best || prefix.length > best[1])) {
                best = [name, prefix.length]
            }
        }
    }
    return best?.[0]
}

function sources(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name)
        if (statSync(path).isDirectory()) {
            return sources(path)
        }
        return name.endsWith('.ts') && !name.endsWith('.spec.ts') ? [path] : []
    })
}

function resolveImport(from: string, specifier: string): string | undefined {
    const target = normalize(join(dirname(from), specifier))
    return [`${target}.ts`, join(target, 'index.ts')].find((candidate) => existsSync(candidate))
}

const problems = new Array<string>()
const check = process.argv.includes('--check')

const entryFiles = new Set([...eps.values()].map(({ entry }) => entry))
/** Each file's imports of the package's other files, and the files that import `@angular/forms`, by their paths in `src`. */
const fileImports = new Map<string, string[]>()
const formsImporters = new Set<string>()

// Files import the files that declare what they use; only entry files re-export other entry points.
for (const path of sources(src)) {
    const file = relative(src, path)
    if (file === 'public-api.ts') {
        continue
    }
    if (!entryPointOf(file)) {
        problems.push(`packages/core/src/${file}: belongs to no entry point.`)
        continue
    }
    const local = new Array<string>()
    // The code's imports, and dynamic ones, not those in comments, e.g. a playground story's, which import as an app does.
    const { importedFiles } = ts.preProcessFile(readFileSync(path, 'utf8'), true, true)
    for (const { fileName: specifier } of importedFiles) {
        if (specifier === PACKAGE || (specifier.startsWith(`${PACKAGE}/`) && !entryFiles.has(file))) {
            problems.push(`packages/core/src/${file}: imports ${specifier} from inside the package; import the file instead.`)
        } else if (specifier.startsWith('.')) {
            const target = resolveImport(path, specifier)
            if (target) {
                local.push(relative(src, target))
            }
        } else if (specifier.startsWith('@angular/forms')) {
            formsImporters.add(file)
        }
    }
    fileImports.set(file, local)
}

// The entry points pages without forms load reach no file that imports @angular/forms.
for (const name of WITHOUT_FORMS) {
    const entry = eps.get(name)?.entry
    const via = new Map<string, string>()
    const queue = entry ? [entry] : []
    for (let file = queue.shift(); file; file = queue.shift()) {
        if (formsImporters.has(file)) {
            const chain = [file]
            for (let at = via.get(file); at; at = via.get(at)) {
                chain.unshift(at)
            }
            problems.push(`${PACKAGE}/${name}, which pages without forms load, reaches @angular/forms: ${chain.join(' → ')}.`)
            break
        }
        for (const next of fileImports.get(file) ?? []) {
            if (next !== entry && !via.has(next)) {
                via.set(next, file)
                queue.push(next)
            }
        }
    }
}

// Generated files: written, or with --check compared.
const outputs = new Map<string, string>()
for (const [name, { entry }] of eps) {
    if (!existsSync(join(src, entry))) {
        problems.push(`packages/core/src/${entry}: the entry file of ${PACKAGE}/${name} is missing.`)
    }
}

/** The package's `exports`: the entry points', then the others (its styles) as they are. */
const packageFile = join(root, 'packages/core/package.json')
const packageJson = JSON.parse(readFileSync(packageFile, 'utf8')) as { exports: Record<string, unknown> }
const entryPointExports = [...eps]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, { entry }]) => [`./${name}`, `./src/${entry}`])
packageJson.exports = {
    '.': './src/public-api.ts',
    ...Object.fromEntries(entryPointExports),
    ...Object.fromEntries(Object.entries(packageJson.exports).filter(([, target]) => typeof target !== 'string'))
}
outputs.set(packageFile, `${JSON.stringify(packageJson, null, 4)}\n`)
outputs.set(join(src, 'public-api.ts'), [...eps.keys()].map((name) => `export * from '${PACKAGE}/${name}'\n`).join(''))

/** A tsconfig with its `@liquid-js/lyr-core/*` paths replaced by the entry points'. */
function withPaths(file: string, target: (name: string, entry: string) => string): string {
    const text = readFileSync(file, 'utf8')
    const rootPath = text.indexOf(`"${PACKAGE}": [`)
    const start = text.indexOf('],', rootPath) + 2
    const others = new RegExp(`\\n\\s*"${PACKAGE}/[^"]+": \\[\\n[^\\]]*\\],`, 'g')
    const rest = text.slice(start).replace(others, '')
    const indent = ' '.repeat(12)
    const paths = [...eps]
        .map(([name, { entry }]) => `\n${indent}"${PACKAGE}/${name}": [\n${indent}    "${target(name, entry)}"\n${indent}],`)
        .join('')
    return text.slice(0, start) + paths + rest
}
outputs.set(join(root, 'tsconfig.json'), withPaths(join(root, 'tsconfig.json'), (_, entry) => `./packages/core/src/${entry}`))
outputs.set(join(root, 'tsconfig.dist.json'), withPaths(join(root, 'tsconfig.dist.json'), (name) => `./dist/core/${name}`))

for (const [file, content] of outputs) {
    const current = existsSync(file) ? readFileSync(file, 'utf8') : undefined
    if (current === content) {
        continue
    }
    if (check) {
        problems.push(`${relative(root, file)}: not up to date; run node scripts/core-entry-points.ts.`)
    } else {
        writeFileSync(file, content)
    }
}

if (problems.length) {
    console.error(problems.join('\n'))
    process.exit(1)
}
