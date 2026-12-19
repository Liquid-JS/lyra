# Checkbox

## NbCheckboxComponent

A checkbox with a label, coloured by its status.

### Example: Showcase

`checkbox/checkbox-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCheckboxComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-checkbox-showcase',
    templateUrl: './checkbox-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent]
})
export class CheckboxShowcaseComponent {
    checked = false

    toggle(checked: boolean) {
        this.checked = checked
    }
}
```

`checkbox/checkbox-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-checkbox (checkedChange)="toggle($event)">Toggle me</nb-checkbox>
    </nb-card-body>
    <nb-card-body>
        <span>Checked:</span> {{ checked }}
    </nb-card-body>
</nb-card>
```

### Installation

Import `NbCheckboxComponent` into your standalone component:
```ts
@Component({
  imports: [NbCheckboxComponent],
})
export class PageComponent { }
```

### Usage

`status` colours the checkbox; on a dark or coloured surface, e.g. a dark card, `control` draws it and its label light:

### Example: Colored Checkboxes

`checkbox/checkbox-status.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCheckboxComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-checkbox-status',
    templateUrl: './checkbox-status.component.html',
    styleUrls: ['./checkbox-status.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent]
})
export class CheckboxStatusComponent {}
```

`checkbox/checkbox-status.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-checkbox status="basic">Basic</nb-checkbox>
        <nb-checkbox status="primary">Primary</nb-checkbox>
        <nb-checkbox status="success">Success</nb-checkbox>
        <nb-checkbox status="danger">Danger</nb-checkbox>
        <nb-checkbox status="warning">Warning</nb-checkbox>
        <nb-checkbox status="info">Info</nb-checkbox>
        <div class="control-status-example">
            <nb-checkbox status="control">Control</nb-checkbox>
        </div>
    </nb-card-body>
</nb-card>
```

`checkbox/checkbox-status.component.scss`:

```scss
nb-card-body.example-items-rows {
    align-items: center;
}

nb-checkbox:not(:only-child) {
    margin-inline-end: 1rem;
}
```

An `indeterminate` checkbox is neither checked nor unchecked, e.g. for a list with some items checked:

### Example: Indeterminate Checkbox

`checkbox/checkbox-indeterminate.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCheckboxComponent, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-checkbox-indeterminate',
    templateUrl: './checkbox-indeterminate.component.html',
    styles: [
        `
      button {
        display: block;
        margin-top: 1rem;
      }
    `
    ],
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent, NbButtonComponent]
})
export class CheckboxIndeterminateComponent {}
```

`checkbox/checkbox-indeterminate.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-checkbox indeterminate
            #checkbox>Indeterminate</nb-checkbox>

        @if (!checkbox.isIndeterminate()) {
        <button nbButton
            size="small"
            (click)="checkbox.isIndeterminate.set(true)">
            Set indeterminate
        </button>
        }
    </nb-card-body>
</nb-card>
```

Checkboxes come in five sizes: `tiny`, `small`, `medium` (default), `large` and `giant`.

### Example: Checkbox sizes

`checkbox/checkbox-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbCheckboxComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-checkbox-sizes',
    templateUrl: './checkbox-sizes.component.html',
    // The sizes side by side, centred on one line.
    styles: `
    nb-card-body {
      align-items: center;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent]
})
export class CheckboxSizesComponent {}
```

`checkbox/checkbox-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-checkbox size="tiny"
            checked>Tiny</nb-checkbox>
        <nb-checkbox size="small"
            checked>Small</nb-checkbox>
        <nb-checkbox size="medium"
            checked>Medium</nb-checkbox>
        <nb-checkbox size="large"
            checked>Large</nb-checkbox>
        <nb-checkbox size="giant"
            checked>Giant</nb-checkbox>
    </nb-card-body>
</nb-card>
```

`disabled` disables the checkbox, as does its form control:

### Example: Disabled Checkbox

`checkbox/checkbox-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCheckboxComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-checkbox-disabled',
    templateUrl: './checkbox-disabled.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent]
})
export class CheckboxDisabledComponent {}
```

`checkbox/checkbox-disabled.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-checkbox disabled>Disabled</nb-checkbox>
        <nb-checkbox [checked]="true"
            indeterminate
            disabled>Indeterminate disabled</nb-checkbox>
        <nb-checkbox [checked]="true"
            disabled>Checked disabled</nb-checkbox>
    </nb-card-body>
</nb-card>
```

A `fullWidth` checkbox spans its row, and its text the room beside the box, so what it holds can lay out across the
row, e.g. a price at its end, the whole row checking it:
```html
<nb-checkbox fullWidth>
  <span style="display: flex; justify-content: space-between">Breakfast <span>$12</span></span>
</nb-checkbox>
```

### Inputs

- `aria-label`: `string` — The checkbox's name where it has no text of its own, e.g. one in a table's row: its native input takes it.
- `aria-labelledby`: `string` — Id of the element that names the checkbox, e.g. a heading over it: its native input takes it. Bind it as `[aria-labelledby]` (or set it as a plain attribute); `[attr.aria-labelledby]` bypasses the checkbox.
- `checked`: `boolean` — Whether the checkbox is checked; a user or a form control changes it from there.
- `disabled`: `boolean` — Disables the checkbox; a form control's disabled state does too.
- `fullWidth`: `boolean` — Spans its row, its text the room beside the box, e.g. for content at the row's end.
- `indeterminate`: `boolean` — Shows the checkbox as indeterminate, neither checked nor unchecked, until a user clicks it.
- `size`: `NbComponentSize | undefined` — Checkbox size: `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — Checkbox status: `basic` (default), `primary`, `success`, `warning`, `danger`, `info`, `control` or a custom one. With `nbValidation`, its error or success status takes over.

### Outputs

- `checkedChange`: `boolean` — Emits when a user checks or unchecks the checkbox, not when a form control sets it.

### Properties

- `isChecked`: `WritableSignal<boolean>` — Whether the checkbox is checked: the `checked` input, until a user or a form changes it.
- `isDisabled`: `WritableSignal<boolean>` — Whether the checkbox is disabled: the `disabled` input, until a form changes it.
- `isIndeterminate`: `WritableSignal<boolean>` — Whether the checkbox is indeterminate: the `indeterminate` input, until a user checks the checkbox.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `onChange(): void`
- `onTouched(): void`
- `registerOnChange(fn: (value: boolean) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(val: boolean): void`
- `setTouched(): void`
- `updateValueAndIndeterminate(event: Event): void`
- `writeValue(value: boolean | null): void`

### Theme variables

- `checkbox-tiny-height`: `0.875rem`
- `checkbox-tiny-width`: `0.875rem`
- `checkbox-small-height`: `1rem`
- `checkbox-small-width`: `1rem`
- `checkbox-medium-height`: `1.25rem`
- `checkbox-medium-width`: `1.25rem`
- `checkbox-large-height`: `1.5rem`
- `checkbox-large-width`: `1.5rem`
- `checkbox-giant-height`: `1.75rem`
- `checkbox-giant-width`: `1.75rem`
- `checkbox-border-style`: `solid`
- `checkbox-border-width`: `1px`
- `checkbox-border-radius`: `0.1875rem`, following `border-radius`
- `checkbox-outline-width`: `0.375rem`, following `outline-width`
- `checkbox-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `checkbox-text-font-family`: `Inter, sans-serif`, following `text-subtitle-2-font-family`
- `checkbox-tiny-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `checkbox-tiny-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `checkbox-tiny-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `checkbox-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `checkbox-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `checkbox-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `checkbox-medium-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `checkbox-medium-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `checkbox-medium-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `checkbox-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `checkbox-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `checkbox-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `checkbox-giant-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `checkbox-giant-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `checkbox-giant-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `checkbox-text-space`: `0.6875rem`
- `checkbox-padding`: `0`
- `checkbox-focus-inset-shadow-length`: `0,0,0,100vmax`
- `checkbox-basic-text-color`: `#222b45`, following `text-basic-color`
- `checkbox-basic-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-default`
- `checkbox-basic-border-color`: `#8f9bb3`, following `color-basic-transparent-default-border`
- `checkbox-basic-checked-background-color`: `#3469d1`, following `color-primary-default`
- `checkbox-basic-checked-border-color`: `#3469d1`, following `color-primary-default-border`
- `checkbox-basic-checked-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-basic-indeterminate-background-color`: `#3469d1`, following `color-primary-default`
- `checkbox-basic-indeterminate-border-color`: `#3469d1`, following `color-primary-default-border`
- `checkbox-basic-indeterminate-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-basic-focus-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-focus`
- `checkbox-basic-focus-border-color`: `#8f9bb3`, following `color-basic-transparent-focus-border`
- `checkbox-basic-focus-checked-background-color`: `#2955b1`, following `color-primary-focus`
- `checkbox-basic-focus-checked-border-color`: `#1e4396`, following `color-primary-focus-border`
- `checkbox-basic-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `checkbox-basic-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `checkbox-basic-hover-checked-background-color`: `#5c89e4`, following `color-primary-hover`
- `checkbox-basic-hover-checked-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `checkbox-basic-active-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-active`
- `checkbox-basic-active-border-color`: `#8f9bb3`, following `color-basic-transparent-active-border`
- `checkbox-basic-active-checked-background-color`: `#2955b1`, following `color-primary-active`
- `checkbox-basic-active-checked-border-color`: `#2955b1`, following `color-primary-active-border`
- `checkbox-basic-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `checkbox-basic-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `checkbox-basic-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `checkbox-basic-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-basic-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-primary-text-color`: `#222b45`, following `text-basic-color`
- `checkbox-primary-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `checkbox-primary-border-color`: `#3469d1`, following `color-primary-transparent-default-border`
- `checkbox-primary-checked-background-color`: `#3469d1`, following `color-primary-default`
- `checkbox-primary-checked-border-color`: `#3469d1`, following `color-primary-default-border`
- `checkbox-primary-checked-checkmark-color`: `#ffffff`, following `text-control-primary-color`
- `checkbox-primary-indeterminate-background-color`: `#3469d1`, following `color-primary-default`
- `checkbox-primary-indeterminate-border-color`: `#3469d1`, following `color-primary-default-border`
- `checkbox-primary-indeterminate-checkmark-color`: `#ffffff`, following `text-control-primary-color`
- `checkbox-primary-focus-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `checkbox-primary-focus-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `checkbox-primary-focus-checked-background-color`: `#2955b1`, following `color-primary-focus`
- `checkbox-primary-focus-checked-border-color`: `#1e4396`, following `color-primary-focus-border`
- `checkbox-primary-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `checkbox-primary-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `checkbox-primary-hover-checked-background-color`: `#5c89e4`, following `color-primary-hover`
- `checkbox-primary-hover-checked-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `checkbox-primary-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `checkbox-primary-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `checkbox-primary-active-checked-background-color`: `#2955b1`, following `color-primary-active`
- `checkbox-primary-active-checked-border-color`: `#2955b1`, following `color-primary-active-border`
- `checkbox-primary-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `checkbox-primary-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `checkbox-primary-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `checkbox-primary-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-primary-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-success-text-color`: `#222b45`, following `text-basic-color`
- `checkbox-success-background-color`: `rgba(3, 206, 134, 0.08)`, following `color-success-transparent-default`
- `checkbox-success-border-color`: `#03ce86`, following `color-success-transparent-default-border`
- `checkbox-success-checked-background-color`: `#03ce86`, following `color-success-default`
- `checkbox-success-checked-border-color`: `#03ce86`, following `color-success-default-border`
- `checkbox-success-checked-checkmark-color`: `#ffffff`, following `text-control-success-color`
- `checkbox-success-indeterminate-background-color`: `#03ce86`, following `color-success-default`
- `checkbox-success-indeterminate-border-color`: `#03ce86`, following `color-success-default-border`
- `checkbox-success-indeterminate-checkmark-color`: `#ffffff`, following `text-control-success-color`
- `checkbox-success-focus-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-focus`
- `checkbox-success-focus-border-color`: `#03ce86`, following `color-success-transparent-focus-border`
- `checkbox-success-focus-checked-background-color`: `#02b184`, following `color-success-focus`
- `checkbox-success-focus-checked-border-color`: `#00997a`, following `color-success-focus-border`
- `checkbox-success-hover-background-color`: `rgba(3, 206, 134, 0.16)`, following `color-success-transparent-hover`
- `checkbox-success-hover-border-color`: `#03ce86`, following `color-success-transparent-hover-border`
- `checkbox-success-hover-checked-background-color`: `#3ae195`, following `color-success-hover`
- `checkbox-success-hover-checked-border-color`: `#3ae195`, following `color-success-hover-border`
- `checkbox-success-active-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-active`
- `checkbox-success-active-border-color`: `#03ce86`, following `color-success-transparent-active-border`
- `checkbox-success-active-checked-background-color`: `#02b184`, following `color-success-active`
- `checkbox-success-active-checked-border-color`: `#02b184`, following `color-success-active-border`
- `checkbox-success-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `checkbox-success-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `checkbox-success-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `checkbox-success-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-success-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-info-text-color`: `#222b45`, following `text-basic-color`
- `checkbox-info-background-color`: `rgba(0, 149, 255, 0.08)`, following `color-info-transparent-default`
- `checkbox-info-border-color`: `#0095ff`, following `color-info-transparent-default-border`
- `checkbox-info-checked-background-color`: `#0095ff`, following `color-info-default`
- `checkbox-info-checked-border-color`: `#0095ff`, following `color-info-default-border`
- `checkbox-info-checked-checkmark-color`: `#ffffff`, following `text-control-info-color`
- `checkbox-info-indeterminate-background-color`: `#0095ff`, following `color-info-default`
- `checkbox-info-indeterminate-border-color`: `#0095ff`, following `color-info-default-border`
- `checkbox-info-indeterminate-checkmark-color`: `#ffffff`, following `text-control-info-color`
- `checkbox-info-focus-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-focus`
- `checkbox-info-focus-border-color`: `#0095ff`, following `color-info-transparent-focus-border`
- `checkbox-info-focus-checked-background-color`: `#006fd6`, following `color-info-focus`
- `checkbox-info-focus-checked-border-color`: `#0057c2`, following `color-info-focus-border`
- `checkbox-info-hover-background-color`: `rgba(0, 149, 255, 0.16)`, following `color-info-transparent-hover`
- `checkbox-info-hover-border-color`: `#0095ff`, following `color-info-transparent-hover-border`
- `checkbox-info-hover-checked-background-color`: `#42aaff`, following `color-info-hover`
- `checkbox-info-hover-checked-border-color`: `#42aaff`, following `color-info-hover-border`
- `checkbox-info-active-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-active`
- `checkbox-info-active-border-color`: `#0095ff`, following `color-info-transparent-active-border`
- `checkbox-info-active-checked-background-color`: `#006fd6`, following `color-info-active`
- `checkbox-info-active-checked-border-color`: `#006fd6`, following `color-info-active-border`
- `checkbox-info-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `checkbox-info-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `checkbox-info-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `checkbox-info-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-info-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-warning-text-color`: `#222b45`, following `text-basic-color`
- `checkbox-warning-background-color`: `rgba(255, 170, 0, 0.08)`, following `color-warning-transparent-default`
- `checkbox-warning-border-color`: `#ffaa00`, following `color-warning-transparent-default-border`
- `checkbox-warning-checked-background-color`: `#ffaa00`, following `color-warning-default`
- `checkbox-warning-checked-border-color`: `#ffaa00`, following `color-warning-default-border`
- `checkbox-warning-checked-checkmark-color`: `#ffffff`, following `text-control-warning-color`
- `checkbox-warning-indeterminate-background-color`: `#ffaa00`, following `color-warning-default`
- `checkbox-warning-indeterminate-border-color`: `#ffaa00`, following `color-warning-default-border`
- `checkbox-warning-indeterminate-checkmark-color`: `#ffffff`, following `text-control-warning-color`
- `checkbox-warning-focus-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-focus`
- `checkbox-warning-focus-border-color`: `#ffaa00`, following `color-warning-transparent-focus-border`
- `checkbox-warning-focus-checked-background-color`: `#db8b00`, following `color-warning-focus`
- `checkbox-warning-focus-checked-border-color`: `#b86e00`, following `color-warning-focus-border`
- `checkbox-warning-hover-background-color`: `rgba(255, 170, 0, 0.16)`, following `color-warning-transparent-hover`
- `checkbox-warning-hover-border-color`: `#ffaa00`, following `color-warning-transparent-hover-border`
- `checkbox-warning-hover-checked-background-color`: `#ffc94d`, following `color-warning-hover`
- `checkbox-warning-hover-checked-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `checkbox-warning-active-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-active`
- `checkbox-warning-active-border-color`: `#ffaa00`, following `color-warning-transparent-active-border`
- `checkbox-warning-active-checked-background-color`: `#db8b00`, following `color-warning-active`
- `checkbox-warning-active-checked-border-color`: `#db8b00`, following `color-warning-active-border`
- `checkbox-warning-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `checkbox-warning-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `checkbox-warning-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `checkbox-warning-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-warning-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-danger-text-color`: `#222b45`, following `text-basic-color`
- `checkbox-danger-background-color`: `rgba(255, 61, 113, 0.08)`, following `color-danger-transparent-default`
- `checkbox-danger-border-color`: `#ff3d71`, following `color-danger-transparent-default-border`
- `checkbox-danger-checked-background-color`: `#ff3d71`, following `color-danger-default`
- `checkbox-danger-checked-border-color`: `#ff3d71`, following `color-danger-default-border`
- `checkbox-danger-checked-checkmark-color`: `#ffffff`, following `text-control-danger-color`
- `checkbox-danger-indeterminate-background-color`: `#ff3d71`, following `color-danger-default`
- `checkbox-danger-indeterminate-border-color`: `#ff3d71`, following `color-danger-default-border`
- `checkbox-danger-indeterminate-checkmark-color`: `#ffffff`, following `text-control-danger-color`
- `checkbox-danger-focus-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-focus`
- `checkbox-danger-focus-border-color`: `#ff3d71`, following `color-danger-transparent-focus-border`
- `checkbox-danger-focus-checked-background-color`: `#db2c66`, following `color-danger-focus`
- `checkbox-danger-focus-checked-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `checkbox-danger-hover-background-color`: `rgba(255, 61, 113, 0.16)`, following `color-danger-transparent-hover`
- `checkbox-danger-hover-border-color`: `#ff3d71`, following `color-danger-transparent-hover-border`
- `checkbox-danger-hover-checked-background-color`: `#ff708d`, following `color-danger-hover`
- `checkbox-danger-hover-checked-border-color`: `#ff708d`, following `color-danger-hover-border`
- `checkbox-danger-active-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-active`
- `checkbox-danger-active-border-color`: `#ff3d71`, following `color-danger-transparent-active-border`
- `checkbox-danger-active-checked-background-color`: `#db2c66`, following `color-danger-active`
- `checkbox-danger-active-checked-border-color`: `#db2c66`, following `color-danger-active-border`
- `checkbox-danger-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `checkbox-danger-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `checkbox-danger-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `checkbox-danger-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-danger-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-control-text-color`: `#ffffff`, following `text-control-color`
- `checkbox-control-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `checkbox-control-border-color`: `#ffffff`, following `color-control-transparent-default-border`
- `checkbox-control-checked-background-color`: `#ffffff`, following `color-control-default`
- `checkbox-control-checked-border-color`: `#ffffff`, following `color-control-default-border`
- `checkbox-control-checked-checkmark-color`: `#222b45`, following `color-basic-800`
- `checkbox-control-indeterminate-background-color`: `#ffffff`, following `color-control-default`
- `checkbox-control-indeterminate-border-color`: `#ffffff`, following `color-control-default-border`
- `checkbox-control-indeterminate-checkmark-color`: `#222b45`, following `color-basic-800`
- `checkbox-control-focus-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `checkbox-control-focus-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `checkbox-control-focus-checked-background-color`: `#edf1f7`, following `color-control-focus`
- `checkbox-control-focus-checked-border-color`: `#c5cee0`, following `color-control-focus-border`
- `checkbox-control-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `checkbox-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `checkbox-control-hover-checked-background-color`: `#f7f9fc`, following `color-control-hover`
- `checkbox-control-hover-checked-border-color`: `#f7f9fc`, following `color-control-hover-border`
- `checkbox-control-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `checkbox-control-active-border-color`: `#ffffff`, following `color-control-transparent-active-border`
- `checkbox-control-active-checked-background-color`: `#edf1f7`, following `color-control-active`
- `checkbox-control-active-checked-border-color`: `#edf1f7`, following `color-control-active-border`
- `checkbox-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-control-transparent-disabled`
- `checkbox-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-transparent-disabled-border`
- `checkbox-control-disabled-checkmark-color`: `#ffffff`, following `text-control-color`
- `checkbox-control-disabled-text-color`: `#ffffff`, following `text-control-color`
- `checkbox-control-disabled-checked-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `checkbox-control-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`

This page on the web: https://liquid-js.github.io/lyra/components/forms/checkbox/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
