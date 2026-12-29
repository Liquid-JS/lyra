# Validation

## NbValidationErrorsComponent

Shows the errors of a control with `nbValidation` once they should show, and describes the control with them
(`aria-describedby`). New errors are announced to screen readers.

```html
<input nbInput formControlName="password" nbValidation #password="nbValidation" />
<nb-validation-errors [for]="password" />
```

### Example: Showcase

`validation/validation-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-showcase',
    templateUrl: './validation-showcase.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbSelectComponent,
        NbOptionComponent,
        NbCheckboxComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbLabelComponent
    ]
})
export class ValidationShowcaseComponent {
    readonly form = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(8)]),
        plan: new FormControl('', Validators.required),
        terms: new FormControl(false, Validators.requiredTrue)
    })
}
```

`validation/validation-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="form.markAllAsTouched()">
            <div class="field">
                <label nbLabel
                    [for]="email">Email</label>
                <input nbInput
                    fullWidth
                    type="email"
                    formControlName="email"
                    nbValidation
                    #email="nbValidation" />
                <nb-validation-errors [for]="email">We'll send the receipt to this address.</nb-validation-errors>
            </div>

            <div class="field">
                <label nbLabel
                    [for]="password">Password</label>
                <input nbInput
                    fullWidth
                    type="password"
                    formControlName="password"
                    nbValidation
                    #password="nbValidation" />
                <nb-validation-errors [for]="password">At least 8 characters.</nb-validation-errors>
            </div>

            <div class="field">
                <label nbLabel
                    [for]="plan">Plan</label>
                <nb-select fullWidth
                    placeholder="Choose a plan"
                    formControlName="plan"
                    nbValidation
                    #plan="nbValidation">
                    <nb-option value="free">Free</nb-option>
                    <nb-option value="team">Team</nb-option>
                </nb-select>
                <nb-validation-errors [for]="plan" />
            </div>

            <div class="field">
                <nb-checkbox formControlName="terms"
                    nbValidation
                    #terms="nbValidation">I accept the terms</nb-checkbox>
                <nb-validation-errors [for]="terms" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Sign up</button>
        </form>
    </nb-card-body>
</nb-card>
```

`nbLabel` labels the field, and marks it while it's required, see `NbLabelComponent`:

```html
<label nbLabel [for]="password">Password</label>
```

Its content is the field's helper text, which shows while the field shows no errors and gives way to them; it
describes the field too, and can have markup such as links. Errors and the helper text open and close smoothly as
they change, whatever their content and length, unless the user prefers reduced motion:

```html
<nb-validation-errors [for]="password">At least 8 characters.</nb-validation-errors>
```

It shows one error of each kind. Each takes its message from, in order: a `nbValidationError` template for its
kind, the message a signal forms rule gave, the messages set with `provideNbValidation`, the texts set with
`provideNbTexts({ validation })`, and the message the error's value carries, e.g.
`{ iban: { message: 'Enter a valid IBAN' } }`. Lyra has English messages for Angular's built-in validators and its
own controls; provide your own to translate them or to add messages for custom validators. Lyra's controls put the
same message in their errors' values, `{ kind, message, …data }`.

### Example: Messages

`validation/validation-messages.component.ts`:

```ts
import { Component } from '@angular/core'
import { AbstractControl, FormControl, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationError,
    nbValidationParam,
    provideNbValidation,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbValidationErrorDirective
} from '@liquid-js/lyr-core'

const reserved = ['admin', 'root']

function notReserved(control: AbstractControl): ValidationErrors | null {
    return reserved.includes(control.value) ? { reserved: { name: control.value } } : null
}

@Component({
    selector: 'nb-validation-messages',
    templateUrl: './validation-messages.component.html',
    styleUrls: ['./validation-example.scss'],
    // Usually provided once for the application; here only for this example.
    providers: [
        provideNbValidation({
            messages: {
                required: 'Please fill this in',
                reserved: (error) => `"${String(nbValidationParam(error, 'name'))}" is reserved`
            }
        })
    ],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbValidationDirective, NbValidationErrorsComponent, NbValidationErrorDirective]
})
export class ValidationMessagesComponent {
    readonly username = new FormControl('admin', [Validators.required, Validators.minLength(3), notReserved])

    protected lengthMessage(error: NbValidationError) {
        const actual = String(nbValidationParam(error, 'actualLength'))
        const required = String(nbValidationParam(error, 'requiredLength'))
        return `${actual} of at least ${required} characters`
    }

    constructor() {
        this.username.markAsTouched()
    }
}
```

`validation/validation-messages.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="field">
            <label class="label"
                for="validation-username">Username</label>
            <input nbInput
                fullWidth
                id="validation-username"
                [formControl]="username"
                nbValidation
                #validation="nbValidation" />
            <nb-validation-errors [for]="validation">
                <ng-template nbValidationError="minlength"
                    let-error>
                    {{ lengthMessage(error) }}
                </ng-template>
            </nb-validation-errors>
        </div>
    </nb-card-body>
</nb-card>
```

To show errors your own way, the `nbValidationErrors` pipe lists a control's errors the same for all forms, also
the ones signal forms wrap, and `nbValidationMessage` gives an error's message as above; in code,
`toNbValidationErrors()` and `injectNbValidationMessage()` do the same:

```html
@for (error of field().errors() | nbValidationErrors; track error.kind) {
  <mat-error>{{ error | nbValidationMessage }}</mat-error>
}
```

The same works with template-driven and signal forms:

### Example: Template-driven forms

`validation/validation-template-driven.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-template-driven',
    templateUrl: './validation-template-driven.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [FormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbButtonComponent, NbValidationDirective, NbValidationErrorsComponent]
})
export class ValidationTemplateDrivenComponent {
    name = ''
    email = ''
}
```

`validation/validation-template-driven.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form>
            <div class="field">
                <label class="label"
                    for="validation-td-name">Name</label>
                <input nbInput
                    fullWidth
                    id="validation-td-name"
                    name="name"
                    [(ngModel)]="name"
                    required
                    nbValidation
                    #nameValidation="nbValidation" />
                <nb-validation-errors [for]="nameValidation" />
            </div>

            <div class="field">
                <label class="label"
                    for="validation-td-email">Email</label>
                <input nbInput
                    fullWidth
                    id="validation-td-email"
                    name="email"
                    type="email"
                    [(ngModel)]="email"
                    required
                    email
                    nbValidation
                    #emailValidation="nbValidation" />
                <nb-validation-errors [for]="emailValidation" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Save</button>
        </form>
    </nb-card-body>
</nb-card>
```

### Example: Signal forms

`validation/validation-signal-forms.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-signal-forms',
    templateUrl: './validation-signal-forms.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [
        FormField,
        FormRoot,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class ValidationSignalFormsComponent {
    readonly model = signal({ name: '', email: '' })
    readonly form = form(this.model, (path) => {
        required(path.name, { message: 'Tell us what to call you' })
        required(path.email)
        email(path.email)
    }, {
    // Submitting marks every field touched, so their errors show.
        submission: { action: async () => undefined }
    })
}
```

`validation/validation-signal-forms.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formRoot]="form">
            <div class="field">
                <label class="label"
                    for="validation-sf-name">Name</label>
                <input nbInput
                    fullWidth
                    id="validation-sf-name"
                    [formField]="form.name"
                    nbValidation
                    #nameValidation="nbValidation" />
                <nb-validation-errors [for]="nameValidation" />
            </div>

            <div class="field">
                <label class="label"
                    for="validation-sf-email">Email</label>
                <input nbInput
                    fullWidth
                    id="validation-sf-email"
                    type="email"
                    [formField]="form.email"
                    nbValidation
                    #emailValidation="nbValidation" />
                <nb-validation-errors [for]="emailValidation" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Save</button>
        </form>
    </nb-card-body>
</nb-card>
```

Errors of the form group, such as a password confirmation mismatch, show on a control listed with
`nbValidationGroupErrors`. `nbValidationTrigger` sets when errors show, and `nbValidationSuccess` marks valid
changed controls with the `success` status:

### Example: Group errors and triggers

`validation/validation-group.component.ts`:

```ts
import { Component } from '@angular/core'
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbValidationErrorDirective
} from '@liquid-js/lyr-core'

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
    const { password, confirm } = group.value
    return password && confirm && password !== confirm ? { mismatch: true } : null
}

@Component({
    selector: 'nb-validation-group',
    templateUrl: './validation-group.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbValidationDirective, NbValidationErrorsComponent, NbValidationErrorDirective]
})
export class ValidationGroupComponent {
    readonly form = new FormGroup(
        {
            password: new FormControl('', [Validators.required, Validators.minLength(8)]),
            confirm: new FormControl('', Validators.required)
        },
        { validators: passwordsMatch }
    )
}
```

`validation/validation-group.component.html`:

```html
<nb-card>
    <nb-card-body [formGroup]="form">
        <div class="field">
            <label class="label"
                for="validation-new-password">New password</label>
            <input nbInput
                fullWidth
                id="validation-new-password"
                type="password"
                formControlName="password"
                nbValidation
                nbValidationTrigger="dirty"
                nbValidationSuccess
                #password="nbValidation" />
            <nb-validation-errors [for]="password" />
        </div>

        <div class="field">
            <label class="label"
                for="validation-confirm-password">Repeat the password</label>
            <input nbInput
                fullWidth
                id="validation-confirm-password"
                type="password"
                formControlName="confirm"
                nbValidation
                nbValidationSuccess
                [nbValidationGroupErrors]="['mismatch']"
                #confirm="nbValidation" />
            <nb-validation-errors [for]="confirm">
                <ng-template nbValidationError="mismatch">The passwords don't match</ng-template>
            </nb-validation-errors>
        </div>
    </nb-card-body>
</nb-card>
```

### Inputs

- `for`: `NbValidationDirective` — The control to show the errors of: the `nbValidation` directive on it.

### Methods

- `closed(event: AnimationCallbackEvent, kind: string): void` — An error went: it closes, then it's removed.
- `opened(event: AnimationCallbackEvent, kind: string): void` — An error came in: it opens from nothing, or, when the error of its kind is still closing, from where that one is, which it replaces, so a change back doesn't jump.

### Theme variables

- `validation-errors-text-color`: `#ff3d71`, following `text-danger-color`
- `validation-errors-text-font-family`: `Inter, sans-serif`, following `text-caption-font-family`
- `validation-errors-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `validation-errors-text-font-weight`: `400`, following `text-caption-font-weight`
- `validation-errors-text-line-height`: `1rem`, following `text-caption-line-height`
- `validation-errors-margin`: `0.25rem 0 0`
- `validation-helper-text-color`: `#8f9bb3`, following `text-hint-color`
- `validation-helper-margin`: `0.25rem 0 0`

## NbValidationDirective

Shows the validation state of a form control: sets the control's status, `aria-invalid`, and `aria-describedby`
pointing at its `nb-validation-errors`.

Add `nbValidation` next to `formControlName`, `formControl`, `ngModel` or a signal forms `formField`:

```html
<input nbInput formControlName="email" nbValidation #email="nbValidation" />
<nb-validation-errors [for]="email" />
```

While the control shows errors its status is `danger`, and with `nbValidationSuccess` a valid control the user
changed is `success`; otherwise the control keeps its own `status`. Lyra's controls use it: `nbInput`, `nb-select`,
`nb-checkbox`, `nb-toggle`, `nb-radio-group`, `nb-slider`, `nb-file-drop`, `nb-tag-list`, the pickers' inputs and
the extras' fields. Custom controls can inject `NbValidationDirective` from their host element and read
`status()`.

Errors show once the control is touched or its form submitted; set `nbValidationTrigger` or the app-wide
`provideNbValidation({ trigger })` to show them sooner (`dirty`) or later (`submitted`).

### Inputs

- `nbValidationGroupErrors`: `string[]` — Error kinds of the parent form group that belong to this control, e.g. a password confirmation mismatch. The control shows them as its own errors.
- `nbValidationSuccess`: `boolean | undefined` — Whether a valid control the user changed gets the `success` status. Defaults to the `provideNbValidation` option, `false` unless set.
- `nbValidationTrigger`: `NbValidationTrigger` — When the control shows its errors: `dirty`, `touched` or `submitted`. Defaults to the `provideNbValidation` option, `touched` unless set, also when bound to `undefined`.

### Properties

- `describedBy`: `Signal<string | null>` — The control's own `aria-describedby` and the ids of its `nb-validation-errors`.
- `element`: `HTMLElement` — The control's element, which `nbLabel` labels.
- `errors`: `Signal<NbValidationError[]>` — The control's current errors, shown or not.
- `labelledBy`: `Signal<string | null>` — The control's own `aria-labelledby` and the ids of the `nbLabel`s of a control that a `<label for>` can't label.
- `required`: `Signal<boolean>` — Whether the control is required: a signal forms field's `required`, or a control whose validators find an empty value missing, e.g. with `Validators.required` or the `required` attribute.
- `showErrors`: `Signal<boolean>` — Whether the control has errors and its trigger has happened.
- `status`: `Signal<NbComponentStatus | undefined>` — The status the control shows: `danger` with errors shown, `success` when enabled and the control is valid and changed, otherwise `undefined` so the control keeps its own.

### Methods

- `addDescription(id: string): void` — Adds an element describing the control, such as its `nb-validation-errors`, to `aria-describedby`.
- `addLabel(id: string): void` — Adds a label of the control, such as an `nbLabel`, to `aria-labelledby`.
- `delegateAria(focus: () => void): void` — For controls whose focusable element is inside them: they bind `ariaInvalid()`, `describedBy()`, `labelledBy()` and `ariaRequired()` to that element, and the host element no longer gets them. `focus` focuses that element, for one that isn't the first focusable element in the control, e.g. an editor's text after its toolbar.
- `focus(): void` — Focuses the control, or the field inside it, e.g. when its label is clicked.
- `ngAfterContentInit(): void`
- `removeDescription(id: string): void`
- `removeLabel(id: string): void`

## NbLabelComponent

Labels a control with `nbValidation`, styled as Lyra's labels, and marks it when it's required:

```html
<label nbLabel [for]="email">Email</label>
<input nbInput formControlName="email" nbValidation #email="nbValidation" />
<nb-validation-errors [for]="email" />
```

`for` takes the control's `nbValidation`, not an id (`for="email"` is a type error): through it the label reaches a
field inside a control, such as `nb-select`'s, and knows when the control is required. `nbValidation` needs no
validators, and works outside a form too, e.g. on a select bound to a signal,
`<nb-select nbValidation #teamField="nbValidation" [selected]="team()">`. A native field labelled by its id, without
`nbValidation`, takes a plain label in the same text style, `<label class="label" for="email">`, laid out by the
form's own CSS and with no required marker.

It labels a native field with `for`, giving the field an id when it has none, and a control whose field is inside
it, such as `nb-select`, with `aria-labelledby`; clicking the label focuses the field either way. A required
control, in any kind of form, gets a `*` after the label, which assistive technologies skip, as the field is
`aria-required`; `provideNbValidation({ requiredMarker: false })` leaves it out.

It sits above its control, `label-margin` from it, as the control's errors are `validation-errors-margin` below it.
`nb-form-layout` can put labels beside their controls, in a column of their own; elsewhere, a label beside its
control is the form's own CSS, `display: inline` or a grid. Its text is the theme's label style, `text-label-*`, in
`text-label-color`.

### Inputs

- `for`: `NbValidationDirective` — The control it labels: its `nbValidation` directive.

### Methods

- `onClick(event: MouseEvent): void`

### Theme variables

- `label-required-text-color`: `#ff3d71`, following `text-danger-color`
- `label-margin`: `0 0 0.25rem`

## NbValidationErrorDirective

A message for one error kind of a `nb-validation-errors`, in place of the app-wide one.
The template gets the error as its context, and `error | nbValidationMessage` gives the message it replaces. Its
text lays out by the page's direction, unless you mark it with `dir="auto"`, as Lyra's own messages are.

The kinds are the validators' names, e.g. Angular's `required` or `minlength`, and Lyra's controls': the datepicker's
`nbDatepickerParse`, `nbDatepickerMin`, `nbDatepickerMax` and `nbDatepickerFilter`, the timepicker's
`nbTimepickerParse`, `nbTimepickerMin` and `nbTimepickerMax`, the number input's `nbNumberInputParse` and a range
slider's `nbSliderOrder`.

```html
<ng-template nbValidationError="minlength" let-error>
  At least {{ requiredLength(error) }} characters, please
</ng-template>
```

```ts
protected readonly requiredLength = (error: NbValidationError) => nbValidationParam(error, 'requiredLength');
```

### Inputs

- `nbValidationError`: `string` — The error kind this message is for.

### Methods

- `static ngTemplateContextGuard(_dir: NbValidationErrorDirective, _ctx: unknown): _ctx is { $implicit: NbValidationError }`

## NbValidationErrorsPipe

Lists a control's errors, the same for all forms: `control.errors | nbValidationErrors` or
`field().errors() | nbValidationErrors`; see `toNbValidationErrors`.

### Methods

- `transform(errors: ValidationErrors | ReadonlyArray<NbSignalError> | null): NbValidationError[]`

## NbValidationMessagePipe

Gives an error's message, as `nb-validation-errors` shows it: `error | nbValidationMessage`, for an error from
`nbValidationErrors` or `nbValidation`'s `errors()`; see `injectNbValidationMessage`. It follows the texts when the
app changes them.

### Methods

- `transform(error: NbValidationError | null): string`

This page on the web: https://liquid-js.github.io/lyra/components/forms/validation/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
