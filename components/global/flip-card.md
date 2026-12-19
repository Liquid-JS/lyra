# Flip Card

## NbFlipCardComponent

A card with two sides, which flips over to show its back.

Flip card example:

### Example: Showcase

`flip-card/flip-card-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-showcase',
    templateUrl: './flip-card-showcase.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardShowcaseComponent {
}
```

`flip-card/flip-card-showcase.component.html`:

```html
<nb-flip-card>
    <nb-card-front>
        <nb-card accent="danger">
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
```

Its content is two `nb-card`s, in `nb-card-front` and `nb-card-back`. A button in the corner flips it, by a click,
Enter or Space; `flipped` flips it from code.

Basic flip card configuration:

```html
<nb-flip-card>
  <nb-card-front>
    <nb-card>
      <nb-card-body>
        Front
      </nb-card-body>
    </nb-card>
  </nb-card-front>
  <nb-card-back>
    <nb-card>
      <nb-card-body>
        Back
      </nb-card-body>
    </nb-card>
  </nb-card-back>
</nb-flip-card>
```

### Installation

Import `NbFlipCardComponent`, `NbCardFrontComponent`, `NbCardBackComponent` into your standalone component:
```ts
@Component({
  imports: [NbFlipCardComponent, NbCardFrontComponent, NbCardBackComponent],
})
export class PageComponent { }
```

### Usage

Flip Card with header and footer:

### Example: With Header & Footer

`flip-card/flip-card-full.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-full',
    templateUrl: './flip-card-full.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbCardBackComponent
    ]
})
export class FlipCardFullComponent {
}
```

Colored flip-cards could be simply configured by providing a `status` property:

### Example: Colored Card

`flip-card/flip-card-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-colors',
    templateUrl: './flip-card-colors.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardColorsComponent {
}
```

`flip-card/flip-card-colors.component.html`:

```html
<nb-flip-card>
    <nb-card-front>
        <nb-card status="success">
            <nb-card-header>Front Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card status="danger">
            <nb-card-header>Back Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
```

It is also possible to assign an `accent` property for a slight card highlight
as well as combine it with `status`:

### Example: Accent Card

`flip-card/flip-card-accents.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-accents',
    templateUrl: './flip-card-accents.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardAccentsComponent {
}
```

`flip-card/flip-card-accents.component.html`:

```html
<nb-flip-card>
    <nb-card-front>
        <nb-card accent="info"
            status="warning">
            <nb-card-header>Front Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card accent="primary"
            status="info">
            <nb-card-header>Back Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
```

### Inputs

- `flipped`: `boolean` — Whether the back is shown. Two-way bindable, so the card can be flipped from code.
- `showToggleButton`: `boolean` — Shows the button that flips the card (default). Without it, flip the card with `flipped`.
- `toggleButtonLabel`: `string` — Accessible name of the toggle button; "Flip card" by default.

### Outputs

- `flippedChange`: `boolean` — Emits when `flipped` changes.

### Methods

- `toggle(): void`

## NbCardFrontComponent

Holds the front `nb-card` of an `nb-flip-card` or `nb-reveal-card`.

## NbCardBackComponent

Holds the back `nb-card` of an `nb-flip-card` or `nb-reveal-card`.

This page on the web: https://liquid-js.github.io/lyra/components/global/flip-card/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
