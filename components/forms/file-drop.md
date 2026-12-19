# File Drop

## NbFileDropComponent

A form control for choosing files by dropping them, pasting them, or picking them in the browser's file dialog.

```html
<nb-file-drop formControlName="attachment" accept="image/*,.pdf" />
```

### Example: Showcase

`file-drop/file-drop-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFileDropComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-file-drop-showcase',
    templateUrl: './file-drop-showcase.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbFileDropComponent, NbValidationDirective, NbValidationErrorsComponent]
})
export class FileDropShowcaseComponent {
    readonly attachment = new FormControl<File | null>(null, Validators.required)
}
```

`file-drop/file-drop-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <label class="label"
            for="file-drop-attachment">Attachment</label>
        <nb-file-drop fullWidth
            id="file-drop-attachment"
            accept="image/*,.pdf"
            [formControl]="attachment"
            nbValidation
            #validation="nbValidation" />
        <nb-validation-errors [for]="validation" />
    </nb-card-body>
</nb-card>
```

Drop zones come in the same sizes as other fields, which scale their width, spacing, text and buttons:

### Example: Sizes

`file-drop/file-drop-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbFileDropComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-file-drop-sizes',
    templateUrl: './file-drop-sizes.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbFileDropComponent]
})
export class FileDropSizesComponent {
    readonly sizes = ['tiny', 'small', 'medium', 'large', 'giant'] as const
    // A file in the second row, to show how the list and its buttons scale too.
    readonly file = new FormControl<File | null>(new File(['x'.repeat(2048)], 'report.pdf', { type: 'application/pdf' }))
}
```

`file-drop/file-drop-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        @for (size of sizes; track size) {
        <nb-file-drop [size]="size"
            [prompt]="size" />
        }
    </nb-card-body>
    <nb-card-body class="example-items-rows">
        @for (size of sizes; track size) {
        <nb-file-drop [size]="size"
            [formControl]="file" />
        }
    </nb-card-body>
</nb-card>
```

The value is a `File` (or `null`), or with `multiple` an array of them. Files that don't match `accept`, are larger
than `maxSize`, or are over `maxFiles` aren't added; `rejected` tells which and why.

### Example: Multiple files and limits

`file-drop/file-drop-multiple.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbFileRejection, NbFileDropComponent } from '@liquid-js/lyr-core'

const reasons = {
    type: 'is not a PDF',
    size: 'is larger than 1 MB',
    count: 'is over the limit of 3 files'
}

@Component({
    selector: 'nb-file-drop-multiple',
    templateUrl: './file-drop-multiple.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbFileDropComponent]
})
export class FileDropMultipleComponent {
    readonly documents = new FormControl(new Array<File>(), { nonNullable: true })
    readonly messages = signal(new Array<string>())

    showRejected(rejections: NbFileRejection[]) {
        this.messages.set(rejections.map(({ file, reason }) => `${file.name} ${reasons[reason]}`))
    }
}
```

`file-drop/file-drop-multiple.component.html`:

```html
<nb-card>
    <nb-card-body>
        <label class="label"
            for="file-drop-documents">Documents</label>
        <nb-file-drop fullWidth
            id="file-drop-documents"
            multiple
            accept=".pdf"
            [maxSize]="1024 * 1024"
            [maxFiles]="3"
            prompt="Drop up to 3 PDFs, 1 MB each"
            [formControl]="documents"
            (rejected)="showRejected($event)" />
        @for (message of messages(); track $index) {
        <p class="caption status-danger">{{ message }}</p>
        }
    </nb-card-body>
</nb-card>
```

Show the files your way with a `nbFileDropPreview` template; its `url` gives a URL to show a file at. The value
can also hold items that aren't `File`s, such as the URL of an image already uploaded, which the template shows too.

### Example: Image preview

`file-drop/file-drop-preview.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbFileDropComponent,
    NbFileDropPreviewDirective
} from '@liquid-js/lyr-core'

const uploadedLogo =
    'data:image/svg+xml,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="24" fill="#3366ff"/>' +
        '<path d="M28 64V32h8v24h16v8z" fill="#fff"/></svg>'
    )

@Component({
    selector: 'nb-file-drop-preview',
    templateUrl: './file-drop-preview.component.html',
    styleUrls: ['./file-drop-preview.component.scss'],
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbFileDropComponent,
        NbFileDropPreviewDirective,
        NbButtonComponent,
        NbIconComponent
    ]
})
export class FileDropPreviewComponent {
    // The value starts as the URL of the logo already uploaded (inline here); a dropped image replaces it.
    readonly logo = new FormControl<File | string | null>(uploadedLogo)
}
```

`file-drop/file-drop-preview.component.html`:

```html
<nb-card>
    <nb-card-body>
        <label class="label"
            for="file-drop-logo">Logo</label>
        <nb-file-drop fullWidth
            id="file-drop-logo"
            accept="image/*"
            prompt="Drop an image here or click to choose one"
            [formControl]="logo">
            <ng-template nbFileDropPreview
                let-files
                let-remove="remove"
                let-url="url">
                <div class="logo">
                    <img [src]="url(files[0])"
                        alt="The selected logo" />
                    <button nbButton
                        ghost
                        type="button"
                        aria-label="Remove the logo"
                        (click)="remove(files[0])">
                        <nb-icon icon="close-outline"
                            pack="essentials" />
                    </button>
                </div>
            </ng-template>
        </nb-file-drop>
    </nb-card-body>
</nb-card>
```

`file-drop/file-drop-preview.component.scss`:

```scss
.logo {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;

    img {
        max-height: 6rem;
        max-width: 100%;
    }
}
```

The drop zone is operated with the keyboard through a native file input, which also takes the `id` for a label.
Add `nbValidation` to show its validation state.

### Inputs

- `accept`: `string` — File types to accept, as for a native file input: MIME types (`image/png`), wildcards (`image/*`) and extensions (`.pdf`), separated by commas. Accepts every file when empty.
- `disabled`: `boolean` — Disables the drop zone; a form control's disabled state does too.
- `fullWidth`: `boolean` — If set, the drop zone fills its container, as other fields do with `fullWidth`.
- `icon`: `string | NbIconConfig` — The icon over the prompt, e.g. `image-outline` for pictures: its name in the default pack, or an `NbIconConfig`.
- `id`: `string` — Id of the native file input, for a `<label for>`.
- `maxFiles`: `number` — With `multiple`, the most files the value can hold.
- `maxSize`: `number` — The largest file to accept, in bytes.
- `multiple`: `boolean` — Whether the value is a list of files the user adds to, instead of one file the user replaces.
- `prompt`: `string` — What to drop, e.g. "Drop your logo here". Defaults to the `fileDrop` texts of `NbTextsService`.
- `shape`: `NbComponentShape | undefined` — Shape of the drop zone: `rectangle`, `semi-round` or `round`. Unset, it follows the app's default, or `rectangle`.
- `size`: `NbComponentSize | undefined` — Scales the drop zone as other fields: `tiny`, `small`, `medium` (default), `large`, `giant`.
- `status`: `NbComponentOrCustomStatus` — Status of the drop zone: `basic` (default), `primary`, `success`, `info`, `warning`, `danger`, `control` or a custom one. With `nbValidation`, its error or success status takes over.

### Outputs

- `rejected`: `NbFileRejection[]` — Files the user tried to add that weren't added, and why.

### Properties

- `files`: `WritableSignal<unknown[]>` — The files in the value.
- `isDisabled`: `WritableSignal<boolean>` — Whether it's disabled: the `disabled` input, or the form's disabled state, whichever changed last.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `addFiles(candidates: File[]): void` — Adds files as if the user dropped them: only the accepted ones, replacing the file of a single-file drop.
- `open(): void` — Opens the browser's file dialog.
- `registerOnChange(fn: (value: unknown) => void): void`
- `registerOnTouched(fn: () => void): void`
- `remove(file: unknown): void` — Removes a file from the value, unless the drop zone is disabled.
- `setDisabledState(isDisabled: boolean): void`
- `writeValue(value: unknown): void`

### Theme variables

- `file-drop-border-style`: `dashed`
- `file-drop-border-width`: `1px`, following `input-border-width`
- `file-drop-max-border-radius`: `1rem`, following `input-textarea-max-border-radius`
- `file-drop-tiny-padding`: `0.1875rem`
- `file-drop-tiny-min-height`: `5rem`
- `file-drop-tiny-gap`: `0.5rem`
- `file-drop-tiny-icon-size`: `1.25rem`
- `file-drop-small-padding`: `0.1875rem`
- `file-drop-small-min-height`: `6.5rem`
- `file-drop-small-gap`: `0.75rem`
- `file-drop-small-icon-size`: `1.5rem`
- `file-drop-medium-padding`: `0.4375rem`
- `file-drop-medium-min-height`: `8rem`
- `file-drop-medium-gap`: `1rem`
- `file-drop-medium-icon-size`: `2rem`
- `file-drop-large-padding`: `0.6875rem`
- `file-drop-large-min-height`: `9rem`
- `file-drop-large-gap`: `1rem`
- `file-drop-large-icon-size`: `2.25rem`
- `file-drop-giant-padding`: `0.9375rem`
- `file-drop-giant-min-height`: `10rem`
- `file-drop-giant-gap`: `1.25rem`
- `file-drop-giant-icon-size`: `2.5rem`
- `file-drop-drag-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `file-drop-drag-border-color`: `#3469d1`, following `color-primary-default`
- `file-drop-drag-text-color`: `#3469d1`, following `text-primary-color`
- `file-drop-remove-highlight-color`: `#ff3d71`, following `button-ghost-danger-hover-text-color`
- `file-drop-remove-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `button-ghost-danger-hover-background-color`
- `file-drop-remove-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `button-ghost-danger-focus-background-color`
- `file-drop-remove-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `button-ghost-danger-active-background-color`
- `file-drop-remove-outline-width`: `0.375rem`, following `button-outline-width`
- `file-drop-remove-outline-color`: `rgba(143, 155, 179, 0.16)`, following `button-outline-color`
- `file-drop-remove-border-radius`: `0.25rem`, following `button-rectangle-border-radius`

## NbFileDropPreviewDirective

Shows the files of a `nb-file-drop` in place of its default list, e.g. as image previews.

```html
<ng-template nbFileDropPreview let-files let-remove="remove" let-url="url">
  @for (file of files; track file) {
    <img [src]="url(file)" alt="" />
  }
</ng-template>
```

### Methods

- `static ngTemplateContextGuard(_dir: NbFileDropPreviewDirective, _ctx: unknown): _ctx is NbFileDropPreviewContext`

This page on the web: https://liquid-js.github.io/lyra/components/forms/file-drop/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
