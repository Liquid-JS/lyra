import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { buildStories, storyPages } from '../../packages/docs/src/app/playground/story-builder.ts'
import type { NgdPlaygroundData } from '../../packages/docs/src/app/playground/playground-data.ts'
import { docsPages } from '../../packages/docs/src/pages.ts'
import { structure } from '../../packages/docs/src/structure.ts'
import { PLAYGROUND_COMPONENTS, type ComponentLink } from '../../packages/playground/src/app/playground-components.ts'
import { CONTEXT7_ASK, writeMarkdown } from './markdown.ts'

/**
 * Runs after `ng build docs`, which prerenders the home page and every docs page into its own index.html:
 * - a route without one that only leads to a page below it, such as an area's own path, gets a redirect to that page,
 *   as Angular prerenders a route's redirect, so one read without a browser, e.g. by an agent, isn't empty; those
 *   redirects, Angular's too, lead to the page they end at, its Markdown and llms.txt;
 * - any other route without one gets the app as the browser renders it, so deep links work on GitHub Pages;
 * - so does each address of the playground and of the examples it and the docs show in frames, which render in the
 *   browser only, marked for search engines to leave out, as the pages showing them are what they list;
 * - 404.html is that app too, for any other address;
 * - sitemap.xml lists the prerendered pages, at the URLs their canonical links name; the paths that only redirect,
 *   e.g. to a component's first tab, are left out;
 * - each page is there as Markdown too, beside it, with llms.txt listing them (see markdown.ts).
 */

const root = resolve(import.meta.dirname, '..', '..')
const dist = join(root, 'dist', 'docs')
const siteUrl = 'https://liquid-js.github.io/lyra/'
const shell = join(dist, 'index.csr.html')

const pages = docsPages(structure)
const areas = structure.map((area) => area.path)
const base = /<base href="([^"]*)"/.exec(readFileSync(shell, 'utf8'))?.[1] ?? '/'
const shellPaths = new Set<string>()
let shells = 0
for (const path of [...areas, ...pages]) {
    const index = join(dist, path, 'index.html')
    if (!existsSync(index)) {
        mkdirSync(join(dist, path), { recursive: true })
        const target = pages.find((page) => page.startsWith(`${path}/`) && existsSync(join(dist, page, 'index.html')))
        if (target) {
            writeFileSync(index, redirect(`${base}${target}/`))
        } else {
            copyFileSync(shell, index)
            shellPaths.add(path)
            shells++
        }
    }
}
copyFileSync(shell, join(dist, '404.html'))

const prerendered = pages.filter((page) => existsSync(join(dist, page, 'index.html')) && isPrerendered(page))
writeFileSync(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
  </url>
${prerendered.map((page) => `  <url>\n    <loc>${siteUrl}${page}/</loc>\n  </url>`).join('\n')}
</urlset>
`
)
console.log(`${pages.length - shells} pages prerendered, ${shells} routes given the app, a sitemap with ${prerendered.length + 1} pages`)

// The playground's addresses and the examples', the docs' frames among them: `example/story`, the canvas for any story;
// each example under `example/` and `playground/`; and each story under `playground/story/`.
const tool = readFileSync(shell, 'utf8').replace(/<head>/, '<head>\n    <meta name="robots" content="noindex">')
const { classes } = JSON.parse(readFileSync(join(dist, 'playground.json'), 'utf8')) as NgdPlaygroundData
const examples = PLAYGROUND_COMPONENTS.flatMap(function links(link: ComponentLink): string[] {
    return [...(link.link ? [link.link.replace(/^\//, '')] : []), ...(link.children ?? []).flatMap(links)]
})
const stories = storyPages(structure).flatMap((page) => buildStories(page, classes)).map(({ id }) => `story/${id}`)
const tools = ['playground', 'example/story', ...examples.map((id) => `example/${id}`), ...[...examples, ...stories].map((id) => `playground/${id}`)]
for (const address of new Set(tools)) {
    const file = toolFile(address)
    if (!existsSync(file)) {
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, tool)
    }
}
console.log(`${tools.length} playground and example addresses given the app`)

// The playground's pages, the prerendered one too, preload its code and data: a browser would otherwise find each chunk
// only once the one importing it is in, a round trip each on a slow phone, and the data only once the app asks for it.
const mainChunks = chunksOf(/<script src="(main-[^"]+\.js)"/.exec(readFileSync(shell, 'utf8'))?.[1] ?? '')
const playgroundPreloads = [...chunksOf(chunkDefining('ngd-playground'), mainChunks), 'playground.json']
let preloaded = 0
for (const file of readdirSync(join(dist, 'playground'), { recursive: true, encoding: 'utf8' }).filter((path) => path.endsWith('.html'))) {
    const html = readFileSync(join(dist, 'playground', file), 'utf8')
    if (!redirectOf(join(dist, 'playground', file)) && !html.includes('href="playground.json"')) {
        const links = playgroundPreloads.map((href) =>
            href.endsWith('.json') ? `<link rel="preload" href="${href}" as="fetch" crossorigin>` : `<link rel="modulepreload" href="${href}">`)
        writeFileSync(join(dist, 'playground', file), html.replace('</head>', `${links.join('')}</head>`))
        preloaded++
    }
}
console.log(`${preloaded} playground pages preload its ${playgroundPreloads.length - 1} chunks and data`)

// So do the docs pages theirs: their area's routes, the docs' frame, with the menu, and the page's own code, with what
// it shows (see scripts/docs/pages.ts), each with what it imports; Angular's own hints stop at ten.
const pageChunks = docsPageChunks()
const frameChunks = chunksOf(chunkDefining('ngd-documentation'), mainChunks)
let docsPreloaded = 0
for (const page of prerendered) {
    const chunks = pageChunks.get(page)
    if (!chunks) {
        continue
    }
    const file = join(dist, page, 'index.html')
    const html = readFileSync(file, 'utf8')
    const hrefs = [...new Set([...chunksOf(chunks.routes, mainChunks), ...frameChunks, ...chunksOf(chunks.page, mainChunks)])]
        .filter((href) => !html.includes(`href="${href}"`))
    writeFileSync(file, html.replace('</head>', `${hrefs.map((href) => `<link rel="modulepreload" href="${href}">`).join('')}</head>`))
    docsPreloaded++
}
console.log(`${docsPreloaded} docs pages preload their code`)

const markdown = writeMarkdown({ dist, publicDir: join(root, 'packages', 'docs', 'public'), structure, siteUrl })
console.log(`${markdown} pages as Markdown, listed in llms.txt`)

// Every redirect page, Angular's too, e.g. a section's to its first page, leads a reader that doesn't follow it, e.g. a
// script, to the page it ends at, and that page's Markdown.
for (const file of readdirSync(dist, { recursive: true, encoding: 'utf8' }).filter((path) => path.endsWith('index.html'))) {
    const target = redirectOf(join(dist, file))
    if (target) {
        writeFileSync(join(dist, file), redirect(finalOf(target)))
    }
}

/** Where a redirect page sends its reader, or nothing for a page of its own. */
function redirectOf(index: string): string | undefined {
    return existsSync(index) ? /http-equiv="refresh" content="\d+;\s*url=([^"]+)"/.exec(readFileSync(index, 'utf8'))?.[1] : undefined
}

/** The page a redirect ends at, through any redirects it leads to, e.g. the docs' to a section's to its first page. */
function finalOf(url: string, seen = new Set<string>()): string {
    const next = url.startsWith(base) && !seen.has(url) ? redirectOf(join(dist, url.slice(base.length), 'index.html')) : undefined
    return next ? finalOf(next, seen.add(url)) : url
}

/**
 * A page that sends its reader on to another, as Angular prerenders a route's redirect; a reader that doesn't follow
 * it, e.g. a script, finds the page's Markdown and llms.txt there too.
 */
function redirect(url: string): string {
    const asMarkdown = `${url.replace(/\/$/, '')}.md`
    const hasMarkdown = url.startsWith(base) && existsSync(join(dist, asMarkdown.slice(base.length)))
    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Redirecting</title>
    <meta http-equiv="refresh" content="0; url=${url}">
    <link rel="canonical" href="${url}">
    <meta name="context7-site-verification" content="${CONTEXT7_ASK}">
${hasMarkdown ? `    <link rel="alternate" type="text/markdown" href="${asMarkdown}">\n` : ''}  </head>
  <body>
    <pre>Redirecting to <a href="${url}">${url}</a>
${hasMarkdown ? `As Markdown: <a href="${asMarkdown}">${asMarkdown}</a>\n` : ''}Every page as Markdown: <a href="${base}llms.txt">${base}llms.txt</a></pre>
  </body>
</html>
`
}

/**
 * The file GitHub Pages serves for an address as the docs' links write it (trailing-slash-url-serializer.ts): one ending in
 * a file's name, e.g. `button/button-colors.component`, without a slash, from `<address>.html`; any other with one, from
 * `<address>/index.html`.
 */
function toolFile(address: string): string {
    return address.slice(address.lastIndexOf('/') + 1).includes('.') ? join(dist, `${address}.html`) : join(dist, address, 'index.html')
}

/** The chunk with the playground's page, by the component's selector. */
/** The chunk defining the component with this selector, e.g. the playground's, `ngd-playground`. */
function chunkDefining(selector: string): string {
    const pattern = new RegExp(`selectors:\\[\\[["'\`]${selector}["'\`]\\]\\]`)
    const chunk = readdirSync(dist).find((file) => /^chunk-.*\.js$/.test(file) && pattern.test(readFileSync(join(dist, file), 'utf8')))
    if (!chunk) {
        throw new Error(`No chunk defines \`${selector}\`, whose code its pages preload`)
    }
    return chunk
}

/**
 * Each docs page's chunk, by its path, e.g. `components/forms/button/overview`, and its area's routes' chunk, which
 * names it: a route there loads it, e.g. ``{path:`forms/button/overview`,data:{tab:`overview`},loadComponent:()=>
 * import(`./chunk-….js`)}``, after the area's first page, which names the area: ``m(`/icons/browse-icons`,[{path:…``.
 */
function docsPageChunks(): Map<string, { routes: string, page: string }> {
    const found = new Map<string, { routes: string, page: string }>()
    const q = '["\'`]'
    const route = new RegExp(`path:${q}([^"'\`]+)${q},(?:data:\\{[^}]*\\},)?loadComponent:\\(\\)=>import\\(${q}\\./([\\w.$-]+\\.js)${q}\\)`, 'g')
    const area = new RegExp(`\\(${q}/([\\w-]+)/[^"'\`]*${q},\\[\\{path:`)
    for (const file of readdirSync(dist).filter((name) => /^chunk-.*\.js$/.test(name))) {
        const code = readFileSync(join(dist, file), 'utf8')
        const name = area.exec(code)?.[1]
        if (name && structure.some(({ path }) => path === name)) {
            for (const [, path, page] of code.matchAll(route)) {
                found.set(`${name}/${path}`, { routes: file, page })
            }
        }
    }
    if (!found.size) {
        throw new Error('No chunk has the docs areas\' routes, which load their pages\' code (see scripts/docs/pages.ts)')
    }
    return found
}

/** A chunk and those it imports, not dynamically, in the order a browser finds them; without those `loaded` has. */
function chunksOf(start: string, loaded: string[] = []): string[] {
    const found = new Array<string>()
    const queue = start ? [start] : []
    for (let chunk = queue.shift(); chunk; chunk = queue.shift()) {
        if (found.includes(chunk) || loaded.includes(chunk)) {
            continue
        }
        found.push(chunk)
        const code = readFileSync(join(dist, chunk), 'utf8')
        for (const [, imported] of code.matchAll(/(?:^|[;}])\s*(?:import|export)\s*(?:\{[^}]*\}\s*from\s*|\*\s*(?:as\s+[\w$]+\s*)?from\s*)?["'`]\.\/([\w.$-]+\.js)["'`]/g)) {
            queue.push(imported)
        }
    }
    return found
}

/** Whether a page's index.html is its own prerendered page: not the app copied in above, nor a redirect. */
function isPrerendered(page: string): boolean {
    return !shellPaths.has(page) && !/http-equiv="refresh"/.test(readFileSync(join(dist, page, 'index.html'), 'utf8'))
}
