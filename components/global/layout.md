# Layout

## NbLayoutComponent

The page's frame: a header, sidebars, columns and a footer. The components go inside it; it also applies the theme
and holds the overlays.

### Example: Showcase

`layout/layout-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-showcase',
    templateUrl: './layout-showcase.component.html',
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent]
})
export class LayoutShowcaseComponent {}
```

`layout/layout-showcase.component.html`:

```html
<nb-layout>
    <nb-layout-header>Awesome Company</nb-layout-header>
    <nb-layout-column class="colored-column-warning">Left column</nb-layout-column>
    <nb-layout-column class="colored-column-danger">Right column</nb-layout-column>
</nb-layout>
```

```html
<nb-layout>
 <nb-layout-header></nb-layout-header>
 <nb-layout-footer></nb-layout-footer>
 <nb-layout-column></nb-layout-column>
 <nb-sidebar></nb-sidebar>
</nb-layout>
```
### Installation

Import `NbLayoutComponent`, `NbLayoutHeaderComponent`, `NbLayoutColumnComponent` and `NbLayoutFooterComponent` into
your standalone component:
```ts
@Component({
  imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent],
})
export class PageComponent { }
```

### Usage
The layout is at least as tall as the view port (`layout-min-height`). The page scrolls as a whole by default;
with `withScroll`, the layout's own container scrolls instead, so the body has no scrollbar. `windowMode` turns
the layout into a floating window, centred under a margin on wide screens, and scrolls inside it.

The page's content is in one column, which gets `role="main"`, so that screen readers can go to it directly; a
page has a single main landmark, so the layout leaves the choice of column to the page:
```html
<nb-layout-column role="main">The page's content.</nb-layout-column>
```

Overlays, e.g. dialogs, popovers and toasts, are attached to the layout, so they lie over everything in it. The
layout also applies the theme: on a theme change it puts the theme's `nb-theme-<name>` class on the body, which
the theme's styles are scoped to. See [Enable Customizable Theme](https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md).

### Example: Layout With Footer

`layout/layout-w-footer.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-w-footer-showcase',
    templateUrl: './layout-w-footer.component.html',
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent]
})
export class LayoutWFooterComponent {}
```

`layout/layout-w-footer.component.html`:

```html
<nb-layout>
    <nb-layout-header>Awesome Company</nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
    <nb-layout-footer>Contact us</nb-layout-footer>
</nb-layout>
```

An app that draws under a phone's notch and home bar, with `viewport-fit=cover` in its viewport meta tag, keeps
them clear: the header's colour reaches the top of the screen with its bar below the notch, an open drawer and a
fixed footer reach its edges with their content clear of them, and the page and toasts stay inside them, also held
sideways. The browser gives the insets; a native shell that knows them otherwise sets `--nb-safe-area-top`,
`--nb-safe-area-right`, `--nb-safe-area-bottom` and `--nb-safe-area-left`.

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
```

With `center`, the columns take the theme's `layout-content-width` and sit in the middle of wider screens:

```html
<nb-layout center>
  <nb-layout-header>Awesome Company</nb-layout-header>

  <nb-layout-column>
    Hello World!
  </nb-layout-column>

  <nb-layout-footer>Contact us</nb-layout-footer>
</nb-layout>
```

The columns pad the page by `layout-padding` from 992 px wide, `layout-medium-padding` below it and
`layout-small-padding` below 768 px, which a column has as `--nb-layout-padding` at the window's width. A page
whose blocks run edge to edge, e.g. a hero, gives its column `--nb-layout-column-padding` from the layout, and pads
its other sections as the column would have:
```css
nb-layout:has(app-home) { --nb-layout-column-padding: 0; }
app-home .section { padding: var(--nb-layout-padding); }
```

A section that runs edge to edge itself, e.g. a band of colour, pads its content at the sides alone with
`--nb-layout-gutter`, the column's side padding at the window's width: `padding-inline: var(--nb-layout-gutter)`.
It's `layout-gutter`, `layout-medium-gutter` and `layout-small-gutter`, the side of each padding by default.
The header is `header-height` tall, padded by `header-padding` at every width, and the footer by `footer-padding`;
a site whose header and footer line up with the page gives them the gutter at the sides:
```css
nb-layout { --header-padding: 0 var(--nb-layout-gutter); --footer-padding: 2.5rem var(--nb-layout-gutter) 1.5rem; }
```

One layout serves every screen. From `md` up, the header holds the sections as tabs (`nb-route-tabset
outlet="false"`) and the actions; below it, `*nbShownBelow` shows a menu button that opens a drawer (`nb-sidebar
drawer`), `nb-actions collapse="menu"` folds the actions into a menu, and the sections are a tab bar along the bottom
(`appearance="bar"` in a fixed footer):

### Example: Adaptive

`layout/layout-adaptive.component.ts`:

```ts
import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, IsActiveMatchOptions } from '@angular/router'
import { map } from 'rxjs'
import {
    NbActionComponent,
    NbActionsComponent,
    NbButtonComponent,
    NbIconComponent,
    NbMenuComponent,
    NbRouteTabsetComponent,
    NbSearchComponent,
    NbSearchService,
    NbSidebarService,
    NbUserComponent,
    type NbMenuItem,
    type NbRouteTab,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    NbShownBelowDirective,
    NbShownAboveDirective,
    NbSidebarComponent,
    NbSidebarHeaderComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbCardHeaderComponent
} from '@liquid-js/lyr-core'

/**
 * One layout for every screen: from `md` up, the header holds the brand, the sections as tabs, the actions and the
 * user; below it, a menu button opens a drawer with the account's links, the actions fold into a menu, and the
 * sections are a tab bar along the bottom. Search is an action, so it folds too: it opens a search that draws no button
 * of its own. On a dark header, the menu button is `status="control"`, in the header's light text colour.
 */
@Component({
    selector: 'nb-layout-adaptive',
    template: `
    <nb-layout>
      <nb-layout-header fixed>
        <button *nbShownBelow="'md'" nbButton ghost type="button" aria-label="Open the menu"
          (click)="sidebar.toggle(false, 'drawer')">
          <nb-icon icon="menu-outline" />
        </button>
        <span class="brand">Acme</span>
        <nb-route-tabset *nbShownAbove="'md'" class="sections" [tabs]="headerSections" [activeLinkOptions]="activeLinkOptions" outlet="false" />
        <nb-actions size="small" collapse="menu" below="md" class="actions">
          <nb-action icon="search-outline" title="Search" (click)="search.activateSearch(undefined, 'adaptive')" />
          <nb-action icon="bell-outline" title="Notifications" badgeDot badgeStatus="danger" />
          <nb-action *nbShownAbove="'md'">
            <nb-user name="Jane Doe" title="Designer" size="small" />
          </nb-action>
        </nb-actions>
        <nb-search [button]="false" tag="adaptive" type="rotate-layout" />
      </nb-layout-header>

      <nb-sidebar *nbShownBelow="'md'" fixed drawer tag="drawer" state="collapsed" closeOnNavigation>
        <nb-sidebar-header>
          <nb-user name="Jane Doe" title="Designer" size="large" />
        </nb-sidebar-header>
        <nb-menu [items]="account" />
      </nb-sidebar>

      <nb-layout-column>
        <nb-card>
          <nb-card-header>{{ section() }}</nb-card-header>
          <nb-card-body>The page's content. Narrower than 768 px, the page takes the phone's layout.</nb-card-body>
        </nb-card>
      </nb-layout-column>

      <nb-layout-footer *nbShownBelow="'md'" fixed>
        <nb-route-tabset [tabs]="sections" [activeLinkOptions]="activeLinkOptions" outlet="false" appearance="bar" />
      </nb-layout-footer>
    </nb-layout>
  `,
    styles: `
    .brand {
      font-weight: 700;
      margin-inline-end: 2rem;
    }

    /* In the header, the tabs' line is the header's edge, and they take the room between the brand and the actions. */
    .sections {
      --route-tabset-divider-width: 0;

      flex: 1;
      margin-inline-end: 2rem;
    }

    .actions {
      margin-inline-start: auto;
    }
  `,
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbLayoutFooterComponent,
        NbLayoutHeaderComponent,
        NbShownBelowDirective,
        NbShownAboveDirective,
        NbSidebarComponent,
        NbSidebarHeaderComponent,
        NbMenuComponent,
        NbActionsComponent,
        NbActionComponent,
        NbButtonComponent,
        NbIconComponent,
        NbUserComponent,
        NbRouteTabsetComponent,
        NbSearchComponent,
        NbCardComponent,
        NbCardBodyComponent,
        NbCardHeaderComponent
    ]
})
export class LayoutAdaptiveComponent {
    readonly sidebar = inject(NbSidebarService)
    readonly search = inject(NbSearchService)

    // The sections are this page with a query parameter here, Today the page without one; an app's are its routes,
    // e.g. `/inbox`.
    readonly sections: NbRouteTab[] = [
        { title: 'Today', icon: 'home-outline', route: [], queryParams: { section: null } },
        { title: 'Inbox', icon: 'email-outline', route: [], queryParams: { section: 'inbox' }, badgeText: '3', badgeStatus: 'danger' },
        { title: 'Projects', icon: 'folder-outline', route: [], queryParams: { section: 'projects' } },
        { title: 'Reports', icon: 'bar-chart-outline', route: [], queryParams: { section: 'reports' } }
    ]

    // A tab is active on its section: the page with its query, which route tabs ignore by default.
    readonly activeLinkOptions: IsActiveMatchOptions = { paths: 'exact', queryParams: 'exact', matrixParams: 'ignored', fragment: 'ignored' }

    // The header's tabs are titles alone; the phone's bar has the icons too.
    readonly headerSections = this.sections.map(({ icon: _icon, ...tab }) => tab)

    readonly account: NbMenuItem[] = [
        { title: 'Profile', icon: 'person-outline' },
        { title: 'Settings', icon: 'settings-2-outline' },
        { title: 'Sign out', icon: 'log-out-outline' }
    ]

    private readonly query = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('section') ?? 'today')))
    protected readonly section = computed(() => this.sections.find((tab) => (tab.queryParams?.['section'] ?? 'today') === this.query())?.title ?? 'Today')
}
```

### Inputs

- `center`: `boolean` — The columns take the theme's `layout-content-width` and sit in the middle of wider screens.
- `restoreScrollTop`: `boolean` — Scrolls to the top when the router navigates to another path; on by default. A navigation with `scroll: 'manual'`, e.g. from a `routerLink` with `scroll="manual"`, keeps its place, as the router's own scrolling does. Where the window scrolls rather than the layout, the router's `withInMemoryScrolling` with a `scrollPositionRestoration` already scrolls to the top or back to where a page was, and this can be off.
- `windowMode`: `boolean` — The layout, with its sidebars and fixed header, floats like a window: centred, with a margin above it, on screens wider than the theme's `$layout-window-mode-max-width`. The layout scrolls inside, as with `withScroll`.
- `withScroll`: `boolean` — The layout's own container scrolls, rather than the page; `windowMode` implies it.

### Properties

- `withScrollValue`: `Signal<boolean>` — Whether the scrollbars are on the layout: with `withScroll`, or in window mode.
- `withSubheader`: `WritableSignal<boolean>` — Whether the layout has a subheader, which `nb-layout-header` sets.

### Methods

- `getDimensions(): NbLayoutDimensions` — The client and scroll size of what scrolls: the layout's container with `withScroll`, the document otherwise.
- `getScrollPosition(): NbScrollPosition` — The scroll position of what scrolls: the layout's container with `withScroll`, the window otherwise.
- `ngAfterViewInit(): void`
- `ngOnDestroy(): void`
- `onResize(event: Event): void`
- `onScroll($event: Event): void`

### Theme variables

- `layout-background-color`: `#edf1f7`, following `background-basic-color-3`
- `layout-text-color`: `#222b45`, following `text-basic-color`
- `layout-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `layout-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `layout-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `layout-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `layout-min-height`: `100dvh`
- `layout-content-width`: `900px`
- `layout-window-mode-min-width`: `300px`
- `layout-window-mode-background-color`: `#edf1f7`, following `background-basic-color-3`
- `layout-window-mode-padding-top`: `4.75rem`
- `layout-window-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `shadow`
- `layout-padding`: `2.25rem`
- `layout-medium-padding`: `1.5rem`
- `layout-small-padding`: `1rem`
- `layout-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `layout-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `layout-scrollbar-width`: `0.3125rem`, following `scrollbar-width`

## NbLayoutHeaderComponent

The page's header, above the columns and sidebars. A `fixed` header stays at the top of the view port while the
page scrolls, and the sidebars start below it:

### Example: Fixed Header

`layout/layout-fixed-header.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-fixed-header',
    templateUrl: './layout-fixed-header.component.html',
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent]
})
export class LayoutFixedHeaderComponent {}
```

`layout/layout-fixed-header.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>Awesome Company</nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
</nb-layout>
```

A `subheader` header sits beside the sidebar, above the columns, rather than above the sidebar:
```html
<nb-layout-header subheader></nb-layout-header>
```

### Example: Subheader

`layout/layout-sidebar-subheader.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbMenuItem,
    NbSidebarComponent,
    NbSidebarService
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-sidebar-subheader',
    templateUrl: './layout-sidebar-subheader.component.html',
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbMenuComponent,
        NbSidebarComponent
    ]
})
export class LayoutSidebarSubheaderComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(true)
    }
}
```

`layout/layout-sidebar-subheader.component.html`:

```html
<nb-layout>
    <nb-layout-header subheader>
        <button nbButton
            ghost
            type="button"
            aria-label="Toggle the sidebar"
            (click)="toggle()"><nb-icon icon="menu-outline" /></button>
    </nb-layout-header>

    <nb-sidebar state="compacted">
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column class="colored-column-basic">Layout Content</nb-layout-column>
</nb-layout>
```

The sidebar then has no shadow, and the header can't be `fixed`.

A layout can have both, a fixed header and a subheader:

### Example: Header and subheader

`layout/layout-subheader.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbActionComponent,
    NbActionsComponent,
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbMenuItem,
    NbSidebarComponent,
    NbSidebarService
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-subheader',
    templateUrl: './layout-subheader.component.html',
    imports: [
        NbActionComponent,
        NbActionsComponent,
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbMenuComponent,
        NbSidebarComponent
    ]
})
export class LayoutSubheaderComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(true)
    }
}
```

`layout/layout-subheader.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>
        <button nbButton
            ghost
            type="button"
            aria-label="Toggle the sidebar"
            (click)="toggle()"><nb-icon icon="menu-outline" /></button>
    </nb-layout-header>

    <nb-layout-header subheader>
        <nb-actions>
            <nb-action icon="home-outline"
                title="Home" />
            <nb-action icon="search-outline"
                title="Search" />
            <nb-action icon="edit-outline"
                title="Edit" />
        </nb-actions>
    </nb-layout-header>

    <nb-sidebar state="compacted">
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column class="colored-column-basic">Layout Content</nb-layout-column>
</nb-layout>
```

### Inputs

- `fixed`: `boolean` — The header stays at the top of the view port while the page scrolls.
- `subheader`: `boolean` — The header sits beside the sidebar, above the columns; it can't be `fixed`, and the sidebar loses its shadow.

### Properties

- `fixedValue`: `Signal<boolean>` — A subheader can't be fixed; the `fixed` input is kept, so it applies again when `subheader` is turned off.

### Theme variables

- `header-background-color`: `#ffffff`, following `background-basic-color-1`
- `header-text-color`: `#222b45`, following `text-basic-color`
- `header-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `header-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `header-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `header-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `header-height`: `4.5rem`
- `header-padding`: `1.25rem`
- `header-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `shadow`

## NbLayoutColumnComponent

A column of the layout's content, between the sidebars; a layout can have any number. The columns share the width
in the order they're written, in the page's direction; `start` moves one to the start edge, `left` to the left
edge whatever the direction:

### Example: Column Left

`layout/layout-column-left.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutColumnComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-column-left',
    templateUrl: './layout-column-left.component.html',
    imports: [NbLayoutComponent, NbLayoutColumnComponent]
})
export class LayoutColumnLeftComponent {}
```

`layout/layout-column-left.component.html`:

```html
<nb-layout>
    <nb-layout-column class="colored-column-warning">Second</nb-layout-column>
    <nb-layout-column class="colored-column-info">Third</nb-layout-column>
    <nb-layout-column left
        class="colored-column-success">First (but third in template)</nb-layout-column>
</nb-layout>
```

### Inputs

- `left`: `boolean` — Moves the column to the left edge, whatever the direction of the page; `start` takes precedence.
- `start`: `boolean` — Moves the column to the start edge: the left in a left to right page, the right in a right to left one.

## NbLayoutFooterComponent

The page's footer, under the columns, beside the sidebars. A `fixed` footer stays at the bottom of the view port
while the columns scroll past it, clear of a phone's home bar, e.g. with a phone's navigation in it, shown only on
narrow screens with `*nbShownBelow`:

```html
<nb-layout-footer fixed *nbShownBelow="'md'">
  <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
</nb-layout-footer>
```

A fixed footer's height is `--nb-layout-footer-height` on the layout, for what the page fixes above it, e.g. a
booking bar over a phone's tab bar: `bottom: var(--nb-layout-footer-height, 0px)`. It follows the footer's size, and
goes with the footer.

### Inputs

- `fixed`: `boolean` — The footer stays at the bottom of the view port while the columns scroll past it.

### Theme variables

- `footer-background-color`: `#ffffff`, following `background-basic-color-1`
- `footer-text-color`: `#222b45`, following `text-basic-color`
- `footer-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `footer-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `footer-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `footer-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `footer-text-highlight-color`: `#3469d1`, following `text-primary-color`
- `footer-padding`: `1.25rem`
- `footer-divider-color`: `#edf1f7`, following `divider-color`
- `footer-divider-style`: `solid`, following `divider-style`
- `footer-divider-width`: `1px`, following `divider-width`
- `footer-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `shadow`

## NbShownAboveDirective

Shows its content only while the window is as wide as a media breakpoint or wider, e.g. a header's tabs, where a
phone has them along the bottom:

```html
<nb-route-tabset *nbShownAbove="'md'" [tabs]="sections" outlet="false" />
```

Until `nb-layout` measures the window, e.g. on the server, the content is shown. Import `NbShownAboveDirective`
into your standalone component.

### Inputs

- `nbShownAbove`: `string` — The media breakpoint, e.g. `md`, 768 px wide unless the app sets others (`DEFAULT_MEDIA_BREAKPOINTS`).

## NbShownBelowDirective

Shows its content only while the window is narrower than a media breakpoint, e.g. a phone's navigation along the
bottom, or the button that opens a phone's drawer:

```html
<nb-layout-footer fixed *nbShownBelow="'md'">
  <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
</nb-layout-footer>
```

Until `nb-layout` measures the window, e.g. on the server, the content isn't shown. Import `NbShownBelowDirective`
into your standalone component.

### Inputs

- `nbShownBelow`: `string` — The media breakpoint, e.g. `md`, 768 px wide unless the app sets others (`DEFAULT_MEDIA_BREAKPOINTS`).

## NbLtrDirective

Shows its content only while the layout's direction is left to right; see `NbLayoutDirectionService`.

```html
<div *nbLtr>Shown in a left to right page</div>
```

## NbRtlDirective

Shows its content only while the layout's direction is right to left; see `NbLayoutDirectionService`.

```html
<div *nbRtl>Shown in a right to left page</div>
```

This page on the web: https://liquid-js.github.io/lyra/components/global/layout/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
