# Card

## NbCardComponent

Basic content container component.

Basic card example:

### Example: Showcase

`card/card-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-showcase',
    templateUrl: './card-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent]
})
export class CardShowcaseComponent {
}
```

`card/card-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
</nb-card>
```

Basic card configuration:

```html
<nb-card>
  <nb-card-body>
    Card
  </nb-card-body>
</nb-card>
```

### Installation

Import `NbCardComponent`, `NbCardHeaderComponent`, `NbCardBodyComponent`, `NbCardFooterComponent` into your standalone component:
```ts
@Component({
  imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCardFooterComponent],
})
export class PageComponent { }
```

### Usage

Card with header and footer:

### Example: With Header & Footer

`card/card-full.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-full',
    templateUrl: './card-full.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCardFooterComponent]
})
export class CardFullComponent {
}
```

`card/card-full.component.html`:

```html
<nb-card>
    <nb-card-header>Nebula</nb-card-header>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
    <nb-card-footer>By Wikipedia</nb-card-footer>
</nb-card>
```

The main content goes in `nb-card-body`, padded and aligned with the header and footer. Content put straight in
`nb-card` gets no padding, e.g. an `nb-list` that reaches the card's edges:

### Example: Card with list

`card/card-without-body.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbListComponent,
    NbListItemComponent
} from '@liquid-js/lyr-core'
import { fruits } from '../list/fruits-list'

@Component({
    selector: 'nb-card-without-body',
    templateUrl: './card-without-body.component.html',
    styles: [
        `
      nb-card {
        min-width: 18rem;
      }
    `
    ],
    host: { class: 'example-height-60 example-horizontal-spread' },
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbListComponent,
        NbListItemComponent
    ]
})
export class CardWithoutBodyComponent {
    fruits = fruits
}
```

`card/card-without-body.component.html`:

```html
<nb-card [size]="'medium'">
    <nb-card-header>List inside nb-card-body</nb-card-header>
    <nb-card-body>
        <nb-list>
            @for (fruit of fruits; track fruit) {
            <nb-list-item>
                {{ fruit }}
            </nb-list-item>
            }
        </nb-list>
    </nb-card-body>
</nb-card>
<nb-card [size]="'medium'">
    <nb-card-header>List inside nb-card</nb-card-header>
    <nb-list>
        @for (fruit of fruits; track fruit) {
        <nb-list-item>
            {{ fruit }}
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`list/fruits-list.ts`:

```ts
export const fruits: string[] = [
    'Lemons',
    'Raspberries',
    'Strawberries',
    'Blackberries',
    'Kiwis',
    'Grapefruit',
    'Avocado',
    'Watermelon',
    'Cantaloupe',
    'Oranges',
    'Peaches'
]
```

Put buttons in `nb-card-actions`, at the end of the header or footer:

### Example: Card actions

`card/card-actions.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbCardActionsComponent,
    NbButtonComponent,
    NbIconComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-actions-example',
    templateUrl: './card-actions.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardHeaderComponent, NbCardActionsComponent, NbButtonComponent, NbIconComponent]
})
export class CardActionsComponent {}
```

`card/card-actions.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h6>Profile</h6>
        <nb-card-actions>
            <button nbButton
                ghost
                status="basic"
                aria-label="Share">
                <nb-icon icon="share-outline" />
            </button>
            <button nbButton
                edge="end"
                ghost
                status="primary"
                aria-label="Edit">
                <nb-icon icon="edit-2-outline" />
            </button>
        </nb-card-actions>
    </nb-card-header>
    <nb-card-body>
        Ada Lovelace, ada&#64;example.com
    </nb-card-body>
    <nb-card-footer>
        <nb-card-actions>
            <button nbButton
                ghost
                size="small">Cancel</button>
            <button nbButton
                status="primary"
                size="small">Save</button>
        </nb-card-actions>
    </nb-card-footer>
</nb-card>
```

`status` colours the card's header:

### Example: Colored Card

`card/card-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-colors',
    templateUrl: './card-colors.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCardFooterComponent]
})
export class CardColorsComponent {
}
```

`card/card-colors.component.html`:

```html
<nb-card status="success">
    <nb-card-header>Nebula</nb-card-header>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
    <nb-card-footer>By Wikipedia</nb-card-footer>
</nb-card>

<nb-card status="danger">
    <nb-card-header>Nebula</nb-card-header>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
    <nb-card-footer>By Wikipedia</nb-card-footer>
</nb-card>
```

`accent` is a band of a status colour along the card's top, a slighter highlight, which combines with `status`:

### Example: Accent Card

`card/card-accents.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-accents',
    templateUrl: './card-accents.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent]
})
export class CardAccentsComponent {
}
```

`card/card-accents.component.html`:

```html
<nb-card accent="info">
    <nb-card-header>Nebula</nb-card-header>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
</nb-card>

<nb-card accent="danger">
    <nb-card-header>Nebula</nb-card-header>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
</nb-card>

<nb-card accent="primary"
    status="warning">
    <nb-card-header>Nebula</nb-card-header>
    <nb-card-body>
        A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        Originally, nebula was a name for any diffuse astronomical object,
        including galaxies beyond the Milky Way.
    </nb-card-body>
</nb-card>
```

Put an image or a coloured block at a card's top with `nbCardMedia`, or its bottom with `nbCardMedia="bottom"`. It
reaches the card's edges and covers the card's border, as a coloured header and an accent do. For content over a
picture, e.g. a tag in its corner or a caption, put `nbCardMedia` on a wrapper that holds them both, which clips
them to the card's corners. With `inset`, the media stays inside the card's border, which frames it:

### Example: Card with media

`card/card-media.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardMediaDirective,
    NbIconComponent,
    NbTagComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-media',
    templateUrl: './card-media.component.html',
    styles: `
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 1.5rem;
    }


    img {
      height: 10rem;
    }

    /* The picture and what goes over it share one grid cell, each placed in it. */
    .with-overlay {
      display: grid;
    }

    .with-overlay > * {
      grid-area: 1 / 1;
    }

    .with-overlay img {
      width: 100%;
      object-fit: cover;
    }

    .with-overlay nb-tag {
      place-self: start end;
      margin: 0.75rem;
    }

    .caption {
      align-self: end;
      margin: 0;
      padding: 2rem 1rem 0.75rem;
      background: linear-gradient(transparent, rgb(0 0 0 / 60%));
      color: white;
    }

    .block {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 10rem;
      background-image: linear-gradient(var(--color-primary-transparent-200), var(--color-primary-transparent-200));
      color: var(--color-primary-default);
      font-size: 3rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardMediaDirective, NbIconComponent, NbTagComponent]
})
export class CardMediaComponent {}
```

`card/card-media.component.html`:

```html
<div class="cards">
    <nb-card>
        <img nbCardMedia
            src="assets/showcase/blog/team-meeting.webp"
            alt="A team meeting in a bright office" />
        <nb-card-body>An image at the top reaches the card's edges and covers its border.</nb-card-body>
    </nb-card>

    <nb-card>
        <div nbCardMedia
            class="block"
            aria-hidden="true">
            <nb-icon icon="pie-chart-outline" />
        </div>
        <nb-card-body>Any element can be media, e.g. a coloured block with an icon.</nb-card-body>
    </nb-card>

    <nb-card>
        <div nbCardMedia
            class="with-overlay">
            <img src="assets/showcase/blog/team-laptops.webp"
                alt="A team working on laptops" />
            <nb-tag text="New"
                size="small"
                status="control" />
            <p class="caption"
                dir="auto">Content over the picture goes in a wrapper with it.</p>
        </div>
        <nb-card-body>The wrapper is the media: it clips the picture, a tag and a caption to the card's corners.</nb-card-body>
    </nb-card>

    <nb-card>
        <nb-card-body>Media can go at the bottom too.</nb-card-body>
        <img nbCardMedia="bottom"
            src="assets/showcase/blog/planning.webp"
            alt="Notes on a meeting table" />
    </nb-card>
</div>
```

`appearance="filled"` makes a tinted card without an outer border, e.g. for cards inside a card or on a white page,
and `appearance="floating"` a card with a shadow instead of a border, over the page; chats, accordions and tables
have it too:

### Example: Card Appearances

`card/card-appearances.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-appearances',
    templateUrl: './card-appearances.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
      gap: 1rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardHeaderComponent]
})
export class CardAppearancesComponent {}
```

`card/card-appearances.component.html`:

```html
<div class="cards">
    <nb-card>
        <nb-card-header>Outline</nb-card-header>
        <nb-card-body>The default card, with a border.</nb-card-body>
        <nb-card-footer>Updated today</nb-card-footer>
    </nb-card>

    <nb-card appearance="filled">
        <nb-card-header>Filled</nb-card-header>
        <nb-card-body>A tinted card without an outer border.</nb-card-body>
        <nb-card-footer>Updated today</nb-card-footer>
    </nb-card>

    <nb-card appearance="floating">
        <nb-card-header>Floating</nb-card-header>
        <nb-card-body>A shadow instead of a border, for a card over the page.</nb-card-body>
        <nb-card-footer>Updated today</nb-card-footer>
    </nb-card>

    <nb-card appearance="filled"
        accent="primary">
        <nb-card-header>Filled with an accent</nb-card-header>
        <nb-card-body>Accents and statuses work the same.</nb-card-body>
    </nb-card>
</div>

<nb-card>
    <nb-card-header>Account</nb-card-header>
    <nb-card-body>
        <nb-card appearance="filled">
            <nb-card-body>Filled cards sit well inside another card.</nb-card-body>
        </nb-card>
    </nb-card-body>
</nb-card>
```

A card that leads somewhere has an `nbCardLink`: a link or button inside it, usually its title, that covers the
whole card, so the card responds to hover, presses and focus as one. It's drawn as the text it's in, e.g. the
header's, not as a link or a button. Other buttons and links in the card stay their own. Screen readers find the link with its own text, so give it one that names the card:

### Example: Interactive Card

`card/card-interactive.component.ts`:

```ts
import { Component, computed, inject, signal } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { map } from 'rxjs'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbCardLinkDirective,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-interactive',
    templateUrl: './card-interactive.component.html',
    styles: `
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 1rem;
    }
  `,
    imports: [RouterLink, NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardHeaderComponent, NbCardLinkDirective, NbButtonComponent]
})
export class CardInteractiveComponent {
    readonly plans = [
        { id: 'free', name: 'Free', description: 'For one person trying things out.' },
        { id: 'team', name: 'Team', description: 'For up to 20 people working together.' },
        { id: 'business', name: 'Business', description: 'For companies with many teams.' }
    ]

    readonly planId = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('plan'))))
    readonly chosen = computed(() => this.plans.find((plan) => plan.id === this.planId())?.name)
    readonly compared = signal<string | undefined>(undefined)
}
```

`card/card-interactive.component.html`:

```html
<div class="cards">
    @for (plan of plans; track plan.id) {
    <nb-card [appearance]="plan.id === 'team' ? 'filled' : 'outline'">
        <nb-card-header>
            <a nbCardLink
                routerLink="."
                [queryParams]="{ plan: plan.id }">{{ plan.name }} plan</a>
        </nb-card-header>
        <nb-card-body>{{ plan.description }}</nb-card-body>
        <nb-card-footer>
            <button nbButton
                edge="start"
                ghost
                inline
                size="small"
                type="button"
                (click)="compared.set(plan.name)">Compare</button>
        </nb-card-footer>
    </nb-card>
    }
</div>

<p class="result">Chosen: {{ chosen() ?? 'none' }}. Comparing: {{ compared() ?? 'none' }}.</p>
```

A card's background, `card-background-color`, is a dialog's and a window's too, as they're cards. A see-through
one, e.g. glass over a picture, shows the page through them as well: give the cards over the page one of their own,
e.g. `.cdk-overlay-container nb-card { --card-background-color: #fff }`, and a window `window-background-color`.

A card has no margin of its own: space cards with the layout around them, e.g. a grid's `gap`, or the theme's
`card-margin-bottom` for cards stacked without one.

`size` gives a card a fixed height, so cards of smaller sizes stack beside a bigger one in a row: two tiny cards
1.875rem apart are as tall as a medium one, and a tiny and a small one as a large one:

### Example: Card sizes combinations

`card/card-sizes-combinations.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-sizes-combinations',
    templateUrl: './card-sizes-combinations.component.html',
    styleUrls: ['./card-sizes-combinations.component.scss'],
    imports: [NbCardComponent, NbCardHeaderComponent]
})
export class CardSizesCombinationsComponent {}
```

`card/card-sizes-combinations.component.html`:

```html
<div class="card-row">
    <div class="card-col">
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
    </div>
    <div class="card-col">
        <nb-card size="medium">
            <nb-card-header>Medium card</nb-card-header>
        </nb-card>
    </div>
</div>

<div class="card-row">
    <div class="card-col">
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
        <nb-card size="small">
            <nb-card-header>Small card</nb-card-header>
        </nb-card>
    </div>
    <div class="card-col">
        <nb-card size="large">
            <nb-card-header>Large card</nb-card-header>
        </nb-card>
    </div>
</div>

<div class="card-row">
    <div class="card-col">
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
        <nb-card size="medium">
            <nb-card-header>Medium card</nb-card-header>
        </nb-card>
    </div>
    <div class="card-col">
        <nb-card size="giant">
            <nb-card-header>Giant card</nb-card-header>
        </nb-card>
    </div>
</div>

<div class="card-row">
    <div class="card-col">
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
        <nb-card size="tiny">
            <nb-card-header>Tiny card</nb-card-header>
        </nb-card>
    </div>
    <div class="card-col">
        <nb-card size="giant">
            <nb-card-header>Giant card</nb-card-header>
        </nb-card>
    </div>
</div>

<div class="card-row">
    <div class="card-col">
        <nb-card size="small">
            <nb-card-header>Small card</nb-card-header>
        </nb-card>
        <nb-card size="small">
            <nb-card-header>Small card</nb-card-header>
        </nb-card>
    </div>
    <div class="card-col">
        <nb-card size="giant">
            <nb-card-header>Giant card</nb-card-header>
        </nb-card>
    </div>
</div>
```

`card/card-sizes-combinations.component.scss`:

```scss
// Two tiny cards 1.875rem apart are as tall as a medium one, so sizes combine in a row.
:host {
    display: flex;
    flex-direction: column;
    gap: 1.875rem;
    max-height: 25rem;
    overflow-x: hidden;
    overflow-y: auto;
}

.card-row {
    display: flex;
    margin: 0 -0.5rem;
}

.card-col {
    display: flex;
    flex-direction: column;
    gap: 1.875rem;
    flex: 1 0 calc(50% - 1rem);
    margin: 0 0.5rem;
}
```

A card's first and last children keep to its rounded corners: their outer corners take the card's radius inside its
border, e.g. an image that fills its top. A child with corners of its own, e.g. an arched picture, goes in a wrapper.

### Inputs

- `accent`: `'' | NbComponentStatus` — A band of a status colour along the top: `basic`, `primary`, `info`, `success`, `warning`, `danger` or `control`. Unset by default.
- `appearance`: `NbCardAppearance | undefined` — Card appearance: `outline`, a card with a border, `filled`, a tinted card without one, or `floating`, a card with a shadow instead of a border, over the page.
- `size`: `'' | NbComponentSize` — A fixed height: `tiny`, `small`, `medium`, `large` or `giant`. Unset by default, so the card is as tall as its content.
- `status`: `'' | NbComponentOrCustomStatus` — Colours the header: `basic`, `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom status. Unset by default.

### Properties

- `appearance`: `WritableSignal<NbCardAppearance>` — The appearance in use: the input's, the app's default, or 'outline'.

### Theme variables

- `card-background-color`: `#ffffff`, following `background-basic-color-1`
- `card-text-color`: `#222b45`, following `text-basic-color`
- `card-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `card-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `card-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `card-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `card-border-width`: `0.0625rem`
- `card-border-style`: `solid`
- `card-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `card-border-radius`: `0.25rem`, following `border-radius`
- `card-accent-height`: `0.25rem`
- `card-padding`: `1rem 1.5rem`
- `card-safe-area-overlap`: `1rem`
- `card-shadow`: `none`
- `card-floating-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `card-divider-color`: `#edf1f7`, following `divider-color`
- `card-divider-style`: `solid`, following `divider-style`
- `card-divider-width`: `1px`, following `divider-width`
- `card-height-tiny`: `13.5rem`
- `card-height-small`: `21.1875rem`
- `card-height-medium`: `28.875rem`
- `card-height-large`: `36.5625rem`
- `card-height-giant`: `44.25rem`
- `card-margin-bottom`: `0`
- `card-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `card-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `card-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `card-filled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `card-filled-divider-color`: `#e4e9f2`, following `border-basic-color-4`
- `card-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `card-hover-border-color`: `#c5cee0`, following `border-basic-color-5`
- `card-active-background-color`: `#edf1f7`, following `background-basic-color-3`
- `card-active-border-color`: `#c5cee0`, following `border-basic-color-5`
- `card-filled-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `card-filled-active-background-color`: `#e4e9f2`, following `background-basic-color-4`
- `card-outline-width`: `0.375rem`, following `outline-width`
- `card-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`

## NbCardHeaderComponent

The header of an `nb-card`, coloured by the card's `status`.

### Theme variables

- `card-header-text-color`: `#222b45`, following `text-basic-color`
- `card-header-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `card-header-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `card-header-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `card-header-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `card-header-basic-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `card-header-basic-text-color`: `#222b45`, following `text-basic-color`
- `card-header-primary-background-color`: `#3469d1`, following `color-primary-default`
- `card-header-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `card-header-info-background-color`: `#0095ff`, following `color-info-default`
- `card-header-info-text-color`: `#ffffff`, following `text-control-info-color`
- `card-header-success-background-color`: `#03ce86`, following `color-success-default`
- `card-header-success-text-color`: `#ffffff`, following `text-control-success-color`
- `card-header-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `card-header-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `card-header-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `card-header-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `card-header-control-background-color`: `#ffffff`, following `color-control-default`
- `card-header-control-text-color`: `#222b45`, following `color-basic-800`

## NbCardBodyComponent

The main content of an `nb-card`, padded and aligned with its header and footer.

## NbCardFooterComponent

The footer of an `nb-card`, divided from the content above it.

## NbCardActionsComponent

Buttons at the end of a card's header or footer. They're centered on a line of its text, and as tall as the
header or footer's padding allows without making it taller.

```html
<nb-card-header>
  <h6>Users</h6>
  <nb-card-actions>
    <button nbButton ghost aria-label="Edit"><nb-icon icon="edit-outline" /></button>
  </nb-card-actions>
</nb-card-header>
```

### Theme variables

- `card-actions-gap`: `0.5rem`

## NbCardLinkDirective

Makes a link or button inside a `nb-card`, usually its title, cover the whole card: a click anywhere on the card
follows it, and the card shows its hover, active and focus states. Other buttons and links in the card stay
clickable on their own. It looks like the text it's in, e.g. the header's, not a link or a button; a class on it gives
it a look of its own.

```html
<nb-card>
  <nb-card-header><a nbCardLink routerLink="/plans/team">Team plan</a></nb-card-header>
  <nb-card-body>For up to 20 people.</nb-card-body>
</nb-card>
```

This page on the web: https://liquid-js.github.io/lyra/components/global/card/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
