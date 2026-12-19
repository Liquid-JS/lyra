# Color Picker

## NbColorPickerComponent

A field for a colour, with a swatch and a picker dialog:

```html
<nb-color-picker [formControl]="color" [presets]="['#3366ff', '#00d68f']" clearable />
```

### Example: Showcase

`color-picker/color-picker-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbColorPickerComponent } from '@liquid-js/lyr-extras/color-picker'

@Component({
    selector: 'nb-color-picker-showcase',
    templateUrl: './color-picker-showcase.component.html',
    styleUrls: ['./color-picker-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbColorPickerComponent, ReactiveFormsModule]
})
export class ColorPickerShowcaseComponent {
    readonly color = new FormControl<string | null>('#3366ff')
    readonly presets = ['#3366ff', '#00d68f', '#0095ff', '#ffaa00', '#ff3d71', '#8f9bb3']
}
```

`color-picker/color-picker-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="form">
        <label id="brand-color-label"
            class="label">Brand color</label>
        <nb-color-picker aria-labelledby="brand-color-label"
            [formControl]="color"
            [presets]="presets"
            outputFormat="hex"
            clearable />
        <p class="value">Value: {{ color.value ?? 'none' }}</p>
    </nb-card-body>
</nb-card>
```

`color-picker/color-picker-showcase.component.scss`:

```scss
.form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;

    // Room for the dialog in the example.
    min-height: 24rem;
}

.value {
    margin: 0;
}
```

### Installation

Install [`nxt-color-picker`](https://www.npmjs.com/package/nxt-color-picker), which draws the dialog, and import
`NbColorPickerComponent` from `@liquid-js/lyr-extras/color-picker`:

```bash
npm install nxt-color-picker
```

### Usage

It's a form control whose value is the colour as text, e.g. `#3366ff`, or `null` without one. The user picks it in
the dialog or types it, and with `clearable` the field has a button that clears it, as does emptying the text. It
has the sizes, statuses, shapes and `ghost` look of `nbInput`, and its `readonly`, without the dialog; its swatch
shows the colour over a checkerboard, so transparency shows:

### Example: Sizes and statuses

`color-picker/color-picker-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbComponentSize, NbComponentStatus } from '@liquid-js/lyr-core'
import { NbColorPickerComponent } from '@liquid-js/lyr-extras/color-picker'

@Component({
    selector: 'nb-color-picker-sizes',
    templateUrl: './color-picker-sizes.component.html',
    styleUrls: ['./color-picker-sizes.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbColorPickerComponent, FormsModule]
})
export class ColorPickerSizesComponent {
    color = '#00d68f'
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly statuses: NbComponentStatus[] = ['primary', 'success', 'warning', 'danger']
}
```

`color-picker/color-picker-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="fields">
        @for (size of sizes; track size) {
        <nb-color-picker [size]="size"
            [aria-label]="size + ' color'"
            [(ngModel)]="color" />
        }
        @for (status of statuses; track status) {
        <nb-color-picker [status]="status"
            [aria-label]="status + ' color'"
            [(ngModel)]="color" />
        }
        <nb-color-picker aria-label="Disabled color"
            disabled
            [(ngModel)]="color" />
    </nb-card-body>
</nb-card>
```

`color-picker/color-picker-sizes.component.scss`:

```scss
.fields {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
}
```

The dialog opens below the field when it has focus, as the date picker's does, and closes when focus or a click
goes elsewhere. Arrow Down moves focus into it, where the sliders move with the arrow keys, Page Up and Down, Home
and End; Enter and Escape close it, keeping the colour, and return to the field.

`outputFormat` picks the text the value has, `hex`, `rgba`, `hsla` or `auto`, `alphaChannel` whether it can be
transparent, and `cmyk` adds a CMYK input and makes the value a `cmyk()` colour. The dialog has the theme's
colours, with its own `color-picker-*` variables, which follow the date picker's values.

### Validation

While the text isn't a colour, e.g. `#12345`, the value stays the last colour, and the field has the
`nbColorPicker` parse error, `{ kind, message }`, as Angular's controls report text they can't parse; so does
empty text in a field that isn't `clearable`. It works with `formControl`, `formControlName`, `ngModel` and signal
forms' `[formField]`, and with `nbValidation`:

### Example: Validation

`color-picker/color-picker-validation.component.ts`:

```ts
import { JsonPipe } from '@angular/common'
import { Component, signal } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'
import { NbColorPickerComponent } from '@liquid-js/lyr-extras/color-picker'

@Component({
    selector: 'nb-color-picker-validation',
    templateUrl: './color-picker-validation.component.html',
    styleUrls: ['./color-picker-validation.component.scss'],
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbColorPickerComponent
    ]
})
export class ColorPickerValidationComponent {
    readonly form = new FormGroup({
        brand: new FormControl<string | null>('#3366ff', Validators.required),
        accent: new FormControl<string | null>(null)
    })

    /** The values, once the form is sent without errors. */
    readonly saved = signal<object | undefined>(undefined)

    save() {
        this.form.markAllAsTouched()
        this.saved.set(this.form.valid ? this.form.getRawValue() : undefined)
    }
}
```

`color-picker/color-picker-validation.component.html`:

```html
<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="save()">
            <div class="field">
                <label class="label"
                    id="color-brand-label">Brand color</label>
                <nb-color-picker formControlName="brand"
                    aria-labelledby="color-brand-label"
                    outputFormat="hex"
                    alphaChannel="disabled"
                    nbValidation
                    #brand="nbValidation" />
                <nb-validation-errors [for]="brand" />
            </div>

            <div class="field">
                <label class="label"
                    id="color-accent-label">Accent color (optional)</label>
                <nb-color-picker formControlName="accent"
                    aria-labelledby="color-accent-label"
                    outputFormat="rgba"
                    clearable
                    nbValidation
                    #accent="nbValidation" />
                <nb-validation-errors [for]="accent" />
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

`color-picker/color-picker-validation.component.scss`:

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

### Texts

Its texts, and the dialog's, are in the `colorPicker` section of Lyra's texts:

```ts
provideNbTexts({ colorPicker: { clear: 'Remove the color', ok: 'Apply' } })
```

### Inputs

- `alphaChannel`: `AlphaChannel` — Whether the colour can be transparent.
- `aria-label`: `string | undefined` — Names the field when there's no `aria-labelledby`; "Color" by default.
- `aria-labelledby`: `string | undefined` — The id of the element that names the field, e.g. a `label`.
- `clearable`: `boolean` — Shows a button that clears the colour, and lets emptying the text clear it.
- `cmyk`: `boolean` — Adds a CMYK input to the dialog and makes the value a `cmyk()` colour.
- `disabled`: `boolean` — Disables the field, as a form control that is disabled does.
- `fullWidth`: `boolean` — Makes the field as wide as its container.
- `ghost`: `boolean` — Shows the field without its background and border, as `nbInput`'s `ghost` does.
- `outputFormat`: `OutputFormat` — The text of the value: `hex`, `rgba`, `hsla` or `auto`, which keeps the format a colour is typed in.
- `overlayOffset`: `number` — The dialog's distance from the field, in pixels.
- `placeholder`: `string` — The text field's placeholder, shown while there's no colour.
- `presets`: `string[]` — Colours to pick from in the dialog.
- `readonly`: `boolean` — Lets the user read and select the colour, but not change it, as a read-only field; its dialog doesn't open.
- `shape`: `NbComponentShape | undefined` — Field shape: `rectangle` (default), `semi-round` or `round`.
- `size`: `NbComponentSize | undefined` — Field size: `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — Field status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.

### Properties

- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `clear(event: Event): void` — Clears the colour. The button goes away with it, so focus goes from the button to the field when it was there by keyboard.
- `ngAfterViewInit(): void`
- `ngOnDestroy(): void`
- `onBlur(): void`
- `onCmykChange(color: string): void`
- `onColorChange(color: string): void`
- `onDialogKeydown(event: KeyboardEvent): void` — Enter and Escape close the dialog, keeping the colour, and return to the field.
- `onDialogKeyup(event: KeyboardEvent): void` — Enter closes the dialog when it comes up, once the dialog's inputs have taken what was typed in them.
- `onFieldKeydown(event: KeyboardEvent): void` — Arrow Down moves into the dialog, opening it if needed, and Escape closes it.
- `onInput(event: Event): void`
- `registerOnChange(fn: (value: string | null) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(disabled: boolean): void`
- `validate(): ValidationErrors | null` — The parse error of text that isn't a colour.
- `writeValue(value: string | null): void`

### Theme variables

- `color-picker-background-color`: `#ffffff`, following `background-basic-color-1`
- `color-picker-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `color-picker-border-style`: `solid`
- `color-picker-border-width`: `0.0625rem`
- `color-picker-border-radius`: `0.25rem`, following `border-radius`
- `color-picker-shadow`: `none`
- `color-picker-text-color`: `#222b45`, following `text-basic-color`
- `color-picker-text-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `color-picker-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `color-picker-divider-color`: `#edf1f7`, following `divider-color`
- `color-picker-format-arrow-color`: `#8f9bb3`, following `text-hint-color`

This page on the web: https://liquid-js.github.io/lyra/extras/components/color-picker/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
