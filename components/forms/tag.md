# Tag

## NbTagListComponent

A list of `nb-tag`s, placed in it or managed from a value, with an optional `nbTagInput` to add more.

### Example: Tag List Showcase

`tag/tag-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbTagComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbTagListComponent,
    NbTagComponent as NbTagComponent_1
} from '@liquid-js/lyr-core'

import { trees } from './trees-list'

@Component({
    selector: 'nb-tag-showcase',
    templateUrl: './tag-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent_1]
})
export class TagShowcaseComponent {

    trees = trees

    onTagRemove(tagToRemove: NbTagComponent) {
        this.trees = this.trees.filter((t) => t !== tagToRemove.text())
    }
}
```

`tag/tag-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tag-list (tagRemove)="onTagRemove($event)">
            @for (tree of trees; track tree) {
            <nb-tag [text]="tree"
                [removable]="trees.length > 1" />
            }
        </nb-tag-list>

    </nb-card-body>
</nb-card>
```

`tag/trees-list.ts`:

```ts
export const trees = ['Prometheus', 'Methuselah', 'Gran Abuelo', 'Scofield Juniper', 'Panke Baobab', 'Jaya Sri Maha Bodhi']
```

Bound to a form control, `ngModel` or `[(value)]`, the tag list manages its tags: it shows one for each string of
the value, adds what's typed into its `nbTagInput` when a separator key is pressed, the input loses focus, or a
list is pasted, and removes tags with their cross or the Backspace or Delete key. Duplicates are skipped, and text
`tagValidator` rejects stays in the input to be corrected.

Focused, the list moves through its tags with the arrow keys; Space selects the active tag (one at a time, unless
`multiple`), and Backspace or Delete removes it. Backspace in an empty input moves to the last tag.

### Example: Form control

`tag/tag-form.component.ts`:

```ts
import { COMMA, ENTER } from '@angular/cdk/keycodes'
import { JsonPipe } from '@angular/common'
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbTagListComponent,
    NbTagInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tag-form',
    templateUrl: './tag-form.component.html',
    imports: [JsonPipe, ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagInputDirective, NbValidationDirective, NbValidationErrorsComponent]
})
export class TagFormComponent {
    readonly recipients = new FormControl(['ana@example.com'], Validators.required)
    readonly separators = [ENTER, COMMA]
    readonly isEmail = (tag: string) => /^[^\s@]+@[^\s@]+$/.test(tag)
}
```

`tag/tag-form.component.html`:

```html
<nb-card>
    <nb-card-body>
        <label class="label"
            for="tag-form-recipients">Recipients</label>
        <nb-tag-list [formControl]="recipients"
            [tagValidator]="isEmail"
            nbValidation
            #validation="nbValidation">
            <input nbTagInput
                id="tag-form-recipients"
                fullWidth
                placeholder="Type or paste email addresses"
                [separatorKeys]="separators" />
        </nb-tag-list>
        <nb-validation-errors [for]="validation" />
        <p class="caption">Value: {{ recipients.value | json }}</p>
    </nb-card-body>
</nb-card>
```

The input's `fieldSize`, `status` and `shape` style the whole list, as an `nbInput`'s style its field, and tags
placed in the list take its size unless they set their own. The list has a field's colours, but keeps its
background under the pointer, and a filled basic tag in it darkens under the pointer rather than lightening, so
the tags never match the field:

### Example: Sizes

`tag/tag-list-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbComponentSize,
    NbTagComponent,
    NbTagInputAddEvent,
    NbTagInputDirective,
    NbTagListComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tag-list-sizes',
    templateUrl: './tag-list-sizes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent, NbTagInputDirective]
})
export class TagListSizesComponent {
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly tags: Record<NbComponentSize, Set<string>> = {
        tiny: new Set(['Design']),
        small: new Set(['Design']),
        medium: new Set(['Design']),
        large: new Set(['Design']),
        giant: new Set(['Design'])
    }

    onTagRemove(size: NbComponentSize, tag: NbTagComponent) {
        const text = tag.text()
        if (text !== undefined) {
            this.tags[size].delete(text)
        }
    }

    onTagAdd(size: NbComponentSize, { value, input }: NbTagInputAddEvent) {
        if (value) {
            this.tags[size].add(value)
        }
        input.nativeElement.value = ''
    }
}
```

`tag/tag-list-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        @for (size of sizes; track size) {
        <nb-tag-list (tagRemove)="onTagRemove(size, $event)">
            @for (tag of tags[size]; track tag) {
            <nb-tag [text]="tag"
                removable />
            }
            <input type="text"
                nbTagInput
                [fieldSize]="size"
                [attr.aria-label]="size + ' tags'"
                [placeholder]="size"
                (tagAdd)="onTagAdd(size, $event)" />
        </nb-tag-list>
        }
    </nb-card-body>
</nb-card>
```

A selected tag takes its appearance's pressed look, e.g. a darker filled tag. Filters drawn as a filled chip among
outline ones bind each tag's look to whether it's picked, `[appearance]="picked ? 'filled' : 'outline'"` with
`[status]="picked ? 'primary' : 'basic'"`; or the theme gives every selected outline tag that look at once, e.g.
`tag-outline-basic-selected-background-color: color-primary-default`, with its `-border-color` and `-text-color`.

### Inputs

- `addOnBlur`: `boolean` — Whether text left in the input becomes tags when the input loses focus.
- `columns`: `number | undefined` — Lays its tags out in this many columns of one width, each tag filling its column, e.g. a booking's times; by default, they sit side by side as wide as their text.
- `disabled`: `boolean` — Disables the list: its input, and removing its tags.
- `multiple`: `boolean` — Lets several tags be selected at once; otherwise selecting a tag deselects the others.
- `role`: `string` — The list's ARIA role, `listbox` by default: tags to pick from.
- `size`: `NbComponentSize | undefined` — The size of the tags and their spacing. With an `nbTagInput`, the input's `fieldSize` sizes the list and its tags instead, as its `status` and `shape` style it.
- `tabIndex`: `number` — Tabindex of the list, e.g. `tabIndex="-1"`, as a select's.
- `tagValidator`: `(tag: string) => boolean` — Decides whether typed text can become a tag; rejected text stays in the input.
- `value`: `string[]` — The tags, when the list manages them; usually bound through a form control or `ngModel` instead. Leave it unset to place `nb-tag`s in the list yourself.
- `wrap`: `boolean` — Whether its tags wrap onto more lines when they don't fit; without, they stay on one line that scrolls sideways, e.g. a phone's filters, and the active one scrolls into view. That line is a row as wide as its container, so negative margins take it to a phone screen's edges.

### Outputs

- `tagRemove`: `NbTagComponent` — Emits a tag the user removes, with its cross or the Backspace or Delete key. A managed list also takes it out of its value; otherwise the app does.
- `valueChange`: `string[]` — Emits when `value` changes.

### Properties

- `isDisabled`: `WritableSignal<boolean>` — Whether it's disabled: the `disabled` input, or the form's disabled state, whichever changed last. A managed list sets its input's disabled state from this.
- `managed`: `Signal<boolean>` — Whether the list shows and edits the tags of its value.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.
- `tags`: `Signal<NbTagComponent[]>` — All tags of the list: the ones it shows for its value, then the ones placed in it.
- `tagSize`: `Signal<NbComponentSize>` — The size of the list's tags: its input's `fieldSize`, or its `size` without an input.

### Methods

- `_onClick({ target }: MouseEvent): void`
- `_onKeydown(event: KeyboardEvent): void`
- `addTags(tags: string[]): void` — Adds tags to a managed list, skipping empty ones and ones it already has.
- `registerOnChange(fn: (value: string[]) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `writeValue(value: string[] | null): void`

### Theme variables

- `tag-list-tiny-tag-offset`: `0.0625rem`
- `tag-list-small-tag-offset`: `0.125rem`
- `tag-list-medium-tag-offset`: `0.25rem`
- `tag-list-large-tag-offset`: `0.375rem`
- `tag-list-giant-tag-offset`: `0.5rem`
- `tag-list-with-input-tiny-padding`: `0.0625rem`
- `tag-list-with-input-small-padding`: `0.0625rem`
- `tag-list-with-input-medium-padding`: `0.1875rem`
- `tag-list-with-input-large-padding`: `0.3125rem`
- `tag-list-with-input-giant-padding`: `0.4375rem`
- `tag-list-with-input-rectangle-border-radius`: `0.25rem`, following `input-rectangle-border-radius`
- `tag-list-with-input-semi-round-border-radius`: `0.75rem`, following `input-semi-round-border-radius`
- `tag-list-with-input-round-border-radius`: `100rem`, following `input-round-border-radius`
- `tag-list-with-input-max-border-radius`: `1rem`, following `input-textarea-max-border-radius`

## NbTagInputDirective

An input in an `nb-tag-list` that adds tags: it emits `tagAdd` on a separator key, and a managed list turns its
text into tags. It's an `nbInput`, and its `fieldSize`, `status` and `shape` style the whole list.

### Example: Tag Input

`tag/tag-input.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbTagComponent,
    NbTagInputAddEvent,
    NbCardComponent,
    NbCardBodyComponent,
    NbTagListComponent,
    NbTagComponent as NbTagComponent_1,
    NbTagInputDirective
} from '@liquid-js/lyr-core'

import { trees } from './trees-list'

@Component({
    selector: 'nb-tag-input',
    templateUrl: './tag-input.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTagListComponent,
        NbTagComponent_1,
        NbTagInputDirective
    ]
})
export class TagInputComponent {

    trees: Set<string> = new Set([trees[3]])

    onTagRemove(tagToRemove: NbTagComponent) {
        const text = tagToRemove.text()
        if (text !== undefined) {
            this.trees.delete(text)
        }
    }

    onTagAdd({ value, input }: NbTagInputAddEvent) {
        if (value) {
            this.trees.add(value)
        }
        input.nativeElement.value = ''
    }
}
```

`tag/tag-input.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tag-list (tagRemove)="onTagRemove($event)">
            @for (tree of trees; track tree) {
            <nb-tag [text]="tree"
                removable />
            }
            <input type="text"
                nbTagInput
                (tagAdd)="onTagAdd($event)"
                fullWidth>
        </nb-tag-list>

    </nb-card-body>
</nb-card>
```

`tag/trees-list.ts`, as above.

### Inputs

- `fieldSize`: `NbComponentSize | undefined` — Field size: `tiny`, `small`, `medium` (default), `large` or `giant`. Not `size`, which on an `<input>` is the HTML attribute for its width in characters.
- `fullWidth`: `boolean` — Fills the container's width.
- `ghost`: `boolean` — Shows no background or border at rest; under the pointer and with focus the input looks as usual. Fits fields edited in place, e.g. a title.
- `separatorKeys`: `number[]` — Key codes that emit `tagAdd`; Enter by default. A managed list also splits pasted text by the characters they type.
- `shape`: `NbComponentShape | undefined` — `rectangle` (default), `semi-round` or `round`.
- `status`: `NbComponentOrCustomStatus` — Colours the field: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`. With `nbValidation`, the validation status takes over while the control shows errors or success.

### Outputs

- `tagAdd`: `NbTagInputAddEvent` — Emits the input's text when a separator key is pressed; an Enter that picks an autocomplete option doesn't.

### Properties

- `fieldSize`: `WritableSignal<NbComponentSize>` — The fieldSize in use: the input's, the app's default, or 'medium'.
- `focused`: `WritableSignal<boolean>` — Whether the field has focus, for the form field around it.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.

### Methods

- `_onKeydown({ keyCode }: KeyboardEvent): void`
- `ngDoCheck(): void`

### Theme variables

- `tag-list-tiny-tag-offset`: `0.0625rem`
- `tag-list-small-tag-offset`: `0.125rem`
- `tag-list-medium-tag-offset`: `0.25rem`
- `tag-list-large-tag-offset`: `0.375rem`
- `tag-list-giant-tag-offset`: `0.5rem`
- `tag-list-with-input-tiny-padding`: `0.0625rem`
- `tag-list-with-input-small-padding`: `0.0625rem`
- `tag-list-with-input-medium-padding`: `0.1875rem`
- `tag-list-with-input-large-padding`: `0.3125rem`
- `tag-list-with-input-giant-padding`: `0.4375rem`
- `tag-list-with-input-rectangle-border-radius`: `0.25rem`, following `input-rectangle-border-radius`
- `tag-list-with-input-semi-round-border-radius`: `0.75rem`, following `input-semi-round-border-radius`
- `tag-list-with-input-round-border-radius`: `100rem`, following `input-round-border-radius`
- `tag-input-min-width`: `3em`
- `tag-input-text-font-family`: `Inter, sans-serif`, following `input-text-font-family`
- `tag-input-placeholder-text-font-family`: `Inter, sans-serif`, following `input-placeholder-text-font-family`
- `tag-input-basic-background-color`: `#f7f9fc`, following `input-basic-background-color`
- `tag-input-basic-border-color`: `#e4e9f2`, following `input-basic-border-color`
- `tag-input-basic-text-color`: `#222b45`, following `input-basic-text-color`
- `tag-input-basic-placeholder-text-color`: `#8f9bb3`, following `input-basic-placeholder-text-color`
- `tag-input-basic-focus-background-color`: `#ffffff`, following `input-basic-focus-background-color`
- `tag-input-basic-focus-border-color`: `#3469d1`, following `input-basic-focus-border-color`
- `tag-input-basic-hover-background-color`: `#edf1f7`, following `input-basic-hover-background-color`
- `tag-input-basic-hover-border-color`: `#e4e9f2`, following `input-basic-hover-border-color`
- `tag-input-basic-focus-and-hover-background-color`: `#edf1f7`, following `input-basic-focus-and-hover-background-color`
- `tag-input-basic-focus-and-hover-border-color`: `#e4e9f2`, following `input-basic-focus-and-hover-border-color`
- `tag-input-basic-disabled-background-color`: `#f7f9fc`, following `input-basic-disabled-background-color`
- `tag-input-basic-disabled-border-color`: `#e4e9f2`, following `input-basic-disabled-border-color`
- `tag-input-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-basic-disabled-text-color`
- `tag-input-basic-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-basic-disabled-placeholder-text-color`
- `tag-input-primary-background-color`: `#f7f9fc`, following `input-primary-background-color`
- `tag-input-primary-border-color`: `#3469d1`, following `input-primary-border-color`
- `tag-input-primary-text-color`: `#222b45`, following `input-primary-text-color`
- `tag-input-primary-placeholder-text-color`: `#8f9bb3`, following `input-primary-placeholder-text-color`
- `tag-input-primary-focus-background-color`: `#ffffff`, following `input-primary-focus-background-color`
- `tag-input-primary-focus-border-color`: `#1e4396`, following `input-primary-focus-border-color`
- `tag-input-primary-hover-background-color`: `#edf1f7`, following `input-primary-hover-background-color`
- `tag-input-primary-hover-border-color`: `#5c89e4`, following `input-primary-hover-border-color`
- `tag-input-primary-focus-and-hover-background-color`: `#edf1f7`, following `input-primary-focus-and-hover-background-color`
- `tag-input-primary-focus-and-hover-border-color`: `#5c89e4`, following `input-primary-focus-and-hover-border-color`
- `tag-input-primary-disabled-background-color`: `#f7f9fc`, following `input-primary-disabled-background-color`
- `tag-input-primary-disabled-border-color`: `#e4e9f2`, following `input-primary-disabled-border-color`
- `tag-input-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-primary-disabled-text-color`
- `tag-input-primary-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-primary-disabled-placeholder-text-color`
- `tag-input-success-background-color`: `#f7f9fc`, following `input-success-background-color`
- `tag-input-success-border-color`: `#03ce86`, following `input-success-border-color`
- `tag-input-success-text-color`: `#222b45`, following `input-success-text-color`
- `tag-input-success-placeholder-text-color`: `#8f9bb3`, following `input-success-placeholder-text-color`
- `tag-input-success-focus-background-color`: `#ffffff`, following `input-success-focus-background-color`
- `tag-input-success-focus-border-color`: `#00997a`, following `input-success-focus-border-color`
- `tag-input-success-hover-background-color`: `#edf1f7`, following `input-success-hover-background-color`
- `tag-input-success-hover-border-color`: `#3ae195`, following `input-success-hover-border-color`
- `tag-input-success-focus-and-hover-background-color`: `#edf1f7`, following `input-success-focus-and-hover-background-color`
- `tag-input-success-focus-and-hover-border-color`: `#3ae195`, following `input-success-focus-and-hover-border-color`
- `tag-input-success-disabled-background-color`: `#f7f9fc`, following `input-success-disabled-background-color`
- `tag-input-success-disabled-border-color`: `#e4e9f2`, following `input-success-disabled-border-color`
- `tag-input-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-success-disabled-text-color`
- `tag-input-success-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-success-disabled-placeholder-text-color`
- `tag-input-info-background-color`: `#f7f9fc`, following `input-info-background-color`
- `tag-input-info-border-color`: `#0095ff`, following `input-info-border-color`
- `tag-input-info-text-color`: `#222b45`, following `input-info-text-color`
- `tag-input-info-placeholder-text-color`: `#8f9bb3`, following `input-info-placeholder-text-color`
- `tag-input-info-focus-background-color`: `#ffffff`, following `input-info-focus-background-color`
- `tag-input-info-focus-border-color`: `#0057c2`, following `input-info-focus-border-color`
- `tag-input-info-hover-background-color`: `#edf1f7`, following `input-info-hover-background-color`
- `tag-input-info-hover-border-color`: `#42aaff`, following `input-info-hover-border-color`
- `tag-input-info-focus-and-hover-background-color`: `#edf1f7`, following `input-info-focus-and-hover-background-color`
- `tag-input-info-focus-and-hover-border-color`: `#42aaff`, following `input-info-focus-and-hover-border-color`
- `tag-input-info-disabled-background-color`: `#f7f9fc`, following `input-info-disabled-background-color`
- `tag-input-info-disabled-border-color`: `#e4e9f2`, following `input-info-disabled-border-color`
- `tag-input-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-info-disabled-text-color`
- `tag-input-info-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-info-disabled-placeholder-text-color`
- `tag-input-warning-background-color`: `#f7f9fc`, following `input-warning-background-color`
- `tag-input-warning-border-color`: `#ffaa00`, following `input-warning-border-color`
- `tag-input-warning-text-color`: `#222b45`, following `input-warning-text-color`
- `tag-input-warning-placeholder-text-color`: `#8f9bb3`, following `input-warning-placeholder-text-color`
- `tag-input-warning-focus-background-color`: `#ffffff`, following `input-warning-focus-background-color`
- `tag-input-warning-focus-border-color`: `#b86e00`, following `input-warning-focus-border-color`
- `tag-input-warning-hover-background-color`: `#edf1f7`, following `input-warning-hover-background-color`
- `tag-input-warning-hover-border-color`: `#ffc94d`, following `input-warning-hover-border-color`
- `tag-input-warning-focus-and-hover-background-color`: `#edf1f7`, following `input-warning-focus-and-hover-background-color`
- `tag-input-warning-focus-and-hover-border-color`: `#ffc94d`, following `input-warning-focus-and-hover-border-color`
- `tag-input-warning-disabled-background-color`: `#f7f9fc`, following `input-warning-disabled-background-color`
- `tag-input-warning-disabled-border-color`: `#e4e9f2`, following `input-warning-disabled-border-color`
- `tag-input-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-warning-disabled-text-color`
- `tag-input-warning-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-warning-disabled-placeholder-text-color`
- `tag-input-danger-background-color`: `#f7f9fc`, following `input-danger-background-color`
- `tag-input-danger-border-color`: `#ff3d71`, following `input-danger-border-color`
- `tag-input-danger-text-color`: `#222b45`, following `input-danger-text-color`
- `tag-input-danger-placeholder-text-color`: `#8f9bb3`, following `input-danger-placeholder-text-color`
- `tag-input-danger-focus-background-color`: `#ffffff`, following `input-danger-focus-background-color`
- `tag-input-danger-focus-border-color`: `#b81d5b`, following `input-danger-focus-border-color`
- `tag-input-danger-hover-background-color`: `#edf1f7`, following `input-danger-hover-background-color`
- `tag-input-danger-hover-border-color`: `#ff708d`, following `input-danger-hover-border-color`
- `tag-input-danger-focus-and-hover-background-color`: `#edf1f7`, following `input-danger-focus-and-hover-background-color`
- `tag-input-danger-focus-and-hover-border-color`: `#ff708d`, following `input-danger-focus-and-hover-border-color`
- `tag-input-danger-disabled-background-color`: `#f7f9fc`, following `input-danger-disabled-background-color`
- `tag-input-danger-disabled-border-color`: `#e4e9f2`, following `input-danger-disabled-border-color`
- `tag-input-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-danger-disabled-text-color`
- `tag-input-danger-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `input-danger-disabled-placeholder-text-color`
- `tag-input-control-background-color`: `rgba(255, 255, 255, 0.24)`, following `input-control-background-color`
- `tag-input-control-border-color`: `rgba(255, 255, 255, 0.4)`, following `input-control-border-color`
- `tag-input-control-text-color`: `#ffffff`, following `input-control-text-color`
- `tag-input-control-placeholder-text-color`: `#ffffff`, following `input-control-placeholder-text-color`
- `tag-input-control-focus-background-color`: `rgba(255, 255, 255, 0.4)`, following `input-control-focus-background-color`
- `tag-input-control-focus-border-color`: `#ffffff`, following `input-control-focus-border-color`
- `tag-input-control-hover-background-color`: `rgba(255, 255, 255, 0.32)`, following `input-control-hover-background-color`
- `tag-input-control-hover-border-color`: `#ffffff`, following `input-control-hover-border-color`
- `tag-input-control-focus-and-hover-background-color`: `rgba(255, 255, 255, 0.32)`, following `input-control-focus-and-hover-background-color`
- `tag-input-control-focus-and-hover-border-color`: `#ffffff`, following `input-control-focus-and-hover-border-color`
- `tag-input-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `input-control-disabled-background-color`
- `tag-input-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `input-control-disabled-border-color`
- `tag-input-control-disabled-text-color`: `#ffffff`, following `input-control-disabled-text-color`
- `tag-input-control-disabled-placeholder-text-color`: `#ffffff`, following `input-control-disabled-placeholder-text-color`
- `tag-input-tiny-text-font-size`: `0.75rem`, following `input-tiny-text-font-size`
- `tag-input-tiny-text-font-weight`: `600`, following `input-tiny-text-font-weight`
- `tag-input-tiny-text-line-height`: `1rem`, following `input-tiny-text-line-height`
- `tag-input-tiny-placeholder-text-font-size`: `0.75rem`, following `input-tiny-placeholder-text-font-size`
- `tag-input-tiny-placeholder-text-font-weight`: `400`, following `input-tiny-placeholder-text-font-weight`
- `tag-input-tiny-placeholder-text-line-height`: `1rem`, following `input-tiny-placeholder-text-line-height`
- `tag-input-tiny-padding`: `0.125rem 0`
- `tag-input-small-text-font-size`: `0.8125rem`, following `input-small-text-font-size`
- `tag-input-small-text-font-weight`: `600`, following `input-small-text-font-weight`
- `tag-input-small-text-line-height`: `1.5rem`, following `input-small-text-line-height`
- `tag-input-small-placeholder-text-font-size`: `0.8125rem`, following `input-small-placeholder-text-font-size`
- `tag-input-small-placeholder-text-font-weight`: `400`, following `input-small-placeholder-text-font-weight`
- `tag-input-small-placeholder-text-line-height`: `1.5rem`, following `input-small-placeholder-text-line-height`
- `tag-input-small-padding`: `0.125rem 0`
- `tag-input-medium-text-font-size`: `0.9375rem`, following `input-medium-text-font-size`
- `tag-input-medium-text-font-weight`: `600`, following `input-medium-text-font-weight`
- `tag-input-medium-text-line-height`: `1.5rem`, following `input-medium-text-line-height`
- `tag-input-medium-placeholder-text-font-size`: `0.9375rem`, following `input-medium-placeholder-text-font-size`
- `tag-input-medium-placeholder-text-font-weight`: `400`, following `input-medium-placeholder-text-font-weight`
- `tag-input-medium-placeholder-text-line-height`: `1.5rem`, following `input-medium-placeholder-text-line-height`
- `tag-input-medium-padding`: `0.25rem 0`
- `tag-input-large-text-font-size`: `0.9375rem`, following `input-large-text-font-size`
- `tag-input-large-text-font-weight`: `600`, following `input-large-text-font-weight`
- `tag-input-large-text-line-height`: `1.5rem`, following `input-large-text-line-height`
- `tag-input-large-placeholder-text-font-size`: `0.9375rem`, following `input-large-placeholder-text-font-size`
- `tag-input-large-placeholder-text-font-weight`: `400`, following `input-large-placeholder-text-font-weight`
- `tag-input-large-placeholder-text-line-height`: `1.5rem`, following `input-large-placeholder-text-line-height`
- `tag-input-large-padding`: `0.375rem 0`
- `tag-input-giant-text-font-size`: `1.125rem`, following `input-giant-text-font-size`
- `tag-input-giant-text-font-weight`: `700`, following `input-giant-text-font-weight`
- `tag-input-giant-text-line-height`: `1.5rem`, following `input-giant-text-line-height`
- `tag-input-giant-placeholder-text-font-size`: `1.125rem`, following `input-giant-placeholder-text-font-size`
- `tag-input-giant-placeholder-text-font-weight`: `400`, following `input-giant-placeholder-text-font-weight`
- `tag-input-giant-placeholder-text-line-height`: `1.5rem`, following `input-giant-placeholder-text-line-height`
- `tag-input-giant-padding`: `0.5rem 0`

## NbTagComponent

A small label with a status, on its own or in an `nb-tag-list`, where it can be selected and removed.

With `removable`, the tag shows a cross and emits `remove` when the cross is clicked or Backspace or Delete is
pressed on it:

### Example: Removable tags

`tag/tag-removable.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbTagComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbTagListComponent,
    NbTagComponent as NbTagComponent_1
} from '@liquid-js/lyr-core'

import { trees } from './trees-list'

@Component({
    selector: 'nb-tag-removable',
    templateUrl: './tag-removable.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent_1]
})
export class TagRemovableComponent {

    trees = trees

    onTagRemove(tagToRemove: NbTagComponent) {
        this.trees = this.trees.filter((t) => t !== tagToRemove.text())
    }
}
```

`tag/tag-removable.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tag-list (tagRemove)="onTagRemove($event)">
            @for (tree of trees; track tree) {
            <nb-tag removable
                [text]="tree" />
            }
        </nb-tag-list>

    </nb-card-body>
</nb-card>
```

`tag/trees-list.ts`, as above.

The `appearance` is `filled` (default), `outline` or `hero`, the hero button's gradient:

### Example: Tag Appearance

`tag/tag-appearance.component.ts`:

```ts
import { Component } from '@angular/core'

import { NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent } from '@liquid-js/lyr-core'
import { trees } from './trees-list'

@Component({
    selector: 'nb-tag-appearance',
    templateUrl: './tag-appearance.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent]
})
export class TagAppearanceComponent {
    trees = trees
}
```

`tag/tag-appearance.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">

        <nb-tag-list>
            @for (tree of trees; track tree) {
            <nb-tag appearance="filled"
                [text]="tree"
                status="primary" />
            }
        </nb-tag-list>

        <nb-tag-list>
            @for (tree of trees; track tree) {
            <nb-tag appearance="outline"
                [text]="tree"
                status="primary" />
            }
        </nb-tag-list>

        <nb-tag-list>
            @for (tree of trees; track tree) {
            <nb-tag appearance="hero"
                [text]="tree"
                status="primary" />
            }
        </nb-tag-list>

    </nb-card-body>
</nb-card>
```

`tag/trees-list.ts`, as above.

In the light themes, a `filled` `basic` tag has the page's own colour, `color-basic-default` as
`layout-background-color`: on a card it shows, but directly on the page only its label does. There, make it
`outline` or give it another status, or set `--tag-filled-basic-background-color` where it sits.

The `status` colours it:

### Example: Tag Status

`tag/tag-status.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tag-status',
    templateUrl: './tag-status.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTagListComponent, NbTagComponent]
})
export class TagStatusComponent {
}
```

`tag/tag-status.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">

        <nb-tag-list>
            <nb-tag status="basic"
                appearance="filled"
                text="Basic" />
            <nb-tag status="primary"
                appearance="filled"
                text="Primary" />
            <nb-tag status="success"
                appearance="filled"
                text="Success" />
            <nb-tag status="info"
                appearance="filled"
                text="Info" />
            <nb-tag status="warning"
                appearance="filled"
                text="Warning" />
            <nb-tag status="danger"
                appearance="filled"
                text="Danger" />
        </nb-tag-list>

        <nb-tag-list>
            <nb-tag status="basic"
                appearance="outline"
                text="Basic" />
            <nb-tag status="primary"
                appearance="outline"
                text="Primary" />
            <nb-tag status="success"
                appearance="outline"
                text="Success" />
            <nb-tag status="info"
                appearance="outline"
                text="Info" />
            <nb-tag status="warning"
                appearance="outline"
                text="Warning" />
            <nb-tag status="danger"
                appearance="outline"
                text="Danger" />
        </nb-tag-list>

    </nb-card-body>
</nb-card>
```

### Inputs

- `appearance`: `NbTagAppearance | undefined` — `filled` (default), `outline` or `hero`.
- `removable`: `boolean` — Shows a cross and lets the user remove the tag; see `remove`.
- `removeIcon`: `string` — Icon of the cross.
- `removeIconPack`: `string` — Pack of the cross's icon.
- `role`: `string | undefined` — The tag's role: `option` in a tag list, none on its own.
- `selected`: `boolean` — Selects the tag, until a click or its list changes that; see `isSelected`.
- `size`: `NbComponentSize | undefined` — Tag size: `tiny`, `small`, `medium`, `large`, `giant`. A tag in an `nb-tag-list` takes the list's size unless it sets one; others are `medium`.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom status.
- `text`: `string` — Tag text.

### Outputs

- `remove`: `NbTagComponent` — Emits when the user removes a `removable` tag, with its cross or the Backspace or Delete key. The tag stays until the app, or a managed `nb-tag-list`, takes it out.
- `selectedChange`: `NbTagSelectionChange` — Emits the tag and its state when its selection changes: by the user in an `nb-tag-list`, by the list, or by `setSelected`.

### Properties

- `appearance`: `WritableSignal<NbTagAppearance>` — The appearance in use: the input's, the app's default, or 'filled'.
- `isSelected`: `WritableSignal<boolean>` — Whether the tag is selected: the `selected` input, until a user or the tag list changes it.
- `size`: `Signal<NbComponentSize>` — The tag's size: its own, its list's, or `medium`.

### Methods

- `_remove(): void`
- `_toggleSelection(): void`
- `ngOnDestroy(): void`
- `setActiveStyles(): void`
- `setInactiveStyles(): void`
- `setSelected(selected: boolean): void` — Selects or deselects the tag and emits `selectedChange` when that changes its state.

### Theme variables

- `tag-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `tag-text-transform`: `none`
- `tag-border-width`: `0.0625rem`
- `tag-border-style`: `solid`
- `tag-border-radius`: `1.5rem`, following `border-radius`
- `tag-tiny-text-font-size`: `0.75rem`, following `input-tiny-text-font-size`
- `tag-tiny-text-font-weight`: `600`, following `input-tiny-text-font-weight`
- `tag-tiny-text-line-height`: `1rem`, following `input-tiny-text-line-height`
- `tag-tiny-padding`: `0.0625rem 0.9375rem`
- `tag-tiny-close-offset`: `0.625rem`
- `tag-small-text-font-size`: `0.8125rem`, following `input-small-text-font-size`
- `tag-small-text-font-weight`: `600`, following `input-small-text-font-weight`
- `tag-small-text-line-height`: `1.5rem`, following `input-small-text-line-height`
- `tag-small-padding`: `0.0625rem 0.9375rem`
- `tag-small-close-offset`: `0.625rem`
- `tag-medium-text-font-size`: `0.9375rem`, following `input-medium-text-font-size`
- `tag-medium-text-font-weight`: `600`, following `input-medium-text-font-weight`
- `tag-medium-text-line-height`: `1.5rem`, following `input-medium-text-line-height`
- `tag-medium-padding`: `0.1875rem 0.9375rem`
- `tag-medium-close-offset`: `0.625rem`
- `tag-large-text-font-size`: `0.9375rem`, following `input-large-text-font-size`
- `tag-large-text-font-weight`: `600`, following `input-large-text-font-weight`
- `tag-large-text-line-height`: `1.5rem`, following `input-large-text-line-height`
- `tag-large-padding`: `0.3125rem 0.9375rem`
- `tag-large-close-offset`: `0.625rem`
- `tag-giant-text-font-size`: `1.125rem`, following `input-giant-text-font-size`
- `tag-giant-text-font-weight`: `700`, following `input-giant-text-font-weight`
- `tag-giant-text-line-height`: `1.5rem`, following `input-giant-text-line-height`
- `tag-giant-padding`: `0.4375rem 0.9375rem`
- `tag-giant-close-offset`: `0.625rem`
- `tag-filled-basic-background-color`: `#edf1f7`, following `color-basic-default`
- `tag-filled-basic-border-color`: `#edf1f7`, following `color-basic-default-border`
- `tag-filled-basic-text-color`: `#222b45`, following `color-basic-800`
- `tag-filled-basic-active-background-color`: `#e4e9f2`, following `color-basic-focus`
- `tag-filled-basic-active-border-color`: `#c5cee0`, following `color-basic-focus-border`
- `tag-filled-basic-hover-background-color`: `#f7f9fc`, following `color-basic-hover`
- `tag-filled-basic-hover-border-color`: `#f7f9fc`, following `color-basic-hover-border`
- `tag-filled-basic-selected-background-color`: `#e4e9f2`, following `color-basic-active`
- `tag-filled-basic-selected-border-color`: `#e4e9f2`, following `color-basic-active-border`
- `tag-filled-primary-background-color`: `#3469d1`, following `color-primary-default`
- `tag-filled-primary-border-color`: `#3469d1`, following `color-primary-default-border`
- `tag-filled-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `tag-filled-primary-active-background-color`: `#2955b1`, following `color-primary-focus`
- `tag-filled-primary-active-border-color`: `#1e4396`, following `color-primary-focus-border`
- `tag-filled-primary-hover-background-color`: `#5c89e4`, following `color-primary-hover`
- `tag-filled-primary-hover-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `tag-filled-primary-selected-background-color`: `#2955b1`, following `color-primary-active`
- `tag-filled-primary-selected-border-color`: `#2955b1`, following `color-primary-active-border`
- `tag-filled-success-background-color`: `#03ce86`, following `color-success-default`
- `tag-filled-success-border-color`: `#03ce86`, following `color-success-default-border`
- `tag-filled-success-text-color`: `#ffffff`, following `text-control-success-color`
- `tag-filled-success-active-background-color`: `#02b184`, following `color-success-focus`
- `tag-filled-success-active-border-color`: `#00997a`, following `color-success-focus-border`
- `tag-filled-success-hover-background-color`: `#3ae195`, following `color-success-hover`
- `tag-filled-success-hover-border-color`: `#3ae195`, following `color-success-hover-border`
- `tag-filled-success-selected-background-color`: `#02b184`, following `color-success-active`
- `tag-filled-success-selected-border-color`: `#02b184`, following `color-success-active-border`
- `tag-filled-info-background-color`: `#0095ff`, following `color-info-default`
- `tag-filled-info-border-color`: `#0095ff`, following `color-info-default-border`
- `tag-filled-info-text-color`: `#ffffff`, following `text-control-info-color`
- `tag-filled-info-active-background-color`: `#006fd6`, following `color-info-focus`
- `tag-filled-info-active-border-color`: `#0057c2`, following `color-info-focus-border`
- `tag-filled-info-hover-background-color`: `#42aaff`, following `color-info-hover`
- `tag-filled-info-hover-border-color`: `#42aaff`, following `color-info-hover-border`
- `tag-filled-info-selected-background-color`: `#006fd6`, following `color-info-active`
- `tag-filled-info-selected-border-color`: `#006fd6`, following `color-info-active-border`
- `tag-filled-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `tag-filled-warning-border-color`: `#ffaa00`, following `color-warning-default-border`
- `tag-filled-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `tag-filled-warning-active-background-color`: `#db8b00`, following `color-warning-focus`
- `tag-filled-warning-active-border-color`: `#b86e00`, following `color-warning-focus-border`
- `tag-filled-warning-hover-background-color`: `#ffc94d`, following `color-warning-hover`
- `tag-filled-warning-hover-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `tag-filled-warning-selected-background-color`: `#db8b00`, following `color-warning-active`
- `tag-filled-warning-selected-border-color`: `#db8b00`, following `color-warning-active-border`
- `tag-filled-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `tag-filled-danger-border-color`: `#ff3d71`, following `color-danger-default-border`
- `tag-filled-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `tag-filled-danger-active-background-color`: `#db2c66`, following `color-danger-focus`
- `tag-filled-danger-active-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `tag-filled-danger-hover-background-color`: `#ff708d`, following `color-danger-hover`
- `tag-filled-danger-hover-border-color`: `#ff708d`, following `color-danger-hover-border`
- `tag-filled-danger-selected-background-color`: `#db2c66`, following `color-danger-active`
- `tag-filled-danger-selected-border-color`: `#db2c66`, following `color-danger-active-border`
- `tag-filled-control-background-color`: `#ffffff`, following `color-control-default`
- `tag-filled-control-border-color`: `#ffffff`, following `color-control-default-border`
- `tag-filled-control-text-color`: `#222b45`, following `color-basic-800`
- `tag-filled-control-active-background-color`: `#f7f9fc`, following `color-control-hover`
- `tag-filled-control-active-border-color`: `#f7f9fc`, following `color-control-hover-border`
- `tag-filled-control-hover-background-color`: `#edf1f7`, following `color-control-focus`
- `tag-filled-control-hover-border-color`: `#c5cee0`, following `color-control-focus-border`
- `tag-filled-control-selected-background-color`: `#edf1f7`, following `color-control-active`
- `tag-filled-control-selected-border-color`: `#edf1f7`, following `color-control-active-border`
- `tag-outline-basic-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-default`
- `tag-outline-basic-border-color`: `#8f9bb3`, following `color-basic-transparent-default-border`
- `tag-outline-basic-text-color`: `#8f9bb3`, following `text-hint-color`
- `tag-outline-basic-active-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-focus`
- `tag-outline-basic-active-border-color`: `#8f9bb3`, following `color-basic-transparent-focus-border`
- `tag-outline-basic-active-text-color`: `#8f9bb3`, following `text-hint-color`
- `tag-outline-basic-hover-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-hover`
- `tag-outline-basic-hover-border-color`: `#8f9bb3`, following `color-basic-transparent-hover-border`
- `tag-outline-basic-hover-text-color`: `#8f9bb3`, following `text-hint-color`
- `tag-outline-basic-selected-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-active`
- `tag-outline-basic-selected-border-color`: `#8f9bb3`, following `color-basic-transparent-active-border`
- `tag-outline-basic-selected-text-color`: `#222b45`, following `text-basic-color`
- `tag-outline-primary-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `tag-outline-primary-border-color`: `#3469d1`, following `color-primary-transparent-default-border`
- `tag-outline-primary-text-color`: `#3469d1`, following `text-primary-color`
- `tag-outline-primary-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `tag-outline-primary-active-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `tag-outline-primary-active-text-color`: `#3469d1`, following `text-primary-color`
- `tag-outline-primary-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `tag-outline-primary-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `tag-outline-primary-hover-text-color`: `#3469d1`, following `text-primary-color`
- `tag-outline-primary-selected-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `tag-outline-primary-selected-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `tag-outline-primary-selected-text-color`: `#3469d1`, following `text-primary-color`
- `tag-outline-success-background-color`: `rgba(3, 206, 134, 0.08)`, following `color-success-transparent-default`
- `tag-outline-success-border-color`: `#03ce86`, following `color-success-transparent-default-border`
- `tag-outline-success-text-color`: `#03ce86`, following `text-success-color`
- `tag-outline-success-active-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-focus`
- `tag-outline-success-active-border-color`: `#03ce86`, following `color-success-transparent-focus-border`
- `tag-outline-success-active-text-color`: `#03ce86`, following `text-success-color`
- `tag-outline-success-hover-background-color`: `rgba(3, 206, 134, 0.16)`, following `color-success-transparent-hover`
- `tag-outline-success-hover-border-color`: `#03ce86`, following `color-success-transparent-hover-border`
- `tag-outline-success-hover-text-color`: `#03ce86`, following `text-success-color`
- `tag-outline-success-selected-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-active`
- `tag-outline-success-selected-border-color`: `#03ce86`, following `color-success-transparent-active-border`
- `tag-outline-success-selected-text-color`: `#03ce86`, following `text-success-color`
- `tag-outline-info-background-color`: `rgba(0, 149, 255, 0.08)`, following `color-info-transparent-default`
- `tag-outline-info-border-color`: `#0095ff`, following `color-info-transparent-default-border`
- `tag-outline-info-text-color`: `#0095ff`, following `text-info-color`
- `tag-outline-info-active-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-focus`
- `tag-outline-info-active-border-color`: `#0095ff`, following `color-info-transparent-focus-border`
- `tag-outline-info-active-text-color`: `#0095ff`, following `text-info-color`
- `tag-outline-info-hover-background-color`: `rgba(0, 149, 255, 0.16)`, following `color-info-transparent-hover`
- `tag-outline-info-hover-border-color`: `#0095ff`, following `color-info-transparent-hover-border`
- `tag-outline-info-hover-text-color`: `#0095ff`, following `text-info-color`
- `tag-outline-info-selected-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-active`
- `tag-outline-info-selected-border-color`: `#0095ff`, following `color-info-transparent-active-border`
- `tag-outline-info-selected-text-color`: `#0095ff`, following `text-info-color`
- `tag-outline-warning-background-color`: `rgba(255, 170, 0, 0.08)`, following `color-warning-transparent-default`
- `tag-outline-warning-border-color`: `#ffaa00`, following `color-warning-transparent-default-border`
- `tag-outline-warning-text-color`: `#ffaa00`, following `text-warning-color`
- `tag-outline-warning-active-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-focus`
- `tag-outline-warning-active-border-color`: `#ffaa00`, following `color-warning-transparent-focus-border`
- `tag-outline-warning-active-text-color`: `#ffaa00`, following `text-warning-color`
- `tag-outline-warning-hover-background-color`: `rgba(255, 170, 0, 0.16)`, following `color-warning-transparent-hover`
- `tag-outline-warning-hover-border-color`: `#ffaa00`, following `color-warning-transparent-hover-border`
- `tag-outline-warning-hover-text-color`: `#ffaa00`, following `text-warning-color`
- `tag-outline-warning-selected-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-active`
- `tag-outline-warning-selected-border-color`: `#ffaa00`, following `color-warning-transparent-active-border`
- `tag-outline-warning-selected-text-color`: `#ffaa00`, following `text-warning-color`
- `tag-outline-danger-background-color`: `rgba(255, 61, 113, 0.08)`, following `color-danger-transparent-default`
- `tag-outline-danger-border-color`: `#ff3d71`, following `color-danger-transparent-default-border`
- `tag-outline-danger-text-color`: `#ff3d71`, following `text-danger-color`
- `tag-outline-danger-active-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-focus`
- `tag-outline-danger-active-border-color`: `#ff3d71`, following `color-danger-transparent-focus-border`
- `tag-outline-danger-active-text-color`: `#ff3d71`, following `text-danger-color`
- `tag-outline-danger-hover-background-color`: `rgba(255, 61, 113, 0.16)`, following `color-danger-transparent-hover`
- `tag-outline-danger-hover-border-color`: `#ff3d71`, following `color-danger-transparent-hover-border`
- `tag-outline-danger-hover-text-color`: `#ff3d71`, following `text-danger-color`
- `tag-outline-danger-selected-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-active`
- `tag-outline-danger-selected-border-color`: `#ff3d71`, following `color-danger-transparent-active-border`
- `tag-outline-danger-selected-text-color`: `#ff3d71`, following `text-danger-color`
- `tag-outline-control-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `tag-outline-control-border-color`: `#ffffff`, following `color-control-transparent-default-border`
- `tag-outline-control-text-color`: `#ffffff`, following `text-control-color`
- `tag-outline-control-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `tag-outline-control-active-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `tag-outline-control-active-text-color`: `#ffffff`, following `text-control-color`
- `tag-outline-control-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `tag-outline-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `tag-outline-control-hover-text-color`: `#ffffff`, following `text-control-color`
- `tag-outline-control-selected-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `tag-outline-control-selected-border-color`: `#ffffff`, following `color-control-transparent-active-border`
- `tag-outline-control-selected-text-color`: `#ffffff`, following `text-control-color`
- `tag-hero-text-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `button-hero-text-shadow`
- `tag-hero-gradient-direction`: `to right`, following `button-hero-gradient-direction`
- `tag-hero-gradient-midpoint`: `50%`, following `button-hero-gradient-midpoint`
- `tag-hero-bevel-size`: `0 0 0 0`, following `button-hero-bevel-size`
- `tag-hero-glow-size`: `0 0 0 0`, following `button-hero-glow-size`
- `tag-hero-shadow`: `0 0 rgba(0, 0, 0, 0)`, following `button-hero-shadow`
- `tag-hero-basic-text-color`: `#8f9bb3`, following `button-hero-basic-text-color`
- `tag-hero-basic-bevel-color`: `#8f9bb3`, following `button-hero-basic-bevel-color`
- `tag-hero-basic-glow-color`: `#2e3a59`, following `button-hero-basic-glow-color`
- `tag-hero-basic-left-background-color`: `#f7f9fc`, following `button-hero-basic-left-background-color`
- `tag-hero-basic-right-background-color`: `#edf1f7`, following `button-hero-basic-right-background-color`
- `tag-hero-basic-active-left-background-color`: `#edf1f7`, following `button-hero-basic-focus-left-background-color`
- `tag-hero-basic-active-right-background-color`: `#e4e9f2`, following `button-hero-basic-focus-right-background-color`
- `tag-hero-basic-hover-left-background-color`: `#ffffff`, following `button-hero-basic-hover-left-background-color`
- `tag-hero-basic-hover-right-background-color`: `#f7f9fc`, following `button-hero-basic-hover-right-background-color`
- `tag-hero-basic-selected-left-background-color`: `#edf1f7`, following `button-hero-basic-active-left-background-color`
- `tag-hero-basic-selected-right-background-color`: `#e4e9f2`, following `button-hero-basic-active-right-background-color`
- `tag-hero-primary-text-color`: `#ffffff`, following `button-hero-primary-text-color`
- `tag-hero-primary-bevel-color`: `#2955b1`, following `button-hero-primary-bevel-color`
- `tag-hero-primary-glow-color`: `#1e4396`, following `button-hero-primary-glow-color`
- `tag-hero-primary-left-background-color`: `#5c89e4`, following `button-hero-primary-left-background-color`
- `tag-hero-primary-right-background-color`: `#3469d1`, following `button-hero-primary-right-background-color`
- `tag-hero-primary-active-left-background-color`: `#3469d1`, following `button-hero-primary-focus-left-background-color`
- `tag-hero-primary-active-right-background-color`: `#2955b1`, following `button-hero-primary-focus-right-background-color`
- `tag-hero-primary-hover-left-background-color`: `#a0baf5`, following `button-hero-primary-hover-left-background-color`
- `tag-hero-primary-hover-right-background-color`: `#5c89e4`, following `button-hero-primary-hover-right-background-color`
- `tag-hero-primary-selected-left-background-color`: `#3469d1`, following `button-hero-primary-active-left-background-color`
- `tag-hero-primary-selected-right-background-color`: `#2955b1`, following `button-hero-primary-active-right-background-color`
- `tag-hero-success-text-color`: `#ffffff`, following `button-hero-success-text-color`
- `tag-hero-success-bevel-color`: `#02b184`, following `button-hero-success-bevel-color`
- `tag-hero-success-glow-color`: `#00997a`, following `button-hero-success-glow-color`
- `tag-hero-success-left-background-color`: `#3ae195`, following `button-hero-success-left-background-color`
- `tag-hero-success-right-background-color`: `#03ce86`, following `button-hero-success-right-background-color`
- `tag-hero-success-active-left-background-color`: `#03ce86`, following `button-hero-success-focus-left-background-color`
- `tag-hero-success-active-right-background-color`: `#02b184`, following `button-hero-success-focus-right-background-color`
- `tag-hero-success-hover-left-background-color`: `#8cfac7`, following `button-hero-success-hover-left-background-color`
- `tag-hero-success-hover-right-background-color`: `#3ae195`, following `button-hero-success-hover-right-background-color`
- `tag-hero-success-selected-left-background-color`: `#03ce86`, following `button-hero-success-active-left-background-color`
- `tag-hero-success-selected-right-background-color`: `#02b184`, following `button-hero-success-active-right-background-color`
- `tag-hero-info-text-color`: `#ffffff`, following `button-hero-info-text-color`
- `tag-hero-info-bevel-color`: `#006fd6`, following `button-hero-info-bevel-color`
- `tag-hero-info-glow-color`: `#0057c2`, following `button-hero-info-glow-color`
- `tag-hero-info-left-background-color`: `#42aaff`, following `button-hero-info-left-background-color`
- `tag-hero-info-right-background-color`: `#0095ff`, following `button-hero-info-right-background-color`
- `tag-hero-info-active-left-background-color`: `#0095ff`, following `button-hero-info-focus-left-background-color`
- `tag-hero-info-active-right-background-color`: `#006fd6`, following `button-hero-info-focus-right-background-color`
- `tag-hero-info-hover-left-background-color`: `#94cbff`, following `button-hero-info-hover-left-background-color`
- `tag-hero-info-hover-right-background-color`: `#42aaff`, following `button-hero-info-hover-right-background-color`
- `tag-hero-info-selected-left-background-color`: `#0095ff`, following `button-hero-info-active-left-background-color`
- `tag-hero-info-selected-right-background-color`: `#006fd6`, following `button-hero-info-active-right-background-color`
- `tag-hero-warning-text-color`: `#ffffff`, following `button-hero-warning-text-color`
- `tag-hero-warning-bevel-color`: `#db8b00`, following `button-hero-warning-bevel-color`
- `tag-hero-warning-glow-color`: `#b86e00`, following `button-hero-warning-glow-color`
- `tag-hero-warning-left-background-color`: `#ffc94d`, following `button-hero-warning-left-background-color`
- `tag-hero-warning-right-background-color`: `#ffaa00`, following `button-hero-warning-right-background-color`
- `tag-hero-warning-active-left-background-color`: `#ffaa00`, following `button-hero-warning-focus-left-background-color`
- `tag-hero-warning-active-right-background-color`: `#db8b00`, following `button-hero-warning-focus-right-background-color`
- `tag-hero-warning-hover-left-background-color`: `#ffe59e`, following `button-hero-warning-hover-left-background-color`
- `tag-hero-warning-hover-right-background-color`: `#ffc94d`, following `button-hero-warning-hover-right-background-color`
- `tag-hero-warning-selected-left-background-color`: `#ffaa00`, following `button-hero-warning-active-left-background-color`
- `tag-hero-warning-selected-right-background-color`: `#db8b00`, following `button-hero-warning-active-right-background-color`
- `tag-hero-danger-text-color`: `#ffffff`, following `button-hero-danger-text-color`
- `tag-hero-danger-bevel-color`: `#db2c66`, following `button-hero-danger-bevel-color`
- `tag-hero-danger-glow-color`: `#b81d5b`, following `button-hero-danger-glow-color`
- `tag-hero-danger-left-background-color`: `#ff708d`, following `button-hero-danger-left-background-color`
- `tag-hero-danger-right-background-color`: `#ff3d71`, following `button-hero-danger-right-background-color`
- `tag-hero-danger-active-left-background-color`: `#ff3d71`, following `button-hero-danger-focus-left-background-color`
- `tag-hero-danger-active-right-background-color`: `#db2c66`, following `button-hero-danger-focus-right-background-color`
- `tag-hero-danger-hover-left-background-color`: `#ffa8b4`, following `button-hero-danger-hover-left-background-color`
- `tag-hero-danger-hover-right-background-color`: `#ff708d`, following `button-hero-danger-hover-right-background-color`
- `tag-hero-danger-selected-left-background-color`: `#ff3d71`, following `button-hero-danger-active-left-background-color`
- `tag-hero-danger-selected-right-background-color`: `#db2c66`, following `button-hero-danger-active-right-background-color`
- `tag-hero-control-text-color`: `#222b45`, following `button-hero-control-text-color`
- `tag-hero-control-bevel-color`: `#8f9bb3`, following `button-hero-control-bevel-color`
- `tag-hero-control-glow-color`: `#2e3a59`, following `button-hero-control-glow-color`
- `tag-hero-control-left-background-color`: `#ffffff`, following `button-hero-control-left-background-color`
- `tag-hero-control-right-background-color`: `#ffffff`, following `button-hero-control-right-background-color`
- `tag-hero-control-active-left-background-color`: `#f7f9fc`, following `button-hero-control-focus-left-background-color`
- `tag-hero-control-active-right-background-color`: `#edf1f7`, following `button-hero-control-focus-right-background-color`
- `tag-hero-control-hover-left-background-color`: `#ffffff`, following `button-hero-control-hover-left-background-color`
- `tag-hero-control-hover-right-background-color`: `#f7f9fc`, following `button-hero-control-hover-right-background-color`
- `tag-hero-control-selected-left-background-color`: `#f7f9fc`, following `button-hero-control-active-left-background-color`
- `tag-hero-control-selected-right-background-color`: `#edf1f7`, following `button-hero-control-active-right-background-color`

This page on the web: https://liquid-js.github.io/lyra/components/forms/tag/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
