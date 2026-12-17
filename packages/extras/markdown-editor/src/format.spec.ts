import { nbFormatMarkdown } from '@liquid-js/lyr-extras/markdown-editor'

describe('nbFormatMarkdown', () => {
    it('should write markdown in one style', async () => {
        expect(await nbFormatMarkdown('Title\n=====\n\n* one\n* two\n\n__bold__ *italic*\n\n|a|b|\n|-|-|\n|1|22|')).toBe(
            '# Title\n\n-   one\n-   two\n\n**bold** _italic_\n\n| a | b  |\n| - | -- |\n| 1 | 22 |\n'
        )
    })

    it('should write prose in plain characters, and leave code as it is', async () => {
        expect(
            await nbFormatMarkdown(
                '# It’s “quoted” — dashed – ranged…\n\n[a “link”](https://example.com "A ‘title’") ![it’s](a.png) `it’s…`\n\n```ts\nconst a = \'“x” – y…\';\n```'
            )
        ).toBe(
            '# It\'s "quoted" --- dashed -- ranged...\n\n[a "link"](https://example.com "A \'title\'") ![it\'s](a.png) `it’s…`\n\n```ts\nconst a = \'“x” – y…\';\n```\n'
        )
    })

    it('should write front matter with one line per value, and leave front matter with comments as it is', async () => {
        expect(await nbFormatMarkdown('---\ntitle: “Quoted” – here\ntags:\n  - a\n---\n\n* one')).toBe(
            '---\ntitle: \'"Quoted" -- here\'\ntags: [a]\n---\n\n-   one\n'
        )
        expect(await nbFormatMarkdown('---\n# Draft\ntitle: “Quoted”\n---\n\n* one')).toBe(
            '---\n# Draft\ntitle: “Quoted”\n---\n\n-   one\n'
        )
    })

    it('should keep Hugo-style shortcodes working, also as links', async () => {
        expect(await nbFormatMarkdown('See [the guide]({{< ref "guide.md" >}}) and {{< figure src="a.png" title="A *b*" >}}.')).toBe(
            'See [the guide]({{< ref "guide.md" >}}) and {{< figure src="a.png" title="A _b_" >}}.\n'
        )
    })
})
