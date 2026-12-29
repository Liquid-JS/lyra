# Button

## NbButtonComponent

Basic button component.

Default button size is `medium` and status color is `basic`:

### Example: Button Showcase

`button/button-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-showcase',
    templateUrl: './button-showcase.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbButtonComponent]
})
export class ButtonShowcaseComponent {
}
```

`button/button-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>Button</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton>Active</button>
        <button nbButton
            disabled>Disabled</button>
    </nb-card-body>
</nb-card>
```

```html
<button nbButton></button>
```
### Installation

Import `NbButtonComponent` into your standalone component:
```ts
@Component({
  imports: [NbButtonComponent],
})
export class PageComponent { }
```

### Usage

Buttons are coloured by their `status`:

### Example: Button Colors

`button/button-colors.component.html`:

```html
<nb-card>
    <nb-card-header>Button Colors</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            status="basic">basic</button>
        <button nbButton
            status="primary">Primary</button>
        <button nbButton
            status="success">Success</button>
        <button nbButton
            status="info">Info</button>
        <button nbButton
            status="warning">Warning</button>
        <button nbButton
            status="danger">Danger</button>
        <div class="control-status-example">
            <button nbButton
                status="control">Control</button>
        </div>
    </nb-card-body>
</nb-card>
```

They come in five sizes, from `tiny` to `giant`:

### Example: Button Sizes

`button/button-sizes.component.html`:

```html
<nb-card>
    <nb-card-header>Button Sizes</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            size="tiny">tiny</button>
        <button nbButton
            size="small">small</button>
        <button nbButton
            size="medium">medium</button>
        <button nbButton
            size="large">large</button>
        <button nbButton
            size="giant">giant</button>
    </nb-card-body>
</nb-card>
```

Besides the default `filled` appearance there are `outline` and `ghost`:

### Example: Outline Buttons

`button/button-outline.component.html`:

```html
<nb-card>
    <nb-card-header>Button Outline</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            outline
            status="primary">Primary</button>
        <button nbButton
            outline
            status="success">Success</button>
        <button nbButton
            outline
            status="info">Info</button>
        <button nbButton
            outline
            status="warning">Warning</button>
        <button nbButton
            outline
            status="danger">Danger</button>
    </nb-card-body>
</nb-card>
```

In the light themes, a `filled` `basic` button has the page's own colour, `color-basic-default` as
`layout-background-color`: on a card it shows, but directly on the page only its label does. There, make it
`outline` or give it another status, or set `--button-filled-basic-background-color` where it sits.

and `hero`, with a gradient and a glow:

### Example: Button Hero

`button/button-hero.component.html`:

```html
<nb-card>
    <nb-card-header>Button Hero</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            hero
            status="primary">Primary</button>
        <button nbButton
            hero
            status="success">Success</button>
        <button nbButton
            hero
            status="info">Info</button>
        <button nbButton
            hero
            status="warning">Warning</button>
        <button nbButton
            hero
            status="danger">Danger</button>
    </nb-card-body>
</nb-card>
```

A theme turns the gradient with `button-hero-gradient-direction`, a side or an angle, e.g. `300deg`, which may name
the colour space to mix in, e.g. `to right in oklch`, and moves the point where its colours mix half and half with
`button-hero-gradient-midpoint`, e.g. `67%`. Hero selects and tags follow them, and the hero button's colours,
text shadow, bevel, glow and shadow.

The shapes combine with the other properties:

### Example: Button Shapes

`button/button-shapes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-shapes',
    templateUrl: './button-shapes.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbButtonComponent]
})
export class ButtonShapesComponent {
}
```

`button/button-shapes.component.html`:

```html
<nb-card>
    <nb-card-header>Button Shapes</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            shape="rectangle"
            status="primary">Rectangle Hero</button>
        <button nbButton
            shape="semi-round"
            status="info">Semi-round Outline</button>
        <button nbButton
            shape="round"
            size="small"
            status="success">Round Small</button>
    </nb-card-body>
</nb-card>
```

`nbButton` applies to `button`, `input[type="button"]`, `input[type="submit"]` and `a`:

### Example: Button Elements

`button/button-types.component.html`:

```html
<nb-card>
    <nb-card-header>Button Elements</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button (click)="onClick()"
            nbButton>Button</button>
        <input (click)="onClick()"
            nbButton
            type="submit"
            value="Input Submit" />
        <input (click)="onClick()"
            nbButton
            type="button"
            value="Input Button" />
        <a (click)="onClick()"
            href="#"
            nbButton>Link</a>
    </nb-card-body>
</nb-card>
```

A `fullWidth` button fills its container:

### Example: Full Width Button

`button/button-full-width.component.html`:

```html
<nb-card>
    <nb-card-header>Button Full Width</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            fullWidth
            status="primary">Primary</button>
        <button nbButton
            fullWidth
            status="success">Success</button>
        <button nbButton
            fullWidth
            status="info">Info</button>
        <button nbButton
            fullWidth
            status="warning">Warning</button>
        <button nbButton
            fullWidth
            status="danger">Danger</button>
    </nb-card-body>
</nb-card>
```

An icon at the start or the end of the content gets its spacing from the text, and a button with an icon alone is
square, as wide as the size's controls are tall, with the icon in the middle:

### Example: Icon Button

`button/button-icon.component.html`:

```html
<nb-card>
    <nb-card-header>Button with Icon</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            status="primary"><nb-icon icon="star" />Primary</button>
        <button nbButton
            status="success">Success<nb-icon icon="star" /></button>
        <button nbButton
            status="danger"><nb-icon icon="star" /></button>
        <button nbButton
            ghost
            status="danger"><nb-icon icon="star" /></button>
    </nb-card-body>
</nb-card>
```

A ghost button shows its box only when hovered or pressed, so at the edge of a card, a header or a list item its
label or icon should line up with the text around it, as text would. `edge="start"` or `edge="end"` does that: the
button reaches past that side by as much as its content is inset, for its size and in either direction of the page.
Its box needs that room: at the edge of a phone's page, whose padding is 1rem, a medium or larger one reaches past the
window, so make it small there, or leave `edge` off.
`inline` does the same above and below: the button takes no more room in its row than its label, so a header or a
footer is as tall as with text alone.
```html
<nb-card-footer>
  <button nbButton ghost inline edge="start">Back</button>
  <button nbButton ghost inline edge="end">Next</button>
</nb-card-footer>
```

Set `loading` while the action the button started runs. The button shows a spinner in place of its content,
keeps its size and focus, ignores clicks, and tells assistive technology it is busy:

### Example: Loading Button

`button/button-loading.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbIconComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-loading',
    templateUrl: './button-loading.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbButtonComponent, NbIconComponent]
})
export class ButtonLoadingComponent {
    readonly saving = signal(false)
    readonly sending = signal(false)

    // Stands in for a request.
    run(state: typeof this.saving) {
        state.set(true)
        setTimeout(() => state.set(false), 2000)
    }
}
```

`button/button-loading.component.html`:

```html
<nb-card>
    <nb-card-header>Loading Buttons</nb-card-header>
    <nb-card-body class="example-items-rows">
        <button nbButton
            status="primary"
            [loading]="saving()"
            (click)="run(saving)">Save changes</button>
        <button nbButton
            outline
            status="success"
            [loading]="sending()"
            (click)="run(sending)">
            <nb-icon icon="paper-plane-outline" />
            Send
        </button>
        <button nbButton
            ghost
            size="small"
            loading>Loading</button>
        <button nbButton
            hero
            status="info"
            size="large"
            loading>Loading</button>
    </nb-card-body>
</nb-card>
```

### Inputs

- `appearance`: `NbButtonAppearance | undefined` — Button appearance: `filled`, `outline`, `ghost` or, for `nbButton` only, `hero`. Unset, it follows the app's default, or `filled`.
- `disabled`: `boolean` — Disables the button, an `a` too: it ignores clicks, is skipped by Tab and is `aria-disabled`.
- `edge`: `NbButtonEdge` — Lines up the button's label or icon, instead of its box, with the content around it, at its `start` or `end`: the button reaches past that side by as much as its content is inset, e.g. a ghost button at the end of a card header, whose icon then ends where the header's text does. It follows the page's direction, and the button's size.
- `filled`: `boolean` — Sets the `filled` appearance, over `appearance`.
- `fullWidth`: `boolean` — Fills the width of the container.
- `ghost`: `boolean` — Sets the `ghost` appearance, over `appearance`, `filled` and `outline`.
- `hero`: `boolean` — Sets the `hero` appearance, over `appearance` and the other boolean appearances.
- `inline`: `boolean` — Takes no more room in a row than its label does, as text would: its box reaches above and below into the space around it, e.g. in a card header, which then is as tall as with its title alone. For a ghost button, whose box shows only when hovered or pressed; with `edge`, it lines up as text would on every side.
- `loading`: `boolean` — Shows a spinner in place of the content and ignores clicks, e.g. while a form submits. Unlike `disabled`, the button keeps its focus and looks enabled.
- `outline`: `boolean` — Sets the `outline` appearance, over `appearance` and `filled`.
- `shape`: `NbComponentShape | undefined` — Button shape: `rectangle`, `semi-round` or `round`. Unset, it follows the app's default, or `rectangle`.
- `size`: `NbComponentSize | undefined` — Button size: `tiny`, `small`, `medium`, `large` or `giant`. Unset, it follows the app's default, or `medium`.
- `status`: `NbComponentOrCustomStatus` — Button status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom one.
- `tabIndex`: `number | undefined` — Tabindex of the button, e.g. `tabIndex="-1"`, as a select's. A plain `tabindex` attribute counts too.

### Properties

- `appearance`: `WritableSignal<NbButtonAppearance>` — The appearance in use: the input's, or the app's default for buttons, or `filled`.
- `properties`: `Signal<NbButtonProperties>` — The properties the button renders with: its own, or its group's.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `ngAfterContentChecked(): void`
- `onClick(event: Event): void`

### Theme variables

- `control-tiny-height`: `calc(1.375rem + 2px)`, following `input-tiny-text-line-height`
- `control-small-height`: `calc(1.875rem + 2px)`, following `input-small-text-line-height`
- `control-medium-height`: `calc(2.375rem + 2px)`, following `input-medium-text-line-height`
- `control-large-height`: `calc(2.875rem + 2px)`, following `input-large-text-line-height`
- `control-giant-height`: `calc(3.375rem + 2px)`, following `input-giant-text-line-height`
- `control-tiny-inset`: `0.6875rem`
- `control-small-inset`: `0.9375rem`
- `control-medium-inset`: `1.1875rem`
- `control-large-inset`: `1.1875rem`
- `control-giant-inset`: `1.4375rem`
- `button-cursor`: `pointer`
- `button-outline-width`: `0.375rem`, following `outline-width`
- `button-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `button-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `button-text-font-weight`: `700`, following `text-button-font-weight`
- `button-text-transform`: `uppercase`
- `button-disabled-cursor`: `default`
- `button-loading-cursor`: `progress`
- `button-spinner-border-width`: `0.125rem`
- `button-tiny-text-font-size`: `0.625rem`, following `text-button-tiny-font-size`
- `button-tiny-text-line-height`: `0.75rem`, following `text-button-tiny-line-height`
- `button-tiny-icon-size`: `0.75rem`
- `button-tiny-icon-vertical-margin`: `-0.125rem`
- `button-tiny-icon-offset`: `0.375rem`
- `button-small-text-font-size`: `0.75rem`, following `text-button-small-font-size`
- `button-small-text-line-height`: `1rem`, following `text-button-small-line-height`
- `button-small-icon-size`: `1rem`
- `button-small-icon-vertical-margin`: `-0.125rem`
- `button-small-icon-offset`: `0.375rem`
- `button-medium-text-font-size`: `0.875rem`, following `text-button-medium-font-size`
- `button-medium-text-line-height`: `1rem`, following `text-button-medium-line-height`
- `button-medium-icon-size`: `1.25rem`
- `button-medium-icon-vertical-margin`: `-0.125rem`
- `button-medium-icon-offset`: `0.5rem`
- `button-large-text-font-size`: `1rem`, following `text-button-large-font-size`
- `button-large-text-line-height`: `1.25rem`, following `text-button-large-line-height`
- `button-large-icon-size`: `1.5rem`
- `button-large-icon-vertical-margin`: `-0.125rem`
- `button-large-icon-offset`: `0.75rem`
- `button-giant-text-font-size`: `1.125rem`, following `text-button-giant-font-size`
- `button-giant-text-line-height`: `1.5rem`, following `text-button-giant-line-height`
- `button-giant-icon-size`: `1.5rem`
- `button-giant-icon-vertical-margin`: `-0.125rem`
- `button-giant-icon-offset`: `0.75rem`
- `button-rectangle-border-radius`: `0.25rem`, following `border-radius`
- `button-semi-round-border-radius`: `0.75rem`, following `border-radius`
- `button-round-border-radius`: `100rem`
- `button-filled-border-style`: `solid`
- `button-filled-border-width`: `0.0625rem`
- `button-filled-text-transform`: `uppercase`, following `button-text-transform`
- `button-filled-tiny-padding`: `0.625rem`, following `control-tiny-inset`
- `icon-button-filled-tiny-padding`: `calc(-0.4375rem + calc(calc(1.375rem + 2px) * 0.5))`, following `control-tiny-height`
- `button-filled-small-padding`: `0.875rem`, following `control-small-inset`
- `icon-button-filled-small-padding`: `calc(-0.5625rem + calc(calc(1.875rem + 2px) * 0.5))`, following `control-small-height`
- `button-filled-medium-padding`: `1.125rem`, following `control-medium-inset`
- `icon-button-filled-medium-padding`: `calc(-0.6875rem + calc(calc(2.375rem + 2px) * 0.5))`, following `control-medium-height`
- `button-filled-large-padding`: `1.125rem`, following `control-large-inset`
- `icon-button-filled-large-padding`: `calc(-0.8125rem + calc(calc(2.875rem + 2px) * 0.5))`, following `control-large-height`
- `button-filled-giant-padding`: `1.375rem`, following `control-giant-inset`
- `icon-button-filled-giant-padding`: `calc(-0.8125rem + calc(calc(3.375rem + 2px) * 0.5))`, following `control-giant-height`
- `button-filled-basic-background-color`: `#edf1f7`, following `color-basic-default`
- `button-filled-basic-border-color`: `#edf1f7`, following `color-basic-default-border`
- `button-filled-basic-text-color`: `#222b45`, following `color-basic-800`
- `button-filled-basic-focus-background-color`: `#e4e9f2`, following `color-basic-focus`
- `button-filled-basic-focus-border-color`: `#c5cee0`, following `color-basic-focus-border`
- `button-filled-basic-hover-background-color`: `#f7f9fc`, following `color-basic-hover`
- `button-filled-basic-hover-border-color`: `#f7f9fc`, following `color-basic-hover-border`
- `button-filled-basic-active-background-color`: `#e4e9f2`, following `color-basic-active`
- `button-filled-basic-active-border-color`: `#e4e9f2`, following `color-basic-active-border`
- `button-filled-basic-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `button-filled-basic-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled-border`
- `button-filled-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-filled-primary-background-color`: `#3469d1`, following `color-primary-default`
- `button-filled-primary-border-color`: `#3469d1`, following `color-primary-default-border`
- `button-filled-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `button-filled-primary-focus-background-color`: `#2955b1`, following `color-primary-focus`
- `button-filled-primary-focus-border-color`: `#1e4396`, following `color-primary-focus-border`
- `button-filled-primary-hover-background-color`: `#5c89e4`, following `color-primary-hover`
- `button-filled-primary-hover-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `button-filled-primary-active-background-color`: `#2955b1`, following `color-primary-active`
- `button-filled-primary-active-border-color`: `#2955b1`, following `color-primary-active-border`
- `button-filled-primary-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-primary-disabled`
- `button-filled-primary-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-primary-disabled-border`
- `button-filled-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-filled-success-background-color`: `#03ce86`, following `color-success-default`
- `button-filled-success-border-color`: `#03ce86`, following `color-success-default-border`
- `button-filled-success-text-color`: `#ffffff`, following `text-control-success-color`
- `button-filled-success-focus-background-color`: `#02b184`, following `color-success-focus`
- `button-filled-success-focus-border-color`: `#00997a`, following `color-success-focus-border`
- `button-filled-success-hover-background-color`: `#3ae195`, following `color-success-hover`
- `button-filled-success-hover-border-color`: `#3ae195`, following `color-success-hover-border`
- `button-filled-success-active-background-color`: `#02b184`, following `color-success-active`
- `button-filled-success-active-border-color`: `#02b184`, following `color-success-active-border`
- `button-filled-success-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-success-disabled`
- `button-filled-success-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-success-disabled-border`
- `button-filled-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-filled-info-background-color`: `#0095ff`, following `color-info-default`
- `button-filled-info-border-color`: `#0095ff`, following `color-info-default-border`
- `button-filled-info-text-color`: `#ffffff`, following `text-control-info-color`
- `button-filled-info-focus-background-color`: `#006fd6`, following `color-info-focus`
- `button-filled-info-focus-border-color`: `#0057c2`, following `color-info-focus-border`
- `button-filled-info-hover-background-color`: `#42aaff`, following `color-info-hover`
- `button-filled-info-hover-border-color`: `#42aaff`, following `color-info-hover-border`
- `button-filled-info-active-background-color`: `#006fd6`, following `color-info-active`
- `button-filled-info-active-border-color`: `#006fd6`, following `color-info-active-border`
- `button-filled-info-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-info-disabled`
- `button-filled-info-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-info-disabled-border`
- `button-filled-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-filled-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `button-filled-warning-border-color`: `#ffaa00`, following `color-warning-default-border`
- `button-filled-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `button-filled-warning-focus-background-color`: `#db8b00`, following `color-warning-focus`
- `button-filled-warning-focus-border-color`: `#b86e00`, following `color-warning-focus-border`
- `button-filled-warning-hover-background-color`: `#ffc94d`, following `color-warning-hover`
- `button-filled-warning-hover-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `button-filled-warning-active-background-color`: `#db8b00`, following `color-warning-active`
- `button-filled-warning-active-border-color`: `#db8b00`, following `color-warning-active-border`
- `button-filled-warning-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-warning-disabled`
- `button-filled-warning-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-warning-disabled-border`
- `button-filled-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-filled-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `button-filled-danger-border-color`: `#ff3d71`, following `color-danger-default-border`
- `button-filled-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `button-filled-danger-focus-background-color`: `#db2c66`, following `color-danger-focus`
- `button-filled-danger-focus-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `button-filled-danger-hover-background-color`: `#ff708d`, following `color-danger-hover`
- `button-filled-danger-hover-border-color`: `#ff708d`, following `color-danger-hover-border`
- `button-filled-danger-active-background-color`: `#db2c66`, following `color-danger-active`
- `button-filled-danger-active-border-color`: `#db2c66`, following `color-danger-active-border`
- `button-filled-danger-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-danger-disabled`
- `button-filled-danger-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-danger-disabled-border`
- `button-filled-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-filled-control-background-color`: `#ffffff`, following `color-control-default`
- `button-filled-control-border-color`: `#ffffff`, following `color-control-default-border`
- `button-filled-control-text-color`: `#222b45`, following `color-basic-800`
- `button-filled-control-focus-background-color`: `#edf1f7`, following `color-control-focus`
- `button-filled-control-focus-border-color`: `#c5cee0`, following `color-control-focus-border`
- `button-filled-control-hover-background-color`: `#f7f9fc`, following `color-control-hover`
- `button-filled-control-hover-border-color`: `#f7f9fc`, following `color-control-hover-border`
- `button-filled-control-active-background-color`: `#edf1f7`, following `color-control-active`
- `button-filled-control-active-border-color`: `#edf1f7`, following `color-control-active-border`
- `button-filled-control-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-disabled`
- `button-filled-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-disabled-border`
- `button-filled-control-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-border-style`: `solid`
- `button-outline-border-width`: `0.0625rem`
- `button-outline-text-transform`: `uppercase`, following `button-text-transform`
- `button-outline-focus-inset-shadow-length`: `0 0 0 100vmax`
- `button-outline-focus-inset-shadow-color`: `rgba(143, 155, 179, 0.16)`, following `button-outline-color`
- `button-outline-tiny-padding`: `0.625rem`, following `control-tiny-inset`
- `icon-button-outline-tiny-padding`: `calc(-0.4375rem + calc(calc(1.375rem + 2px) * 0.5))`, following `control-tiny-height`
- `button-outline-small-padding`: `0.875rem`, following `control-small-inset`
- `icon-button-outline-small-padding`: `calc(-0.5625rem + calc(calc(1.875rem + 2px) * 0.5))`, following `control-small-height`
- `button-outline-medium-padding`: `1.125rem`, following `control-medium-inset`
- `icon-button-outline-medium-padding`: `calc(-0.6875rem + calc(calc(2.375rem + 2px) * 0.5))`, following `control-medium-height`
- `button-outline-large-padding`: `1.125rem`, following `control-large-inset`
- `icon-button-outline-large-padding`: `calc(-0.8125rem + calc(calc(2.875rem + 2px) * 0.5))`, following `control-large-height`
- `button-outline-giant-padding`: `1.375rem`, following `control-giant-inset`
- `icon-button-outline-giant-padding`: `calc(-0.8125rem + calc(calc(3.375rem + 2px) * 0.5))`, following `control-giant-height`
- `button-outline-basic-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-default`
- `button-outline-basic-border-color`: `#8f9bb3`, following `color-basic-transparent-default-border`
- `button-outline-basic-text-color`: `#222b45`, following `text-basic-color`
- `button-outline-basic-focus-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-focus`
- `button-outline-basic-focus-border-color`: `#8f9bb3`, following `color-basic-transparent-focus-border`
- `button-outline-basic-focus-text-color`: `#222b45`, following `text-basic-color`
- `button-outline-basic-hover-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-hover`
- `button-outline-basic-hover-border-color`: `#8f9bb3`, following `color-basic-transparent-hover-border`
- `button-outline-basic-hover-text-color`: `#222b45`, following `text-basic-color`
- `button-outline-basic-active-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-active`
- `button-outline-basic-active-border-color`: `#8f9bb3`, following `color-basic-transparent-active-border`
- `button-outline-basic-active-text-color`: `#222b45`, following `text-basic-color`
- `button-outline-basic-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-disabled`
- `button-outline-basic-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-disabled-border`
- `button-outline-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-primary-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `button-outline-primary-border-color`: `#3469d1`, following `color-primary-transparent-default-border`
- `button-outline-primary-text-color`: `#3469d1`, following `text-primary-color`
- `button-outline-primary-focus-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-focus`
- `button-outline-primary-focus-border-color`: `#3469d1`, following `color-primary-transparent-focus-border`
- `button-outline-primary-focus-text-color`: `#3469d1`, following `text-primary-color`
- `button-outline-primary-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `button-outline-primary-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `button-outline-primary-hover-text-color`: `#3469d1`, following `text-primary-color`
- `button-outline-primary-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `button-outline-primary-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `button-outline-primary-active-text-color`: `#3469d1`, following `text-primary-color`
- `button-outline-primary-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-primary-transparent-disabled`
- `button-outline-primary-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-primary-transparent-disabled-border`
- `button-outline-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-success-background-color`: `rgba(3, 206, 134, 0.08)`, following `color-success-transparent-default`
- `button-outline-success-border-color`: `#03ce86`, following `color-success-transparent-default-border`
- `button-outline-success-text-color`: `#03ce86`, following `text-success-color`
- `button-outline-success-focus-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-focus`
- `button-outline-success-focus-border-color`: `#03ce86`, following `color-success-transparent-focus-border`
- `button-outline-success-focus-text-color`: `#03ce86`, following `text-success-color`
- `button-outline-success-hover-background-color`: `rgba(3, 206, 134, 0.16)`, following `color-success-transparent-hover`
- `button-outline-success-hover-border-color`: `#03ce86`, following `color-success-transparent-hover-border`
- `button-outline-success-hover-text-color`: `#03ce86`, following `text-success-color`
- `button-outline-success-active-background-color`: `rgba(3, 206, 134, 0.24)`, following `color-success-transparent-active`
- `button-outline-success-active-border-color`: `#03ce86`, following `color-success-transparent-active-border`
- `button-outline-success-active-text-color`: `#03ce86`, following `text-success-color`
- `button-outline-success-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-success-transparent-disabled`
- `button-outline-success-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-success-transparent-disabled-border`
- `button-outline-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-info-background-color`: `rgba(0, 149, 255, 0.08)`, following `color-info-transparent-default`
- `button-outline-info-border-color`: `#0095ff`, following `color-info-transparent-default-border`
- `button-outline-info-text-color`: `#0095ff`, following `text-info-color`
- `button-outline-info-focus-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-focus`
- `button-outline-info-focus-border-color`: `#0095ff`, following `color-info-transparent-focus-border`
- `button-outline-info-focus-text-color`: `#0095ff`, following `text-info-color`
- `button-outline-info-hover-background-color`: `rgba(0, 149, 255, 0.16)`, following `color-info-transparent-hover`
- `button-outline-info-hover-border-color`: `#0095ff`, following `color-info-transparent-hover-border`
- `button-outline-info-hover-text-color`: `#0095ff`, following `text-info-color`
- `button-outline-info-active-background-color`: `rgba(0, 149, 255, 0.24)`, following `color-info-transparent-active`
- `button-outline-info-active-border-color`: `#0095ff`, following `color-info-transparent-active-border`
- `button-outline-info-active-text-color`: `#0095ff`, following `text-info-color`
- `button-outline-info-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-info-transparent-disabled`
- `button-outline-info-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-info-transparent-disabled-border`
- `button-outline-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-warning-background-color`: `rgba(255, 170, 0, 0.08)`, following `color-warning-transparent-default`
- `button-outline-warning-border-color`: `#ffaa00`, following `color-warning-transparent-default-border`
- `button-outline-warning-text-color`: `#ffaa00`, following `text-warning-color`
- `button-outline-warning-focus-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-focus`
- `button-outline-warning-focus-border-color`: `#ffaa00`, following `color-warning-transparent-focus-border`
- `button-outline-warning-focus-text-color`: `#ffaa00`, following `text-warning-color`
- `button-outline-warning-hover-background-color`: `rgba(255, 170, 0, 0.16)`, following `color-warning-transparent-hover`
- `button-outline-warning-hover-border-color`: `#ffaa00`, following `color-warning-transparent-hover-border`
- `button-outline-warning-hover-text-color`: `#ffaa00`, following `text-warning-color`
- `button-outline-warning-active-background-color`: `rgba(255, 170, 0, 0.24)`, following `color-warning-transparent-active`
- `button-outline-warning-active-border-color`: `#ffaa00`, following `color-warning-transparent-active-border`
- `button-outline-warning-active-text-color`: `#ffaa00`, following `text-warning-color`
- `button-outline-warning-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-warning-transparent-disabled`
- `button-outline-warning-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-warning-transparent-disabled-border`
- `button-outline-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-danger-background-color`: `rgba(255, 61, 113, 0.08)`, following `color-danger-transparent-default`
- `button-outline-danger-border-color`: `#ff3d71`, following `color-danger-transparent-default-border`
- `button-outline-danger-text-color`: `#ff3d71`, following `text-danger-color`
- `button-outline-danger-focus-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-focus`
- `button-outline-danger-focus-border-color`: `#ff3d71`, following `color-danger-transparent-focus-border`
- `button-outline-danger-focus-text-color`: `#ff3d71`, following `text-danger-color`
- `button-outline-danger-hover-background-color`: `rgba(255, 61, 113, 0.16)`, following `color-danger-transparent-hover`
- `button-outline-danger-hover-border-color`: `#ff3d71`, following `color-danger-transparent-hover-border`
- `button-outline-danger-hover-text-color`: `#ff3d71`, following `text-danger-color`
- `button-outline-danger-active-background-color`: `rgba(255, 61, 113, 0.24)`, following `color-danger-transparent-active`
- `button-outline-danger-active-border-color`: `#ff3d71`, following `color-danger-transparent-active-border`
- `button-outline-danger-active-text-color`: `#ff3d71`, following `text-danger-color`
- `button-outline-danger-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-danger-transparent-disabled`
- `button-outline-danger-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-danger-transparent-disabled-border`
- `button-outline-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-outline-control-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `button-outline-control-border-color`: `#ffffff`, following `color-control-transparent-default-border`
- `button-outline-control-text-color`: `#ffffff`, following `text-control-color`
- `button-outline-control-focus-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `button-outline-control-focus-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `button-outline-control-focus-text-color`: `#ffffff`, following `text-control-color`
- `button-outline-control-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `button-outline-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `button-outline-control-hover-text-color`: `#ffffff`, following `text-control-color`
- `button-outline-control-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `button-outline-control-active-border-color`: `#ffffff`, following `color-control-transparent-active-border`
- `button-outline-control-active-text-color`: `#ffffff`, following `text-control-color`
- `button-outline-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-control-transparent-disabled`
- `button-outline-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-transparent-disabled-border`
- `button-outline-control-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-border-style`: `solid`
- `button-ghost-border-width`: `0.0625rem`
- `button-ghost-text-transform`: `uppercase`, following `button-text-transform`
- `button-ghost-focus-inset-shadow-length`: `0 0 0 100vmax`
- `button-ghost-focus-inset-shadow-color`: `rgba(143, 155, 179, 0.16)`, following `button-outline-color`
- `button-ghost-tiny-padding`: `0.625rem`, following `control-tiny-inset`
- `icon-button-ghost-tiny-padding`: `calc(-0.4375rem + calc(calc(1.375rem + 2px) * 0.5))`, following `control-tiny-height`
- `button-ghost-small-padding`: `0.875rem`, following `control-small-inset`
- `icon-button-ghost-small-padding`: `calc(-0.5625rem + calc(calc(1.875rem + 2px) * 0.5))`, following `control-small-height`
- `button-ghost-medium-padding`: `1.125rem`, following `control-medium-inset`
- `icon-button-ghost-medium-padding`: `calc(-0.6875rem + calc(calc(2.375rem + 2px) * 0.5))`, following `control-medium-height`
- `button-ghost-large-padding`: `1.125rem`, following `control-large-inset`
- `icon-button-ghost-large-padding`: `calc(-0.8125rem + calc(calc(2.875rem + 2px) * 0.5))`, following `control-large-height`
- `button-ghost-giant-padding`: `1.375rem`, following `control-giant-inset`
- `icon-button-ghost-giant-padding`: `calc(-0.8125rem + calc(calc(3.375rem + 2px) * 0.5))`, following `control-giant-height`
- `button-ghost-basic-text-color`: `#222b45`, following `text-basic-color`
- `button-ghost-basic-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-basic-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-basic-focus-text-color`: `#222b45`, following `text-basic-color`
- `button-ghost-basic-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-basic-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-basic-hover-text-color`: `#222b45`, following `text-basic-color`
- `button-ghost-basic-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-basic-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-basic-active-text-color`: `#222b45`, following `text-basic-color`
- `button-ghost-basic-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-basic-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-primary-text-color`: `#3469d1`, following `text-primary-color`
- `button-ghost-primary-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-primary-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-primary-focus-text-color`: `#3469d1`, following `text-primary-color`
- `button-ghost-primary-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-primary-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-primary-hover-text-color`: `#3469d1`, following `text-primary-color`
- `button-ghost-primary-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-primary-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-primary-active-text-color`: `#3469d1`, following `text-primary-color`
- `button-ghost-primary-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-primary-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-success-text-color`: `#03ce86`, following `text-success-color`
- `button-ghost-success-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-success-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-success-focus-text-color`: `#03ce86`, following `text-success-color`
- `button-ghost-success-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-success-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-success-hover-text-color`: `#03ce86`, following `text-success-color`
- `button-ghost-success-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-success-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-success-active-text-color`: `#03ce86`, following `text-success-color`
- `button-ghost-success-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-success-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-info-text-color`: `#0095ff`, following `text-info-color`
- `button-ghost-info-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-info-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-info-focus-text-color`: `#0095ff`, following `text-info-color`
- `button-ghost-info-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-info-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-info-hover-text-color`: `#0095ff`, following `text-info-color`
- `button-ghost-info-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-info-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-info-active-text-color`: `#0095ff`, following `text-info-color`
- `button-ghost-info-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-info-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-warning-text-color`: `#ffaa00`, following `text-warning-color`
- `button-ghost-warning-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-warning-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-warning-focus-text-color`: `#ffaa00`, following `text-warning-color`
- `button-ghost-warning-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-warning-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-warning-hover-text-color`: `#ffaa00`, following `text-warning-color`
- `button-ghost-warning-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-warning-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-warning-active-text-color`: `#ffaa00`, following `text-warning-color`
- `button-ghost-warning-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-warning-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-danger-text-color`: `#ff3d71`, following `text-danger-color`
- `button-ghost-danger-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-danger-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-danger-focus-text-color`: `#ff3d71`, following `text-danger-color`
- `button-ghost-danger-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-danger-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-danger-hover-text-color`: `#ff3d71`, following `text-danger-color`
- `button-ghost-danger-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-danger-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-danger-active-text-color`: `#ff3d71`, following `text-danger-color`
- `button-ghost-danger-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-danger-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-ghost-control-text-color`: `#ffffff`, following `color-basic-100`
- `button-ghost-control-focus-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-control-focus-border-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `button-ghost-control-focus-text-color`: `#ffffff`, following `color-basic-100`
- `button-ghost-control-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `button-ghost-control-hover-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-control-hover-text-color`: `#ffffff`, following `color-basic-100`
- `button-ghost-control-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `button-ghost-control-active-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-control-active-text-color`: `#ffffff`, following `color-basic-100`
- `button-ghost-control-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-control-disabled-border-color`: `rgba(0, 0, 0, 0)`
- `button-ghost-control-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-border-color`: `rgba(0, 0, 0, 0)`
- `button-hero-border-style`: `solid`
- `button-hero-border-width`: `0`
- `button-hero-text-transform`: `uppercase`, following `button-text-transform`
- `button-hero-tiny-padding`: `0.6875rem`, following `control-tiny-inset`
- `icon-button-hero-tiny-padding`: `calc(-0.375rem + calc(calc(1.375rem + 2px) * 0.5) + calc(0 * -1))`, following `control-tiny-height`
- `button-hero-small-padding`: `0.9375rem`, following `control-small-inset`
- `icon-button-hero-small-padding`: `calc(-0.5rem + calc(calc(1.875rem + 2px) * 0.5) + calc(0 * -1))`, following `control-small-height`
- `button-hero-medium-padding`: `1.1875rem`, following `control-medium-inset`
- `icon-button-hero-medium-padding`: `calc(-0.625rem + calc(calc(2.375rem + 2px) * 0.5) + calc(0 * -1))`, following `control-medium-height`
- `button-hero-large-padding`: `1.1875rem`, following `control-large-inset`
- `icon-button-hero-large-padding`: `calc(-0.75rem + calc(calc(2.875rem + 2px) * 0.5) + calc(0 * -1))`, following `control-large-height`
- `button-hero-giant-padding`: `1.4375rem`, following `control-giant-inset`
- `icon-button-hero-giant-padding`: `calc(-0.75rem + calc(calc(3.375rem + 2px) * 0.5) + calc(0 * -1))`, following `control-giant-height`
- `button-hero-shadow`: `0 0 rgba(0, 0, 0, 0)`
- `button-hero-text-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `button-hero-bevel-size`: `0 0 0 0`
- `button-hero-glow-size`: `0 0 0 0`
- `button-hero-gradient-direction`: `to right`
- `button-hero-gradient-midpoint`: `50%`
- `button-hero-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `button-hero-outline-width`: `0.375rem`, following `outline-width`
- `button-hero-basic-text-color`: `#8f9bb3`, following `color-basic-600`
- `button-hero-basic-bevel-color`: `#8f9bb3`, following `color-basic-600`
- `button-hero-basic-glow-color`: `#2e3a59`, following `color-basic-700`
- `button-hero-basic-left-background-color`: `#f7f9fc`, following `color-basic-200`
- `button-hero-basic-right-background-color`: `#edf1f7`, following `color-basic-default`
- `button-hero-basic-focus-left-background-color`: `#edf1f7`, following `color-basic-300`
- `button-hero-basic-focus-right-background-color`: `#e4e9f2`, following `color-basic-focus`
- `button-hero-basic-hover-left-background-color`: `#ffffff`, following `color-basic-100`
- `button-hero-basic-hover-right-background-color`: `#f7f9fc`, following `color-basic-hover`
- `button-hero-basic-active-left-background-color`: `#edf1f7`, following `color-basic-300`
- `button-hero-basic-active-right-background-color`: `#e4e9f2`, following `color-basic-active`
- `button-hero-basic-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-disabled`
- `button-hero-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `button-hero-primary-bevel-color`: `#2955b1`, following `color-primary-600`
- `button-hero-primary-glow-color`: `#1e4396`, following `color-primary-700`
- `button-hero-primary-left-background-color`: `#5c89e4`, following `color-primary-400`
- `button-hero-primary-right-background-color`: `#3469d1`, following `color-primary-default`
- `button-hero-primary-focus-left-background-color`: `#3469d1`, following `color-primary-500`
- `button-hero-primary-focus-right-background-color`: `#2955b1`, following `color-primary-focus`
- `button-hero-primary-hover-left-background-color`: `#a0baf5`, following `color-primary-300`
- `button-hero-primary-hover-right-background-color`: `#5c89e4`, following `color-primary-hover`
- `button-hero-primary-active-left-background-color`: `#3469d1`, following `color-primary-500`
- `button-hero-primary-active-right-background-color`: `#2955b1`, following `color-primary-active`
- `button-hero-primary-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-primary-disabled`
- `button-hero-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-success-text-color`: `#ffffff`, following `text-control-success-color`
- `button-hero-success-bevel-color`: `#02b184`, following `color-success-600`
- `button-hero-success-glow-color`: `#00997a`, following `color-success-700`
- `button-hero-success-left-background-color`: `#3ae195`, following `color-success-400`
- `button-hero-success-right-background-color`: `#03ce86`, following `color-success-default`
- `button-hero-success-focus-left-background-color`: `#03ce86`, following `color-success-500`
- `button-hero-success-focus-right-background-color`: `#02b184`, following `color-success-focus`
- `button-hero-success-hover-left-background-color`: `#8cfac7`, following `color-success-300`
- `button-hero-success-hover-right-background-color`: `#3ae195`, following `color-success-hover`
- `button-hero-success-active-left-background-color`: `#03ce86`, following `color-success-500`
- `button-hero-success-active-right-background-color`: `#02b184`, following `color-success-active`
- `button-hero-success-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-success-disabled`
- `button-hero-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-info-text-color`: `#ffffff`, following `text-control-info-color`
- `button-hero-info-bevel-color`: `#006fd6`, following `color-info-600`
- `button-hero-info-glow-color`: `#0057c2`, following `color-info-700`
- `button-hero-info-left-background-color`: `#42aaff`, following `color-info-400`
- `button-hero-info-right-background-color`: `#0095ff`, following `color-info-default`
- `button-hero-info-focus-left-background-color`: `#0095ff`, following `color-info-500`
- `button-hero-info-focus-right-background-color`: `#006fd6`, following `color-info-focus`
- `button-hero-info-hover-left-background-color`: `#94cbff`, following `color-info-300`
- `button-hero-info-hover-right-background-color`: `#42aaff`, following `color-info-hover`
- `button-hero-info-active-left-background-color`: `#0095ff`, following `color-info-500`
- `button-hero-info-active-right-background-color`: `#006fd6`, following `color-info-active`
- `button-hero-info-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-info-disabled`
- `button-hero-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `button-hero-warning-bevel-color`: `#db8b00`, following `color-warning-600`
- `button-hero-warning-glow-color`: `#b86e00`, following `color-warning-700`
- `button-hero-warning-left-background-color`: `#ffc94d`, following `color-warning-400`
- `button-hero-warning-right-background-color`: `#ffaa00`, following `color-warning-default`
- `button-hero-warning-focus-left-background-color`: `#ffaa00`, following `color-warning-500`
- `button-hero-warning-focus-right-background-color`: `#db8b00`, following `color-warning-focus`
- `button-hero-warning-hover-left-background-color`: `#ffe59e`, following `color-warning-300`
- `button-hero-warning-hover-right-background-color`: `#ffc94d`, following `color-warning-hover`
- `button-hero-warning-active-left-background-color`: `#ffaa00`, following `color-warning-500`
- `button-hero-warning-active-right-background-color`: `#db8b00`, following `color-warning-active`
- `button-hero-warning-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-warning-disabled`
- `button-hero-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `button-hero-danger-bevel-color`: `#db2c66`, following `color-danger-600`
- `button-hero-danger-glow-color`: `#b81d5b`, following `color-danger-700`
- `button-hero-danger-left-background-color`: `#ff708d`, following `color-danger-400`
- `button-hero-danger-right-background-color`: `#ff3d71`, following `color-danger-default`
- `button-hero-danger-focus-left-background-color`: `#ff3d71`, following `color-danger-500`
- `button-hero-danger-focus-right-background-color`: `#db2c66`, following `color-danger-focus`
- `button-hero-danger-hover-left-background-color`: `#ffa8b4`, following `color-danger-300`
- `button-hero-danger-hover-right-background-color`: `#ff708d`, following `color-danger-hover`
- `button-hero-danger-active-left-background-color`: `#ff3d71`, following `color-danger-500`
- `button-hero-danger-active-right-background-color`: `#db2c66`, following `color-danger-active`
- `button-hero-danger-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-danger-disabled`
- `button-hero-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `button-hero-control-text-color`: `#222b45`, following `color-basic-800`
- `button-hero-control-bevel-color`: `#8f9bb3`, following `color-basic-600`
- `button-hero-control-glow-color`: `#2e3a59`, following `color-basic-700`
- `button-hero-control-left-background-color`: `#ffffff`, following `color-control-default`
- `button-hero-control-right-background-color`: `#ffffff`, following `color-control-default`
- `button-hero-control-focus-left-background-color`: `#f7f9fc`, following `color-basic-200`
- `button-hero-control-focus-right-background-color`: `#edf1f7`, following `color-control-focus`
- `button-hero-control-hover-left-background-color`: `#ffffff`, following `color-basic-100`
- `button-hero-control-hover-right-background-color`: `#f7f9fc`, following `color-control-hover`
- `button-hero-control-active-left-background-color`: `#f7f9fc`, following `color-basic-200`
- `button-hero-control-active-right-background-color`: `#edf1f7`, following `color-control-active`
- `button-hero-control-disabled-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-300`
- `button-hero-control-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`

This page on the web: https://liquid-js.github.io/lyra/components/forms/button/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
