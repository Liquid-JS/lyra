# Global Search

## NbSearchComponent

A search button that opens a search field over the whole page, with an animation of the chosen `type`.

### Example: Showcase

`search/search-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbSearchComponent,
    NbSidebarComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-search-showcase',
    templateUrl: './search-showcase.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbSearchComponent,
        NbSidebarComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent
    ]
})
export class SearchShowcaseComponent {}
```

`search/search-showcase.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>
        <nb-search type="rotate-layout" />
    </nb-layout-header>
    <nb-sidebar responsive
        [compactedBreakpoints]="[]">Sidebar</nb-sidebar>

    <nb-layout-column class="colored-column-basic">
        <nb-card accent="info">
            <nb-card-header>Interstellar Cloud</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
                Originally, nebula was a name for any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-layout-column>
</nb-layout>
```

```html
<nb-search type="rotate-layout" />
```
### Installation

Import `NbSearchComponent` into your standalone component:
```ts
@Component({
  imports: [NbSearchComponent],
})
export class PageComponent { }
```

### Usage

The animations are `modal-zoomin`, `rotate-layout`, `modal-move`, `curtain`, `column-curtain`, `modal-drop` and
`modal-half`. The field takes the focus while it's open; Escape or the close button closes it, and so does a
navigation. Enter submits the term through `NbSearchService`, which also opens and closes the search:

### Example: Search Event

`search/search-event.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import {
    NbSearchService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbSearchComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'
import { map } from 'rxjs/operators'

@Component({
    selector: 'nb-search-event',
    templateUrl: './search-event.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbSearchComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent
    ]
})
export class SearchEventComponent {
    private readonly searchService = inject(NbSearchService)

    readonly value = toSignal(
        this.searchService.onSearchSubmit().pipe(map((data: any) => data.term)),
        { initialValue: '' }
    )
}
```

`search/search-event.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>
        <nb-search type="rotate-layout" />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <nb-card accent="info">
            <nb-card-header>You searched for:</nb-card-header>
            <nb-card-body>
                <h3>{{ value() || '-' }}</h3>
            </nb-card-body>
        </nb-card>
    </nb-layout-column>
</nb-layout>
```

`onSearchInput()` emits as the user types, e.g. to suggest results before they submit:

### Example: Search Input Event

`search/search-with-input-event.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import {
    NbSearchService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbSearchComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators'

@Component({
    selector: 'nb-search-with-input-event',
    templateUrl: './search-with-input-event.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbSearchComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent
    ]
})
export class SearchWithInputEventComponent {
    private readonly searchService = inject(NbSearchService)

    readonly value = toSignal(
        this.searchService.onSearchInput().pipe(
            debounceTime(300),
            distinctUntilChanged(),
            map((data: { term: string, tag?: string }) => data.term)
        )
    )
}
```

`search/search-with-input-event.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>
        <nb-search type="rotate-layout"
            tag="search-input-event" />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <nb-card accent="info">
            <nb-card-header>You searched for:</nb-card-header>
            <nb-card-body>
                <h3>{{ value() || '-' }}</h3>
            </nb-card-body>
        </nb-card>
    </nb-layout-column>
</nb-layout>
```

`type="field"` is a search field in place, always there, e.g. in a toolbar or at the bottom of a phone's screen;
what the search holds, e.g. a list of suggestions, shows under it while it's in use, and its back button leaves
it. `type="bar"` is a toggle button that opens a strip under the layout's header with the field, as GNOME's search
bar; Escape closes it. `findShortcut` opens either with Ctrl+F (⌘F on Apple's platforms), and `typeToSearch` opens
a bar as the user types anywhere on the page. A platform look may make either the default, through
`NbComponentDefaults.search`.

A search opened from elsewhere, e.g. an action in `nb-actions` that folds into its menu on a phone, draws no button of
its own, `[button]="false"`, and opens with `NbSearchService.activateSearch(undefined, tag)`; closing it returns the
focus to what opened it.

### Inputs

- `button`: `boolean` — Its own button, which opens it; without one, something else opens it, with `NbSearchService.activateSearch()`.
- `findShortcut`: `boolean | undefined` — Ctrl+F, or ⌘F on Apple's platforms, opens the search and focuses its field, as on desktop apps; off unless set, or a platform look's default.
- `hint`: `string` — A hint under the field; "Hit enter to search" by default, from the app's texts.
- `placeholder`: `string` — The field's placeholder; "Search..." by default, from the app's texts.
- `tag`: `string` — Tells the searches apart in `NbSearchService` when a page has several: the service's events carry it, and a call with a tag reaches only the search with that tag, or the searches without one.
- `type`: `NbSearchType` — The animation the field opens with; without one, the field shows without an animation.
- `typeToSearch`: `boolean | undefined` — Typing anywhere on the page, outside a field, opens a `bar` with what's typed, as GNOME's search bars do; off unless set, or a platform look's default.

### Properties

- `active`: `WritableSignal<boolean>` — Whether a `field` is in use: focused, with what the search projects, e.g. suggestions, shown under it.

### Methods

- `emitActivate(): void`
- `emitDeactivate(): void`
- `emitInput(term: string): void`
- `hideSearch(): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `openSearch(): void`
- `search(term: string): void`

### Theme variables

- `search-background-color`: `#ffffff`, following `background-basic-color-1`
- `search-divider-color`: `#edf1f7`, following `divider-color`
- `search-divider-style`: `solid`, following `divider-style`
- `search-divider-width`: `1px`, following `divider-width`
- `search-extra-background-color`: `#3469d1`, following `color-primary-default`
- `search-text-color`: `#222b45`, following `text-basic-color`
- `search-text-font-family`: `Inter, sans-serif`, following `text-heading-1-font-family`
- `search-text-font-size`: `2.25rem`, following `text-heading-1-font-size`
- `search-text-font-weight`: `700`, following `text-heading-1-font-weight`
- `search-text-line-height`: `3rem`, following `text-heading-1-line-height`
- `search-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `search-info-text-color`: `#8f9bb3`, following `text-hint-color`
- `search-info-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `search-info-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `search-info-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `search-info-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `search-bar-background-color`: `#ffffff`, following `header-background-color`
- `search-bar-padding`: `0.5rem 1rem`
- `search-bar-max-width`: `30rem`
- `search-bar-divider-color`: `#edf1f7`, following `divider-color`
- `search-bar-divider-width`: `1px`, following `divider-width`
- `search-results-background-color`: `#ffffff`, following `popover-background-color`
- `search-results-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `popover-shadow`
- `search-results-border-radius`: `0.25rem`, following `border-radius`

## NbSearchService

Connects the app to the page's `nb-search`: opens and closes it, and passes on what the user types and submits.

A `tag` tells the searches apart when a page has several: a call with a tag reaches the search with that tag, or
the searches without one, and the events carry the tag of the search they come from.

### Methods

- `activateSearch(searchType: string, tag: string): void` — Opens the search; the search button calls it too. `searchType` is passed on with the event.
- `deactivateSearch(searchType: string, tag: string): void` — Closes the search; the close button calls it too. `searchType` is passed on with the event.
- `onSearchActivate(): Observable<{searchType: string, tag: string}>` — The searches opened: by the button, or `activateSearch`.
- `onSearchDeactivate(): Observable<{searchType: string, tag: string}>` — The searches closed by the user: Escape or the close button, or `deactivateSearch`.
- `onSearchInput(): Observable<{term: string, tag: string}>` — The term as the user types it, e.g. to suggest results before they submit.
- `onSearchSubmit(): Observable<{term: string, tag: string}>` — The terms submitted with Enter, or `submitSearch`; the search closes on each.
- `searchInput(term: string, tag: string): void` — Reports the term as it's typed, as the field does.
- `submitSearch(term: string, tag: string): void` — Submits a term, as Enter in the field does.

This page on the web: https://liquid-js.github.io/lyra/components/more/global-search/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
