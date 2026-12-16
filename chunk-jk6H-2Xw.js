import{t as y}from"./chunk-W3ZbzGXG.js";import"./chunk-DpfXJ6m0.js";import"./chunk-uS6h83eN.js";import"./chunk-DtEBUurT.js";import"./chunk-xEVIzrZx.js";import"./chunk-DjxTZ4gY.js";import"./chunk-BT-GZPaP.js";import"./chunk-CV0hd5eV.js";import"./chunk-O4S7F3lj.js";import"./chunk-sfcdoXh2.js";import"./chunk-BZedsnp8.js";import{a as _e}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-5z5W_KWi.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Na as iC,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-CUwaTe3B.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";var C={type:`tabs`,name:`Markdown Editor`,slag:`components_markdown-editor`,description:`## NbMarkdownEditorComponent

A markdown editor, with a toolbar, a preview and a WYSIWYG mode:`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var v=[{kind:`component`,name:`NbMarkdownEditorComponent`,selector:`nb-markdown-editor`,module:`@liquid-js/lyr-extras/markdown-editor`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`markdown/markdown-editor-showcase.component`,files:[`markdown/markdown-editor-showcase.component.ts`,`markdown/markdown-editor-showcase.component.html`]}},{type:`stacked-example`,content:{name:`States`,id:`markdown/markdown-editor-status.component`,files:[`markdown/markdown-editor-status.component.ts`,`markdown/markdown-editor-status.component.html`,`markdown/markdown-editor-status.component.scss`]}}],props:[{name:`aria-label`,shortDescription:"Names the text area when there's no `aria-labelledby`.",kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`aria-labelledby`,shortDescription:"The id of the element that names the text area, e.g. a `label`.",kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabelledBy`},{name:`autoDirection`,shortDescription:'Gives each paragraph, heading, list, quote and table the direction of its own text (`dir="auto"`), for text in\nmore than one direction; `false` by default.',kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`disabled`,shortDescription:`Disables the field, as a form control that is disabled does.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`editor`,shortDescription:`The editor, once it's loaded.`,kind:`property`,type:`WritableSignal<Editor | undefined>`,isStatic:!1,required:null},{name:`height`,shortDescription:"The editor's height with the toolbar, e.g. `300px` (default) or `auto`, which grows with the text.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:`300px`},{name:`hideModeSwitch`,shortDescription:`Hides the Markdown and WYSIWYG tabs.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`minHeight`,shortDescription:"`200px` by default.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:`200px`},{name:`mode`,shortDescription:"`markdown` (default) or `wysiwyg`, and the mode the user picks.",kind:`input`,type:`EditorType`,isStatic:!1,required:null,control:{kind:`select`,options:[`markdown`,`wysiwyg`]},default:`markdown`},{name:`modeChange`,shortDescription:"Emits when `mode` changes.",kind:`output`,type:`EditorType`,isStatic:!1,required:null,control:{kind:`select`,options:[`markdown`,`wysiwyg`]},default:`markdown`},{name:`options`,shortDescription:"Options of `@liquid-js/underflow`'s editor, e.g. plugins.",kind:`input`,type:`NbMarkdownEditorOptions`,isStatic:!1,required:null},{name:`placeholder`,shortDescription:`The editor's placeholder, shown while there's no text.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``},{name:`previewStyle`,shortDescription:"The preview in a `tab` (default), or `vertical`, next to the markdown; on a phone, always in a tab.",kind:`input`,type:`PreviewStyle`,isStatic:!1,required:null,control:{kind:`select`,options:[`tab`,`vertical`]},default:`tab`},{name:`readonly`,shortDescription:`Lets the user read the text, but not change it.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`shape`,shortDescription:`The shape in use: the input's, the app's default, or 'rectangle'.`,kind:`property`,type:`WritableSignal<NbComponentShape>`,isStatic:!1,required:null},{name:`shape`,shortDescription:"Field shape: `rectangle` (default), `semi-round` or `round`, only as round as a textarea gets.",kind:`input`,type:`NbComponentShape | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`rectangle`,`semi-round`,`round`]},property:`shapeInput`},{name:`status`,shortDescription:"Field status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`},{name:`toolbarItems`,shortDescription:"Groups of toolbar items, e.g. `[['heading', 'bold', 'italic'], ['link']]`.",kind:`input`,type:`NbMarkdownEditorToolbar`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbMarkdownEditorComponent`],isStatic:!1,params:[]},{name:`focus`,isDocsPrivate:!1,shortDescription:`Moves focus to the text.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`registerOnChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`(value: string) => void`,shortDescription:``,description:``}]},{name:`registerOnTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`setDisabledState`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`disabled`,type:`boolean`,shortDescription:``,description:``}]},{name:`writeValue`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`value`,type:`string | null`,shortDescription:``,description:``}]}],slag:`nbmarkdowneditorcomponent`,overview:[{type:`text`,content:[{source:`## NbMarkdownEditorComponent

A markdown editor, with a toolbar, a preview and a WYSIWYG mode:`,title:`NbMarkdownEditorComponent`,fragment:`nbmarkdowneditorcomponent`}]},{type:`text`,content:[{source:'```html\n<nb-markdown-editor [formControl]="text" aria-label="Description" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`markdown/markdown-editor-showcase.component`,files:[`markdown/markdown-editor-showcase.component.ts`,`markdown/markdown-editor-showcase.component.html`]}},{type:`text`,content:[{source:"### Installation\n\nInstall [`@liquid-js/underflow`](https://www.npmjs.com/package/@liquid-js/underflow), which is the editor, with the\nProseMirror and DOMPurify packages it uses, and import `NbMarkdownEditorComponent` from\n`@liquid-js/lyr-extras/markdown-editor`:\n\n```bash\nnpm install @liquid-js/underflow prosemirror-commands prosemirror-history prosemirror-inputrules \\\n  prosemirror-keymap prosemirror-model prosemirror-state prosemirror-transform prosemirror-view dompurify\n```\n\nThe Format button formats with [`remark`](https://remark.js.org), which it loads when it's first used, with\n`remark-gfm` and `remark-frontmatter`:\n\n```bash\nnpm install remark remark-gfm remark-frontmatter\n```\n\nThe editor loads when the first one shows; its styles come with the component. It highlights code with the\nhighlight.js that [`nxt-highlightjs`](https://www.npmjs.com/package/nxt-highlightjs) loads, when the app sets it up\nas in `nb-markdown-viewer`, so install them too:\n\n```bash\nnpm install nxt-highlightjs highlight.js\n```\n\n### Usage\n\nIt's a form control whose value is the markdown, CommonMark with GitHub's extensions, e.g. tables and task lists.\nIts frame has the colours of a field and its `status`, and the text the theme's styles:",title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`States`,id:`markdown/markdown-editor-status.component`,files:[`markdown/markdown-editor-status.component.ts`,`markdown/markdown-editor-status.component.html`,`markdown/markdown-editor-status.component.scss`]}},{type:`text`,content:[{source:"The preview shows the text's straight quotes, `--`, `---` and `...` as typographic quotes, en and em dashes and\nellipses, as `nb-markdown-viewer` does, while the markdown and the WYSIWYG mode keep them as written.\n\nIn the markdown mode the preview is a tab, or next to the markdown with `previewStyle=\"vertical\"` but on a phone,\nwhere both would be too narrow; the WYSIWYG mode edits the formatted text, and `mode` is the one that shows. The\ntoolbar wraps onto more lines when it doesn't fit, or on a phone is a row that scrolls sideways, so all of its\nbuttons can be reached with Tab; `toolbarItems` picks them.\n\nThe Format button, and Shift+Alt+F in the text, writes the markdown in one style with `nbFormatMarkdown`, which\nalso writes typographic quotes, dashes and ellipses as plain characters; Undo brings the text back. It's `format` in\n`toolbarItems`.\n\nIn the text, Tab indents list items and moves between table cells, so Escape and then Tab or Shift+Tab moves focus\nout of it, as in code editors. Name the text with `aria-label`, `aria-labelledby` for a `label`, or an `nbLabel` with\n`nbValidation`, which also gives it the field's status and errors, as it does an input.\n\nWith `readonly` the text can be read, selected and copied, but not changed, as in a read-only field: the toolbar\nand the mode switch are disabled, while the Write and Preview tabs still switch. Disabled, the editor is read-only\ntoo, in the colours of a disabled field, and Tab skips it.\n\nText that mixes right-to-left and left-to-right languages, e.g. Arabic or Hebrew quoted in English, reads right\nwith `autoDirection`: each paragraph, heading, list, quote and table takes the direction of its own text, as\n`dir=\"auto\"` does, in the preview and the WYSIWYG mode, and so does each line of the markdown. Code blocks read left\nto right. The markdown itself doesn't change.\n\n`options` takes the [editor's other options](https://liquid-js.github.io/underflow/docs/), e.g. plugins, widgets\nor `hooks.addImageBlobHook` to upload pasted images, and `editor()` is the editor, for its methods. It's made again\nwhen the options, the toolbar, the texts or `autoDirection` change, keeping the markdown.",title:`The preview`,fragment:`the-preview`}]}]}];var D={"markdown/markdown-editor-showcase.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbMarkdownEditorComponent } from '@liquid-js/lyr-extras/markdown-editor'

@Component({
    selector: 'nb-markdown-editor-showcase',
    templateUrl: './markdown-editor-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbMarkdownEditorComponent, ReactiveFormsModule]
})
export class MarkdownEditorShowcaseComponent {
    readonly notes = new FormControl(
        [
            '# Release notes',
            '',
            'The editor writes **CommonMark** with GitHub\\'s extensions:',
            '',
            // With \`autoDirection\`, a paragraph in Arabic reads right to left.
            '\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0625\u0635\u062F\u0627\u0631 \u0628\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u062A\u064F\u0642\u0631\u0623 \u0645\u0646 \u0627\u0644\u064A\u0645\u064A\u0646 \u0625\u0644\u0649 \u0627\u0644\u064A\u0633\u0627\u0631.',
            '',
            '- [x] Tables and task lists',
            '- [ ] A WYSIWYG mode, in the tab at the bottom',
            '',
            '| Package | Entry point |',
            '| --- | --- |',
            '| \`@liquid-js/lyr-extras\` | \`/markdown\` |'
        ].join('\\n')
    )
}
`,"markdown/markdown-editor-showcase.component.html":`<nb-card>
    <nb-card-body>
        <nb-markdown-editor [formControl]="notes"
            previewStyle="vertical"
            height="360px"
            autoDirection
            aria-label="Release notes" />
    </nb-card-body>
</nb-card>
`,"markdown/markdown-editor-status.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbLabelComponent
} from '@liquid-js/lyr-core'
import { NbMarkdownEditorComponent } from '@liquid-js/lyr-extras/markdown-editor'

@Component({
    selector: 'nb-markdown-editor-status',
    templateUrl: './markdown-editor-status.component.html',
    styleUrls: ['./markdown-editor-status.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbMarkdownEditorComponent, ReactiveFormsModule, NbValidationDirective, NbValidationErrorsComponent, NbLabelComponent]
})
export class MarkdownEditorStatusComponent {
    readonly description = new FormControl('', Validators.required)
    readonly notes = new FormControl('A *read-only* editor: the text can be selected and copied.\\n\\n- [x] Released')
    readonly comment = new FormControl({ value: 'A *disabled* editor.', disabled: true })
}
`,"markdown/markdown-editor-status.component.html":`<nb-card>
    <nb-card-body>
        <label nbLabel
            [for]="descriptionValidation">Description</label>
        <nb-markdown-editor [formControl]="description"
            nbValidation
            #descriptionValidation="nbValidation"
            height="auto"
            placeholder="Describe the change" />
        <nb-validation-errors [for]="descriptionValidation" />

        <label id="notes-label"
            class="label">Release notes</label>
        <nb-markdown-editor [formControl]="notes"
            readonly
            height="auto"
            aria-labelledby="notes-label" />

        <label id="comment-label"
            class="label">Comment</label>
        <nb-markdown-editor [formControl]="comment"
            mode="wysiwyg"
            height="auto"
            aria-labelledby="comment-label" />
    </nb-card-body>
</nb-card>
`,"markdown/markdown-editor-status.component.scss":`.label {
    display: block;
    margin-bottom: 0.5rem;
}

nb-validation-errors + .label,
nb-markdown-editor + .label {
    margin-top: 1.5rem;
}
`};function N(o,n){if(o&1&&bv(0,`ngd-markdown-examples`,3),o&2){let e=SS(),t=e.$implicit,S=e.host;wv(`id`,t)(`host`,S)}}function E(o,n){if(o&1&&hS(0,N,1,2,`ngd-markdown-examples`,3),o&2){let t=n.$implicit;mS(t.split(`/`)[0]===`markdown`?0:-1)}}var s=class o{constructor(){this.frame=C;this.components=v;this.tab=kt()}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=Y_({type:o,selectors:[[`ngd-extras-components-markdown-editor-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(D)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(av(0,E,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,y],encapsulation:2})}};export{s as default};