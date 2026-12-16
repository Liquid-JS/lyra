import{t as y}from"./chunk-BQbACoDO.js";import"./chunk-Bu0JEhSr.js";import"./chunk-BRFrW60p.js";import"./chunk-BXyD5flU.js";import"./chunk-DCwQ_ic0.js";import"./chunk-BfwimZkc.js";import"./chunk-BUH2HNAb.js";import"./chunk-wAaTqb-c.js";import"./chunk-BY_Q7kEd.js";import"./chunk-BM1Ek6I1.js";import"./chunk-B4VZzHbE.js";import{a as _e}from"./chunk-QJaaUgne.js";import"./chunk-r1raC0UU.js";import"./chunk-CfsDYP1G.js";import{o as re,t as G}from"./chunk-B2iAfbEn.js";import"./chunk-C5kZ43AA.js";import"./chunk-nLjI9ei9.js";import"./chunk-BACtSvo8.js";import"./chunk-C588jLVt.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import"./chunk-DiMRRFHZ.js";import"./chunk-BQN215Ns.js";import{Di as SS,Na as iC,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-KN54QSWY.js";import"./chunk-DO15ViL-.js";import"./chunk-BwDOA3gI.js";import"./chunk-Bn-f-Fho.js";import"./chunk-Cl26Ktk2.js";var C={type:`tabs`,name:`Markdown Viewer`,slag:`components_markdown-viewer`,description:`## NbMarkdownViewerComponent

Shows markdown, in the theme's text styles:`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var v=[{kind:`component`,name:`NbMarkdownViewerComponent`,selector:`nb-markdown-viewer`,module:`@liquid-js/lyr-extras/markdown-viewer`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`markdown/markdown-viewer-showcase.component`,files:[`markdown/markdown-viewer-showcase.component.ts`,`markdown/markdown-viewer-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Templates`,id:`markdown/markdown-viewer-templates.component`,files:[`markdown/markdown-viewer-templates.component.ts`,`markdown/markdown-viewer-templates.component.html`]}}],props:[{name:`autoDirection`,inherited:`NbMarkdownRendering.autoDirection`,shortDescription:'Gives each block of the document, e.g. a paragraph or a list, the direction of its own text (`dir="auto"`), for\ntext in more than one direction; `false` by default.',kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`copyCode`,inherited:`NbMarkdownRendering.copyCode`,shortDescription:"Gives each code block a button beside it that copies its code; `false` by default. A shell block (`sh`, `shell`,\n`bash`, `zsh` or `console`) whose first line starts with a prompt, `$ ` or `> `, copies only its commands, without\nthe prompts and the lines of output. For a moment after a click, the button shows a check mark, or a warning\nwhen the browser doesn't allow copying, and screen readers announce which. An app that draws code in its own\nway, e.g. with a directive of its own on the `code`, gives a `codeBlock` template, which keeps the button beside\nit, where a `code` template replaces the block and its button.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`markdown`,isDocsPrivate:!1,inherited:`NbMarkdownRendering.markdown`,shortDescription:`The markdown to show.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``,sample:`## Release notes

- **Faster** start-up
- A _dark_ theme
- Fixes for \`nb-select\`, see [the changelog](https://example.com)

\`\`\`sh
$ npm update
\`\`\``},{name:`processor`,shortDescription:"Parses the markdown, `remark().use(remarkGfm).use(remarkSmartypants, { dashes: 'oldschool' })` by default.",kind:`input`,type:`NbMarkdownProcessor`,isStatic:!1,required:null},{name:`tree`,inherited:`NbMarkdownRendering.tree`,shortDescription:`The markdown's syntax tree, as its templates render it.`,kind:`property`,type:`Signal<Root>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,inherited:`NbMarkdownRendering.constructor`,shortDescription:``,description:``,type:[`NbMarkdownViewerComponent`],isStatic:!1,params:[]}],slag:`nbmarkdownviewercomponent`,overview:[{type:`text`,content:[{source:`## NbMarkdownViewerComponent

Shows markdown, in the theme's text styles:`,title:`NbMarkdownViewerComponent`,fragment:`nbmarkdownviewercomponent`}]},{type:`text`,content:[{source:'```html\n<nb-markdown-viewer [markdown]="text" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`markdown/markdown-viewer-showcase.component`,files:[`markdown/markdown-viewer-showcase.component.ts`,`markdown/markdown-viewer-showcase.component.html`]}},{type:`text`,content:[{source:"### Installation\n\nIt renders the markdown with Angular's templates through [`ngx-remark`](https://www.npmjs.com/package/ngx-remark),\nwhich parses it with [`remark`](https://remark.js.org), [`remark-gfm`](https://www.npmjs.com/package/remark-gfm) and\n[`remark-smartypants`](https://www.npmjs.com/package/remark-smartypants), and highlights code with\n[`nxt-highlightjs`](https://www.npmjs.com/package/nxt-highlightjs); install them and import\n`NbMarkdownViewerComponent` from `@liquid-js/lyr-extras/markdown-viewer`.\n\n```sh\nnpm install ngx-remark remark remark-gfm remark-smartypants nxt-highlightjs highlight.js\n```\n\n`remark` uses a CommonJS module, `extend`, which Angular's build warns about unless it's in\n`allowedCommonJsDependencies` in `angular.json`.\n\n### Usage\n\nThe markdown is CommonMark with GitHub's extensions: tables, task lists, strikethrough, autolinks and footnotes. It\nrenders as the editor's preview shows it, on the server too, so a prerendered page has the text before scripts run.\nThe text's straight quotes, `--`, `---` and `...` show as typographic quotes, en and em dashes and ellipses, so the\nmarkdown can keep the plain characters that the editor's Format button writes; code shows them as they are.\n\nHTML blocks in the markdown are sanitized by Angular. In a line of text, only formatting elements such as `<kbd>`,\n`<sup>` or `<mark>` apply, without their attributes.\n\nEach element is rendered by an Angular template, which a template of your own can replace, e.g. to render links\nwith the router or code with a highlighter. Import `RemarkModule` from `ngx-remark`, and put the templates in the\nviewer, named by the [type of node](https://github.com/syntax-tree/mdast#nodes) they render; `[remarkNode]` renders\nthe node's content in an element, or `<remark-node [remarkNode]=\"node\" />` in a component:\n\n```html\n<nb-markdown-viewer [markdown]=\"text\">\n  <a *remarkTemplate=\"'link'; let node\" [routerLink]=\"node.url\" [remarkNode]=\"node\"></a>\n</nb-markdown-viewer>\n```",title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Templates`,id:`markdown/markdown-viewer-templates.component`,files:[`markdown/markdown-viewer-templates.component.ts`,`markdown/markdown-viewer-templates.component.html`]}},{type:`text`,content:[{source:`Text that mixes right-to-left and left-to-right languages, e.g. Arabic or Hebrew quoted in English, reads right
with \`autoDirection\`, as in the editor: each block of the document, i.e. a paragraph, heading, list, quote, table,
HTML block or the footnotes, takes the direction of its own text, as \`dir="auto"\` does. Blocks in a quote or a list
share its direction, and code blocks read left to right. Templates of your own render their elements as they are, so
they need \`dir="auto"\` themselves.

### Copying code

With \`copyCode\`, each code block has a button beside its code that copies it, as text the reader can paste and
run: a shell block written as a session, with a prompt before each command, copies its commands alone, here
\`npm install ngx-remark\`:

\`\`\`\`markdown
\`\`\`sh
$ npm install ngx-remark
added 12 packages
\`\`\`
\`\`\`\`

The button shows a check mark for a moment once the code is copied, or a warning that says to select the code and
copy it when the browser doesn't allow copying, e.g. on a page served over HTTP; screen readers announce which. It
follows the page's direction, at the end of the code's first line. A template of your own for \`code\` blocks replaces
it.

\`processor\` replaces the parser, e.g. to add remark plugins, whose new types of nodes need templates of their own.
An app with a processor and content styles of its own can use \`nb-markdown-renderer\` instead, which renders the same
way without loading the default processor's packages or these styles.

### Code highlighting

Code blocks are highlighted in the theme's colours once the app loads highlight.js, with the languages it uses:

\`\`\`ts
import { provideHighlightOptions } from 'nxt-highlightjs';

provideHighlightOptions({
  coreLibraryLoader: () => import('highlight.js/lib/core').then((m) => m.default),
  languages: {
    typescript: () => import('highlight.js/lib/languages/typescript').then((m) => m.default),
    xml: () => import('highlight.js/lib/languages/xml').then((m) => m.default),
  },
});
\`\`\`

Code in other languages, or without one, shows as plain text. The server waits for highlight.js, so a prerendered
page has highlighted code. \`nb-markdown-editor\` highlights its preview and WYSIWYG code the same way.`,title:`Text that`,fragment:`text-that`}]}]},{kind:`component`,name:`NbMarkdownRendererComponent`,selector:`nb-markdown-renderer`,module:`@liquid-js/lyr-extras/markdown-renderer`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Renderer`,id:`markdown/markdown-renderer.component`,files:[`markdown/markdown-renderer.component.ts`,`markdown/markdown-renderer.component.html`,`markdown/markdown-renderer.component.scss`]}}],props:[{name:`autoDirection`,inherited:`NbMarkdownRendering.autoDirection`,shortDescription:'Gives each block of the document, e.g. a paragraph or a list, the direction of its own text (`dir="auto"`), for\ntext in more than one direction; `false` by default.',kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`copyCode`,inherited:`NbMarkdownRendering.copyCode`,shortDescription:"Gives each code block a button beside it that copies its code; `false` by default. A shell block (`sh`, `shell`,\n`bash`, `zsh` or `console`) whose first line starts with a prompt, `$ ` or `> `, copies only its commands, without\nthe prompts and the lines of output. For a moment after a click, the button shows a check mark, or a warning\nwhen the browser doesn't allow copying, and screen readers announce which. An app that draws code in its own\nway, e.g. with a directive of its own on the `code`, gives a `codeBlock` template, which keeps the button beside\nit, where a `code` template replaces the block and its button.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`markdown`,isDocsPrivate:!1,inherited:`NbMarkdownRendering.markdown`,shortDescription:`The markdown to show.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``,sample:`## Release notes

- **Faster** start-up
- A _dark_ theme
- Fixes for \`nb-select\`, see [the changelog](https://example.com)

\`\`\`sh
$ npm update
\`\`\``},{name:`processor`,shortDescription:`Parses the markdown, with the plugins the app uses.`,kind:`input`,type:`NbMarkdownProcessor`,isStatic:!1,required:!0},{name:`tree`,inherited:`NbMarkdownRendering.tree`,shortDescription:`The markdown's syntax tree, as its templates render it.`,kind:`property`,type:`Signal<Root>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbMarkdownRendererComponent`],isStatic:!1,params:[]}],slag:`nbmarkdownrenderercomponent`,overview:[{type:`text`,content:[{source:`## NbMarkdownRendererComponent

Renders markdown with a processor of the app's, and no styles of its own, for an app that styles its content itself:`,title:`NbMarkdownRendererComponent`,fragment:`nbmarkdownrenderercomponent`}]},{type:`text`,content:[{source:'```html\n<nb-markdown-renderer [markdown]="text" [processor]="processor" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Renderer`,id:`markdown/markdown-renderer.component`,files:[`markdown/markdown-renderer.component.ts`,`markdown/markdown-renderer.component.html`,`markdown/markdown-renderer.component.scss`]}},{type:`text`,content:[{source:"It renders as `nb-markdown-viewer` does, with the same templates, which templates of the app's replace the same way,\nand the same `autoDirection`, footnotes, code highlighting and `copyCode` buttons. Unlike the viewer, it doesn't load `remark` or\n`remark-smartypants` for a default processor, nor the editor's content styles: the processor is the app's, and the\ncontent is styled by the app, in the element with class `uf-contents`. With `copyCode`, a code block's `pre` and its\nbutton are in an element with class `nb-markdown-code`, which lays them out side by side and takes a background\nof the app's to make them one block.\n\n```sh\nnpm install ngx-remark nxt-highlightjs highlight.js\n```\n\nImport `NbMarkdownRendererComponent` from `@liquid-js/lyr-extras/markdown-renderer`, and give it a processor that\nparses markdown, e.g. with `unified` and `remark-parse`, which `ngx-remark` uses too:\n\n```ts\nimport { unified } from 'unified';\nimport remarkParse from 'remark-parse';\nimport remarkGfm from 'remark-gfm';\n\nreadonly processor = unified().use(remarkParse).use(remarkGfm).freeze();\n```",title:`It renders`,fragment:`it-renders`}]}]}];var N={"markdown/markdown-viewer-showcase.component.ts":`import { Component } from '@angular/core'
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
        '\`inline code\` take the theme\\'s colours.',
        '',
        '> The markdown renders on the server too.[^server]',
        '',
        // With \`autoDirection\`, a paragraph in Arabic reads right to left.
        '\u062B\u0628\u0651\u062A \u0627\u0644\u062D\u0632\u0645\u060C \u062B\u0645 \u0627\u0633\u062A\u0648\u0631\u062F \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627.',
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
        '| \`markdown\` | \`\\'\\'\` |',
        '',
        // With \`copyCode\`, the button copies the command alone.
        '\`\`\`sh',
        '$ npm install ngx-remark remark remark-gfm',
        'added 64 packages',
        '\`\`\`',
        '',
        '\`\`\`ts',
        "import { NbMarkdownViewerComponent } from '@liquid-js/lyr-extras/markdown-viewer';",
        '\`\`\`',
        '',
        '[^server]: With code highlighted, when the app provides highlight.js.'
    ].join('\\n')
}
`,"markdown/markdown-viewer-showcase.component.html":`<nb-card>
    <nb-card-header>Documentation</nb-card-header>
    <nb-card-body>
        <nb-markdown-viewer [markdown]="markdown"
            autoDirection
            copyCode />
    </nb-card-body>
</nb-card>
`,"markdown/markdown-viewer-templates.component.ts":`import { Component } from '@angular/core'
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
    ].join('\\n')

    isExternal(url: string) {
        return /^([a-z]+:)?\\/\\//i.test(url)
    }
}
`,"markdown/markdown-viewer-templates.component.html":`<nb-card>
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
`,"markdown/markdown-renderer.component.ts":`import { Component, ViewEncapsulation } from '@angular/core'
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
    ].join('\\n')
}
`,"markdown/markdown-renderer.component.html":`<nb-card>
    <nb-card-header>What's new</nb-card-header>
    <nb-card-body>
        <nb-markdown-renderer class="release-notes"
            [markdown]="markdown"
            [processor]="processor" />
    </nb-card-body>
</nb-card>
`,"markdown/markdown-renderer.component.scss":`// The app's own content styles, built on the theme's variables.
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
`};function j(t,o){if(t&1&&bv(0,`ngd-markdown-examples`,3),t&2){let e=SS(),n=e.$implicit,M=e.host;wv(`id`,n)(`host`,M)}}function D(t,o){if(t&1&&hS(0,j,1,2,`ngd-markdown-examples`,3),t&2){let n=o.$implicit;mS(n.split(`/`)[0]===`markdown`?0:-1)}}var i=class t{constructor(){this.frame=C;this.components=v;this.tab=kt()}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-extras-components-markdown-viewer-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(N)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,n){e&1&&(av(0,D,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G,y],encapsulation:2})}};export{i as default};