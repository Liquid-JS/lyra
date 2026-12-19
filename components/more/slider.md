# Slider

## NbSliderComponent

A slider picks a number, or a range with `range`, by dragging a thumb along a track, or with the keyboard.

```html
<nb-slider [min]="0" [max]="100" [step]="5" formControlName="volume" />
<nb-slider range [min]="0" [max]="500" formControlName="price" />
```

### Example: Showcase

`slider/slider-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbSliderRange,
    NbCardComponent,
    NbCardBodyComponent,
    NbSliderComponent,
    NbValidationDirective,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-slider-showcase',
    templateUrl: './slider-showcase.component.html',
    styleUrls: ['./slider-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbSliderComponent, NbValidationDirective, NbLabelComponent]
})
export class SliderShowcaseComponent {
    readonly volume = new FormControl(40)
    readonly price = new FormControl<NbSliderRange>({ start: 50, end: 250 })
    readonly bass = new FormControl(3)
    readonly treble = new FormControl({ value: -2, disabled: true })

    readonly formatPrice = (value: number) => `$${value}`
}
```

`slider/slider-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="fields">
        <div>
            <label nbLabel
                [for]="volumeField">Volume</label>
            <nb-slider [min]="0"
                [max]="100"
                [step]="10"
                ticks
                [formControl]="volume"
                nbValidation
                #volumeField="nbValidation" />
        </div>

        <div>
            <label nbLabel
                [for]="priceField">Price</label>
            <nb-slider range
                [min]="0"
                [max]="500"
                [step]="10"
                [formatValue]="formatPrice"
                status="success"
                [formControl]="price"
                nbValidation
                #priceField="nbValidation" />
            <p class="value caption">{{ formatPrice(price.value?.start ?? 0) }} to {{ formatPrice(price.value?.end ?? 0) }}</p>
        </div>

        <div class="row">
            <div class="band">
                <label nbLabel
                    [for]="bassField">Bass</label>
                <nb-slider vertical
                    [min]="-6"
                    [max]="6"
                    [step]="1"
                    [center]="0"
                    ticks
                    [formControl]="bass"
                    nbValidation
                    #bassField="nbValidation" />
            </div>
            <div class="band">
                <label nbLabel
                    [for]="trebleField">Treble</label>
                <nb-slider vertical
                    [min]="-6"
                    [max]="6"
                    [step]="1"
                    [center]="0"
                    [formControl]="treble"
                    nbValidation
                    #trebleField="nbValidation" />
            </div>
        </div>
    </nb-card-body>
</nb-card>
```

A range's value is `{ start, end }`; its thumbs can pass each other, and swap. `step` snaps values to steps from
`min`, and `ticks` marks them on the track (or every n-th one, `[ticks]="5"`). `min`, `max` and the `center` show
as labels under the track, and the value shows above the thumb while it moves or has the keyboard focus;
`formatValue` formats both.

Leave out `min` or `max` and that end is open: the track reaches a little past the values on it, so moving a thumb
towards the open end takes the end along, and any value can be reached while small values get most of the track,
e.g. a licence for any number of seats from 1. `center` is where the fill starts and the value without one, e.g. 0
for an adjustment either way.

### Example: Open ends and center

`slider/slider-open.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbSliderRange,
    NbCardComponent,
    NbCardBodyComponent,
    NbSliderComponent,
    NbValidationDirective,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-slider-open',
    templateUrl: './slider-open.component.html',
    styleUrls: ['./slider-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbSliderComponent, NbValidationDirective, NbLabelComponent]
})
export class SliderOpenComponent {
    readonly seats = new FormControl(5)
    readonly adjustment = new FormControl<number | null>(null)
    readonly team = new FormControl<NbSliderRange>({ start: 3, end: 12 })
}
```

`slider/slider-open.component.html`:

```html
<nb-card>
    <nb-card-body class="fields">
        <div>
            <label nbLabel
                [for]="seatsField">Licence seats</label>
            <nb-slider [min]="1"
                [step]="1"
                [formControl]="seats"
                nbValidation
                #seatsField="nbValidation" />
            <p class="value caption">{{ seats.value }} seats</p>
        </div>

        <div>
            <label nbLabel
                [for]="adjustmentField">Price adjustment (%)</label>
            <nb-slider [step]="1"
                [formControl]="adjustment"
                nbValidation
                #adjustmentField="nbValidation" />
            <p class="value caption">{{ adjustment.value ?? 0 }}%</p>
        </div>

        <div>
            <label nbLabel
                [for]="teamField">Team size</label>
            <nb-slider range
                [min]="1"
                [step]="1"
                [formControl]="team"
                nbValidation
                #teamField="nbValidation" />
            <p class="value caption">{{ team.value?.start }} to {{ team.value?.end }} people</p>
        </div>
    </nb-card-body>
</nb-card>
```

It comes in the controls' sizes, `tiny` to `giant`, which scale its thumb and track, and takes the app's size for
controls, or its own `slider` default, as the other controls do; its status is `primary` by default, as a checked
checkbox shows.

### Example: Sizes

`slider/slider-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbComponentSize, NbCardComponent, NbCardBodyComponent, NbSliderComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-slider-sizes',
    templateUrl: './slider-sizes.component.html',
    styleUrls: ['./slider-example.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbSliderComponent]
})
export class SliderSizesComponent {
    volume: number | null = 60
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
}
```

`slider/slider-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="fields">
        @for (size of sizes; track size) {
        <nb-slider [size]="size"
            [min]="0"
            [max]="100"
            [(value)]="volume"
            [labels]="false"
            [aria-label]="size + ' volume'" />
        }
    </nb-card-body>
</nb-card>
```

`transform` draws the track's positions differently: `sqrt` and `log` give the low end more room, e.g. for prices
or file sizes, or give it any increasing function on 0..1. The pointer picks the step it has reached. A value given
to the slider outside `min` or `max` opens that end, so it shows where it is, along with its error.

### Example: Transforms

`slider/slider-transform.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbSliderRange,
    NbCardComponent,
    NbCardBodyComponent,
    NbSliderComponent,
    NbValidationDirective,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-slider-transform',
    templateUrl: './slider-transform.component.html',
    styleUrls: ['./slider-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbSliderComponent, NbValidationDirective, NbLabelComponent]
})
export class SliderTransformComponent {
    readonly price = new FormControl<NbSliderRange>({ start: 20, end: 800 })
    readonly seats = new FormControl(10)
    readonly storage = new FormControl(64)

    readonly formatPrice = (value: number) => `$${value}`
    readonly formatStorage = (value: number) => (value >= 1024 ? `${value / 1024} TB` : `${value} GB`)
    /** Eases in: the first half of the track covers an eighth of the sizes. */
    readonly cubeRoot = (position: number) => Math.cbrt(position)
}
```

`slider/slider-transform.component.html`:

```html
<nb-card>
    <nb-card-body class="fields">
        <div>
            <label nbLabel
                [for]="priceField">Price (log)</label>
            <nb-slider range
                [min]="0"
                [max]="10000"
                [step]="10"
                transform="log"
                [formatValue]="formatPrice"
                [formControl]="price"
                nbValidation
                #priceField="nbValidation" />
            <p class="value caption">{{ formatPrice(price.value?.start ?? 0) }} to {{ formatPrice(price.value?.end ?? 0) }}</p>
        </div>

        <div>
            <label nbLabel
                [for]="seatsField">Licence seats (sqrt, open end)</label>
            <nb-slider [min]="1"
                [step]="1"
                transform="sqrt"
                [formControl]="seats"
                nbValidation
                #seatsField="nbValidation" />
            <p class="value caption">{{ seats.value }} seats</p>
        </div>

        <div>
            <label nbLabel
                [for]="storageField">Storage (custom)</label>
            <nb-slider [min]="0"
                [max]="4096"
                [step]="16"
                [transform]="cubeRoot"
                [formatValue]="formatStorage"
                [formControl]="storage"
                nbValidation
                #storageField="nbValidation" />
            <p class="value caption">{{ formatStorage(storage.value ?? 0) }}</p>
        </div>
    </nb-card-body>
</nb-card>
```

`vertical` stands the slider up; it's as tall as `slider-vertical-height`, or its own height.

Arrow keys move a thumb a step (or a hundredth of the track without one), Page Up and Page Down ten, and Home and
End to the limits, or ten steps on an open end. A thumb is a `slider`; a range's thumbs are named "Start" and
"End" after the slider's label, e.g. from `nbLabel` or `aria-label`. A value outside `min` and `max` has the `min`
or `max` error, and a range whose start is after its end `nbSliderOrder`.

### Inputs

- `aria-label`: `string | undefined` — Names the slider, without a visible label.
- `aria-labelledby`: `string | undefined` — The ids of what names the slider.
- `center`: `number | undefined` — Where the fill starts and the value without one; 0 when neither end has a limit.
- `disabled`: `boolean` — Whether the slider is disabled.
- `formatValue`: `(value: number) => string | undefined` — Formats values for the labels, the value above the thumb and assistive technologies.
- `labels`: `boolean` — Whether `min`, `max` and the center show as labels under the track.
- `max`: `number | undefined` — The largest value; without it the end is open.
- `min`: `number | undefined` — The smallest value; without it the start is open.
- `range`: `boolean` — Whether it picks a range, `{ start, end }`, with two thumbs.
- `showValue`: `boolean` — Whether the value shows above the thumb while it moves or has the keyboard focus.
- `size`: `NbComponentSize | undefined` — Slider size: `tiny`, `small`, `medium` (default), `large` or `giant`, which scales its thumb and track.
- `status`: `NbComponentOrCustomStatus` — Slider status: `basic`, `primary` (default), `success`, `info`, `warning`, `danger` or `control`.
- `step`: `number | undefined` — The steps values snap to, from `min`; without it any value.
- `ticks`: `number` — Marks each step on a track with both limits, or every n-th one with a number.
- `transform`: `NbSliderTransform` — How positions along the track are drawn: `linear` (default), or `sqrt` and `log` to give the low end more room, or a function that maps 0..1 to 0..1 and increases.
- `value`: `NbSliderValue` — The value: a number, or `{ start, end }` with `range`; `null` for none.
- `vertical`: `boolean` — Whether the slider stands up, with `min` at the bottom.

### Outputs

- `valueChange`: `NbSliderValue` — Emits when `value` changes.

### Properties

- `isDisabled`: `WritableSignal<boolean>` — Whether it's disabled: the `disabled` input, or the form's disabled state, whichever changed last.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `onBlur(): void`
- `onKeydown(event: KeyboardEvent, index: number): void`
- `onPointerDown(event: PointerEvent): void`
- `onPointerMove(event: PointerEvent): void`
- `onPointerUp(): void`
- `registerOnChange(fn: (value: NbSliderValue) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(disabled: boolean): void`
- `validate(control: AbstractControl): ValidationErrors | null` — A value below `min` (`min`) or above `max` (`max`), and a range whose start is after its end (`nbSliderOrder`).
- `writeValue(value: NbSliderValue): void`

### Theme variables

- `slider-cursor`: `pointer`
- `slider-disabled-cursor`: `default`
- `slider-track-height`: `0.25rem`
- `slider-track-border-radius`: `0.125rem`, following `border-radius`
- `slider-track-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-300`
- `slider-thumb-size`: `1.25rem`
- `slider-tiny-thumb-size`: `0.75rem`
- `slider-tiny-track-height`: `0.125rem`
- `slider-small-thumb-size`: `1rem`
- `slider-small-track-height`: `0.1875rem`
- `slider-medium-thumb-size`: `1.25rem`, following `slider-thumb-size`
- `slider-medium-track-height`: `0.25rem`, following `slider-track-height`
- `slider-large-thumb-size`: `1.5rem`
- `slider-large-track-height`: `0.3125rem`
- `slider-giant-thumb-size`: `1.75rem`
- `slider-giant-track-height`: `0.375rem`
- `slider-thumb-border-width`: `0.125rem`
- `slider-thumb-border-color`: `#ffffff`, following `background-basic-color-1`
- `slider-thumb-shadow`: `none`
- `slider-outline-width`: `0.375rem`, following `outline-width`
- `slider-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `slider-basic-color`: `#edf1f7`, following `color-basic-default`
- `slider-basic-hover-color`: `#f7f9fc`, following `color-basic-hover`
- `slider-basic-active-color`: `#e4e9f2`, following `color-basic-active`
- `slider-primary-color`: `#3469d1`, following `color-primary-default`
- `slider-primary-hover-color`: `#5c89e4`, following `color-primary-hover`
- `slider-primary-active-color`: `#2955b1`, following `color-primary-active`
- `slider-success-color`: `#03ce86`, following `color-success-default`
- `slider-success-hover-color`: `#3ae195`, following `color-success-hover`
- `slider-success-active-color`: `#02b184`, following `color-success-active`
- `slider-info-color`: `#0095ff`, following `color-info-default`
- `slider-info-hover-color`: `#42aaff`, following `color-info-hover`
- `slider-info-active-color`: `#006fd6`, following `color-info-active`
- `slider-warning-color`: `#ffaa00`, following `color-warning-default`
- `slider-warning-hover-color`: `#ffc94d`, following `color-warning-hover`
- `slider-warning-active-color`: `#db8b00`, following `color-warning-active`
- `slider-danger-color`: `#ff3d71`, following `color-danger-default`
- `slider-danger-hover-color`: `#ff708d`, following `color-danger-hover`
- `slider-danger-active-color`: `#db2c66`, following `color-danger-active`
- `slider-control-color`: `#ffffff`, following `color-control-default`
- `slider-control-hover-color`: `#f7f9fc`, following `color-control-hover`
- `slider-control-active-color`: `#edf1f7`, following `color-control-active`
- `slider-disabled-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `slider-disabled-track-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `slider-tick-size`: `0.25rem`
- `slider-tick-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `slider-tick-active-color`: `#ffffff`, following `text-control-color`
- `slider-label-text-color`: `#8f9bb3`, following `text-hint-color`
- `slider-control-label-text-color`: `#ffffff`, following `text-control-color`
- `slider-label-text-font-family`: `Inter, sans-serif`, following `text-caption-font-family`
- `slider-label-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `slider-label-text-font-weight`: `400`, following `text-caption-font-weight`
- `slider-label-text-line-height`: `1rem`, following `text-caption-line-height`
- `slider-label-margin`: `0.25rem`
- `slider-value-background-color`: `#151a30`, following `background-alternative-color-3`
- `slider-value-text-color`: `#ffffff`, following `text-alternate-color`
- `slider-value-text-font-family`: `Inter, sans-serif`, following `text-caption-font-family`
- `slider-value-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `slider-value-text-font-weight`: `400`, following `text-caption-font-weight`
- `slider-value-text-line-height`: `1rem`, following `text-caption-line-height`
- `slider-value-padding`: `0.25rem,0.5rem`
- `slider-value-border-radius`: `0.25rem`, following `border-radius`
- `slider-value-margin`: `0.5rem`
- `slider-vertical-height`: `10rem`

This page on the web: https://liquid-js.github.io/lyra/components/more/slider/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
