# Markdown Viewer

## NbMarkdownViewerComponent

Shows markdown, in the theme's text styles:

```html
<nb-markdown-viewer [markdown]="text" />
```

### Example: Showcase

`markdown/markdown-viewer-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'
import { NbMarkdownViewerComponent } from '@liquid-js/lyr-extras/markdown-viewer'

@Component({
    selector: 'nb-markdown-viewer-showcase',
    templateUrl: './markdown-viewer-showcase.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbMarkdownViewerComponent]
})
export class MarkdownViewerShowcaseComponent {
    readonly markdown = [
        '## Getting started',
        '',
        'Install the packages, then import the components you use. Links like https://liquid-js.github.io/lyra/ and',
        '`inline code` take the theme\'s colours.',
        '',
        '> The markdown renders on the server too.[^server]',
        '',
        // With `autoDirection`, a paragraph in Arabic reads right to left.
        'ثبّت الحزم، ثم استورد المكونات التي تستخدمها.',
        '',
        '1. Install',
        '2. Import',
        '3. Use',
        '',
        '- [x] Parse the markdown',
        '- [ ] Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save',
        '',
        '| Option | Default |',
        '| ------ | ------: |',
        '| `markdown` | `\'\'` |',
        '',
        // With `copyCode`, the button copies the command alone.
        '```sh',
        '$ npm install ngx-remark remark remark-gfm',
        'added 64 packages',
        '```',
        '',
        '```ts',
        "import { NbMarkdownViewerComponent } from '@liquid-js/lyr-extras/markdown-viewer';",
        '```',
        '',
        '[^server]: With code highlighted, when the app provides highlight.js.'
    ].join('\n')
}
```

`markdown/markdown-viewer-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>Documentation</nb-card-header>
    <nb-card-body>
        <nb-markdown-viewer [markdown]="markdown"
            autoDirection
            copyCode />
    </nb-card-body>
</nb-card>
```

### Installation

It renders the markdown with Angular's templates through [`ngx-remark`](https://www.npmjs.com/package/ngx-remark),
which parses it with [`remark`](https://remark.js.org), [`remark-gfm`](https://www.npmjs.com/package/remark-gfm) and
[`remark-smartypants`](https://www.npmjs.com/package/remark-smartypants), and highlights code with
[`nxt-highlightjs`](https://www.npmjs.com/package/nxt-highlightjs); install them and import
`NbMarkdownViewerComponent` from `@liquid-js/lyr-extras/markdown-viewer`.

```sh
npm install ngx-remark remark remark-gfm remark-smartypants nxt-highlightjs highlight.js
```

`remark` uses a CommonJS module, `extend`, which Angular's build warns about unless it's in
`allowedCommonJsDependencies` in `angular.json`.

### Usage

The markdown is CommonMark with GitHub's extensions: tables, task lists, strikethrough, autolinks and footnotes. It
renders as the editor's preview shows it, on the server too, so a prerendered page has the text before scripts run.
The text's straight quotes, `--`, `---` and `...` show as typographic quotes, en and em dashes and ellipses, so the
markdown can keep the plain characters that the editor's Format button writes; code shows them as they are.

HTML blocks in the markdown are sanitized by Angular. In a line of text, only formatting elements such as `<kbd>`,
`<sup>` or `<mark>` apply, without their attributes.

Each element is rendered by an Angular template, which a template of your own can replace, e.g. to render links
with the router or code with a highlighter. Import `RemarkModule` from `ngx-remark`, and put the templates in the
viewer, named by the [type of node](https://github.com/syntax-tree/mdast#nodes) they render; `[remarkNode]` renders
the node's content in an element, or `<remark-node [remarkNode]="node" />` in a component:

```html
<nb-markdown-viewer [markdown]="text">
  <a *remarkTemplate="'link'; let node" [routerLink]="node.url" [remarkNode]="node"></a>
</nb-markdown-viewer>
```

### Example: Templates

`markdown/markdown-viewer-templates.component.ts`:

```ts
import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NbAlertComponent, NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbMarkdownViewerComponent } from '@liquid-js/lyr-extras/markdown-viewer'
import { RemarkModule } from 'ngx-remark'

@Component({
    selector: 'nb-markdown-viewer-templates',
    templateUrl: './markdown-viewer-templates.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbAlertComponent,
        NbMarkdownViewerComponent,
        RemarkModule,
        RouterLink
    ]
})
export class MarkdownViewerTemplatesComponent {
    readonly markdown = [
        'The [editor](/markdown/markdown-editor-showcase.component) writes markdown, and',
        '[CommonMark](https://commonmark.org) describes it.',
        '',
        '> Block quotes are alerts here.'
    ].join('\n')

    isExternal(url: string) {
        return /^([a-z]+:)?\/\//i.test(url)
    }
}
```

`markdown/markdown-viewer-templates.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-markdown-viewer [markdown]="markdown">
            <!-- Links in the app use the router, others open in a new tab. -->
            <ng-template remarkTemplate="link"
                let-node>
                @if (isExternal(node.url)) {
                <a [href]="node.url"
                    target="_blank"
                    rel="noopener"
                    [remarkNode]="node"></a>
                } @else {
                <a [routerLink]="node.url"
                    [remarkNode]="node"></a>
                }
            </ng-template>
            <nb-alert *remarkTemplate="'blockquote'; let node"
                status="info">
                <remark-node [remarkNode]="node" />
            </nb-alert>
        </nb-markdown-viewer>
    </nb-card-body>
</nb-card>
```

Text that mixes right-to-left and left-to-right languages, e.g. Arabic or Hebrew quoted in English, reads right
with `autoDirection`, as in the editor: each block of the document, i.e. a paragraph, heading, list, quote, table,
HTML block or the footnotes, takes the direction of its own text, as `dir="auto"` does. Blocks in a quote or a list
share its direction, and code blocks read left to right. Templates of your own render their elements as they are, so
they need `dir="auto"` themselves.

### Copying code

With `copyCode`, each code block has a button beside its code that copies it, as text the reader can paste and
run: a shell block written as a session, with a prompt before each command, copies its commands alone, here
`npm install ngx-remark`:

````markdown
```sh
$ npm install ngx-remark
added 12 packages
```
````

The button shows a check mark for a moment once the code is copied, or a warning that says to select the code and
copy it when the browser doesn't allow copying, e.g. on a page served over HTTP; screen readers announce which. It
follows the page's direction, at the end of the code's first line. A template of your own for `code` blocks replaces
it.

`processor` replaces the parser, e.g. to add remark plugins, whose new types of nodes need templates of their own.
An app with a processor and content styles of its own can use `nb-markdown-renderer` instead, which renders the same
way without loading the default processor's packages or these styles.

### Code highlighting

Code blocks are highlighted in the theme's colours once the app loads highlight.js, with the languages it uses:

```ts
import { provideHighlightOptions } from 'nxt-highlightjs';

provideHighlightOptions({
  coreLibraryLoader: () => import('highlight.js/lib/core').then((m) => m.default),
  languages: {
    typescript: () => import('highlight.js/lib/languages/typescript').then((m) => m.default),
    xml: () => import('highlight.js/lib/languages/xml').then((m) => m.default),
  },
});
```

Code in other languages, or without one, shows as plain text. The server waits for highlight.js, so a prerendered
page has highlighted code. `nb-markdown-editor` highlights its preview and WYSIWYG code the same way.

### Inputs

- `autoDirection`: `boolean` — Gives each block of the document, e.g. a paragraph or a list, the direction of its own text (`dir="auto"`), for text in more than one direction; `false` by default.
- `copyCode`: `boolean` — Gives each code block a button beside it that copies its code; `false` by default. A shell block (`sh`, `shell`, `bash`, `zsh` or `console`) whose first line starts with a prompt, `$ ` or `> `, copies only its commands, without the prompts and the lines of output. For a moment after a click, the button shows a check mark, or a warning when the browser doesn't allow copying, and screen readers announce which. An app that draws code in its own way, e.g. with a directive of its own on the `code`, gives a `codeBlock` template, which keeps the button beside it, where a `code` template replaces the block and its button.
- `markdown`: `string` — The markdown to show.
- `processor`: `NbMarkdownProcessor` — Parses the markdown, `remark().use(remarkGfm).use(remarkSmartypants, { dashes: 'oldschool' })` by default.

### Properties

- `tree`: `Signal<Root>` — The markdown's syntax tree, as its templates render it.

## NbMarkdownRendererComponent

Renders markdown with a processor of the app's, and no styles of its own, for an app that styles its content itself:

```html
<nb-markdown-renderer [markdown]="text" [processor]="processor" />
```

### Example: Renderer

`markdown/markdown-renderer.component.ts`:

```ts
import { Component, ViewEncapsulation } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'
import { NbMarkdownRendererComponent } from '@liquid-js/lyr-extras/markdown-renderer'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'

@Component({
    selector: 'nb-markdown-renderer-example',
    templateUrl: './markdown-renderer.component.html',
    styleUrl: './markdown-renderer.component.scss',
    // The renderer's content is its own elements, which the app's styles reach without view encapsulation.
    encapsulation: ViewEncapsulation.None,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbMarkdownRendererComponent]
})
export class MarkdownRendererComponent {
    // The app's own processor: GitHub's extensions, and the text's characters as they're written.
    readonly processor = remark().use(remarkGfm).freeze()

    readonly markdown = [
        '### Version 2.4',
        '',
        '- Exports keep the colours of the chart',
        '- Faster search in long lists',
        '',
        '### Version 2.3',
        '',
        '| Change | Area |',
        '| ------ | ---- |',
        '| New date range picker | Forms |',
        '| Bigger touch targets | Phone layout |'
    ].join('\n')
}
```

`markdown/markdown-renderer.component.html`:

```html
<nb-card>
    <nb-card-header>What's new</nb-card-header>
    <nb-card-body>
        <nb-markdown-renderer class="release-notes"
            [markdown]="markdown"
            [processor]="processor" />
    </nb-card-body>
</nb-card>
```

`markdown/markdown-renderer.component.scss`:

```scss
// The app's own content styles, built on the theme's variables.
.release-notes .uf-contents {
    h3 {
        margin: 1.5rem 0 0.5rem;
        font-size: var(--text-subtitle-font-size);
        color: var(--text-hint-color);

        &:first-child {
            margin-top: 0;
        }
    }

    ul {
        margin: 0;
        padding-inline-start: 1.25rem;
    }

    table {
        border-collapse: collapse;
    }

    th,
    td {
        padding: 0.25rem 1rem 0.25rem 0;
        text-align: start;
    }
}
```

It renders as `nb-markdown-viewer` does, with the same templates, which templates of the app's replace the same way,
and the same `autoDirection`, footnotes, code highlighting and `copyCode` buttons. Unlike the viewer, it doesn't load `remark` or
`remark-smartypants` for a default processor, nor the editor's content styles: the processor is the app's, and the
content is styled by the app, in the element with class `uf-contents`. With `copyCode`, a code block's `pre` and its
button are in an element with class `nb-markdown-code`, which lays them out side by side and takes a background
of the app's to make them one block.

```sh
npm install ngx-remark nxt-highlightjs highlight.js
```

Import `NbMarkdownRendererComponent` from `@liquid-js/lyr-extras/markdown-renderer`, and give it a processor that
parses markdown, e.g. with `unified` and `remark-parse`, which `ngx-remark` uses too:

```ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';

readonly processor = unified().use(remarkParse).use(remarkGfm).freeze();
```

### Inputs

- `autoDirection`: `boolean` — Gives each block of the document, e.g. a paragraph or a list, the direction of its own text (`dir="auto"`), for text in more than one direction; `false` by default.
- `copyCode`: `boolean` — Gives each code block a button beside it that copies its code; `false` by default. A shell block (`sh`, `shell`, `bash`, `zsh` or `console`) whose first line starts with a prompt, `$ ` or `> `, copies only its commands, without the prompts and the lines of output. For a moment after a click, the button shows a check mark, or a warning when the browser doesn't allow copying, and screen readers announce which. An app that draws code in its own way, e.g. with a directive of its own on the `code`, gives a `codeBlock` template, which keeps the button beside it, where a `code` template replaces the block and its button.
- `markdown`: `string` — The markdown to show.
- `processor`: `NbMarkdownProcessor` — Parses the markdown, with the plugins the app uses.

### Properties

- `tree`: `Signal<Root>` — The markdown's syntax tree, as its templates render it.

This page on the web: https://liquid-js.github.io/lyra/extras/components/markdown-viewer/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
