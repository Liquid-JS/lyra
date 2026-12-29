# Table of Contents

## NbTocComponent

Lists the headings of a page and shows which section is in view (scroll-spy).

```html
<article #article>
  <h2>Installation</h2>
  ...
</article>
<nb-toc [container]="article" />
```

### Example: Showcase

`toc/toc-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbTocComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toc-showcase',
    templateUrl: './toc-showcase.component.html',
    styleUrls: ['./toc-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbTocComponent]
})
export class TocShowcaseComponent {}
```

`toc/toc-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="page">
        <article #article>
            <h2>Installation</h2>
            <p>Add the packages with your package manager, then import the theme styles once in your global stylesheet.</p>
            <p>The schematic sets up the styles, the theme module and the icons for you.</p>
            <h2>Configuration</h2>
            <p>Lyra is configured with providers in the application config.</p>
            <h3>Themes</h3>
            <p>Pick one of the built-in themes, or register your own with its own colours and fonts.</p>
            <p>Themes switch at runtime, so users can choose a dark theme.</p>
            <h3>Icons</h3>
            <p>Register an icon pack, or use the essential icons that the components need.</p>
            <h2>Usage</h2>
            <p>Import the components you need into your standalone components.</p>
            <p>Every component works by keyboard, and its styles come from the theme.</p>
            <h2>Accessibility</h2>
            <p>Controls are labelled, landmarks are named, and focus is visible in every theme.</p>
            <h2>Questions</h2>
            <p>Ask in the discussions, or open an issue with a reproduction.</p>
        </article>
        <nb-toc [container]="article" />
    </nb-card-body>
</nb-card>
```

`toc/toc-showcase.component.scss`:

```scss
.page {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: flex-start;
}

// The article scrolls in the example, so the current section changes as it does; where there's no room for the
// contents beside it, e.g. on a phone, they go below it.
article {
    flex: 1 1 16rem;
    min-width: 0;
    height: 16rem;
    overflow-y: auto;
}

h2,
h3 {
    margin-top: 1.5rem;

    &:first-child {
        margin-top: 0;
    }
}

nb-toc {
    flex: 0 0 12rem;
}
```

It lists the `h2` and `h3` headings in `container`, nested by level, and follows them as the content changes;
`selector` picks other headings. Headings without an `id` get one from their text, so the links work.

A link scrolls to its heading and focuses it, and the URL gets the heading's `id` as its fragment. A heading in a
scrolling element, e.g. an article beside the list, scrolls in it alone; the page stays where it is. The links are
to the router's current URL, its query kept, so the list can sit in a parent route's component, e.g. a docs shell
around its pages. Their navigation tells the router not to scroll (`scroll: 'manual'`), so the anchor scrolling of
`withInMemoryScrolling` doesn't jump over the list's smooth scroll. A page opened with a fragment, e.g. from a
shared link, is still the router's to scroll: it scrolls the window alone, by its `scrollOffset` rather than the
heading's `scroll-margin-top`.

The current section follows how far the area that scrolls, the window or a scrolling element such as
`nb-layout`'s, has scrolled: each heading's place in the content, mapped onto the scroll range in proportion, so
every section gets a turn on a short page and the last is current at the end, while on a long page a section's turn
comes about as its heading reaches the top. A heading's `scroll-margin-top`, e.g. for a fixed header, counts as
above it. Before any heading's turn the first section is current. Its link has `aria-current="location"`.

### Inputs

- `aria-label`: `string | undefined` — Names the navigation landmark; "Table of contents" by default.
- `container`: `HTMLElement` — The element with the headings.
- `nested`: `boolean` — Nests the headings by level, which it does by default; without it, they're one flat list.
- `selector`: `string` — A selector for the headings to list; empty headings are skipped.

### Methods

- `onLinkClick(event: MouseEvent, entry: NbTocEntry): void`

### Theme variables

- `toc-text-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `toc-text-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `toc-text-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `toc-text-line-height`: `1.125rem`, following `text-paragraph-2-line-height`
- `toc-text-color`: `#8f9bb3`, following `text-hint-color`
- `toc-item-padding`: `0.25rem 0.75rem`
- `toc-item-indent`: `0.75rem`
- `toc-border-width`: `0.125rem`
- `toc-border-color`: `#edf1f7`, following `divider-color`
- `toc-hover-text-color`: `#5c89e4`, following `link-text-hover-color`
- `toc-focus-text-color`: `#222b45`, following `text-basic-color`
- `toc-selected-text-color`: `#3469d1`, following `text-primary-color`
- `toc-selected-border-color`: `#3469d1`, following `color-primary-default`
- `toc-outline-width`: `0.375rem`, following `outline-width`
- `toc-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `toc-border-radius`: `0.25rem`, following `border-radius`

This page on the web: https://liquid-js.github.io/lyra/components/navigation/table-of-contents/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
