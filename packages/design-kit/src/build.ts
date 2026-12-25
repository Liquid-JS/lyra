import { execFileSync, spawn } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { KIT_DIR, KIT_FILE, ROOT, SKETCHTOOL } from './paths.ts'
import { requireKitFile, staleComponents } from './status.ts'

/**
 * Builds the design kit from the components, start to end: the tokens, the capture of the specimen pages from a
 * playground it serves, the model and Sketch's scripts; then, in Sketch, through sketchtool, the components whose
 * model changed since the kit's last build of them, with the default theme over them, saving the kit's file; then the
 * manifest and the bundle. Sketch runs the builds, so it runs on a Mac with Sketch, on the kit's file in
 * `packages/design-kit/kit`. It captures from the built packages, so `yarn build` goes first.
 *
 *   yarn design-kit:build [--no-capture] [--url <playground>] [--all]
 *
 * `--no-capture` builds from the last capture, `--url` captures from a playground already served, and `--all` builds
 * every component again.
 */

const args = process.argv.slice(2)
const option = (name: string) => {
    const at = args.indexOf(`--${name}`)
    return at >= 0 ? args[at + 1] : undefined
}
const capture = !args.includes('--no-capture')
const everything = args.includes('--all')
const served = option('url')
const PORT = 4301
const packageDir = join(ROOT, 'packages', 'design-kit')

const step = (title: string) => console.log(`\n▸ ${title}`)
const run = (command: string, commandArgs: string[], cwd = packageDir) => execFileSync(command, commandArgs, { cwd, stdio: 'inherit' })
const version = (file: string) => (JSON.parse(readFileSync(file, 'utf8')) as { version: string }).version

requireKitFile()
if (!existsSync(SKETCHTOOL)) {
    console.error(`Sketch isn't installed: its builds run in it, through ${SKETCHTOOL}.`)
    process.exit(1)
}
// The capture reads the theme's formulas from the built packages' CSS.
const builtCore = join(ROOT, 'dist', 'core', 'package.json')
if (capture && (!existsSync(builtCore) || version(builtCore) !== version(join(ROOT, 'packages', 'core', 'package.json')))) {
    console.error('Build Lyra first, with yarn build: the capture reads the built packages.')
    process.exit(1)
}

step('Tokens')
run('node', ['src/tokens.ts'])

if (capture) {
    step('Capture')
    if (served) {
        run('node', ['src/capture.ts', '--url', served])
    } else {
        await captureFromPlayground()
    }
}

step('Model')
run('node', ['src/model.ts'])

step('Sketch scripts')
execFileSync('node', ['src/sketch.ts'], { cwd: packageDir, stdio: ['ignore', 'ignore', 'inherit'] })

const stale = everything ? undefined : new Set(staleComponents().map(({ key }) => key))
const plan = JSON.parse(readFileSync(join(KIT_DIR, 'builds.json'), 'utf8')) as { document: string, theme: string, builds: Array<{ component: string, key: string, file?: string }> }
const builds = plan.builds.filter(({ key, file }) => file && (!stale || stale.has(key)))
if (builds.length) {
    step(`Build in Sketch: ${builds.map(({ component }) => component).join(', ')}`)
    const built = await buildInSketch({ document: KIT_FILE, theme: plan.theme, builds })
    const left = await staleOnceSaved(built)
    if (left.length) {
        console.error(`These didn't build; build them again, e.g. with yarn design-kit:build: ${left.map(({ component }) => component).join(', ')}`)
        process.exit(1)
    }
} else {
    step('Build in Sketch: the kit is built from the current model')
}

step('Manifest')
// The manifest reads the components' inputs from the docs' API data.
run('node', ['scripts/docs/prepare.ts'], ROOT)
run('node', ['src/manifest.ts'])

step('Bundle')
run('node', ['src/bundle.ts'])

/** Serves the playground, captures every component's specimen page from it, and stops it. */
async function captureFromPlayground() {
    const url = `http://localhost:${String(PORT)}`
    if (await responds(url)) {
        console.error(`Something already serves ${url}: stop it, or capture from it with --url ${url}.`)
        process.exit(1)
    }
    run('yarn', ['build:dev-schematics'], ROOT)
    run('yarn', ['gen:playground'], ROOT)
    const server = spawn('yarn', ['workspace', 'playground', 'serve', '--port', String(PORT)], { cwd: ROOT, stdio: 'ignore', detached: true })
    try {
        const started = Date.now()
        while (!(await responds(url))) {
            if (Date.now() - started > 10 * 60 * 1000 || server.exitCode !== null) {
                throw new Error(`The playground didn't start on ${url}`)
            }
            await new Promise((done) => setTimeout(done, 2000))
        }
        run('node', ['src/capture.ts', '--url', url])
    } finally {
        // The server and what it started, e.g. Angular's builder.
        if (server.pid) {
            process.kill(-server.pid)
        }
    }
}

async function responds(url: string) {
    try {
        return (await fetch(url)).ok
    } catch {
        return false
    }
}

/**
 * Runs the builds in Sketch with the kit's build plugin, which builds each, applies the default theme and saves the
 * kit, printing each component as it goes; it stops where the plugin reports no result.
 */
async function buildInSketch(kitRun: { document: string, theme: string, builds: Array<{ component: string, file?: string }> }): Promise<string[]> {
    const runFile = join(KIT_DIR, 'sketch', 'run.js')
    writeFileSync(runFile, `module.exports = ${JSON.stringify(kitRun, null, 4)}\n`)
    const plugin = join(KIT_DIR, 'Lyra kit build.sketchplugin')
    const output = await new Promise<string>((done, fail) => {
        // sketchtool stops waiting for the plugin after its timeout, a minute unless set, while a full build takes longer.
        const tool = spawn(SKETCHTOOL, [
            'run',
            plugin,
            'build',
            `--context=${JSON.stringify({ run: runFile })}`,
            '--without-activating',
            '--timeout=7200'
        ])
        let text = ''
        tool.stdout.on('data', (chunk: Buffer) => {
            text += chunk.toString('utf8')
            process.stdout.write(chunk)
        })
        tool.stderr.on('data', (chunk: Buffer) => process.stderr.write(chunk))
        tool.on('error', fail)
        tool.on('close', () => done(text))
    })
    const line = /LYRA-KIT-BUILD (\{.*\})/.exec(output)?.[1]
    if (!line) {
        throw new Error('The build in Sketch ended without its result: see its output above')
    }
    // Sketch prints a plugin's lines quoted, an apostrophe in them escaped.
    const result = JSON.parse(line.replaceAll("\\'", "'")) as { error?: string, built?: string[], failed?: Array<{ component: string, error: string }>, themeWarnings?: string[], iconsMixed?: string[] }
    if (result.error) {
        throw new Error(`The build in Sketch failed: ${result.error}`)
    }
    for (const { component, error } of result.failed ?? []) {
        console.error(`${component} failed: ${error}`)
    }
    for (const warning of result.themeWarnings ?? []) {
        console.warn(`Theme: ${warning}`)
    }
    for (const icon of result.iconsMixed ?? []) {
        console.warn(`${icon} has shapes of more than one colour, so it keeps a colour override for each`)
    }
    return result.built ?? []
}

/**
 * The components still stale in the saved kit, once it shows the ones Sketch built: Sketch reports the save done
 * before its file is all on disk, so the file is read again, for up to two minutes, until it does.
 */
async function staleOnceSaved(built: string[]) {
    const started = Date.now()
    for (;;) {
        try {
            const left = staleComponents()
            if (!left.some(({ component }) => built.includes(component)) || Date.now() - started > 2 * 60 * 1000) {
                return left
            }
        } catch (error) {
            // A file still being written doesn't unzip.
            if (Date.now() - started > 2 * 60 * 1000) {
                throw error
            }
        }
        await new Promise((done) => setTimeout(done, 1000))
    }
}
