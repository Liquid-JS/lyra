import { spawn, spawnSync } from 'node:child_process'
import { watch } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

/**
 * Serves the docs after `docs:prepare`, on port 4100 unless the arguments, passed on to `ng serve`, say otherwise.
 *
 * With `--watch`, it prepares them again as what they're made from changes: a library's sources, whose doc comments
 * are the API pages and the playground's stories, the playground's examples, the themes, the docs' structure and the
 * articles, which the pages are made with. The dev server reloads the page with what changed; the library's code it
 * serves as it is already.
 */

const root = resolve(import.meta.dirname, '..', '..')
const packages = join(root, 'packages')
const args = process.argv.slice(2)
const watching = args.includes('--watch')
const serveArgs = args.filter((arg) => arg !== '--watch')
if (!serveArgs.some((arg) => arg === '--port' || arg.startsWith('--port='))) {
    serveArgs.push('--port', '4100')
}

const run = (script: string) => spawnSync(process.execPath, [join(root, 'scripts/docs', script)], { cwd: root, stdio: 'inherit' }).status === 0

if (!run('prepare.ts')) {
    process.exit(1)
}

const server = spawn('yarn', ['workspace', 'docs', 'serve', ...serveArgs], { cwd: root, stdio: 'inherit' })
server.on('exit', (code) => process.exit(code ?? 0))
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => server.kill(signal))
}

if (watching) {
    // What the docs are made from, by its path in `packages`; not what they're made into, e.g. the API data, the copied
    // examples or the generated stories, which would start them again.
    const source = (path: string) => {
        const parts = path.split(sep)
        if (parts.some((part) => ['node_modules', 'dist', '.angular'].includes(part)) || path.endsWith('.spec.ts')) {
            return false
        }
        if (parts[0] === 'playground') {
            return parts[2] === 'playground'
        }
        if (parts[0] === 'docs') {
            return (
                path === join('docs', 'src', 'structure.ts') ||
                path === join('docs', 'src', 'themes.scss') ||
                (path.startsWith(join('docs', 'public', 'articles', '')) && path.endsWith('.md'))
            )
        }
        return /\.(ts|scss)$/.test(path)
    }

    let changed = new Set<string>()
    let timer: ReturnType<typeof setTimeout> | undefined

    // Prepares the docs again once changes settle, and the live examples' registry when an example changed. It runs
    // to the end, and changes made meanwhile, reported after, prepare them once more.
    const prepare = () => {
        const paths = [...changed]
        changed = new Set()
        console.log(`\nPreparing the docs again: ${paths.slice(0, 3).join(', ')}${paths.length > 3 ? ` and ${paths.length - 3} more` : ''}`)
        const prepared = run('prepare.ts') && (!paths.some((path) => path.startsWith(`playground${sep}`)) || run('live-examples.ts'))
        if (!prepared) {
            console.log('The docs keep what they had; fix the error and save again.')
        }
    }

    watch(packages, { recursive: true }, (_, file) => {
        const path = file?.toString()
        if (path && source(path)) {
            changed.add(path)
            clearTimeout(timer)
            timer = setTimeout(prepare, 300)
        }
    })
    console.log(`Watching ${relative(root, packages)} for changes to the docs' sources`)
}
