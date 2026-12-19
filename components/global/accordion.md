# Accordion

## NbAccordionComponent

An accordion allows to toggle the display of sections of content

Basic example

### Example: Showcase

`accordion/accordion-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbAccordionComponent,
    NbAccordionItemComponent,
    NbAccordionItemHeaderComponent,
    NbAccordionItemBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-accordion-showcase',
    templateUrl: './accordion-showcase.component.html',
    imports: [
        NbAccordionComponent,
        NbAccordionItemComponent,
        NbAccordionItemHeaderComponent,
        NbAccordionItemBodyComponent
    ]
})
export class AccordionShowcaseComponent {}
```

`accordion/accordion-showcase.component.html`:

```html
<nb-accordion>
    <nb-accordion-item>
        <nb-accordion-item-header>
            Product Details
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>

    <nb-accordion-item>
        <nb-accordion-item-header>
            Reviews
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>

    <nb-accordion-item disabled="true">
        <nb-accordion-item-header>
            Edit
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>
</nb-accordion>
```

```ts
<nb-accordion>
 <nb-accordion-item>
  <nb-accordion-item-header>Product Details</nb-accordion-item-header>
  <nb-accordion-item-body>
    Item Content
  </nb-accordion-item-body>
 </nb-accordion-item>
</nb-accordion>
```
### Installation

Import `NbAccordionComponent`, `NbAccordionItemComponent`, `NbAccordionItemHeaderComponent`, `NbAccordionItemBodyComponent` into your standalone component:
```ts
@Component({
  imports: [NbAccordionComponent, NbAccordionItemComponent, NbAccordionItemHeaderComponent, NbAccordionItemBodyComponent],
})
export class PageComponent { }
```

### Usage

With `multi` mode accordion can have multiple items expanded:

### Example: Multiple expanded items

`accordion/accordion-multi.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbAccordionComponent,
    NbAccordionItemComponent,
    NbAccordionItemHeaderComponent,
    NbAccordionItemBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-accordion-multi',
    templateUrl: './accordion-multi.component.html',
    imports: [
        NbAccordionComponent,
        NbAccordionItemComponent,
        NbAccordionItemHeaderComponent,
        NbAccordionItemBodyComponent
    ]
})
export class AccordionMultiComponent {}
```

`accordion/accordion-multi.component.html`:

```html
<nb-accordion multi>
    <nb-accordion-item>
        <nb-accordion-item-header>
            Product Details
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>

    <nb-accordion-item>
        <nb-accordion-item-header>
            Reviews
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>

    <nb-accordion-item>
        <nb-accordion-item-header>
            Edit
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>
</nb-accordion>
```

`NbAccordionItemComponent` has several methods, for example it is possible to trigger item click/toggle:

### Example: Expand API

`accordion/accordion-toggle.component.ts`:

```ts
import { Component, viewChild } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent,
    NbAccordionComponent,
    NbAccordionItemComponent,
    NbAccordionItemHeaderComponent,
    NbAccordionItemBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-accordion-toggle',
    templateUrl: './accordion-toggle.component.html',
    host: { class: 'example-height-60' },
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbAccordionComponent,
        NbAccordionItemComponent,
        NbAccordionItemHeaderComponent,
        NbAccordionItemBodyComponent
    ]
})
export class AccordionToggleComponent {

    readonly accordion = viewChild.required<NbAccordionItemComponent>('item')

    toggle() {
        this.accordion().toggle()
    }
}
```

`accordion/accordion-toggle.component.html`:

```html
<nb-card>
    <nb-card-body>
        <button nbButton
            (click)="toggle()">Toggle First Item</button>
    </nb-card-body>
</nb-card>

<nb-accordion>
    <nb-accordion-item #item>
        <nb-accordion-item-header>
            Product Details
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>

    <nb-accordion-item>
        <nb-accordion-item-header>
            Reviews
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>

    <nb-accordion-item>
        <nb-accordion-item-header>
            Edit
        </nb-accordion-item-header>
        <nb-accordion-item-body>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
            Originally, nebula was a name for any diffuse astronomical object,
            including galaxies beyond the Milky Way.
        </nb-accordion-item-body>
    </nb-accordion-item>
</nb-accordion>
```

An item's content is created with the accordion. Content in an `nbAccordionItemBodyContent` template is created
when the item is first expanded, and kept from then on:
```html
<nb-accordion-item>
  <nb-accordion-item-header>Settings</nb-accordion-item-header>
  <nb-accordion-item-body>
    <some-component *nbAccordionItemBodyContent />
  </nb-accordion-item-body>
</nb-accordion-item>
```

With server-side rendering or prerendering, `renderOnServer` renders that content in every item on the server, so
the page's HTML has all of it, e.g. for search engines, while the browser still creates an item's content only as
it first opens. The items keep their state: a closed one's content is in the HTML, hidden. An app turns it on for
all its accordions with `provideNbComponentDefaults({ accordion: { renderOnServer: true } })`.
```html
<nb-accordion renderOnServer>
  …
</nb-accordion>
```

### Inputs

- `appearance`: `NbContainerAppearance | undefined` — Accordion appearance: `outline`, a card's border, or `floating`, a shadow instead, over the page.
- `multi`: `boolean` — Allows several items to be expanded at once; otherwise opening an item closes the others.
- `renderOnServer`: `boolean | undefined` — Renders every item's `nbAccordionItemBodyContent` on the server, in server-side rendering and prerendering, so the page's HTML holds all of it, e.g. for search engines; the items stay open or closed as they are. In the browser, content is still created as an item first opens.

### Properties

- `appearance`: `WritableSignal<NbContainerAppearance>` — The appearance in use: the input's, the app's default, or 'outline'.
- `renderOnServer`: `WritableSignal<boolean>` — Whether it renders its items' content on the server: the input's, the app's default, or `false`.

### Methods

- `closeAll(): void` — Closes all enabled items.
- `openAll(): void` — Opens all enabled items; does nothing outside `multi` mode.

### Theme variables

- `accordion-border-width`: `0.0625rem`, following `card-border-width`
- `accordion-border-style`: `solid`, following `card-border-style`
- `accordion-border-color`: `#e4e9f2`, following `card-border-color`
- `accordion-border-radius`: `0.25rem`, following `card-border-radius`
- `accordion-padding`: `1rem,1.5rem`, following `card-padding`
- `accordion-shadow`: `none`, following `card-shadow`
- `accordion-floating-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `card-floating-shadow`
- `accordion-header-text-color`: `#222b45`, following `text-basic-color`
- `accordion-header-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `accordion-header-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `accordion-header-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `accordion-header-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `accordion-header-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `accordion-header-border-color`: `#edf1f7`, following `card-divider-color`
- `accordion-header-border-style`: `solid`, following `card-divider-style`
- `accordion-header-border-width`: `1px`, following `card-divider-width`
- `accordion-header-hover-background-color`: `#f7f9fc`, following `card-hover-background-color`
- `accordion-header-outline-width`: `0.375rem`, following `outline-width`
- `accordion-header-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `accordion-item-background-color`: `#ffffff`, following `card-background-color`
- `accordion-item-text-color`: `#222b45`, following `text-basic-color`
- `accordion-item-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `accordion-item-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `accordion-item-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `accordion-item-text-line-height`: `1.25rem`, following `text-paragraph-line-height`

## NbAccordionItemComponent

A section of an `nb-accordion`, with an `nb-accordion-item-header` and an `nb-accordion-item-body`.

### Inputs

- `collapsed`: `boolean` — Whether the item is collapsed (`true` by default); `expanded` wins over it.
- `disabled`: `boolean` — Item is disabled and cannot be opened.
- `expanded`: `boolean` — Expands the item, whatever `collapsed` says.

### Outputs

- `collapsedChange`: `boolean` — Emits when a user or the accordion opens or closes the item.

### Properties

- `isCollapsed`: `WritableSignal<boolean>` — Whether the item is collapsed: the `collapsed` and `expanded` inputs, until the item is toggled.

### Methods

- `close(): void`
- `open(): void`
- `setCollapsed(collapsed: boolean): void` — Opens or closes an enabled item and emits `collapsedChange` when that changes its state.
- `toggle(): void` — Toggles an enabled item; outside `multi` mode it closes the other items first.

## NbAccordionItemHeaderComponent

The header of an `nb-accordion-item`: a button that toggles the item with a click, Space or Enter, and shows a
chevron unless the item is disabled.

### Methods

- `toggle(): void`

## NbAccordionItemBodyComponent

The content of an `nb-accordion-item`, which slides open and closed. Content in an `nbAccordionItemBodyContent`
template is created when the item is first expanded, and kept from then on; on the server, with the accordion's
`renderOnServer`, at once.

### Properties

- `init`: `WritableSignal<boolean>` — Whether the `nbAccordionItemBodyContent` is rendered: since the item was first expanded, or on the server with the accordion's `renderOnServer`, which the browser's first render leaves out again until it's expanded.

This page on the web: https://liquid-js.github.io/lyra/components/global/accordion/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
