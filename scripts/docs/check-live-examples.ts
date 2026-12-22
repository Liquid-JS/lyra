import { readFileSync } from 'node:fs'
import { chromium, type Browser, type CDPSession, type Page } from 'playwright'

/**
 * Checks that the docs show each live example as an app does: every in-page example of the docs' pages against the
 * same example in the playground, element by element, in the properties that make up its look, at the same width. A
 * difference is reported with the rule that gives the docs' element its value, e.g. a docs page's style that reaches
 * into an example, or one an example puts on the page around it.
 *
 * Needs the docs and the playground served, e.g. a `yarn docs:build` served as the site is, and `yarn start`:
 *
 * ```sh
 * node scripts/docs/check-live-examples.ts --docs http://localhost:4100/lyra/ --playground http://localhost:4200/
 * ```
 *
 * The docs' pages come from the site's `sitemap.xml`, or from `--pages <file>`, a path a line, e.g.
 * `components/forms/button/overview`; `--only <text>` keeps the pages whose path has it. Fails when an example differs.
 */
const args = process.argv.slice(2)
const option = (name: string, fallback: string) => {
    const index = args.indexOf(`--${name}`)
    return index >= 0 ? args[index + 1] : fallback
}
const docs = option('docs', 'http://localhost:4100/lyra/')
const playground = option('playground', 'http://localhost:4200/')
const concurrency = Number(option('concurrency', '3'))

/** The properties that make up an element's look, without its size, which follows the width it has. */
const PROPERTIES = [
    'color', 'background-color', 'background-image', 'font-family', 'font-size', 'font-weight', 'font-style',
    'line-height', 'letter-spacing', 'text-transform', 'text-decoration-line', 'text-align', 'white-space',
    'vertical-align', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right',
    'padding-bottom', 'padding-left', 'border-top-width', 'border-right-width', 'border-bottom-width',
    'border-left-width', 'border-top-style', 'border-top-color', 'border-left-color', 'border-top-left-radius',
    'box-shadow', 'display', 'list-style-type', 'opacity', 'outline-style', 'cursor', 'flex-direction', 'align-items',
    'justify-content', 'row-gap', 'column-gap', 'box-sizing', 'overflow-x', 'overflow-y', 'position', 'z-index',
    'max-width', 'min-width', 'min-height', 'fill', 'stroke'
]

interface Snapshot {
    /** The width of the example's area, which the playground's column is made as wide as. */
    width: number
    elements: Array<{ tag: string, path: string, style: Record<string, string> }>
}

/**
 * In the browser: the example's element and everything in it, in order, each with its look; in the docs, the `n`th
 * example of the page, in the playground, the page's example. Whole, as a page runs it from its source.
 */
function snapshot({ inDocs, n, properties }: { inDocs: boolean, n: number, properties: string[] }): Snapshot | undefined {
    const area = inDocs
        ? document.querySelectorAll('ngd-live-example-block')[n]?.querySelector('[data-example] > .ngd-examples')
        : document.querySelector('nb-layout-column')
    const root = inDocs
        ? area?.querySelector(':scope > :not(style, script)')
        : [...(area?.children ?? [])].find((child) => child.localName !== 'router-outlet')
    if (!area || !root) {
        return undefined
    }
    const elements: Snapshot['elements'] = []
    const walk = (element: Element, path: string) => {
        const computed = getComputedStyle(element)
        // Addresses by their path from the site, which is another for the docs than for the playground.
        const value = (p: string) => computed.getPropertyValue(p).replace(/url\("[^"]*?\/assets\//g, 'url("assets/')
        elements.push({ tag: element.localName, path, style: Object.fromEntries(properties.map((p) => [p, value(p)])) })
        let index = 0
        for (const child of element.children) {
            if (child.localName !== 'style' && child.localName !== 'script') {
                walk(child, `${path} > ${child.localName}[${index++}]`)
            }
        }
    }
    walk(root, root.localName)
    const style = getComputedStyle(area)
    return { width: area.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight), elements }
}

/** In the browser: marks the docs' element at a path in the `n`th example, for the rules that style it. */
function mark({ n, path }: { n: number, path: string }) {
    let element = document.querySelectorAll('ngd-live-example-block')[n]
        ?.querySelector('[data-example] > .ngd-examples > :not(style, script)') ?? undefined
    for (const step of path.split(' > ').slice(1)) {
        const index = Number(/\[(\d+)\]$/.exec(step)?.[1])
        element = [...(element?.children ?? [])].filter((c) => c.localName !== 'style' && c.localName !== 'script')[index]
    }
    (window as { checked?: Element }).checked = element
}

async function pages(): Promise<string[]> {
    const file = option('pages', '')
    const only = option('only', '')
    const list = file
        ? readFileSync(file, 'utf8').split('\n').filter(Boolean)
        : [...(await (await fetch(new URL('sitemap.xml', docs))).text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
            .map(([, url]) => new URL(url).pathname.replace(/^\/[^/]+\//, '').replace(/\/$/, ''))
    return list.filter((path) => path.includes(only))
}

/** The rule that gives the docs' element each property, e.g. `.middle-column nb-card p`; inherited, its ancestor's. */
async function blame(page: Page, cdp: CDPSession, n: number, path: string, properties: string[]) {
    await page.evaluate(mark, { n, path })
    await cdp.send('DOM.getDocument', { depth: -1 })
    const { result } = await cdp.send('Runtime.evaluate', { expression: 'window.checked' })
    if (!result.objectId) {
        return properties.map((property) => ({ property, rule: '(not found)' }))
    }
    const { nodeId } = await cdp.send('DOM.requestNode', { objectId: result.objectId })
    const matched = await cdp.send('CSS.getMatchedStylesForNode', { nodeId })
    const SHORTHANDS = ['border', 'font', 'margin', 'padding', 'background', 'inset', 'gap', 'overflow', 'outline']
    const sets = (name: string, property: string) =>
        name === property || property.startsWith(`${name}-`) || (SHORTHANDS.includes(name) && property.startsWith(name))
    const winner = (rules: typeof matched.matchedCSSRules | undefined, property: string) =>
        (rules ?? [])
            .filter(({ rule }) => rule.origin === 'regular')
            .filter(({ rule }) => rule.style.cssProperties.some((p) => !p.disabled && p.value !== undefined && sets(p.name, property)))
            .map(({ rule }) => rule.selectorList.text)
            .at(-1)
    return properties.map((property) => {
        const own = winner(matched.matchedCSSRules, property)
        const inherited = own ? undefined : matched.inherited?.map((entry) => winner(entry.matchedCSSRules, property)).find(Boolean)
        return { property, rule: own ?? (inherited ? `(inherited) ${inherited}` : '(no rule)') }
    })
}

/** The example in the playground, its column as wide as the docs' example area, and a container as that area is. */
async function inPlayground(launched: Browser, id: string, width: number): Promise<Snapshot | undefined> {
    const page = await launched.newPage({ viewport: { width: Math.round(width) + 300, height: 900 } })
    try {
        await page.goto(new URL(id, playground).href, { waitUntil: 'networkidle' })
        await page.addStyleTag({ content: 'nb-layout-column { container-type: inline-size; }' })
        // The layout's padding follows the window's width, so it takes a few tries.
        for (let attempt = 0; attempt < 4; attempt++) {
            const found = await page.evaluate(snapshot, { inDocs: false, n: 0, properties: [] })
            if (!found || Math.abs(found.width - width) < 0.5) {
                break
            }
            const viewport = page.viewportSize()?.width ?? 0
            await page.setViewportSize({ width: Math.round(viewport + width - found.width), height: 900 })
            await page.waitForTimeout(300)
        }
        return await settled(page, { inDocs: false, n: 0, properties: PROPERTIES })
    } finally {
        await page.close()
    }
}

/**
 * A snapshot once the example has settled: the same twice in a row, and not before a while has passed, as an example
 * may change after a delay, e.g. a list filled in once it runs, or a skeleton that loads its content.
 */
async function settled(page: Page, request: { inDocs: boolean, n: number, properties: string[] }): Promise<Snapshot | undefined> {
    const start = Date.now()
    let last = ''
    for (let attempt = 0; attempt < 30; attempt++) {
        const found = await page.evaluate(snapshot, request)
        const text = JSON.stringify(found)
        if (found?.elements.length && text === last && Date.now() - start >= 2500) {
            return found
        }
        last = text
        await page.waitForTimeout(500)
    }
    return page.evaluate(snapshot, request)
}

interface Difference {
    id: string
    path: string
    property: string
    playground: string
    docs: string
    rule: string
}

const differences: Difference[] = []
const notes: string[] = []
const compared = new Set<string>()
const browser = await chromium.launch()
const queue = await pages()
if (!queue.length) {
    // E.g. a docs server whose sitemap.xml is the app's shell, or none running.
    console.error(`No pages to check: ${option('pages', '') || new URL('sitemap.xml', docs).href} lists none.`)
    process.exit(1)
}

async function check(path: string) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
    // Code that didn't load, which leaves an example as the server rendered it: a page's error, not a style's.
    const failed = new Set<string>()
    page.on('console', (message) => {
        if (message.type() === 'error' && /NG0750|Failed to fetch dynamically imported module/.test(message.text())) {
            failed.add(message.text().split('\n')[0])
        }
    })
    try {
        await page.goto(new URL(path, docs).href, { waitUntil: 'networkidle' })
        const cdp = await page.context().newCDPSession(page)
        await cdp.send('DOM.enable')
        await cdp.send('CSS.enable')
        const blocks = page.locator('ngd-live-example-block')
        for (let n = 0; n < (await blocks.count()); n++) {
            const block = blocks.nth(n)
            const id = (await block.locator('a.action-button').getAttribute('href'))?.replace(/^.*example\//, '') ?? ''
            if (compared.has(id) || !(await block.locator('[data-example]').count())) {
                continue
            }
            compared.add(id)
            // Scrolled to, its code loads and its markup is hydrated.
            await block.scrollIntoViewIfNeeded()
            await page.waitForLoadState('networkidle')
            // A difference is looked at again, from new snapshots a while later, before it counts: a page can still be
            // settling, e.g. an editor that loads its own code once it shows.
            let found: Snapshot | undefined
            let reference: Snapshot | undefined
            for (let attempt = 0; attempt < 3; attempt++) {
                if (attempt) {
                    await page.waitForTimeout(3000)
                }
                found = await settled(page, { inDocs: true, n, properties: PROPERTIES })
                reference = found && (await inPlayground(browser, id, found.width))
                if (!found || !reference || JSON.stringify(found.elements) === JSON.stringify(reference.elements)) {
                    break
                }
            }
            if (!found || !reference) {
                notes.push(`${id} didn't render in the ${found ? 'playground' : 'docs'} (${path})`)
                continue
            }
            if (found.elements.length !== reference.elements.length) {
                notes.push(`${id} has ${found.elements.length} elements in the docs, ${reference.elements.length} in the playground`)
            }
            for (const [index, element] of found.elements.entries()) {
                const other = reference.elements[index]
                if (other?.tag !== element.tag) {
                    break
                }
                const properties = PROPERTIES.filter((p) => element.style[p] !== other.style[p])
                for (const { property, rule } of properties.length ? await blame(page, cdp, n, element.path, properties) : []) {
                    differences.push({ id, path: element.path, property, playground: other.style[property], docs: element.style[property], rule })
                }
            }
        }
    } catch (error) {
        notes.push(`${path}: ${String(error).split('\n')[0]}`)
    } finally {
        await page.close()
    }
    if (failed.size) {
        notes.push(`${path}: code didn't load, so an example there may differ (${[...failed].join('; ')})`)
    }
}

await Promise.all(Array.from({ length: concurrency }, async () => {
    for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
        await check(path)
    }
}))
await browser.close()

const byRule = new Map<string, Difference[]>()
for (const difference of differences) {
    byRule.set(difference.rule, [...(byRule.get(difference.rule) ?? []), difference])
}
for (const [rule, list] of [...byRule].sort((a, b) => b[1].length - a[1].length)) {
    const examples = [...new Set(list.map((d) => d.id))]
    console.log(`\n${rule}\n  in ${examples.length}: ${examples.slice(0, 5).join(', ')}${examples.length > 5 ? ', …' : ''}`)
    for (const d of list.slice(0, 3)) {
        console.log(`  ${d.id} ${d.path.split(' > ').slice(-2).join(' > ')}: ${d.property} ${d.playground} → ${d.docs}`)
    }
}
for (const note of notes) {
    console.log(note)
}
const differing = new Set(differences.map((d) => d.id)).size
console.log(`\n${compared.size} examples compared, ${differing} differ`)
if (!compared.size) {
    console.error('No examples compared: are the docs served as the site is, with their in-page examples?')
}
process.exit(differing || notes.length || !compared.size ? 1 : 0)
