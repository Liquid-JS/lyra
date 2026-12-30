import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer, type Server } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'
import { chromium } from 'playwright'

import type { NgdDocClass } from '../../packages/docs/src/app/docs.model.ts'
import { buildStories, storyPages } from '../../packages/docs/src/app/playground/story-builder.ts'
import { structure } from '../../packages/docs/src/structure.ts'

/**
 * Checks that the playground shows every story: each loads in the canvas, shows something, and logs no errors. The
 * stories are the ones the docs build has, from its API data.
 *
 * Serves a docs build itself, as GitHub Pages does, e.g. after `yarn docs:build`:
 *
 * ```sh
 * node scripts/docs/check-stories.ts
 * ```
 *
 * or checks a site that's served, e.g. the dev server: `--docs http://localhost:4100/`. `--dist <dir>` is the build
 * to serve, `dist/docs` by default, at its base href; `--only <text>` keeps the stories whose id has it. Fails when a
 * story doesn't show, or logs an error.
 */
const args = process.argv.slice(2)
const option = (name: string, fallback?: string) => {
    const index = args.indexOf(`--${name}`)
    return index >= 0 ? args[index + 1] : fallback
}
const root = resolve(import.meta.dirname, '..', '..')
const dist = resolve(root, option('dist', 'dist/docs') ?? 'dist/docs')
const only = option('only')
const concurrency = Number(option('concurrency', '4'))

const TYPES: Record<string, string> = {
    '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
    '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain', '.md': 'text/markdown'
}

/** Serves the build at its base href, as GitHub Pages does: a file, a folder's index.html, or else 404.html. */
async function serve(): Promise<{ url: string, server: Server }> {
    const shell = join(dist, 'index.csr.html')
    const base = /<base href="([^"]*)"/.exec(readFileSync(existsSync(shell) ? shell : join(dist, 'index.html'), 'utf8'))?.[1] ?? '/'
    const server = createServer((request, response) => {
        const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
        const inside = path.startsWith(base) ? path.slice(base.length) : undefined
        let file = inside === undefined ? undefined : normalize(join(dist, inside))
        if (file && existsSync(file) && statSync(file).isDirectory()) {
            file = join(file, 'index.html')
        }
        if (!file || !file.startsWith(dist) || !existsSync(file)) {
            file = join(dist, '404.html')
        }
        response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
        response.end(readFileSync(file))
    })
    await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
    const address = server.address()
    const port = typeof address === 'object' && address ? address.port : 0
    return { url: `http://127.0.0.1:${port}${base}`, server }
}

const served = option('docs') ? undefined : await serve()
const docs = option('docs') ?? served?.url ?? ''
const api = served ? join(dist, 'output.json') : join(root, 'packages/docs/public/output.json')
const { classes } = JSON.parse(readFileSync(api, 'utf8')) as { classes: NgdDocClass[] }
const ids = storyPages(structure)
    .flatMap((page) => buildStories(page, classes))
    .map(({ id }) => id)
    .filter((id) => !only || id.includes(only))

const browser = await chromium.launch()
const problems: string[] = []
const queue = [...ids]

async function check(id: string) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text().split('\n')[0]))
    page.on('pageerror', (error) => errors.push(error.message.split('\n')[0]))
    try {
        // Not until the network is idle: a story's video or audio may keep loading.
        await page.goto(`${docs}playground/story/${id}`, { waitUntil: 'load' })
        // The canvas is a frame, which loads the story's code once the playground sends it: on a busy machine, well after
        // the page's load.
        const shown = await page
            .waitForFunction(() => {
                const frame = [...document.querySelectorAll('iframe')].find((item) => item.src.includes('/example/story'))
                const canvas = frame?.contentDocument?.querySelector('ngd-story-canvas')
                // What the story shows, in the canvas's layout column, or in the canvas with a layout of its own: its text,
                // and its elements, as one may be empty around another that's positioned.
                const story = canvas?.querySelector(':scope > nb-layout nb-layout-column') ?? canvas
                if (!story) {
                    return false
                }
                const text = story.ownerDocument.createRange()
                text.selectNodeContents(story)
                return [text, ...story.querySelectorAll('*')].some((part) => {
                    const box = part.getBoundingClientRect()
                    return box.width > 0 && box.height > 0
                })
            }, undefined, { timeout: 60000 })
            .then(() => true, () => false)
        // Errors a story logs as it settles, e.g. after its first data loads.
        await page.waitForTimeout(1000)
        if (!shown) {
            problems.push(`${id}: shows nothing`)
        }
        for (const error of new Set(errors)) {
            problems.push(`${id}: ${error}`)
        }
    } catch (error) {
        problems.push(`${id}: ${String(error).split('\n')[0]}`)
    } finally {
        await page.close()
    }
}

await Promise.all(Array.from({ length: concurrency }, async () => {
    for (let id = queue.shift(); id !== undefined; id = queue.shift()) {
        await check(id)
    }
}))
await browser.close()
served?.server.close()

for (const problem of problems) {
    console.log(problem)
}
console.log(`\n${ids.length} stories checked, ${new Set(problems.map((problem) => problem.split(':')[0])).size} with problems`)
process.exit(problems.length ? 1 : 0)
