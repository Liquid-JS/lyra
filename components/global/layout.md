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
`--nb-safe-area-right`, `--nb-safe-area-bottom` and `--nb-safe-area-left`. Without a header, the page starts below
the notch itself; a header that holds only an `nb-page-header-outlet` draws no bar on a page without an
`nb-page-header`, e.g. a phone app's root page, only the notch's space in its colour.

Their own padding shares the insets' space rather than adding to it, as far as the theme's overlaps say: the header's
bar's top padding by `header-safe-area-overlap`, a fixed footer's bottom padding by `footer-safe-area-overlap`, an
open drawer's by `sidebar-safe-area-overlap`, and a card's bottom padding in a sheet by `card-safe-area-overlap`,
each its padding by default, so the content sits just inside the insets. An app that pads one less sets its overlap
to that padding at most, e.g. `nb-layout { --footer-padding: 0.5rem 1rem; --footer-safe-area-overlap: 0.5rem; }`,
and the header's to the space above its bar's content, e.g. less for a shorter `header-height`. A footer holding a
phone's tab bar (`nb-route-tabset` with `appearance="bar"`), which has no padding, keeps the whole inset below it;
`footer-tab-bar-safe-area-overlap` is how much of the inset the bar and the space below it may lie over instead,
`0px` by default, e.g. the whole home bar for a bar that floats over it, as iOS's does.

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

### Page transitions

With `withNbPageTransitions` in the router's features, the pages give way to each other as an app's do, with the
browser's View Transitions:
```ts
provideRouter(routes, withNbPageTransitions({ transition: 'slide' }))
```
`transition`, or the theme's `page-transition` without one, is `slide`, the new page sliding in from the end over
the one under it, which moves back by `page-transition-slide-parallax` (0 for none) and darkens by
`page-transition-slide-shade`, as a phone's do; `rise`, the new page rising by `page-transition-rise-offset` as it
fades in; `zoom`, the new page growing from `page-transition-zoom-scale` as the old one fades out, as a Windows app's
do; `fade`; or `none`, as on a Mac. A page under the current one's path, e.g. `/projects/12` from `/projects`, comes
forward, and going up plays the transition back; `direction` decides where the paths don't tell. Another top-level
section, e.g. from a tab bar, switches at once, or cross-fades with `switch: 'fade'`, and never slides. The motion
mirrors in a right-to-left page, and with reduced motion pages change at once, as they do where the browser has no
View Transitions.

The outermost layout's columns move, with the page, over the layout's background colour, which the columns have; its
header and footer stay above them, what changes in them, e.g. the page's header in an `nb-page-header-outlet`,
cross-fading in `page-transition-fade-duration`. While a transition plays, the browser draws the header and the
footer from images of their own, so a translucent bar's backdrop blur doesn't blur the page moving under it until it
ends; a `view-transition-name` an app gives a bar itself stops its blur at all times, as a named element is a
backdrop root.

A navigation that doesn't animate still waits a frame for the browser to capture the page; a transition takes the
page's pointer events while it plays, for `page-transition-duration`.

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
- `layout-window-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `layout-padding`: `2.25rem`
- `layout-medium-padding`: `1.5rem`
- `layout-small-padding`: `1rem`
- `layout-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `layout-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `layout-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `page-transition`: `slide`
- `page-transition-duration`: `300ms`
- `page-transition-easing`: `cubic-bezier(0.2, 0, 0, 1)`
- `page-transition-fade-duration`: `150ms`
- `page-transition-slide-offset`: `100%`
- `page-transition-slide-parallax`: `30%`
- `page-transition-slide-shade`: `4%`
- `page-transition-slide-opacity`: `1`
- `page-transition-rise-offset`: `50%`
- `page-transition-zoom-scale`: `0.94`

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

A header in a dark colour or the brand's, by `header-background-color` and `header-text-color`, needs its controls
drawn light: `status="control"` on its buttons, route tabs and other controls, as on any coloured surface.

A routed page puts its title and actions into the header with an `nb-page-header`, where the header has an
`nb-page-header-outlet`, e.g. a desktop app's toolbar or a phone's navigation bar, in a `fixed` header, which stays
as the page scrolls, and which the macOS look lays beside a sidebar that runs to the top. A subheader scrolls with
the page, unless a look keeps it at the top, as the GNOME look does.

In a desktop app that draws its page over its title bar, e.g. Electron's `titleBarOverlay` or an installed web app's
window controls overlay, a top header's bar starts beside the window controls, and moves the window as a title bar
does, its links, buttons and fields still working. A subheader, beside a sidebar that runs to the top as a Mac app's
does, moves it too, and so does that sidebar's header, under the controls at the start. Where the page isn't told where the controls are, e.g. with
Tauri's overlay title bar, the app sets the title bar's area beside them, as `env(titlebar-area-*)` would:
```css
nb-layout { --nb-titlebar-area-x: 78px; }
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
- `header-safe-area-overlap`: `1.25rem`
- `header-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`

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

A bar shown above a phone's tab bar on every tab, e.g. a song in progress, is an `nbTabBarAccessory` before the tab
bar in the footer, which stacks the two.

A fixed footer's height is `--nb-layout-footer-height` on the layout, for what the page fixes above it, e.g. a
booking bar over a phone's tab bar: `bottom: var(--nb-layout-footer-height, 0px)`. It follows the footer's size, and
goes with the footer. Toasts at the bottom of the screen show above it.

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
- `footer-safe-area-overlap`: `1.25rem`
- `footer-tab-bar-safe-area-overlap`: `0px`
- `footer-divider-color`: `#edf1f7`, following `divider-color`
- `footer-divider-style`: `solid`, following `divider-style`
- `footer-divider-width`: `1px`, following `divider-width`
- `footer-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`

## NbPageHeaderComponent

A routed page's header: a bar with what goes at its start, e.g. a back button, its title, and what goes at its end,
e.g. the page's actions, each a template of the page's:

```html
<nb-page-header>
  <button nbButton ghost *nbPageHeaderStart routerLink=".." aria-label="Back">
    <nb-icon icon="arrow-back-outline" />
  </button>
  <h1 *nbPageHeaderTitle>Edit project</h1>
  <ng-container *nbPageHeaderEnd>
    <button nbButton ghost routerLink="..">Cancel</button>
    <button nbButton status="primary" type="submit" form="project">Save</button>
  </ng-container>
</nb-page-header>
```

Where the layout's header has an `nb-page-header-outlet`, the page's header shows there, e.g. as a desktop app's
toolbar or a phone's navigation bar, and nothing shows in the page; without one, it's a bar at the top of the page,
padded below by `page-header-padding`. Its content keeps the page's bindings, and renders on the server as in the
browser.

A child route's page header takes the outlet over from its parent's, which shows again once the child's goes.

`page-header-title-text-align: center` centres the title on the bar, in the outlet and in the page alike, with the
start and the end the same room either side of it.

A heading or paragraph as the title takes the `page-header-title-text-*` type, without its margins. Those variables
set on the heading change that page's title alone, e.g. a larger one on a section's first page:

```html
<h1 *nbPageHeaderTitle style="--page-header-title-text-font-size: 2rem">Projects</h1>
```

A `*nbPageHeaderSubtitle` is a second line under the title, e.g. a count or a status, as a desktop app's toolbar
or a phone's navigation bar shows one: aligned as the title is, in the caption's type and the hint's colour by the
`page-header-subtitle-text-*` variables, and, like the title, cut short on one line.

```html
<h1 *nbPageHeaderTitle>Inbox</h1>
<p *nbPageHeaderSubtitle>12 unread</p>
```

A `*nbPageHeaderCenter` goes in the middle of the bar, e.g. a view switcher, as macOS's toolbar and the title bar of
a Windows app centre one. It's centred on the bar, the title's side and the end as wide either side of it unless the
end needs more room; with too little room, the title is cut short first. A start, e.g. a back button, puts it half
the start's width off the middle, so it suits a section's first page best. Where the look centres the title,
`page-header-title-text-align: center`, e.g. a phone's navigation bar or GNOME's header bar, it takes the title's
place, as their title view and view switcher do: the title, hidden from sight, stays the page's heading for
assistive technologies.

```html
<h1 *nbPageHeaderTitle>Album</h1>
<nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" [(value)]="view">
  <button nbButtonToggle value="photos">Photos</button>
  <button nbButtonToggle value="albums">Albums</button>
</nb-button-group>
```

### Example: Page Header

`layout/layout-page-header.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderStartDirective,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-page-header',
    templateUrl: './layout-page-header.component.html',
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderComponent,
        NbPageHeaderEndDirective,
        NbPageHeaderOutletComponent,
        NbPageHeaderStartDirective,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderTitleDirective
    ]
})
export class LayoutPageHeaderComponent {
    readonly saved = signal(false)
}
```

`layout/layout-page-header.component.html`:

```html
<nb-layout>
    <nb-layout-header>
        <nb-page-header-outlet />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <!-- The routed page's header, which shows in the layout's header. -->
        <nb-page-header>
            <button nbButton
                ghost
                type="button"
                aria-label="Back"
                *nbPageHeaderStart><nb-icon icon="arrow-back-outline" /></button>
            <h1 *nbPageHeaderTitle>Edit project</h1>
            <p *nbPageHeaderSubtitle>{{ saved() ? 'All changes saved' : 'Unsaved changes' }}</p>
            <button nbButton
                status="primary"
                type="button"
                *nbPageHeaderEnd
                (click)="saved.set(true)">{{ saved() ? 'Saved' : 'Save' }}</button>
        </nb-page-header>
        The project's details.
    </nb-layout-column>
</nb-layout>
```

### Example: Centre of a Page Header

`layout/layout-page-header-center.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderCenterDirective,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-page-header-center',
    templateUrl: './layout-page-header-center.component.html',
    imports: [
        NbButtonComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderCenterDirective,
        NbPageHeaderComponent,
        NbPageHeaderEndDirective,
        NbPageHeaderOutletComponent,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderTitleDirective
    ]
})
export class LayoutPageHeaderCenterComponent {
    readonly view = signal('photos')
}
```

`layout/layout-page-header-center.component.html`:

```html
<nb-layout>
    <nb-layout-header>
        <nb-page-header-outlet />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <!-- The switcher in the middle of the bar; in a look that centres the title, in the title's place. -->
        <nb-page-header>
            <h1 *nbPageHeaderTitle>Album</h1>
            <p *nbPageHeaderSubtitle>{{ view() === 'photos' ? '48 photos' : '6 albums' }}</p>
            <nb-button-group segmented
                size="small"
                aria-label="Show"
                *nbPageHeaderCenter
                [(value)]="view">
                <button nbButtonToggle
                    value="photos">Photos</button>
                <button nbButtonToggle
                    value="albums">Albums</button>
            </nb-button-group>
            <button nbButton
                ghost
                type="button"
                aria-label="Search"
                *nbPageHeaderEnd><nb-icon icon="search-outline" /></button>
        </nb-page-header>
        {{ view() === 'photos' ? 'All photos, newest first.' : 'Albums, by name.' }}
    </nb-layout-column>
</nb-layout>
```

### Properties

- `center`: `Signal<NbPageHeaderCenterDirective | undefined>` — What goes in the middle of the header.
- `end`: `Signal<NbPageHeaderEndDirective | undefined>` — What goes at the header's end.
- `start`: `Signal<NbPageHeaderStartDirective | undefined>` — What goes at the header's start.
- `subtitle`: `Signal<NbPageHeaderSubtitleDirective | undefined>` — The line under the title.
- `title`: `Signal<NbPageHeaderTitleDirective | undefined>` — The page's title.

### Theme variables

- `page-header-gap`: `0.5rem`
- `page-header-padding`: `0 0 1rem`
- `page-header-title-text-align`: `start`
- `page-header-title-text-font-family`: `Inter, sans-serif`, following `text-heading-6-font-family`
- `page-header-title-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `page-header-title-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `page-header-title-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `page-header-subtitle-text-color`: `#8f9bb3`, following `text-hint-color`
- `page-header-subtitle-text-font-family`: `Inter, sans-serif`, following `text-caption-font-family`
- `page-header-subtitle-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `page-header-subtitle-text-font-weight`: `400`, following `text-caption-font-weight`
- `page-header-subtitle-text-line-height`: `1rem`, following `text-caption-line-height`

## NbPageHeaderOutletComponent

Where the routed page's `nb-page-header` shows, in the layout's header: the page's start, title, subtitle, centre
and end, in a bar that takes the room the header leaves it, e.g. beside the app's brand. In a `fixed` header it's a
toolbar that stays as the page scrolls, as a desktop app's, which the macOS look lays beside a sidebar that runs to
the top; in a `subheader`, beside the sidebar, it scrolls with the page, unless a look keeps it at the top:

```html
<nb-layout-header fixed>
  <nb-page-header-outlet />
</nb-layout-header>
```

The bar shows the page's title at its start, by `page-header-title-text-align`; `center` centres it on the bar, as a
phone's navigation bar does, also with something at only one end, e.g. a back button: the start and the end take as
much room either side, unless the title leaves them too little, when it's cut short between them.

On a page without an `nb-page-header`, the outlet is empty; a header that holds nothing else then draws no bar, only
a phone's notch above it.

## NbTabBarAccessoryDirective

A bar above a phone's tab bar, shown on every tab, e.g. a walk or a song in progress, as iOS's tab bar accessory
(`tabViewBottomAccessory`) and an Android app's mini player are. Put it in the fixed footer before the
`appearance="bar"` route tabset, and the footer stacks the two, the accessory as wide as the bar:

```html
<nb-layout-footer fixed>
  @if (walk.active()) {
    <a nbTabBarAccessory routerLink="/walk" aria-label="Back to your walk">Turn left onto Park Lane</a>
  }
  <nb-route-tabset [tabs]="tabs" outlet="false" appearance="bar" />
</nb-layout-footer>
```

It's a row of what it holds, its items centred across it, at least `tab-bar-accessory-min-height` high, in the
footer's colours by default with a divider between it and the bar. The footer's height counts it, so the page still
scrolls clear of both, toasts at the bottom show above it, and `--nb-layout-footer-height` takes it in, as it comes
and goes. A platform look draws it as its platform does: iOS's as a glass capsule as wide as the floating tab bar,
Android's as a strip on the navigation bar's surface.

### Example: Tab Bar Accessory

`layout/layout-tab-bar-accessory.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutFooterComponent,
    NbListComponent,
    NbListItemComponent,
    NbRouteTab,
    NbRouteTabsetComponent,
    NbTabBarAccessoryDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-tab-bar-accessory',
    templateUrl: './layout-tab-bar-accessory.component.html',
    styleUrl: './layout-tab-bar-accessory.component.scss',
    imports: [
        RouterLink,
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutFooterComponent,
        NbListComponent,
        NbListItemComponent,
        NbRouteTabsetComponent,
        NbTabBarAccessoryDirective
    ]
})
export class LayoutTabBarAccessoryComponent {
    readonly walking = signal(true)
    readonly places = ['Riverside', 'Old town', 'Harbour', 'Park Lane', 'Market Street', 'Hilltop', 'Station', 'Gardens', 'Bridge', 'Library']
    readonly tabs: NbRouteTab[] = [
        { title: 'Walk', icon: 'navigation-2-outline', route: '.', queryParams: { tab: 'walk' } },
        { title: 'Album', icon: 'grid-outline', route: '.', queryParams: { tab: 'album' } },
        { title: 'Letters', icon: 'email-outline', route: '.', queryParams: { tab: 'letters' } }
    ]
}
```

`layout/layout-tab-bar-accessory.component.html`:

```html
<nb-layout>
    <nb-layout-column class="colored-column-basic">
        <button nbButton
            size="small"
            type="button"
            (click)="walking.set(!walking())">{{ walking() ? 'End the walk' : 'Start a walk' }}</button>
        <nb-list>
            @for (place of places; track place) {
            <nb-list-item>{{ place }}</nb-list-item>
            }
        </nb-list>
    </nb-layout-column>

    <nb-layout-footer fixed>
        <!-- Shown above the tab bar on every tab while a walk is on. -->
        @if (walking()) {
        <a class="walk"
            nbTabBarAccessory
            routerLink="."
            [queryParams]="{ tab: 'walk' }"
            aria-label="Back to your walk">
            <nb-icon icon="navigation-2-outline" />
            <span class="text">Turn 4 · in 120 m<span class="cue">Left onto Park Lane</span></span>
            <span class="eta">In by 10:40</span>
        </a>
        }
        <nb-route-tabset appearance="bar"
            outlet="false"
            [tabs]="tabs" />
    </nb-layout-footer>
</nb-layout>
```

`layout/layout-tab-bar-accessory.component.scss`:

```scss
.walk {
    .text {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
        font-weight: 600;
    }

    .cue {
        overflow: hidden;
        font-weight: 400;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .eta {
        white-space: nowrap;
    }
}
```

### Theme variables

- `tab-bar-accessory-background-color`: `#ffffff`, following `footer-background-color`
- `tab-bar-accessory-text-color`: `#222b45`, following `footer-text-color`
- `tab-bar-accessory-min-height`: `3rem`
- `tab-bar-accessory-padding`: `0.5rem 1rem`
- `tab-bar-accessory-margin`: `0`
- `tab-bar-accessory-border-radius`: `0`
- `tab-bar-accessory-divider-width`: `1px`, following `footer-divider-width`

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
