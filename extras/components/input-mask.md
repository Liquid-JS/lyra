# Input Mask

## NbMaskDirective

Formats what the user types in a field with a mask, e.g. a phone number or a card number:

```html
<input nbInput type="tel" [nbMask]="'(###) ###-####'" formControlName="phone" />
```

### Example: Showcase

`mask/mask-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbInputDirective } from '@liquid-js/lyr-core'
import { NbMaskDirective, NbMaskOptions } from '@liquid-js/lyr-extras/mask'

@Component({
    selector: 'nb-mask-showcase',
    templateUrl: './mask-showcase.component.html',
    styleUrls: ['./mask-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbMaskDirective]
})
export class MaskShowcaseComponent {
    readonly phone = new FormControl('2015550123')
    readonly date = new FormControl('')
    readonly zip = new FormControl('')
    readonly amount = new FormControl('')

    // The next characters of the mask show before they're typed.
    readonly eager: NbMaskOptions = { eager: true }
    // Numbers with two decimals, grouped in thousands.
    readonly money: NbMaskOptions = { number: { locale: 'en-US', fraction: 2 } }
}
```

`mask/mask-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="field">
            <label class="label"
                for="mask-phone">Phone</label>
            <input nbInput
                fullWidth
                id="mask-phone"
                type="tel"
                nbMask="(###) ###-####"
                [formControl]="phone" />
            <p class="value">Value: <code>{{ phone.value }}</code></p>
        </div>

        <div class="field">
            <label class="label"
                for="mask-date">Date (MM/DD/YYYY)</label>
            <input nbInput
                fullWidth
                id="mask-date"
                nbMask="##/##/####"
                nbMaskValue="masked"
                [nbMaskOptions]="eager"
                [formControl]="date" />
            <p class="value">Value: <code>{{ date.value }}</code></p>
        </div>

        <div class="field">
            <label class="label"
                for="mask-zip">ZIP code</label>
            <input nbInput
                fullWidth
                id="mask-zip"
                [nbMask]="['#####', '#####-####']"
                [formControl]="zip" />
            <p class="value">Value: <code>{{ zip.value }}</code></p>
        </div>

        <div class="field">
            <label class="label"
                for="mask-amount">Amount</label>
            <input nbInput
                fullWidth
                id="mask-amount"
                [nbMask]="null"
                [nbMaskOptions]="money"
                [formControl]="amount" />
            <p class="value">Value: <code>{{ amount.value }}</code></p>
        </div>
    </nb-card-body>
</nb-card>
```

### Installation

It formats with [`maska`](https://www.npmjs.com/package/maska); install it and import `NbMaskDirective` from
`@liquid-js/lyr-extras/mask`.

```sh
npm install maska
```

### Usage

In the mask, `#` is a digit, `@` a letter and `*` either; other characters are shown as they are. A list of masks
picks the one that fits the length of what's typed, e.g. `['#### ####', '#### #### ####']`, and a function gives
the mask for what's typed. `nbMaskOptions` takes maska's other options, e.g. `eager` to show the mask's next
characters before they're typed, `tokens` of your own, or `number` for numbers in the app's format.

The form value is what the user typed, without the mask's characters, e.g. `2015550123`, or with
`nbMaskValue="masked"`, the text as shown, `(201) 555-0123`. While the text doesn't fill the mask, the value stays
the last complete one, or empty, and the field has the `nbMask` parse error, `{ kind, message }`, as Angular's
controls report text they can't parse; an empty field passes. It works with `formControl`, `formControlName`,
`ngModel` and signal forms' `[formField]`.

### Example: Validation

`mask/mask-validation.component.ts`:

```ts
import { JsonPipe } from '@angular/common'
import { Component, signal } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'
import { NbMaskDirective } from '@liquid-js/lyr-extras/mask'

@Component({
    selector: 'nb-mask-validation',
    templateUrl: './mask-validation.component.html',
    styleUrls: ['./mask-example.scss'],
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbMaskDirective
    ]
})
export class MaskValidationComponent {
    readonly form = new FormGroup({
        name: new FormControl('', Validators.required),
        card: new FormControl('', Validators.required),
        expiry: new FormControl('', Validators.required),
        code: new FormControl('', Validators.required)
    })

    /** The values, once the form is sent without errors. */
    readonly saved = signal<object | undefined>(undefined)

    save() {
        this.form.markAllAsTouched()
        this.saved.set(this.form.valid ? this.form.getRawValue() : undefined)
    }
}
```

`mask/mask-validation.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="save()">
            <div class="field">
                <label class="label"
                    for="mask-name">Name on the card</label>
                <input nbInput
                    fullWidth
                    id="mask-name"
                    autocomplete="cc-name"
                    formControlName="name"
                    nbValidation
                    #name="nbValidation" />
                <nb-validation-errors [for]="name" />
            </div>

            <div class="field">
                <label class="label"
                    for="mask-card">Card number</label>
                <input nbInput
                    fullWidth
                    id="mask-card"
                    inputmode="numeric"
                    autocomplete="cc-number"
                    nbMask="#### #### #### ####"
                    formControlName="card"
                    nbValidation
                    #card="nbValidation" />
                <nb-validation-errors [for]="card" />
            </div>

            <div class="field">
                <label class="label"
                    for="mask-expiry">Expiry date (MM/YY)</label>
                <input nbInput
                    fullWidth
                    id="mask-expiry"
                    inputmode="numeric"
                    autocomplete="cc-exp"
                    nbMask="##/##"
                    nbMaskValue="masked"
                    formControlName="expiry"
                    nbValidation
                    #expiry="nbValidation" />
                <nb-validation-errors [for]="expiry" />
            </div>

            <div class="field">
                <label class="label"
                    for="mask-code">Security code</label>
                <input nbInput
                    fullWidth
                    id="mask-code"
                    inputmode="numeric"
                    autocomplete="cc-csc"
                    nbMask="###"
                    formControlName="code"
                    nbValidation
                    #code="nbValidation" />
                <nb-validation-errors [for]="code" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Pay</button>
        </form>

        @if (saved(); as values) {
        <p class="paragraph saved">Sent: <code>{{ values | json }}</code></p>
        }
    </nb-card-body>
</nb-card>
```

It works on text, search, URL, phone and password inputs.

### Inputs

- `nbMask`: `MaskType` — The mask, e.g. `(###) ###-####`, a list of masks, or a function that gives the mask for what's typed.
- `nbMaskOptions`: `NbMaskOptions` — maska's other options, e.g. `{ eager: true }`.
- `nbMaskValue`: `NbMaskValue` — The form value: `unmasked` (default), what was typed, or `masked`, the text as shown.

### Properties

- `completed`: `WritableSignal<boolean>` — Whether the text fills the mask.

### Methods

- `onTouched(): void`
- `registerOnChange(fn: (value: string) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(disabled: boolean): void`
- `validate(): ValidationErrors | null` — The parse error of text that doesn't fill the mask.
- `writeValue(value: string | number | null): void`

This page on the web: https://liquid-js.github.io/lyra/extras/components/input-mask/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
