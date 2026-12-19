# Reveal Card

## NbRevealCardComponent

A card with a back that slides up over its front.

Reveal card example:

### Example: My example

`reveal-card/reveal-card-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-showcase',
    templateUrl: './reveal-card-showcase.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardShowcaseComponent {
}
```

`reveal-card/reveal-card-showcase.component.html`:

```html
<nb-reveal-card>
    <nb-card-front>
        <nb-card accent="success">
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
        <nb-card accent="primary">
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
</nb-reveal-card>
```

Its content is two `nb-card`s, in `nb-card-front` and `nb-card-back`. A button in the corner reveals the back, by
a click, Enter or Space; `revealed` does it from code.

Basic reveal card configuration:

```html
<nb-reveal-card>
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
</nb-reveal-card>
```

### Installation

Import `NbRevealCardComponent`, `NbCardFrontComponent`, `NbCardBackComponent` into your standalone component:
```ts
@Component({
  imports: [NbRevealCardComponent, NbCardFrontComponent, NbCardBackComponent],
})
export class PageComponent { }
```

### Usage

Reveal Card with header and footer:

### Example: With Header & Footer

`reveal-card/reveal-card-full.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-full',
    templateUrl: './reveal-card-full.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbCardBackComponent
    ]
})
export class RevealCardFullComponent {
}
```

`reveal-card/reveal-card-full.component.html`:

```html
<nb-reveal-card>
    <nb-card-front>
        <nb-card>
            <nb-card-header>Nebula</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>

            <nb-card-footer>By Wikipedia</nb-card-footer>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card>
            <nb-card-header>Nebula</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>

            <nb-card-footer>By Wikipedia</nb-card-footer>
        </nb-card>
    </nb-card-back>
</nb-reveal-card>
```

Colored reveal-cards could be simply configured by providing a `status` property:

### Example: Colored Card

`reveal-card/reveal-card-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-colors',
    templateUrl: './reveal-card-colors.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardColorsComponent {
}
```

`reveal-card/reveal-card-colors.component.html`:

```html
<nb-reveal-card>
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
</nb-reveal-card>
```

It is also possible to assign an `accent` property for a slight card highlight
as well as combine it with `status`:

### Example: Accent Card

`reveal-card/reveal-card-accents.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-accents',
    templateUrl: './reveal-card-accents.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardAccentsComponent {
}
```

`reveal-card/reveal-card-accents.component.html`:

```html
<nb-reveal-card>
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
</nb-reveal-card>
```

### Inputs

- `revealed`: `boolean` — Whether the back is shown. Two-way bindable, so the card can be revealed from code.
- `showToggleButton`: `boolean` — Shows the button that reveals the back (default). Without it, reveal it with `revealed`.
- `toggleButtonLabel`: `string` — Accessible name of the toggle button; "Reveal card" by default.

### Outputs

- `revealedChange`: `boolean` — Emits when `revealed` changes.

### Methods

- `toggle(): void`

## NbCardFrontComponent

Holds the front `nb-card` of an `nb-flip-card` or `nb-reveal-card`.

## NbCardBackComponent

Holds the back `nb-card` of an `nb-flip-card` or `nb-reveal-card`.

This page on the web: https://liquid-js.github.io/lyra/components/global/reveal-card/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
