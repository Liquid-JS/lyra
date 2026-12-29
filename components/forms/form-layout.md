# Form Layout

## NbFormLayoutComponent

Lays out a form's rows: each a label, its control and the control's errors, written as outside a layout, with
`nbLabel` and `nb-validation-errors`. Its theme puts labels above their controls, as they are outside it, or beside
them in a column of their own, and sets the gaps between rows and the form's width.

```html
<nb-form-layout>
  <label nbLabel [for]="email">Email</label>
  <input nbInput formControlName="email" nbValidation #email="nbValidation" />
  <nb-validation-errors [for]="email" />

  <nb-checkbox formControlName="terms">I accept the terms</nb-checkbox>
</nb-form-layout>
```

### Example: Showcase

`form-layout/form-layout-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbOptionComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-showcase',
    templateUrl: './form-layout-showcase.component.html',
    imports: [
        ReactiveFormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCheckboxComponent,
        NbFormLayoutComponent,
        NbInputDirective,
        NbLabelComponent,
        NbOptionComponent,
        NbRadioComponent,
        NbRadioGroupComponent,
        NbSelectComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class FormLayoutShowcaseComponent {
    readonly form = new FormGroup({
        name: new FormControl('', Validators.required),
        email: new FormControl('', [Validators.required, Validators.email]),
        country: new FormControl('us'),
        contact: new FormControl('email'),
        terms: new FormControl(false, Validators.requiredTrue)
    })
}
```

`form-layout/form-layout-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="form.markAllAsTouched()">
            <nb-form-layout>
                <label nbLabel
                    [for]="name">Full name</label>
                <input nbInput
                    fullWidth
                    formControlName="name"
                    autocomplete="name"
                    nbValidation
                    #name="nbValidation" />
                <nb-validation-errors [for]="name" />

                <label nbLabel
                    [for]="email">Email</label>
                <input nbInput
                    fullWidth
                    type="email"
                    formControlName="email"
                    autocomplete="email"
                    nbValidation
                    #email="nbValidation" />
                <nb-validation-errors [for]="email">We'll send the receipt to this address.</nb-validation-errors>

                <label nbLabel
                    [for]="country">Country</label>
                <nb-select formControlName="country"
                    nbValidation
                    #country="nbValidation">
                    <nb-option value="us">United States</nb-option>
                    <nb-option value="uk">United Kingdom</nb-option>
                </nb-select>

                <label nbLabel
                    [for]="contact">Contact me by</label>
                <nb-radio-group formControlName="contact"
                    nbValidation
                    #contact="nbValidation">
                    <nb-radio value="email">Email</nb-radio>
                    <nb-radio value="phone">Phone</nb-radio>
                </nb-radio-group>

                <nb-checkbox formControlName="terms"
                    nbValidation
                    #terms="nbValidation">I accept the terms</nb-checkbox>
                <nb-validation-errors [for]="terms" />

                <div class="buttons">
                    <button nbButton
                        status="primary"
                        type="submit">Sign up</button>
                </div>
            </nb-form-layout>
        </form>
    </nb-card-body>
</nb-card>
```

A row starts with a `label.label` (`nbLabel`'s class, or a plain label's) or with a control that has no label,
such as a checkbox with its own text. A control and its errors go in the controls' column; a heading (`h1`–`h6`), an
`hr` or an `nb-divider` takes the whole row. A `div`, `form` or `section` around a row or around rows, as forms
often have, is left out of the layout, two deep: its children lay out as the layout's own. It's told by a label or
`nb-validation-errors` in it or in its children; another `div`, e.g. of buttons, is a control. Controls keep their
width unless they're full-width or blocks, such as a radio group, which fill the column.

With `form-layout-label-position: start`, labels are beside their controls, `form-layout-label-width` wide, by
default as wide as the longest, and aligned to `form-layout-label-text-align`, `start` or `end`. A label lines up
with its control's first line of text. Where the layout is narrower than `form-layout-stack-width`, labels go back
above their controls, e.g. on a phone:

### Example: Labels beside controls

`form-layout/form-layout-start.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbOptionComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbToggleComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-start',
    templateUrl: './form-layout-start.component.html',
    styleUrls: ['./form-layout-start.component.scss'],
    imports: [
        ReactiveFormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCheckboxComponent,
        NbFormLayoutComponent,
        NbInputDirective,
        NbLabelComponent,
        NbOptionComponent,
        NbRadioComponent,
        NbRadioGroupComponent,
        NbSelectComponent,
        NbToggleComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class FormLayoutStartComponent {
    readonly form = new FormGroup({
        name: new FormControl('Jane Cooper', Validators.required),
        language: new FormControl('en-US'),
        updates: new FormControl('weekly'),
        sync: new FormControl(true),
        reports: new FormControl(false)
    })
}
```

`form-layout/form-layout-start.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="form.markAllAsTouched()">
            <nb-form-layout>
                <label nbLabel
                    [for]="name">Display name</label>
                <input nbInput
                    fullWidth
                    formControlName="name"
                    nbValidation
                    #name="nbValidation" />
                <nb-validation-errors [for]="name">Shown to people you share projects with.</nb-validation-errors>

                <label nbLabel
                    [for]="language">Language</label>
                <nb-select formControlName="language"
                    nbValidation
                    #language="nbValidation">
                    <nb-option value="en-US">English (US)</nb-option>
                    <nb-option value="en-GB">English (UK)</nb-option>
                </nb-select>

                <label nbLabel
                    [for]="updates">Check for updates</label>
                <nb-radio-group formControlName="updates"
                    nbValidation
                    #updates="nbValidation">
                    <nb-radio value="daily">Daily</nb-radio>
                    <nb-radio value="weekly">Weekly</nb-radio>
                    <nb-radio value="never">Never</nb-radio>
                </nb-radio-group>

                <label nbLabel
                    [for]="sync">Sync</label>
                <nb-toggle formControlName="sync"
                    nbValidation
                    #sync="nbValidation">Keep files in sync</nb-toggle>

                <nb-checkbox formControlName="reports">Send crash reports</nb-checkbox>

                <div class="buttons">
                    <button nbButton
                        type="button"
                        (click)="form.reset()">Revert</button>
                    <button nbButton
                        status="primary"
                        type="submit">Save</button>
                </div>
            </nb-form-layout>
        </form>
    </nb-card-body>
</nb-card>
```

`form-layout/form-layout-start.component.scss`:

```scss
// Labels beside their controls, aligned to their end, in a form centred in the card; on a narrow card, labels go
// back above their controls.
nb-form-layout {
    --form-layout-label-position: start;
    --form-layout-label-text-align: end;
    --form-layout-max-width: 32rem;
    --form-layout-margin-inline: auto;
    --form-layout-row-gap: 1.25rem;
    --form-layout-stack-width: 26rem;
}

.buttons {
    display: flex;
    gap: 0.5rem;
}
```

`form-layout-max-width` limits the form's width, and `form-layout-margin-inline: auto` centres it. The layout takes
its width from where it's placed, so its rows can lay out by it: in a dialog or a popover, which take their
content's width, give it a `width`.

Labels still name their controls, and the order of a row's parts, which keyboard focus and screen readers follow,
is the markup's. In a right-to-left page the labels' column is on the right.

Rows of a list, such as a settings group with a toggle or a select at each row's end, are an `nb-list` with the
label in an `nb-list-item-title` and the control after it, rather than a form layout.

### Example: Rows of a list

`form-layout/form-layout-list.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbOptionComponent,
    NbSelectComponent,
    NbToggleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-list',
    templateUrl: './form-layout-list.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbOptionComponent,
        NbSelectComponent,
        NbToggleComponent
    ]
})
export class FormLayoutListComponent {
    readonly reminders = signal(true)
    readonly digest = signal('morning')
}
```

`form-layout/form-layout-list.component.html`:

```html
<nb-card>
    <nb-card-header>Notifications</nb-card-header>
    <nb-list>
        <nb-list-item>
            <nb-list-item-title id="reminders-label">Task reminders</nb-list-item-title>
            <nb-toggle aria-labelledby="reminders-label"
                [(checked)]="reminders" />
        </nb-list-item>
        <nb-list-item>
            <nb-list-item-title id="digest-label">Daily digest</nb-list-item-title>
            <nb-select aria-labelledby="digest-label"
                [selected]="digest()"
                (selectedChange)="digest.set($event ?? digest())">
                <nb-option value="morning">Morning</nb-option>
                <nb-option value="evening">Evening</nb-option>
                <nb-option value="off">Off</nb-option>
            </nb-select>
        </nb-list-item>
    </nb-list>
</nb-card>
```

### Theme variables

- `form-layout-label-position`: `top`
- `form-layout-label-text-align`: `start`
- `form-layout-label-width`: `auto`
- `form-layout-max-width`: `none`
- `form-layout-margin-inline`: `0`
- `form-layout-row-gap`: `1rem`
- `form-layout-column-gap`: `1rem`
- `form-layout-stack-width`: `30rem`

This page on the web: https://liquid-js.github.io/lyra/components/forms/form-layout/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
