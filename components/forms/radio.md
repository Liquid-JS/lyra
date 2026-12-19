# Radio

## NbRadioComponent

A radio button, styled like the design system's; a native `<input type="radio">` underneath.

### Example: Showcase

`radio/radio-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbRadioGroupComponent,
    NbRadioComponent
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-radio-showcase',
    templateUrl: './radio-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbRadioGroupComponent,
        FormsModule,
        NbRadioComponent
    ]
})
export class RadioShowcaseComponent {
    options = [
        { value: 'This is value 1', label: 'Option 1' },
        { value: 'This is value 2', label: 'Option 2' },
        { value: 'This is value 3', label: 'Option 3' },
        { value: 'This is value 4', label: 'Option 4' }
    ]
    option?: string
}
```

`radio/radio-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>Selected Option: {{ option }}</nb-card-header>
    <nb-card-body>

        <nb-radio-group [(ngModel)]="option">
            @for (option of options; track option) {
            <nb-radio [value]="option.value">
                {{ option.label }}
            </nb-radio>
            }
        </nb-radio-group>

    </nb-card-body>
</nb-card>
```

### Installation

Import `NbRadioGroupComponent`, `NbRadioComponent` into your standalone component:
```ts
@Component({
  imports: [NbRadioGroupComponent, NbRadioComponent],
})
export class PageComponent { }
```

### Usage

Radios go in an `nb-radio-group`, which holds the value and binds to forms:

```html
<nb-radio-group [(ngModel)]="selectedOption">
  <nb-radio value="1">Option 1</nb-radio>
  <nb-radio value="2">Option 2</nb-radio>
  <nb-radio value="3">Option 3</nb-radio>
</nb-radio-group>
```

`disabled` disables single radios in a group:

### Example: Disabled

`radio/radio-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbRadioGroupComponent,
    NbRadioComponent
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-radio-disabled',
    templateUrl: './radio-disabled.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbRadioGroupComponent,
        FormsModule,
        NbRadioComponent
    ]
})
export class RadioDisabledComponent {
    options = [
        { value: 'This is value 1', label: 'Option 1' },
        { value: 'This is value 2', label: 'Option 2', disabled: true },
        { value: 'This is value 3', label: 'Option 3' },
        { value: 'This is value 4', label: 'Option 4', disabled: true },
        { value: 'This is value 5', label: 'Option 5' }
    ]
    option?: string
}
```

`radio/radio-disabled.component.html`:

```html
<nb-card>
    <nb-card-header>Selected Option: {{ option }}</nb-card-header>
    <nb-card-body>

        <nb-radio-group [(ngModel)]="option">
            @for (option of options; track option) {
            <nb-radio [disabled]="option.disabled"
                [value]="option.value">
                {{ option.label }}
            </nb-radio>
            }
        </nb-radio-group>

    </nb-card-body>
</nb-card>
```

A `fullWidth` radio spans its row, and its text the room beside the circle, so what it holds can lay out across
the row, e.g. a time at its end, the whole row selecting it:
```html
<nb-radio fullWidth value="morning">
  <span style="display: flex; justify-content: space-between">Morning <span>9:00–12:00</span></span>
</nb-radio>
```

### Inputs

- `aria-label`: `string` — The radio's name for screen readers where it has no text of its own, e.g. a colour swatch: its native input takes it.
- `aria-labelledby`: `string` — Id of the element that names the radio: its native input takes it. Bind it as `[aria-labelledby]` (or set it as a plain attribute); `[attr.aria-labelledby]` bypasses the radio.
- `checked`: `boolean` — Whether the radio is checked. Inside `nb-radio-group`, the group's value decides; a checked radio sets the group's value when the group has none.
- `disabled`: `boolean` — Disables the radio. Inside `nb-radio-group`, the group's `disabled` takes precedence once it's set.
- `fullWidth`: `boolean` — Spans its row, its text the room beside the circle, e.g. for content at the row's end.
- `name`: `string` — The native input's name; inside `nb-radio-group`, the group's name is used.
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium` (default), `large` or `giant`; in a group, the group's.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `success`, `warning`, `danger`, `info` or `control`. In a group, the group's, unless it's set, e.g. on a highlighted option; while the group's `nbValidation` shows errors or success, its status.
- `value`: `unknown` — The value the group takes when the radio is checked.

### Outputs

- `checkedChange`: `boolean` — Emits whether the radio is checked as that changes, as a checkbox's `checkedChange` does: when the user checks it, and when checking another radio of its group unchecks it. For the value, listen to the group's `valueChange`.

### Properties

- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `onChange(event: Event): void`
- `onClick(event: Event): void`

### Theme variables

- `radio-tiny-width`: `0.875rem`
- `radio-tiny-height`: `0.875rem`
- `radio-small-width`: `1rem`
- `radio-small-height`: `1rem`
- `radio-medium-width`: `1.25rem`
- `radio-medium-height`: `1.25rem`
- `radio-label-padding`: `0.375rem,0`
- `radio-large-width`: `1.5rem`
- `radio-large-height`: `1.5rem`
- `radio-giant-width`: `1.75rem`
- `radio-giant-height`: `1.75rem`
- `radio-border-style`: `solid`
- `radio-border-width`: `1px`
- `radio-text-font-family`: `Inter, sans-serif`, following `text-subtitle-2-font-family`
- `radio-text-padding`: `0.5rem`
- `radio-tiny-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `radio-tiny-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `radio-tiny-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `radio-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `radio-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `radio-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `radio-medium-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `radio-medium-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `radio-medium-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `radio-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `radio-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `radio-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `radio-giant-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `radio-giant-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `radio-giant-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `radio-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `radio-outline-width`: `0.375rem`, following `outline-width`
- `radio-basic-text-color`: `#222b45`, following `text-basic-color`
- `radio-basic-border-color`: `#8f9bb3`, following `color-basic-transparent-default-border`
- `radio-basic-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-default`
- `radio-basic-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-basic-checked-border-color`: `#3469d1`, following `color-primary-default-border`
- `radio-basic-inner-circle-color`: `#3469d1`, following `color-primary-default`
- `radio-basic-focus-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `radio-basic-focus-inner-circle-color`: `#2955b1`, following `color-primary-focus`
- `radio-basic-focus-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `radio-basic-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-basic-focus-checked-border-color`: `#1e4396`, following `color-primary-focus-border`
- `radio-basic-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `radio-basic-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `radio-basic-hover-inner-circle-color`: `#5c89e4`, following `color-primary-hover`
- `radio-basic-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-basic-hover-checked-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `radio-basic-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `radio-basic-active-inner-circle-color`: `#2955b1`, following `color-primary-active`
- `radio-basic-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `radio-basic-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-basic-active-checked-border-color`: `#2955b1`, following `color-primary-active-border`
- `radio-basic-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `radio-basic-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `radio-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `radio-basic-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-basic-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-basic-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-primary-text-color`: `#222b45`, following `text-basic-color`
- `radio-primary-border-color`: `#3469d1`, following `color-primary-transparent-default-border`
- `radio-primary-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `radio-primary-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-primary-checked-border-color`: `#3469d1`, following `color-primary-default-border`
- `radio-primary-inner-circle-color`: `#3469d1`, following `color-primary-default`
- `radio-primary-focus-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `radio-primary-focus-inner-circle-color`: `#2955b1`, following `color-primary-focus`
- `radio-primary-focus-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `radio-primary-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-primary-focus-checked-border-color`: `#1e4396`, following `color-primary-focus-border`
- `radio-primary-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `radio-primary-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `radio-primary-hover-inner-circle-color`: `#5c89e4`, following `color-primary-hover`
- `radio-primary-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-primary-hover-checked-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `radio-primary-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `radio-primary-active-inner-circle-color`: `#2955b1`, following `color-primary-active`
- `radio-primary-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `radio-primary-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-primary-active-checked-border-color`: `#2955b1`, following `color-primary-active-border`
- `radio-primary-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `radio-primary-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `radio-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `radio-primary-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-primary-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-primary-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-success-text-color`: `#222b45`, following `text-basic-color`
- `radio-success-border-color`: `#03ce86`, following `color-success-transparent-default-border`
- `radio-success-background-color`: `rgba(3, 206, 134, 0.08)`, following `color-success-transparent-default`
- `radio-success-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-success-checked-border-color`: `#03ce86`, following `color-success-default-border`
- `radio-success-inner-circle-color`: `#03ce86`, following `color-success-default`
- `radio-success-focus-border-color`: `#03ce86`, following `color-success-transparent-focus-border`
- `radio-success-focus-inner-circle-color`: `#02b184`, following `color-success-focus`
- `radio-success-focus-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-focus`
- `radio-success-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-success-focus-checked-border-color`: `#00997a`, following `color-success-focus-border`
- `radio-success-hover-background-color`: `rgba(3, 206, 134, 0.16)`, following `color-success-transparent-hover`
- `radio-success-hover-border-color`: `#03ce86`, following `color-success-transparent-hover-border`
- `radio-success-hover-inner-circle-color`: `#3ae195`, following `color-success-hover`
- `radio-success-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-success-hover-checked-border-color`: `#3ae195`, following `color-success-hover-border`
- `radio-success-active-border-color`: `#03ce86`, following `color-success-transparent-active-border`
- `radio-success-active-inner-circle-color`: `#02b184`, following `color-success-active`
- `radio-success-active-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-active`
- `radio-success-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-success-active-checked-border-color`: `#02b184`, following `color-success-active-border`
- `radio-success-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `radio-success-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `radio-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `radio-success-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-success-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-success-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-info-text-color`: `#222b45`, following `text-basic-color`
- `radio-info-border-color`: `#0095ff`, following `color-info-transparent-default-border`
- `radio-label-end-padding`: `1.5rem`
- `radio-info-background-color`: `rgba(0, 149, 255, 0.08)`, following `color-info-transparent-default`
- `radio-info-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-info-checked-border-color`: `#0095ff`, following `color-info-default-border`
- `radio-info-inner-circle-color`: `#0095ff`, following `color-info-default`
- `radio-info-focus-border-color`: `#0095ff`, following `color-info-transparent-focus-border`
- `radio-info-focus-inner-circle-color`: `#006fd6`, following `color-info-focus`
- `radio-info-focus-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-focus`
- `radio-info-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-info-focus-checked-border-color`: `#0057c2`, following `color-info-focus-border`
- `radio-info-hover-background-color`: `rgba(0, 149, 255, 0.16)`, following `color-info-transparent-hover`
- `radio-info-hover-border-color`: `#0095ff`, following `color-info-transparent-hover-border`
- `radio-info-hover-inner-circle-color`: `#42aaff`, following `color-info-hover`
- `radio-info-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-info-hover-checked-border-color`: `#42aaff`, following `color-info-hover-border`
- `radio-info-active-border-color`: `#0095ff`, following `color-info-transparent-active-border`
- `radio-info-active-inner-circle-color`: `#006fd6`, following `color-info-active`
- `radio-info-active-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-active`
- `radio-info-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-info-active-checked-border-color`: `#006fd6`, following `color-info-active-border`
- `radio-info-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `radio-info-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `radio-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `radio-info-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-info-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-info-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-warning-text-color`: `#222b45`, following `text-basic-color`
- `radio-warning-border-color`: `#ffaa00`, following `color-warning-transparent-default-border`
- `radio-warning-background-color`: `rgba(255, 170, 0, 0.08)`, following `color-warning-transparent-default`
- `radio-warning-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-warning-checked-border-color`: `#ffaa00`, following `color-warning-default-border`
- `radio-warning-inner-circle-color`: `#ffaa00`, following `color-warning-default`
- `radio-warning-focus-border-color`: `#ffaa00`, following `color-warning-transparent-focus-border`
- `radio-warning-focus-inner-circle-color`: `#db8b00`, following `color-warning-focus`
- `radio-warning-focus-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-focus`
- `radio-warning-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-warning-focus-checked-border-color`: `#b86e00`, following `color-warning-focus-border`
- `radio-warning-hover-background-color`: `rgba(255, 170, 0, 0.16)`, following `color-warning-transparent-hover`
- `radio-warning-hover-border-color`: `#ffaa00`, following `color-warning-transparent-hover-border`
- `radio-warning-hover-inner-circle-color`: `#ffc94d`, following `color-warning-hover`
- `radio-warning-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-warning-hover-checked-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `radio-warning-active-border-color`: `#ffaa00`, following `color-warning-transparent-active-border`
- `radio-warning-active-inner-circle-color`: `#db8b00`, following `color-warning-active`
- `radio-warning-active-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-active`
- `radio-warning-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-warning-active-checked-border-color`: `#db8b00`, following `color-warning-active-border`
- `radio-warning-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `radio-warning-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `radio-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `radio-warning-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-warning-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-warning-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-danger-text-color`: `#222b45`, following `text-basic-color`
- `radio-danger-border-color`: `#ff3d71`, following `color-danger-transparent-default-border`
- `radio-danger-background-color`: `rgba(255, 61, 113, 0.08)`, following `color-danger-transparent-default`
- `radio-danger-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-danger-checked-border-color`: `#ff3d71`, following `color-danger-default-border`
- `radio-danger-inner-circle-color`: `#ff3d71`, following `color-danger-default`
- `radio-danger-focus-border-color`: `#ff3d71`, following `color-danger-transparent-focus-border`
- `radio-danger-focus-inner-circle-color`: `#db2c66`, following `color-danger-focus`
- `radio-danger-focus-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-focus`
- `radio-danger-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-danger-focus-checked-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `radio-danger-hover-background-color`: `rgba(255, 61, 113, 0.16)`, following `color-danger-transparent-hover`
- `radio-danger-hover-border-color`: `#ff3d71`, following `color-danger-transparent-hover-border`
- `radio-danger-hover-inner-circle-color`: `#ff708d`, following `color-danger-hover`
- `radio-danger-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-danger-hover-checked-border-color`: `#ff708d`, following `color-danger-hover-border`
- `radio-danger-active-border-color`: `#ff3d71`, following `color-danger-transparent-active-border`
- `radio-danger-active-inner-circle-color`: `#db2c66`, following `color-danger-active`
- `radio-danger-active-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-active`
- `radio-danger-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-danger-active-checked-border-color`: `#db2c66`, following `color-danger-active-border`
- `radio-danger-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `radio-danger-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `radio-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `radio-danger-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-danger-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-danger-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-control-text-color`: `#ffffff`, following `text-control-color`
- `radio-control-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `radio-control-border-color`: `#ffffff`, following `color-control-transparent-default-border`
- `radio-control-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-control-checked-border-color`: `#ffffff`, following `color-control-default-border`
- `radio-control-inner-circle-color`: `#ffffff`, following `color-control-default`
- `radio-control-focus-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `radio-control-focus-inner-circle-color`: `#edf1f7`, following `color-control-focus`
- `radio-control-focus-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `radio-control-focus-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-control-focus-checked-border-color`: `#c5cee0`, following `color-control-focus-border`
- `radio-control-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `radio-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `radio-control-hover-inner-circle-color`: `#f7f9fc`, following `color-control-hover`
- `radio-control-hover-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-control-hover-checked-border-color`: `#f7f9fc`, following `color-control-hover-border`
- `radio-control-active-border-color`: `#ffffff`, following `color-control-transparent-active-border`
- `radio-control-active-inner-circle-color`: `#edf1f7`, following `color-control-active`
- `radio-control-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `radio-control-active-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-control-active-checked-border-color`: `#edf1f7`, following `color-control-active-border`
- `radio-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-control-transparent-disabled`
- `radio-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-transparent-disabled-border`
- `radio-control-disabled-text-color`: `#ffffff`, following `color-basic-100`
- `radio-control-disabled-checked-background-color`: `rgba(0, 0, 0, 0)`
- `radio-control-disabled-checked-border-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `radio-control-disabled-checked-inner-circle-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`

## NbRadioGroupComponent

A group of `nb-radio`s, which holds the value of the checked one and binds to forms:

```html
<nb-radio-group [(ngModel)]="selectedOption">
  <nb-radio value="1">Option 1</nb-radio>
  <nb-radio value="2">Option 2</nb-radio>
  <nb-radio value="3">Option 3</nb-radio>
</nb-radio-group>
```

Without forms, bind `value` and `valueChange`:

```html
<nb-radio-group [(value)]="selectedOption">
  <nb-radio value="1">Option 1</nb-radio>
  <nb-radio value="2">Option 2</nb-radio>
  <nb-radio value="3">Option 3</nb-radio>
</nb-radio-group>
```

The radios share a native name, so the browser moves between them with the arrow keys: the group's own, or the
`name` input's. Two groups with the same `name` are one group to the browser, so leave it unset unless a form
needs it, e.g. for a group shown in two places.

```html
<nb-radio-group name="my-radio-group">
  ...
</nb-radio-group>
```

A label of the group is a `label[nbLabel]` whose `for` takes the group's `nbValidation`, as for any control of
Lyra's: it labels the group for assistive technologies and marks it when it's required, also outside a form, where
it validates nothing:

```html
<label nbLabel [for]="route">Route</label>
<nb-radio-group nbValidation #route="nbValidation" [(value)]="chosen">…</nb-radio-group>
```

`status` colours the radios; on a dark or coloured surface, e.g. a dark card, `control` draws them and their labels
light:

### Example: Statuses

`radio/radio-statuses.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbComponentStatus,
    NbCardComponent,
    NbCardBodyComponent,
    NbRadioGroupComponent,
    NbRadioComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-radio-statuses',
    templateUrl: './radio-statuses.component.html',
    styleUrls: ['./radio-statuses-group.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbRadioGroupComponent, NbRadioComponent]
})
export class RadioStatusesComponent {
    options = [
        { value: 'This is value 1', label: 'Option 1', checked: true },
        { value: 'This is value 2', label: 'Option 2' },
        { value: 'This is value 3', label: 'Option 3' },
        { value: 'This is value 4', label: 'Option 4', disabled: true }
    ]

    statuses: NbComponentStatus[] = ['basic', 'primary', 'success', 'warning', 'danger', 'info', 'control']
}
```

`radio/radio-statuses.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        @for (status of statuses; track status) {
        <nb-radio-group [name]="status"
            [status]="status"
            [class.control-status-example]="status === 'control'">
            @for (option of options; track option) {
            <nb-radio [checked]="option.checked"
                [disabled]="option.disabled"
                [value]="option.value">
                {{ option.label }}
            </nb-radio>
            }
        </nb-radio-group>
        }
    </nb-card-body>
</nb-card>
```

`size` sizes them: `tiny`, `small`, `medium` (default), `large` or `giant`.

### Example: Sizes

`radio/radio-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbRadioComponent, NbRadioGroupComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-radio-sizes',
    templateUrl: './radio-sizes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbRadioGroupComponent, NbRadioComponent]
})
export class RadioSizesComponent {
    readonly sizes = ['tiny', 'small', 'medium', 'large', 'giant'] as const
}
```

`radio/radio-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        @for (size of sizes; track size) {
        <nb-radio-group [name]="'radio-sizes-' + size"
            [size]="size"
            value="on"
            [attr.aria-label]="size">
            <nb-radio value="on">On</nb-radio>
            <nb-radio value="off">Off</nb-radio>
        </nb-radio-group>
        }
    </nb-card-body>
</nb-card>
```

`disabled` disables the whole group:

### Example: Disabled group

`radio/radio-disabled-group.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbRadioGroupComponent,
    NbRadioComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-radio-disabled-group',
    templateUrl: './radio-disabled-group.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbRadioGroupComponent,
        NbRadioComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class RadioDisabledGroupComponent {
    options = [
        { value: 'This is value 1', label: 'Option 1' },
        { value: 'This is value 2', label: 'Option 2' },
        { value: 'This is value 3', label: 'Option 3' },
        { value: 'This is value 4', label: 'Option 4' },
        { value: 'This is value 5', label: 'Option 5' }
    ]

    formControl = new FormControl({
        value: 'This is value 1',
        disabled: true
    })
}
```

`radio/radio-disabled-group.component.html`:

```html
<nb-card>
    <nb-card-header> Attribute </nb-card-header>
    <nb-card-body>
        <nb-radio-group disabled
            name="disabled"
            value="This is value 1">
            @for (option of options; track option) {
            <nb-radio [value]="option.value">
                {{ option.label }}
            </nb-radio>
            }
        </nb-radio-group>
    </nb-card-body>
</nb-card>
<nb-card>
    <nb-card-header> Reactive forms </nb-card-header>
    <nb-card-body>
        <nb-radio-group [formControl]="formControl">
            @for (option of options; track option) {
            <nb-radio [value]="option.value">
                {{ option.label }}
            </nb-radio>
            }
        </nb-radio-group>
    </nb-card-body>
</nb-card>
```

With `ngModel` and reactive forms:

### Example: Radio Group with forms

`radio/radio-form.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NbCardComponent, NbCardBodyComponent, NbRadioGroupComponent, NbRadioComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-radio-form',
    templateUrl: './radio-form.component.html',
    styleUrls: ['./radio-form.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbRadioGroupComponent,
        FormsModule,
        NbRadioComponent,
        ReactiveFormsModule
    ]
})
export class RadioFormComponent {

    ngModelValue = '1'
    formControl = new FormControl('1')
}
```

`radio/radio-form.component.html`:

```html
<nb-card>
    <nb-card-body>
        <p class="subtitle">NgModel value: {{ ngModelValue }}</p>

        <nb-radio-group [(ngModel)]="ngModelValue"
            name="ng-model-group">
            <nb-radio value="1">Option 1</nb-radio>
            <nb-radio value="2">Option 2</nb-radio>
            <nb-radio value="3">Option 3</nb-radio>
        </nb-radio-group>
    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>
        <p class="subtitle">Form control value: {{ formControl.value }}</p>

        <nb-radio-group [formControl]="formControl"
            name="reactive-forms-group">
            <nb-radio value="1">Option 1</nb-radio>
            <nb-radio value="2">Option 2</nb-radio>
            <nb-radio value="3">Option 3</nb-radio>
        </nb-radio-group>
    </nb-card-body>
</nb-card>
```

`radio/radio-form.component.scss`:

```scss
p {
    margin-top: 0;
}

// The example's cards, one under another.
:host {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}
```

### Inputs

- `disabled`: `boolean | undefined` — Disables the radios; otherwise, as by default, each radio's own `disabled` applies.
- `name`: `string` — The radios' native name; the group gives them one of its own without it.
- `size`: `NbComponentSize | undefined` — The radios' size: `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — The radios' status: `basic` (default), `primary`, `success`, `warning`, `danger`, `info` or `control`; a radio's own, where it's set, e.g. on a highlighted option, is its. With `nbValidation`, the validation status takes over while the control shows errors or success.
- `value`: `unknown` — The value of the checked radio; a form's value takes over once it's written.

### Outputs

- `valueChange`: `unknown` — Emits the value of the radio the user checks.

### Properties

- `isDisabled`: `WritableSignal<boolean | undefined>` — Whether the radios are disabled: the `disabled` input, until a form changes it.
- `resolvedName`: `Signal<string>` — The radios' native name: `name`, or the group's own.
- `selectedValue`: `Signal<T | null | undefined>` — The value of the checked radio: the `value` input or the form's value, or else the value of a radio marked `checked`.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `registerOnChange(fn: (value: T) => void): void`
- `registerOnTouched(fn: () => void): void`
- `select(value: T): void` — Selects the radio with the given value, as a user checking it does: `valueChange` and the form are told.
- `setDisabledState(isDisabled: boolean): void`
- `writeValue(value: T | null): void`

This page on the web: https://liquid-js.github.io/lyra/components/forms/radio/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
