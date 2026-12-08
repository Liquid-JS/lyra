import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

/**
 * Keeps the playground's examples' styles to the examples, as the docs show each one in a page with others: an
 * example styles its own elements, not the page around it, and sizes itself by its own width, not the window's. Checks
 * the examples' style files and their components' inline styles:
 *
 * - `::ng-deep` under `:host`, or before a class of the example's own, e.g. a popover's `nbPopoverClass`;
 * - no rules for the page: `html`, `body`, `:root` or the layout's elements;
 * - no lengths of the window, `vw` and `vh`: the example's container's, `cqw` and `cqh`, which are the window's where
 *   there's no container; except for what the example fixes to the screen;
 * - no `ViewEncapsulation.None`, but in the components listed below, whose rules are their own elements' alone.
 */
const root = resolve(import.meta.dirname, '..')
const examples = join(root, 'packages/playground/src/playground/with-layout')

/** Files that are a page's rather than an example's, and why. */
const PAGES: Record<string, string> = {
    'playground-layout.component.ts': 'the playground\'s layout, around the examples',
    'infinite-list/infinite-news-list.component.scss': 'scrolls the window, so the docs show it in a frame'
}

/** Components whose styles reach their content without encapsulation, and why that's theirs alone. */
const UNENCAPSULATED: Record<string, string> = {
    'markdown/markdown-renderer.component.ts': 'styles the renderer\'s content, under the example\'s own class'
}

const PAGE = /(^|[\s>+~(,])(html|body|:root|nb-layout(-column|-header|-footer)?)(?![\w-])/

const problems: string[] = []

function files(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]
    )
}

/** The style sheets of a file: a style file whole, or a component's inline styles, each with its first line. */
function sheets(file: string, text: string): Array<{ css: string, line: number }> {
    if (!file.endsWith('.ts')) {
        return [{ css: text, line: 1 }]
    }
    const found: Array<{ css: string, line: number }> = []
    const styles = /styles:\s*(\[[\s\S]*?\]|`[\s\S]*?`)/g
    for (let match = styles.exec(text); match; match = styles.exec(text)) {
        for (const literal of match[1].matchAll(/`([\s\S]*?)`/g)) {
            const offset = match.index + match[0].indexOf(literal[0])
            found.push({ css: literal[1], line: text.slice(0, offset).split('\n').length })
        }
    }
    return found
}

/** Each rule's selectors, nested ones joined to their parents', with its declarations and line. */
function rules(css: string): Array<{ selector: string, body: string, line: number }> {
    const clean = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' ')).replace(/\/\/[^\n]*/g, '')
    const out: Array<{ selector: string, body: string, line: number }> = []
    const stack: Array<{ selector: string, body: string, line: number }> = []
    let text = ''
    for (let i = 0; i < clean.length; i++) {
        const c = clean[i]
        if (c === '{') {
            const own = text.trim()
            const parent = stack.at(-1)?.selector ?? ''
            const selector = own.startsWith('@') ? parent : own.split(',').map((part) => {
                const piece = part.trim()
                return piece.includes('&') ? piece.replace(/&/g, parent) : `${parent} ${piece}`.trim()
            }).join(', ')
            stack.push({ selector, body: '', line: clean.slice(0, i).split('\n').length })
            text = ''
        } else if (c === '}') {
            const rule = stack.pop()
            if (rule) {
                rule.body += text
                out.push(rule)
            }
            text = ''
        } else if (c === ';') {
            const rule = stack.at(-1)
            if (rule) {
                rule.body += text + ';'
            }
            text = ''
        } else {
            text += c
        }
    }
    return out
}

for (const file of files(examples).filter((f) => /\.(ts|scss|css)$/.test(f) && !f.endsWith('.spec.ts'))) {
    const name = relative(examples, file)
    if (PAGES[name]) {
        continue
    }
    const text = readFileSync(file, 'utf8')
    const unencapsulated = /ViewEncapsulation\.None/.test(text)
    if (unencapsulated && !UNENCAPSULATED[name]) {
        problems.push(`${name}: ViewEncapsulation.None makes its styles the page's`)
    }
    for (const sheet of sheets(file, text)) {
        for (const rule of rules(sheet.css)) {
            const line = sheet.line + rule.line - 1
            for (const selector of rule.selector.split(',').map((s) => s.trim())) {
                const deep = selector.indexOf('::ng-deep')
                if (deep >= 0 && !selector.slice(0, deep).includes(':host') && !/^::ng-deep\s*\./.test(selector.slice(deep))) {
                    problems.push(`${name}:${line}: ${selector}: ::ng-deep goes under :host, or before the example's own class`)
                }
                const global = deep >= 0 ? selector.slice(deep) : unencapsulated ? selector : ''
                if (PAGE.test(global)) {
                    problems.push(`${name}:${line}: ${selector}: styles the page, not the example`)
                }
            }
            if (/(^|[^\w.-])\d*\.?\d+v(w|h|min|max)\b/.test(rule.body) && !/position:\s*fixed/.test(rule.body)) {
                problems.push(`${name}:${line}: ${rule.selector}: a length of the window; cqw or cqh is the example's`)
            }
        }
    }
}

if (problems.length) {
    console.error(`Examples' styles that reach beyond them:\n${problems.map((p) => `  ${p}`).join('\n')}`)
    process.exit(1)
}
