import type { Formatter } from 'remark-hugo-lint'

/** The formatter, loaded the first time it's used. */
let formatter: Promise<Formatter> | undefined

/**
 * Formats markdown, CommonMark with GitHub's extensions, in one style, as `nb-markdown-editor`'s Format button does:
 * [`remark-hugo-lint`](https://www.npmjs.com/package/remark-hugo-lint)'s, which its VS Code extension writes too.
 * Prose is written in plain characters, quotes, dashes and ellipses as `'`, `"`, `--`, `---` and
 * `...`, leaving how they look to the renderer; code stays as it is. YAML front matter is written with one line per
 * value, unless it has comments, and Hugo-style shortcodes such as `{{< ref "page" >}}` keep working. It loads
 * `remark-hugo-lint` when first called.
 *
 * ```ts
 * import { nbFormatMarkdown } from '@liquid-js/lyr-extras/markdown-editor';
 *
 * const formatted = await nbFormatMarkdown('* one\n* two\n\n__it’s bold__');
 * // "-   one\n-   two\n\n**it's bold**\n"
 * ```
 */
export async function nbFormatMarkdown(markdown: string): Promise<string> {
    formatter ??= import('remark-hugo-lint').then(
        ({ Formatter }) => new Formatter({ inlineMode: true, markdownAttributes: ['title', 'alt', 'caption'] }),
        (error: unknown) => {
            // Loaded again next time, e.g. once the network is back
            formatter = undefined
            throw error
        }
    )
    return (await formatter).format(markdown)
}
