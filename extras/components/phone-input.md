# Phone Input

## NbPhoneInputComponent

A phone number field with the country's flag, which picks the country:

```html
<nb-phone-input formControlName="phone" />
```

### Example: Showcase

`phone-input/phone-input-showcase.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbPhoneInputComponent } from '@liquid-js/lyr-extras/phone-input'
import type { CountryCode } from 'libphonenumber-js'

@Component({
    selector: 'nb-phone-input-showcase',
    templateUrl: './phone-input-showcase.component.html',
    styleUrls: ['./phone-input-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbPhoneInputComponent, FormsModule]
})
export class PhoneInputShowcaseComponent {
    readonly phone = signal<string | null>('+12015550123')
    readonly country = signal<CountryCode | undefined>(undefined)
}
```

`phone-input/phone-input-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <label id="phone-label"
            class="label">Phone</label>
        <nb-phone-input [(ngModel)]="phone"
            [(country)]="country"
            fullWidth
            aria-labelledby="phone-label" />
        <p class="paragraph">Value: <code>{{ phone() }}</code>, country: <code>{{ country() }}</code></p>
    </nb-card-body>
</nb-card>
```

`phone-input/phone-input-showcase.component.scss`:

```scss
.label {
    display: block;
    margin-bottom: 0.25rem;
}
```

### Installation

It parses and formats numbers with [`libphonenumber-js`](https://www.npmjs.com/package/libphonenumber-js), names
the countries with [`i18n-iso-countries`](https://www.npmjs.com/package/i18n-iso-countries)' language files, and
shows flags with [`nxt-flags`](https://www.npmjs.com/package/nxt-flags); install them and import
`NbPhoneInputComponent` from `@liquid-js/lyr-extras/phone-input`.

```sh
npm install libphonenumber-js i18n-iso-countries nxt-flags
```

The flags are images the app serves from `assets/flags`; add them to the assets in `angular.json`:

```json
{ "glob": "*.svg", "input": "node_modules/nxt-flags/assets/flags", "output": "assets/flags" }
```

To serve them from elsewhere, e.g. a CDN, set the path with `provideFlagsPath()` from `nxt-flags`.

### Usage

The user types the number in their country's format or with a calling code, e.g. `+44`, which picks the country.
The flag button replaces the field with a search of the countries, by name or calling code; Escape goes back.
The country is the one of the app's locale (`LOCALE_ID`) until the user or a number picks another, or set it with
`country`, which also tells which one is picked. It has the sizes, statuses, shapes and `ghost` look of `nbInput`,
and its `placeholder` and `readonly`; the placeholder is an example number of the country by default.

### Example: Sizes and statuses

`phone-input/phone-input-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbComponentSize, NbComponentStatus } from '@liquid-js/lyr-core'
import { NbPhoneInputComponent } from '@liquid-js/lyr-extras/phone-input'

@Component({
    selector: 'nb-phone-input-sizes',
    templateUrl: './phone-input-sizes.component.html',
    styleUrls: ['./phone-input-sizes.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbPhoneInputComponent, FormsModule]
})
export class PhoneInputSizesComponent {
    phone = '+12015550123'
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly statuses: NbComponentStatus[] = ['primary', 'success', 'warning', 'danger']
}
```

`phone-input/phone-input-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="fields">
        @for (size of sizes; track size) {
        <nb-phone-input [size]="size"
            [aria-label]="size + ' phone number'"
            [(ngModel)]="phone" />
        }
        @for (status of statuses; track status) {
        <nb-phone-input [status]="status"
            [aria-label]="status + ' phone number'"
            [(ngModel)]="phone" />
        }
        <nb-phone-input aria-label="Disabled phone number"
            disabled
            [(ngModel)]="phone" />
    </nb-card-body>
</nb-card>
```

`phone-input/phone-input-sizes.component.scss`:

```scss
.fields {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
}
```

The value is the number in the `E.164` format, e.g. `+12015550123`, or `null` without one; when the field leaves,
it shows the number in its country's format, `(201) 555-0123`. While the text isn't a valid number, the value
stays the last valid one, or `null`, and the field has the `nbPhoneNumber` parse error,
`{ kind, problem: 'invalid', message }`, as Angular's controls report text they can't parse; so validators never
see the text. A number from a country that isn't in `countries`, which the list offers, has the same error with
`problem: 'country'`. The errors work in reactive, template-driven and signal forms alike.

It works with `formControl`, `formControlName`, `ngModel` and signal forms' `[formField]`.

### Example: Validation

`phone-input/phone-input-validation.component.ts`:

```ts
import { JsonPipe } from '@angular/common'
import { Component, DestroyRef, inject, signal } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'
import { NbPhoneInputComponent, nbPhoneNumberValidator } from '@liquid-js/lyr-extras/phone-input'

const OFFICES = ['US', 'GB', 'CA', 'AU', 'IE'] as const

@Component({
    selector: 'nb-phone-input-validation',
    templateUrl: './phone-input-validation.component.html',
    styleUrls: ['./phone-input-validation.component.scss'],
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbCheckboxComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbPhoneInputComponent
    ]
})
export class PhoneInputValidationComponent {
    readonly form = new FormGroup({
    // The phone input checks its own numbers.
        mobile: new FormControl<string | null>(null, Validators.required),
        // ...and takes only numbers from the countries it lists.
        office: new FormControl<string | null>('+44 20 7946 0958'),
        hasFax: new FormControl(false, { nonNullable: true }),
        fax: new FormControl<string | null>({ value: null, disabled: true }, Validators.required),
        // A plain text field checks its number with the validator.
        support: new FormControl('', nbPhoneNumberValidator({ countries: ['US', 'CA'] }))
    })

    readonly offices = OFFICES

    /** The values, once the form is sent without errors. */
    readonly saved = signal<object | undefined>(undefined)

    constructor() {
        const { hasFax, fax } = this.form.controls
        const subscription = hasFax.valueChanges.subscribe((enabled) => (enabled ? fax.enable() : fax.disable()))
        inject(DestroyRef).onDestroy(() => subscription.unsubscribe())
    }

    save() {
        this.form.markAllAsTouched()
        this.saved.set(this.form.valid ? this.form.getRawValue() : undefined)
    }
}
```

`phone-input/phone-input-validation.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="save()">
            <div class="field">
                <label class="label"
                    id="phone-mobile-label">Mobile</label>
                <nb-phone-input formControlName="mobile"
                    fullWidth
                    aria-labelledby="phone-mobile-label"
                    nbValidation
                    #mobile="nbValidation" />
                <nb-validation-errors [for]="mobile" />
            </div>

            <div class="field">
                <label class="label"
                    id="phone-office-label">Office (US, UK, Canada, Australia or Ireland)</label>
                <nb-phone-input formControlName="office"
                    [countries]="offices"
                    fullWidth
                    aria-labelledby="phone-office-label"
                    nbValidation
                    #office="nbValidation" />
                <nb-validation-errors [for]="office" />
            </div>

            <div class="field">
                <nb-checkbox formControlName="hasFax">Add a fax number</nb-checkbox>
            </div>

            @if (form.controls.hasFax.value) {
            <div class="field">
                <label class="label"
                    id="phone-fax-label">Fax</label>
                <nb-phone-input formControlName="fax"
                    fullWidth
                    aria-labelledby="phone-fax-label"
                    nbValidation
                    #fax="nbValidation" />
                <nb-validation-errors [for]="fax" />
            </div>
            }

            <div class="field">
                <label class="label"
                    for="phone-support">Support line, as text (US or Canada)</label>
                <input nbInput
                    fullWidth
                    id="phone-support"
                    type="tel"
                    formControlName="support"
                    nbValidation
                    #support="nbValidation" />
                <nb-validation-errors [for]="support" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Save</button>
        </form>

        @if (saved(); as values) {
        <p class="paragraph saved">Saved: <code>{{ values | json }}</code></p>
        }
    </nb-card-body>
</nb-card>
```

`phone-input/phone-input-validation.component.scss`:

```scss
.field {
    margin-bottom: 1rem;
}

.label {
    display: block;
    margin-bottom: 0.25rem;
}

.saved {
    margin: 1rem 0 0;
}
```

### Validators

Phone numbers in other fields, e.g. a text field or data from elsewhere, are checked the same way with validators:
`nbPhoneNumberValidator(options)` in reactive forms, the `nbPhoneNumber` attribute in template-driven forms, and
`nbPhoneNumber(path, options)` in signal forms. The options are the `country` of numbers without a
calling code, the app locale's by default, and the `countries` whose numbers pass, each a value or a function that
gives it, and the `message` of the errors, a text or a function of what's wrong, in place of the app's. Their
`nbPhoneNumber` error says what's wrong, `invalid` or `country`, with its message.

```ts
readonly phone = new FormControl<string | null>(null, nbPhoneNumberValidator({ countries: ['US', 'CA'] }));

readonly contactForm = form(this.contact, (path) => {
  nbPhoneNumber(path.phone, { countries: ['GB'] });
});
```

```html
<input nbInput type="tel" name="support" ngModel nbPhoneNumber [nbPhoneNumberCountries]="['US', 'CA']" />
```

### Country names

The countries are named in English. For other languages, provide the language file of `i18n-iso-countries`, e.g.
per locale's build, or loaded by `LOCALE_ID`:

```ts
providers: [provideNbCountryNames(() => import('i18n-iso-countries/langs/de.json'))]
```

Countries without a name in the file aren't in the list; their numbers are still accepted.

### Inputs

- `aria-label`: `string | undefined` — Names the number field when there's no `aria-labelledby`; "Phone number" by default.
- `aria-labelledby`: `string | undefined` — The id of the element that names the number field, e.g. a `label`.
- `countries`: `ReadonlyArray<CountryCode>` — The countries in the list, whose numbers pass, all by default.
- `country`: `CountryCode` — The country of the number: the app locale's country at first, unless it's set, then the one the user or the number picks.
- `disabled`: `boolean` — Disables the field, as a form control that is disabled does.
- `fullWidth`: `boolean` — Makes the field as wide as its container.
- `ghost`: `boolean` — Shows the field without its background and border, as `nbInput`'s `ghost` does.
- `overlayOffset`: `number` — The country list's distance from the search field, as other fields' overlays have it.
- `placeholder`: `string` — The number field's placeholder; an example number of the country by default.
- `readonly`: `boolean` — Lets the user read and select the number, but not change it or its country, as a read-only field.
- `shape`: `NbComponentShape | undefined` — Field shape: `rectangle` (default), `semi-round` or `round`.
- `size`: `NbComponentSize | undefined` — Field size: `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — Field status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.

### Outputs

- `countryChange`: `CountryCode` — Emits when `country` changes.

### Properties

- `selectedCountry`: `Signal<CountryCode | undefined>` — The country the number is parsed in, the locale's until `country` has one.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `focus(): void` — Moves focus to the number.
- `ngOnInit(): void`
- `registerOnChange(fn: (value: string | null) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(disabled: boolean): void`
- `validate(): ValidationErrors | null` — The parse error of text that isn't a valid number, or the error of a number from a country not in `countries`.
- `writeValue(value: string | null): void`

## NbPhoneNumberValidatorDirective

Validates a phone number in template-driven forms, as `nbPhoneNumberValidator` does in reactive forms:

```html
<input nbInput type="tel" name="phone" ngModel nbPhoneNumber [nbPhoneNumberCountries]="['US', 'CA']" />
```

### Inputs

- `nbPhoneNumberCountries`: `ReadonlyArray<CountryCode>` — The countries whose numbers pass, all by default.
- `nbPhoneNumberCountry`: `CountryCode` — The country of numbers without a calling code; the app locale's country by default.
- `nbPhoneNumberMessage`: `NbPhoneNumberMessage` — The message of its errors, in place of the app's.

### Methods

- `registerOnValidatorChange(fn: () => void): void`
- `validate(control: AbstractControl): ValidationErrors | null`

This page on the web: https://liquid-js.github.io/lyra/extras/components/phone-input/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
