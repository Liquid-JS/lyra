import { join, normalize } from '@angular-devkit/core'
import { Rule, Tree } from '@angular-devkit/schematics'

import { getProject, getProjectTargetOptions } from '../../util/index.js'
import { Schema } from '../schema.js'

const VIEWPORT = /<meta\s[^>]*name=["']viewport["'][^>]*>/i
const CONTENT = /(content=["'])([^"']*)(["'])/i

/** The page's viewport with `viewport-fit=cover`, which lets a phone's notch and home bar be measured; else `undefined`. */
export function coverViewport(html: string): string | undefined {
    const meta = VIEWPORT.exec(html)?.[0]
    if (!meta) {
        const head = html.search(/<\/head>/i)
        return head < 0 ? undefined : `${html.slice(0, head)}  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n${html.slice(head)}`
    }
    const content = CONTENT.exec(meta)
    if (!content || /viewport-fit\s*=/i.test(content[2] ?? '')) {
        return undefined
    }
    const value = (content[2] ?? '').trim()
    return html.replace(meta, meta.replace(CONTENT, `$1${value ? `${value}, ` : ''}viewport-fit=cover$3`))
}

/**
 * Adds `viewport-fit=cover` to the project's `index.html`, so the page reaches under a phone's notch and home bar, e.g.
 * in an app built with Capacitor, and the layout keeps its header and footer clear of them; a page that sets
 * `viewport-fit` is left as it is.
 */
export function registerViewportFit(options: Schema): Rule {
    return async (tree: Tree) => {
        const project = await getProject(tree, options.project)
        const index = getProjectTargetOptions(project, 'build')['index']
        if (index === false) {
            return
        }
        const input = typeof index === 'string' ? index : (index as { input?: unknown } | undefined)?.input
        const path = typeof input === 'string' ? normalize(input) : join(normalize(project.sourceRoot ?? join(normalize(project.root), 'src')), 'index.html')
        const html = tree.exists(path) ? tree.readText(path) : undefined
        const covered = html === undefined ? undefined : coverViewport(html)
        if (covered !== undefined) {
            tree.overwrite(path, covered)
        }
    }
}
