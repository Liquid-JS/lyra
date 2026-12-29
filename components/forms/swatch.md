# Swatch

## NbSwatchGroupComponent

Options shown as swatches: colours, colours side by side, e.g. a product's black and white, or pictures, e.g. a
fabric's, each named for assistive technologies and its tooltip. One is chosen at a time, e.g. a product's colour, or
any number with `multiple`, e.g. a filter's:

```html
<nb-swatch-group [(value)]="colour" aria-label="Colour">
  <nb-swatch value="navy" label="Navy" color="#1f2a44" />
  <nb-swatch value="black-white" label="Black/White" [color]="['#111111', '#ffffff']" />
  <nb-swatch value="tartan" label="Tartan" image="/swatches/tartan.jpg" unavailable />
</nb-swatch-group>
```

### Example: Showcase

`swatch/swatch-showcase.component.ts`:

```ts
import { Component, computed, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbButtonComponent,
    NbSwatchGroupComponent,
    NbSwatchComponent
} from '@liquid-js/lyr-core'

interface Finish {
    value: string
    label: string
    color?: string | string[]
    image?: string
    inStock: boolean
}

@Component({
    selector: 'nb-swatch-showcase',
    templateUrl: './swatch-showcase.component.html',
    styles: `
    nb-card {
      max-width: 24rem;
    }

    .chosen {
      margin-block-end: 0.75rem;
    }

    .stock {
      margin-block: 1rem 0;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardHeaderComponent, NbButtonComponent, NbSwatchGroupComponent, NbSwatchComponent]
})
export class SwatchShowcaseComponent {
    readonly finishes: Finish[] = [
        { value: 'navy', label: 'Navy', color: '#1f2a44', inStock: true },
        { value: 'sand', label: 'Sand', color: '#d8c6a5', inStock: true },
        { value: 'black-white', label: 'Black/White', color: ['#1d1d1f', '#ffffff'], inStock: true },
        { value: 'sunset', label: 'Sunset stripe', color: ['#e4572e', '#f3a712', '#29335c'], inStock: true },
        { value: 'tartan', label: 'Tartan', image: 'assets/showcase/swatches/tartan.svg', inStock: false },
        { value: 'linen', label: 'Natural linen', image: 'assets/showcase/swatches/linen.svg', inStock: true }
    ]

    readonly finish = signal<string | null>('black-white')
    readonly chosen = computed(() => this.finishes.find((finish) => finish.value === this.finish()))
}
```

`swatch/swatch-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>Canvas tote</nb-card-header>
    <nb-card-body>
        <p class="chosen subtitle-2">Colour: <span class="text-hint">{{ chosen()?.label }}</span></p>
        <nb-swatch-group size="large"
            aria-label="Colour"
            [(value)]="finish">
            @for (option of finishes; track option.value) {
            <nb-swatch [value]="option.value"
                [label]="option.label"
                [color]="option.color"
                [image]="option.image"
                [unavailable]="!option.inStock" />
            }
        </nb-swatch-group>
        <p class="stock caption">{{ chosen()?.inStock ? 'In stock, ships tomorrow' : 'Out of stock' }}</p>
    </nb-card-body>
    <nb-card-footer>
        <button nbButton
            fullWidth
            status="primary"
            [disabled]="!chosen()?.inStock">Add to bag</button>
    </nb-card-footer>
</nb-card>
```

A swatch's `color` is any CSS colour, or several: two split corner to corner, more in equal slices around its
middle. Its `image` fills it with a picture, over its colours; for anything else, its content fills it. The chosen
swatch has a ring around it; a swatch whose option is `unavailable`, e.g. out of stock, is faded and struck through,
and can still be chosen, e.g. to show its pictures or to ask to be told when it's back.

The group's value is the chosen swatch's `value`, or `null`; with `multiple`, the chosen swatches' values, in the
order they were chosen. Bind it both ways with `[(value)]`, or use the group in a form with `formControl`, `ngModel`
or `formField`: the form's value chooses the swatches, e.g. one restored from storage, and validators such as
`required` apply. Swatches match the value by strict equality (`===`); `compareWith` changes how, e.g. for values
that are objects. Show the chosen option's name beside the group, e.g. "Colour: Navy", as swatches alone can be hard
to tell apart.

### Example: Form

`swatch/swatch-form.component.ts`:

```ts
import { JsonPipe } from '@angular/common'
import { Component, signal } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent,
    NbSwatchGroupComponent,
    NbSwatchComponent,
    NbToggleComponent,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-swatch-form',
    template: `
    <nb-card>
      <nb-card-body class="rows">
        <nb-toggle [checked]="multiple()" (checkedChange)="setMultiple($event)">Several colours</nb-toggle>
        <div>
          <label nbLabel [for]="validation">Colour</label>
          <nb-swatch-group [multiple]="multiple()" [formControl]="colour" nbValidation #validation="nbValidation">
            @for (option of options; track option.value) {
            <nb-swatch [value]="option.value" [label]="option.label" [color]="option.color" />
            }
          </nb-swatch-group>
          <nb-validation-errors [for]="validation" />
        </div>
        <p class="caption">Value: {{ colour.value | json }}</p>
      </nb-card-body>
      <nb-card-footer class="actions">
        <button nbButton size="small" (click)="save()">Save</button>
        <button nbButton size="small" ghost [disabled]="saved() === undefined" (click)="restore()">Restore saved</button>
        <button nbButton size="small" ghost (click)="colour.setValue(null)">Clear</button>
      </nb-card-footer>
    </nb-card>
  `,
    styles: `
    nb-card {
      max-width: 22rem;
    }

    .rows {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbButtonComponent, NbSwatchGroupComponent, NbSwatchComponent, NbToggleComponent, NbValidationDirective, NbValidationErrorsComponent, NbLabelComponent, ReactiveFormsModule, JsonPipe]
})
export class SwatchFormComponent {
    readonly options = [
        { value: 'navy', label: 'Navy', color: '#1f2a44' },
        { value: 'sand', label: 'Sand', color: '#d8c6a5' },
        { value: 'sage', label: 'Sage', color: '#9caf88' },
        { value: 'black-white', label: 'Black/White', color: ['#1d1d1f', '#ffffff'] }
    ]

    readonly multiple = signal(false)
    readonly colour = new FormControl<string | string[] | null>(null, Validators.required)
    readonly saved = signal<string | string[] | null | undefined>(undefined)

    setMultiple(multiple: boolean) {
        // A single choice becomes a list of one, and a list its first.
        const value = this.colour.value
        this.multiple.set(multiple)
        this.colour.setValue(multiple ? (value == null ? [] : [value].flat()) : ([value ?? []].flat()[0] ?? null))
    }

    save() {
        this.saved.set(this.colour.value)
    }

    restore() {
        const saved = this.saved()
        if (saved !== undefined) {
            this.setMultiple(Array.isArray(saved))
            this.colour.setValue(saved)
        }
    }
}
```

### Example: Filter

`swatch/swatch-filter.component.ts`:

```ts
import { Component, computed, signal } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSwatchGroupComponent, NbSwatchComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-swatch-filter',
    template: `
    <nb-card>
      <nb-card-body>
        <p class="label">Colour</p>
        <nb-swatch-group multiple
          size="small"
          aria-label="Colour"
          max="6"
          [(value)]="colours">
          @for (colour of palette; track colour.value) {
          <nb-swatch [value]="colour.value" [label]="colour.label" [color]="colour.color" />
          }
        </nb-swatch-group>
        <p class="caption">{{ summary() }}</p>
      </nb-card-body>
    </nb-card>
  `,
    styles: `
    nb-card {
      max-width: 20rem;
    }

    .label {
      margin-block-end: 0.5rem;
    }

    .caption {
      margin-block: 0.75rem 0;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbSwatchGroupComponent, NbSwatchComponent]
})
export class SwatchFilterComponent {
    readonly palette = [
        { value: 'black', label: 'Black', color: '#1d1d1f' },
        { value: 'white', label: 'White', color: '#ffffff' },
        { value: 'grey', label: 'Grey', color: '#8a8f98' },
        { value: 'navy', label: 'Navy', color: '#1f2a44' },
        { value: 'red', label: 'Red', color: '#c8102e' },
        { value: 'green', label: 'Green', color: '#2e7d4f' },
        { value: 'yellow', label: 'Yellow', color: '#f2c94c' },
        { value: 'pink', label: 'Pink', color: '#f4a6c0' },
        { value: 'multi', label: 'Multicolour', color: ['#e4572e', '#f3a712', '#29335c', '#2e7d4f'] }
    ]

    readonly colours = signal<string[]>(['navy'])
    readonly summary = computed(() => {
        const chosen = this.palette.filter((colour) => this.colours().includes(colour.value)).map((colour) => colour.label)
        return chosen.length ? `Showing ${chosen.join(', ')}` : 'Showing every colour'
    })
}
```

Tab reaches the group at its chosen swatch, or its first; arrow keys, Home and End move between the swatches, and
choose as they move when one is chosen at a time; Space and Enter choose. The group is a radio group, or a group of
toggle buttons with `multiple`, named by `aria-label`.

Swatches are choices. A colour or picture that's only shown, e.g. beside an item's name in a list, is an image or a
block of your own, not a swatch, which would be announced and chosen as an option.

`max` shows that many swatches, and the chosen ones, with a button that shows the others.

A `semi-round` swatch's corners are twice the theme's `border-radius` at every size, so a theme that raises
`border-radius` rounds the smaller swatches into circles. For corners in proportion to the swatch, give
`swatch-semi-round-border-radius` a percentage, e.g. `25%`.

### Example: Sizes and shapes

`swatch/swatch-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    type NbComponentShape,
    type NbComponentSize,
    NbCardComponent,
    NbCardBodyComponent,
    NbSwatchGroupComponent,
    NbSwatchComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-swatch-sizes',
    template: `
    <nb-card>
      <nb-card-body class="rows">
        @for (size of sizes; track size) {
        <nb-swatch-group [size]="size" [attr.aria-label]="'Finish, ' + size" value="oak">
          <nb-swatch value="oak" label="Oak" color="#b98a5a" />
          <nb-swatch value="walnut" label="Walnut" color="#5b3a24" />
          <nb-swatch value="terrazzo" label="Terrazzo" image="assets/showcase/swatches/terrazzo.svg" />
        </nb-swatch-group>
        }
        @for (shape of shapes; track shape) {
        <nb-swatch-group size="large" [shape]="shape" [attr.aria-label]="'Finish, ' + shape" value="oak">
          <nb-swatch value="oak" label="Oak" color="#b98a5a" />
          <nb-swatch value="walnut" label="Walnut" color="#5b3a24" />
          <nb-swatch value="terrazzo" label="Terrazzo" image="assets/showcase/swatches/terrazzo.svg" />
        </nb-swatch-group>
        }
      </nb-card-body>
    </nb-card>
  `,
    styles: `
    .rows {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbSwatchGroupComponent, NbSwatchComponent]
})
export class SwatchSizesComponent {
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly shapes: NbComponentShape[] = ['round', 'semi-round', 'rectangle']
}
```

### Inputs

- `aria-label`: `string | undefined` — Names the group, e.g. "Colour".
- `compareWith`: `(swatchValue: T, chosenValue: T) => boolean` — Compares a swatch's value with a chosen one; strict equality (`===`) by default. For values that are objects, e.g. restored from storage, compare them by what identifies them, e.g. `(a, b) => a.id === b.id`.
- `disabled`: `boolean` — Disables every swatch; a form control's disabled state does too.
- `max`: `number | undefined` — How many swatches to show, besides the chosen ones, with a button that shows the others; all of them unset.
- `multiple`: `boolean` — Lets any number of swatches be chosen, and makes the value an array, e.g. for a filter. Off by default.
- `shape`: `NbComponentShape | undefined` — The swatches' shape: `round`, `semi-round` or `rectangle`. Unset, the app's default, or `round`.
- `size`: `NbComponentSize | undefined` — The swatches' size: `tiny`, `small`, `medium`, `large` or `giant`. Unset, the app's default, or `medium`.
- `value`: `T | T[] | null` — The chosen swatch's value, or `null`; with `multiple`, the chosen swatches' values.

### Outputs

- `valueChange`: `NbSwatchGroupValue<T, M>` — Emits the value as the user chooses.

### Properties

- `isDisabled`: `WritableSignal<boolean>` — Whether the swatches are disabled: the `disabled` input, or the form's disabled state, whichever changed last.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or `round`.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or `medium`.

### Methods

- `choose(swatch: NbSwatchOption): void` — Chooses a swatch, or, with `multiple`, chooses or unchooses it.
- `isSelected(swatch: NbSwatchOption): boolean`
- `isShown(swatch: NbSwatchOption): boolean`
- `isTabStop(swatch: NbSwatchOption): boolean`
- `onFocusOut(event: FocusEvent): void`
- `onKeydown(event: KeyboardEvent, swatch: NbSwatchOption): void`
- `registerOnChange(fn: (value: NbSwatchGroupValue<T, M>) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `showAll(): void` — Shows the swatches past `max`, and moves the focus to the first of them.
- `writeValue(value: NbSwatchGroupValue<T, M> | undefined): void`

### Theme variables

- `swatch-gap`: `0.25rem`
- `swatch-tiny-size`: `1rem`
- `swatch-small-size`: `1.5rem`
- `swatch-medium-size`: `2rem`
- `swatch-large-size`: `2.5rem`
- `swatch-giant-size`: `3rem`
- `swatch-rectangle-border-radius`: `0.25rem`, following `border-radius`
- `swatch-semi-round-border-radius`: `0.5rem`, following `border-radius`
- `swatch-round-border-radius`: `100rem`
- `swatch-border-width`: `1px`
- `swatch-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-300`
- `swatch-ring-width`: `2px`
- `swatch-ring-gap`: `2px`
- `swatch-hover-ring-color`: `#c5cee0`, following `border-basic-color-5`
- `swatch-selected-ring-color`: `#222b45`, following `text-basic-color`
- `swatch-unavailable-opacity`: `0.4`
- `swatch-unavailable-line-width`: `2px`
- `swatch-unavailable-line-color`: `#222b45`, following `text-basic-color`
- `swatch-unavailable-halo-color`: `#ffffff`, following `background-basic-color-1`
- `swatch-disabled-opacity`: `0.48`
- `swatch-outline-width`: `0.375rem`, following `outline-width`
- `swatch-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `swatch-more-background-color`: `#edf1f7`, following `background-basic-color-3`
- `swatch-more-text-color`: `#222b45`, following `text-basic-color`
- `swatch-more-text-font-family`: `Inter, sans-serif`, following `text-caption-2-font-family`
- `swatch-more-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `swatch-tiny-more-text-font-size`: `0.5rem`
- `swatch-small-more-text-font-size`: `0.625rem`
- `swatch-medium-more-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `swatch-large-more-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `swatch-giant-more-text-font-size`: `0.75rem`, following `text-caption-font-size`

## NbSwatchComponent

One option of an `nb-swatch-group`: a colour, colours side by side, a picture, e.g. a fabric's, or content of its
own, named by its `label`. See `NbSwatchGroupComponent`.

### Inputs

- `color`: `string | string[]` — Its colour, any CSS colour, or its colours, side by side: two split corner to corner, more in equal slices around its middle.
- `disabled`: `boolean` — It can't be chosen; the group's `disabled` disables every swatch.
- `image`: `string` — A picture that fills it, by its address, e.g. a fabric's or a finish's; over `color`.
- `label`: `string` — The swatch's name, e.g. "Black/White", which assistive technologies read and its tooltip shows.
- `unavailable`: `boolean` — Its option is out of stock, or otherwise unavailable: it's faded and struck through, and can still be chosen.
- `value`: `unknown` — The value the group's value holds while the swatch is chosen.

### Properties

- `ready`: `WritableSignal<boolean>` — Whether its inputs are set: the group reads a swatch's value once they are.

### Methods

- `focus(): void` — Moves the keyboard focus to the swatch.
- `ngOnInit(): void`

This page on the web: https://liquid-js.github.io/lyra/components/forms/swatch/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
