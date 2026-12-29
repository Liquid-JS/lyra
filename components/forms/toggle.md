# Toggle

## NbToggleComponent

A switch between on and off, with a label; a native checkbox with the `switch` role underneath.

### Example: Showcase

`toggle/toggle-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toggle-showcase',
    templateUrl: './toggle-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbToggleComponent]
})
export class ToggleShowcaseComponent {}
```

`toggle/toggle-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-toggle />
    </nb-card-body>
</nb-card>
```

### Installation

Import `NbToggleComponent` into your standalone component:
```ts
@Component({
  imports: [NbToggleComponent],
})
export class PageComponent { }
```

### Usage

`status` colours it: `basic` (default), `primary`, `success`, `warning`, `danger`, `info` or `control`, which draws it
and its label light, on a dark or coloured surface, e.g. a dark card.

### Example: Toggle status

`toggle/toggle-status.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toggle-status',
    templateUrl: './toggle-status.component.html',
    styles: [
        `
      .example-items-rows {
        align-items: center;
      }
    `
    ],
    imports: [NbCardComponent, NbCardBodyComponent, NbToggleComponent]
})
export class ToggleStatusComponent {}
```

`toggle/toggle-status.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-toggle status="basic">Basic</nb-toggle>
        <nb-toggle status="primary">Primary</nb-toggle>
        <nb-toggle status="success">Success</nb-toggle>
        <nb-toggle status="info">Info</nb-toggle>
        <nb-toggle status="warning">Warning</nb-toggle>
        <nb-toggle status="danger">Danger</nb-toggle>
        <div class="control-status-example">
            <nb-toggle status="control">Control</nb-toggle>
        </div>
    </nb-card-body>
</nb-card>
```

`disabled` disables it:

### Example: Disabled Toggles

`toggle/toggle-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toggle-disabled',
    templateUrl: './toggle-disabled.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbToggleComponent]
})
export class ToggleDisabledComponent {}
```

`toggle/toggle-disabled.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-toggle disabled />
        <nb-toggle [checked]="true"
            disabled />
    </nb-card-body>
</nb-card>
```

`size` sizes it: `tiny`, `small`, `medium` (default), `large` or `giant`.

### Example: Toggle sizes

`toggle/toggle-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toggle-sizes',
    templateUrl: './toggle-sizes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbToggleComponent]
})
export class ToggleSizesComponent {}
```

`toggle/toggle-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-toggle size="tiny"
            checked>Tiny</nb-toggle>
        <nb-toggle size="small"
            checked>Small</nb-toggle>
        <nb-toggle size="medium"
            checked>Medium</nb-toggle>
        <nb-toggle size="large"
            checked>Large</nb-toggle>
        <nb-toggle size="giant"
            checked>Giant</nb-toggle>
    </nb-card-body>
</nb-card>
```

The content is its label, placed with `labelPosition`: `left`, `right`, `start` or `end` (default).

### Example: Toggles With Labels

`toggle/toggle-label-position.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toggle-label-position',
    templateUrl: './toggle-label-position.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbToggleComponent]
})
export class ToggleLabelPositionComponent {}
```

A `fullWidth` toggle spans its row, and its text the room beside the switch; with the label at the start, the switch
sits at the row's end, as in a list of settings, the whole row switching it:
```html
<nb-toggle fullWidth labelPosition="start">Notifications</nb-toggle>
```

Bind `checked` and `checkedChange` without forms:

```html
<nb-toggle [(checked)]="checked"></nb-toggle>
```

Or use reactive forms or `ngModel`:

### Example: Toggle form binding

`toggle/toggle-form.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NbCardComponent, NbCardBodyComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toggle-form',
    templateUrl: './toggle-form.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbToggleComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class ToggleFormComponent {
    toggleNgModel = true

    toggleFormControl = new FormControl()
}
```

`toggle/toggle-form.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-toggle [(ngModel)]="toggleNgModel">Toggle with NgModel</nb-toggle>
        <nb-toggle [formControl]="toggleFormControl">Toggle with FormControl</nb-toggle>
    </nb-card-body>
</nb-card>
```

A size's `height` and `width` don't include `toggle-border-width`: a medium toggle, 1.875rem by 3.125rem with a 1px
border, takes 2px more each way.

### Inputs

- `aria-label`: `string` — The toggle's name where it has no text of its own, e.g. one in a table's row: its native input takes it.
- `aria-labelledby`: `string` — Id of the element that names the toggle, e.g. a heading over it: its native input takes it. Bind it as `[aria-labelledby]` (or set it as a plain attribute); `[attr.aria-labelledby]` bypasses the toggle.
- `checked`: `boolean` — Whether the toggle is on; a user or a form changes it from there, see `isChecked`.
- `disabled`: `boolean` — Disables the toggle; a form changes it from there, see `isDisabled`.
- `fullWidth`: `boolean` — Spans its row, its text the room beside the switch, e.g. with the switch at the row's end.
- `labelPosition`: `'left' | 'right' | 'start' | 'end'` — Where the label goes: `left`, `right`, `start` or `end` (default).
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `success`, `warning`, `danger`, `info` or `control`. With `nbValidation`, the validation status takes over while the control shows errors or success.

### Outputs

- `checkedChange`: `boolean` — Emits when the user switches the toggle; not for `checked` or a form's writes.

### Properties

- `isChecked`: `WritableSignal<boolean>` — Whether the toggle is checked: the `checked` input, until a user or a form changes it.
- `isDisabled`: `WritableSignal<boolean>` — Whether the toggle is disabled: the `disabled` input, until a form changes it.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `onChange(): void`
- `onInputClick(event: Event): void`
- `onTouched(): void`
- `registerOnChange(fn: (value: boolean) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(val: boolean): void`
- `updateValue(event: Event): void`
- `writeValue(value: boolean | null): void`

### Theme variables

- `toggle-tiny-height`: `1.125rem`
- `toggle-tiny-width`: `2rem`
- `toggle-small-height`: `1.375rem`
- `toggle-small-width`: `2.5rem`
- `toggle-medium-height`: `1.875rem`
- `toggle-medium-width`: `3.125rem`
- `toggle-large-height`: `2.25rem`
- `toggle-large-width`: `3.75rem`
- `toggle-giant-height`: `2.625rem`
- `toggle-giant-width`: `4.375rem`
- `toggle-border-width`: `1px`
- `toggle-border-radius`: `100px`
- `toggle-outline-width`: `0.375rem`, following `outline-width`
- `toggle-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `toggle-tiny-switcher-size`: `1rem`
- `toggle-tiny-switcher-icon-size`: `0.5rem`
- `toggle-small-switcher-size`: `1.25rem`
- `toggle-small-switcher-icon-size`: `0.5625rem`
- `toggle-medium-switcher-size`: `1.75rem`
- `toggle-medium-switcher-icon-size`: `0.75rem`
- `toggle-large-switcher-size`: `2.125rem`
- `toggle-large-switcher-icon-size`: `0.875rem`
- `toggle-giant-switcher-size`: `2.5rem`
- `toggle-giant-switcher-icon-size`: `1rem`
- `toggle-text-font-family`: `Inter, sans-serif`, following `text-subtitle-2-font-family`
- `toggle-tiny-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `toggle-tiny-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `toggle-tiny-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `toggle-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `toggle-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `toggle-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `toggle-medium-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `toggle-medium-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `toggle-medium-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `toggle-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `toggle-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `toggle-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `toggle-giant-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `toggle-giant-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `toggle-giant-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `toggle-cursor`: `pointer`
- `toggle-disabled-cursor`: `default`
- `toggle-basic-text-color`: `#222b45`, following `text-basic-color`
- `toggle-basic-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-default`
- `toggle-basic-border-color`: `#8f9bb3`, following `color-basic-transparent-default-border`
- `toggle-basic-checked-background-color`: `#3469d1`, following `color-primary-default`
- `toggle-basic-checked-border-color`: `#3469d1`, following `color-primary-default-border`
- `toggle-basic-checked-switcher-background-color`: `#ffffff`, following `background-basic-color-1`
- `toggle-basic-switcher-background-color`: `#ffffff`, following `toggle-basic-checked-switcher-background-color`
- `toggle-basic-checked-switcher-checkmark-color`: `#3469d1`, following `color-primary-default`
- `toggle-basic-focus-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `toggle-basic-focus-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `toggle-basic-focus-checked-background-color`: `#2955b1`, following `color-primary-focus`
- `toggle-basic-focus-checked-border-color`: `#1e4396`, following `color-primary-focus-border`
- `toggle-basic-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `toggle-basic-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `toggle-basic-hover-checked-background-color`: `#5c89e4`, following `color-primary-hover`
- `toggle-basic-hover-checked-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `toggle-basic-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `toggle-basic-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `toggle-basic-active-checked-background-color`: `#2955b1`, following `color-primary-active`
- `toggle-basic-active-checked-border-color`: `#2955b1`, following `color-primary-active-border`
- `toggle-basic-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `toggle-basic-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `toggle-basic-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `toggle-basic-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `text-control-color`
- `toggle-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `toggle-primary-text-color`: `#222b45`, following `text-basic-color`
- `toggle-primary-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `toggle-primary-border-color`: `#3469d1`, following `color-primary-transparent-default-border`
- `toggle-primary-checked-background-color`: `#3469d1`, following `color-primary-default`
- `toggle-primary-checked-border-color`: `#3469d1`, following `color-primary-default-border`
- `toggle-primary-checked-switcher-background-color`: `#ffffff`, following `background-basic-color-1`
- `toggle-primary-switcher-background-color`: `#ffffff`, following `toggle-primary-checked-switcher-background-color`
- `toggle-primary-checked-switcher-checkmark-color`: `#3469d1`, following `color-primary-default`
- `toggle-primary-focus-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `toggle-primary-focus-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `toggle-primary-focus-checked-background-color`: `#2955b1`, following `color-primary-focus`
- `toggle-primary-focus-checked-border-color`: `#1e4396`, following `color-primary-focus-border`
- `toggle-primary-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `toggle-primary-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `toggle-primary-hover-checked-background-color`: `#5c89e4`, following `color-primary-hover`
- `toggle-primary-hover-checked-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `toggle-primary-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `toggle-primary-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `toggle-primary-active-checked-background-color`: `#2955b1`, following `color-primary-active`
- `toggle-primary-active-checked-border-color`: `#2955b1`, following `color-primary-active-border`
- `toggle-primary-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `toggle-primary-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `toggle-primary-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `toggle-primary-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `text-control-color`
- `toggle-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `toggle-success-text-color`: `#222b45`, following `text-basic-color`
- `toggle-success-background-color`: `rgba(3, 206, 134, 0.08)`, following `color-success-transparent-default`
- `toggle-success-border-color`: `#03ce86`, following `color-success-transparent-default-border`
- `toggle-success-checked-background-color`: `#03ce86`, following `color-success-default`
- `toggle-success-checked-border-color`: `#03ce86`, following `color-success-default-border`
- `toggle-success-checked-switcher-background-color`: `#ffffff`, following `background-basic-color-1`
- `toggle-success-switcher-background-color`: `#ffffff`, following `toggle-success-checked-switcher-background-color`
- `toggle-success-checked-switcher-checkmark-color`: `#03ce86`, following `color-success-default`
- `toggle-success-focus-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-focus`
- `toggle-success-focus-border-color`: `#03ce86`, following `color-success-transparent-focus-border`
- `toggle-success-focus-checked-background-color`: `#02b184`, following `color-success-focus`
- `toggle-success-focus-checked-border-color`: `#00997a`, following `color-success-focus-border`
- `toggle-success-hover-background-color`: `rgba(3, 206, 134, 0.16)`, following `color-success-transparent-hover`
- `toggle-success-hover-border-color`: `#03ce86`, following `color-success-transparent-hover-border`
- `toggle-success-hover-checked-background-color`: `#3ae195`, following `color-success-hover`
- `toggle-success-hover-checked-border-color`: `#3ae195`, following `color-success-hover-border`
- `toggle-success-active-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-active`
- `toggle-success-active-border-color`: `#03ce86`, following `color-success-transparent-active-border`
- `toggle-success-active-checked-background-color`: `#02b184`, following `color-success-active`
- `toggle-success-active-checked-border-color`: `#02b184`, following `color-success-active-border`
- `toggle-success-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `toggle-success-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `toggle-success-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `toggle-success-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `text-control-color`
- `toggle-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `toggle-info-text-color`: `#222b45`, following `text-basic-color`
- `toggle-info-background-color`: `rgba(0, 149, 255, 0.08)`, following `color-info-transparent-default`
- `toggle-info-border-color`: `#0095ff`, following `color-info-transparent-default-border`
- `toggle-info-checked-background-color`: `#0095ff`, following `color-info-default`
- `toggle-info-checked-border-color`: `#0095ff`, following `color-info-default-border`
- `toggle-info-checked-switcher-background-color`: `#ffffff`, following `background-basic-color-1`
- `toggle-info-switcher-background-color`: `#ffffff`, following `toggle-info-checked-switcher-background-color`
- `toggle-info-checked-switcher-checkmark-color`: `#0095ff`, following `color-info-default`
- `toggle-info-focus-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-focus`
- `toggle-info-focus-border-color`: `#0095ff`, following `color-info-transparent-focus-border`
- `toggle-info-focus-checked-background-color`: `#006fd6`, following `color-info-focus`
- `toggle-info-focus-checked-border-color`: `#0057c2`, following `color-info-focus-border`
- `toggle-info-hover-background-color`: `rgba(0, 149, 255, 0.16)`, following `color-info-transparent-hover`
- `toggle-info-hover-border-color`: `#0095ff`, following `color-info-transparent-hover-border`
- `toggle-info-hover-checked-background-color`: `#42aaff`, following `color-info-hover`
- `toggle-info-hover-checked-border-color`: `#42aaff`, following `color-info-hover-border`
- `toggle-info-active-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-active`
- `toggle-info-active-border-color`: `#0095ff`, following `color-info-transparent-active-border`
- `toggle-info-active-checked-background-color`: `#006fd6`, following `color-info-active`
- `toggle-info-active-checked-border-color`: `#006fd6`, following `color-info-active-border`
- `toggle-info-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `toggle-info-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `toggle-info-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `toggle-info-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `text-control-color`
- `toggle-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `toggle-warning-text-color`: `#222b45`, following `text-basic-color`
- `toggle-warning-background-color`: `rgba(255, 170, 0, 0.08)`, following `color-warning-transparent-default`
- `toggle-warning-border-color`: `#ffaa00`, following `color-warning-transparent-default-border`
- `toggle-warning-checked-background-color`: `#ffaa00`, following `color-warning-default`
- `toggle-warning-checked-border-color`: `#ffaa00`, following `color-warning-default-border`
- `toggle-warning-checked-switcher-background-color`: `#ffffff`, following `background-basic-color-1`
- `toggle-warning-switcher-background-color`: `#ffffff`, following `toggle-warning-checked-switcher-background-color`
- `toggle-warning-checked-switcher-checkmark-color`: `#ffaa00`, following `color-warning-default`
- `toggle-warning-focus-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-focus`
- `toggle-warning-focus-border-color`: `#ffaa00`, following `color-warning-transparent-focus-border`
- `toggle-warning-focus-checked-background-color`: `#db8b00`, following `color-warning-focus`
- `toggle-warning-focus-checked-border-color`: `#b86e00`, following `color-warning-focus-border`
- `toggle-warning-hover-background-color`: `rgba(255, 170, 0, 0.16)`, following `color-warning-transparent-hover`
- `toggle-warning-hover-border-color`: `#ffaa00`, following `color-warning-transparent-hover-border`
- `toggle-warning-hover-checked-background-color`: `#ffc94d`, following `color-warning-hover`
- `toggle-warning-hover-checked-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `toggle-warning-active-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-active`
- `toggle-warning-active-border-color`: `#ffaa00`, following `color-warning-transparent-active-border`
- `toggle-warning-active-checked-background-color`: `#db8b00`, following `color-warning-active`
- `toggle-warning-active-checked-border-color`: `#db8b00`, following `color-warning-active-border`
- `toggle-warning-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `toggle-warning-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `toggle-warning-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `toggle-warning-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `text-control-color`
- `toggle-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `toggle-danger-text-color`: `#222b45`, following `text-basic-color`
- `toggle-danger-background-color`: `rgba(255, 61, 113, 0.08)`, following `color-danger-transparent-default`
- `toggle-danger-border-color`: `#ff3d71`, following `color-danger-transparent-default-border`
- `toggle-danger-checked-background-color`: `#ff3d71`, following `color-danger-default`
- `toggle-danger-checked-border-color`: `#ff3d71`, following `color-danger-default-border`
- `toggle-danger-checked-switcher-background-color`: `#ffffff`, following `background-basic-color-1`
- `toggle-danger-switcher-background-color`: `#ffffff`, following `toggle-danger-checked-switcher-background-color`
- `toggle-danger-checked-switcher-checkmark-color`: `#ff3d71`, following `color-danger-default`
- `toggle-danger-focus-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-focus`
- `toggle-danger-focus-border-color`: `#ff3d71`, following `color-danger-transparent-focus-border`
- `toggle-danger-focus-checked-background-color`: `#db2c66`, following `color-danger-focus`
- `toggle-danger-focus-checked-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `toggle-danger-hover-background-color`: `rgba(255, 61, 113, 0.16)`, following `color-danger-transparent-hover`
- `toggle-danger-hover-border-color`: `#ff3d71`, following `color-danger-transparent-hover-border`
- `toggle-danger-hover-checked-background-color`: `#ff708d`, following `color-danger-hover`
- `toggle-danger-hover-checked-border-color`: `#ff708d`, following `color-danger-hover-border`
- `toggle-danger-active-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-active`
- `toggle-danger-active-border-color`: `#ff3d71`, following `color-danger-transparent-active-border`
- `toggle-danger-active-checked-background-color`: `#db2c66`, following `color-danger-active`
- `toggle-danger-active-checked-border-color`: `#db2c66`, following `color-danger-active-border`
- `toggle-danger-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `toggle-danger-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `toggle-danger-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `toggle-danger-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `text-control-color`
- `toggle-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `toggle-control-text-color`: `#ffffff`, following `color-basic-100`
- `toggle-control-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `toggle-control-border-color`: `#ffffff`, following `color-control-transparent-default-border`
- `toggle-control-checked-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `toggle-control-checked-border-color`: `#ffffff`, following `color-control-transparent-default-border`
- `toggle-control-checked-switcher-background-color`: `#ffffff`, following `color-control-default`
- `toggle-control-switcher-background-color`: `#ffffff`, following `toggle-control-checked-switcher-background-color`
- `toggle-control-checked-switcher-checkmark-color`: `#222b45`, following `color-basic-800`
- `toggle-control-focus-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `toggle-control-focus-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `toggle-control-focus-checked-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `toggle-control-focus-checked-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `toggle-control-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `toggle-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `toggle-control-hover-checked-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `toggle-control-hover-checked-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `toggle-control-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `toggle-control-active-border-color`: `#ffffff`, following `color-control-transparent-active-border`
- `toggle-control-active-checked-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `toggle-control-active-checked-border-color`: `#ffffff`, following `color-control-transparent-active-border`
- `toggle-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-control-transparent-disabled`
- `toggle-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-transparent-disabled-border`
- `toggle-control-disabled-switcher-background-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `toggle-control-disabled-checked-switcher-checkmark-color`: `#ffffff`, following `color-basic-100`
- `toggle-control-disabled-text-color`: `#ffffff`, following `text-control-color`

This page on the web: https://liquid-js.github.io/lyra/components/forms/toggle/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
