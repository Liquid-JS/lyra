# Markdown Editor

## NbMarkdownEditorComponent

A markdown editor, with a toolbar, a preview and a WYSIWYG mode:

```html
<nb-markdown-editor [formControl]="text" aria-label="Description" />
```

### Example: Showcase

`markdown/markdown-editor-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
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
            'The editor writes **CommonMark** with GitHub\'s extensions:',
            '',
            // With `autoDirection`, a paragraph in Arabic reads right to left.
            'ملاحظات الإصدار باللغة العربية تُقرأ من اليمين إلى اليسار.',
            '',
            '- [x] Tables and task lists',
            '- [ ] A WYSIWYG mode, in the tab at the bottom',
            '',
            '| Package | Entry point |',
            '| --- | --- |',
            '| `@liquid-js/lyr-extras` | `/markdown` |'
        ].join('\n')
    )
}
```

`markdown/markdown-editor-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-markdown-editor [formControl]="notes"
            previewStyle="vertical"
            height="360px"
            autoDirection
            aria-label="Release notes" />
    </nb-card-body>
</nb-card>
```

### Installation

Install [`@liquid-js/underflow`](https://www.npmjs.com/package/@liquid-js/underflow), which is the editor, with the
ProseMirror and DOMPurify packages it uses, and import `NbMarkdownEditorComponent` from
`@liquid-js/lyr-extras/markdown-editor`:

```bash
npm install @liquid-js/underflow prosemirror-commands prosemirror-history prosemirror-inputrules \
  prosemirror-keymap prosemirror-model prosemirror-state prosemirror-transform prosemirror-view dompurify
```

The Format button formats with [`remark-hugo-lint`](https://www.npmjs.com/package/remark-hugo-lint), which it
loads when it's first used:

```bash
npm install remark-hugo-lint
```

The editor loads when the first one shows; its styles come with the component. It highlights code with the
highlight.js that [`nxt-highlightjs`](https://www.npmjs.com/package/nxt-highlightjs) loads, when the app sets it up
as in `nb-markdown-viewer`, so install them too:

```bash
npm install nxt-highlightjs highlight.js
```

### Usage

It's a form control whose value is the markdown, CommonMark with GitHub's extensions, e.g. tables and task lists.
Its frame has the colours of a field and its `status`, and the text the theme's styles:

### Example: States

`markdown/markdown-editor-status.component.ts`:

```ts
import { Component } from '@angular/core'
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
    readonly notes = new FormControl('A *read-only* editor: the text can be selected and copied.\n\n- [x] Released')
    readonly comment = new FormControl({ value: 'A *disabled* editor.', disabled: true })
}
```

`markdown/markdown-editor-status.component.html`:

```html
<nb-card>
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
```

`markdown/markdown-editor-status.component.scss`:

```scss
.label {
    display: block;
    margin-bottom: 0.5rem;
}

nb-validation-errors + .label,
nb-markdown-editor + .label {
    margin-top: 1.5rem;
}
```

The preview shows the text's straight quotes, `--`, `---` and `...` as typographic quotes, en and em dashes and
ellipses, as `nb-markdown-viewer` does, while the markdown and the WYSIWYG mode keep them as written.

In the markdown mode the preview is a tab, or next to the markdown with `previewStyle="vertical"` but on a phone,
where both would be too narrow; the WYSIWYG mode edits the formatted text, and `mode` is the one that shows. The
toolbar wraps onto more lines when it doesn't fit, or on a phone is a row that scrolls sideways, so all of its
buttons can be reached with Tab; `toolbarItems` picks them.

The Format button, and Shift+Alt+F in the text, writes the markdown in one style with `nbFormatMarkdown`, which
also writes typographic quotes, dashes and ellipses as plain characters; Undo brings the text back. It's `format` in
`toolbarItems`.

In the text, Tab indents list items and moves between table cells, so Escape and then Tab or Shift+Tab moves focus
out of it, as in code editors. Name the text with `aria-label`, `aria-labelledby` for a `label`, or an `nbLabel` with
`nbValidation`, which also gives it the field's status and errors, as it does an input.

With `readonly` the text can be read, selected and copied, but not changed, as in a read-only field: the toolbar
and the mode switch are disabled, while the Write and Preview tabs still switch. Disabled, the editor is read-only
too, in the colours of a disabled field, and Tab skips it.

Text that mixes right-to-left and left-to-right languages, e.g. Arabic or Hebrew quoted in English, reads right
with `autoDirection`: each paragraph, heading, list, quote and table takes the direction of its own text, as
`dir="auto"` does, in the preview and the WYSIWYG mode, and so does each line of the markdown. Code blocks read left
to right. The markdown itself doesn't change.

`options` takes the [editor's other options](https://liquid-js.github.io/underflow/docs/), e.g. plugins, widgets
or `hooks.addImageBlobHook` to upload pasted images, and `editor()` is the editor, for its methods. It's made again
when the options, the toolbar, the texts or `autoDirection` change, keeping the markdown.

### Inputs

- `aria-label`: `string | undefined` — Names the text area when there's no `aria-labelledby`.
- `aria-labelledby`: `string | undefined` — The id of the element that names the text area, e.g. a `label`.
- `autoDirection`: `boolean` — Gives each paragraph, heading, list, quote and table the direction of its own text (`dir="auto"`), for text in more than one direction; `false` by default.
- `disabled`: `boolean` — Disables the field, as a form control that is disabled does.
- `height`: `string` — The editor's height with the toolbar, e.g. `300px` (default) or `auto`, which grows with the text.
- `hideModeSwitch`: `boolean` — Hides the Markdown and WYSIWYG tabs.
- `minHeight`: `string` — `200px` by default.
- `mode`: `EditorType` — `markdown` (default) or `wysiwyg`, and the mode the user picks.
- `options`: `NbMarkdownEditorOptions` — Options of `@liquid-js/underflow`'s editor, e.g. plugins.
- `placeholder`: `string` — The editor's placeholder, shown while there's no text.
- `previewStyle`: `PreviewStyle` — The preview in a `tab` (default), or `vertical`, next to the markdown; on a phone, always in a tab.
- `readonly`: `boolean` — Lets the user read the text, but not change it.
- `shape`: `NbComponentShape | undefined` — Field shape: `rectangle` (default), `semi-round` or `round`, only as round as a textarea gets.
- `status`: `NbComponentOrCustomStatus` — Field status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.
- `toolbarItems`: `NbMarkdownEditorToolbar` — Groups of toolbar items, e.g. `[['heading', 'bold', 'italic'], ['link']]`.

### Outputs

- `modeChange`: `EditorType` — Emits when `mode` changes.

### Properties

- `editor`: `WritableSignal<Editor | undefined>` — The editor, once it's loaded.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.

### Methods

- `focus(): void` — Moves focus to the text.
- `onTouched(): void`
- `registerOnChange(fn: (value: string) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(disabled: boolean): void`
- `writeValue(value: string | null): void`

This page on the web: https://liquid-js.github.io/lyra/extras/components/markdown-editor/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
