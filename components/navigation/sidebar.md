# Sidebar

## NbSidebarComponent

A sidebar of the layout, e.g. for a menu, that expands, compacts or collapses.

### Example: Showcase

`sidebar/sidebar-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutColumnComponent, NbSidebarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-sidebar-showcase',
    templateUrl: './sidebar-showcase.component.html',
    imports: [NbLayoutComponent, NbSidebarComponent, NbLayoutColumnComponent]
})
export class SidebarShowcaseComponent {}
```

`sidebar/sidebar-showcase.component.html`:

```html
<nb-layout>
    <nb-sidebar>Sidebar Content</nb-sidebar>

    <nb-layout-column class="colored-column-success">Layout Content</nb-layout-column>
</nb-layout>
```

### Installation

Import `NbSidebarComponent` into your standalone component:
```ts
@Component({
  imports: [NbSidebarComponent],
})
export class PageComponent { }
```

and add `provideNbSidebar()` to the application providers:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbSidebar()],
});
```

### Usage

The sidebar is placed on the start edge of the layout by default: on the left in a left to right document and on
the right in a right to left one. `end` places it on the other edge, and `left` or `right` on that side whatever
the direction. A `fixed` sidebar lies over the content; otherwise it pushes the content aside.

It has three states, `expanded`, `collapsed` and `compacted` (icons only), set with `state` or through
`NbSidebarService`. Its content stays in place while the page scrolls (`containerFixed`).

### Example: Compacted Sidebar

`sidebar/sidebar-compacted.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutColumnComponent, NbMenuComponent, NbMenuItem, NbSidebarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-sidebar-compacted',
    templateUrl: './sidebar-compacted.component.html',
    imports: [NbLayoutComponent, NbSidebarComponent, NbLayoutColumnComponent, NbMenuComponent]
})
export class SidebarCompactedComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]
}
```

`sidebar/sidebar-compacted.component.html`:

```html
<nb-layout>
    <nb-sidebar state="compacted">
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column class="colored-column-primary">Layout Content</nb-layout-column>
</nb-layout>
```

A `responsive` sidebar follows the screen size: it compacts on the `compactedBreakpoints`, collapses on the
`collapsedBreakpoints`, and expands again on the larger ones. A page rendered on the server shows it so from the
start, before the app knows the window's width, by the default media breakpoints, so it doesn't move as the app
takes over.

With a `subheader` header, the header sits beside the sidebar rather than above it:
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

A sidebar that overlays the content, as a `fixed` or a responsive one does on smaller screens, can close itself
when it's expanded: `closeOnNavigation` closes it when the router navigates or a link or an action in it is picked,
e.g. a menu item that opens a dialog, and
`closeOnOutsideClick` when the user clicks outside it. It then compacts on tablets and collapses otherwise. A
click that expands the sidebar, e.g. on a toggle button in the header, doesn't close it. Either also closes it on
Escape, giving the focus back to what had it as it opened, as a drawer does, e.g. a phone's menu under a `fixed`
header.

A `drawer` lies over the page and its header while it's expanded, from the top of the screen, with a backdrop that
closes it, as a phone's menu does: a `fixed`
one whenever it's expanded, e.g. a phone's alone, toggled from its header; a `responsive` one on its collapsed
breakpoints. Escape closes it too, giving the focus back to what had it as it opened, e.g. its toggle, and so does a
swipe back toward its side on a touch screen. With `swipeToOpen`, a swipe in from the screen's edge on its side opens
it, too.
```html
<nb-sidebar *nbShownBelow="'md'" fixed drawer state="collapsed" tag="drawer" closeOnNavigation>
  <nb-sidebar-header><nb-user name="Jane Doe" title="Designer" /></nb-sidebar-header>
  <nb-menu [items]="account" />
</nb-sidebar>
```

### Example: Closing an overlaying sidebar

`sidebar/sidebar-close.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { Router } from '@angular/router'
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
    selector: 'nb-sidebar-close',
    templateUrl: './sidebar-close.component.html',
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
export class SidebarCloseComponent {
    private readonly sidebarService = inject(NbSidebarService)
    // The items link to sections of this page, wherever it's shown.
    private readonly link = inject(Router).url.split(/[?#]/)[0]

    readonly items: NbMenuItem[] = [
        { title: 'Dashboard', link: this.link, fragment: 'dashboard' },
        { title: 'Orders', link: this.link, fragment: 'orders' },
        { title: 'Customers', link: this.link, fragment: 'customers' }
    ]

    toggle() {
        this.sidebarService.toggle(false, 'menu')
    }
}
```

`sidebar/sidebar-close.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>
        <button nbButton
            ghost
            aria-label="Menu"
            (click)="toggle()"><nb-icon icon="menu-outline" /></button>
    </nb-layout-header>

    <nb-sidebar fixed
        state="collapsed"
        tag="menu"
        closeOnNavigation
        closeOnOutsideClick>
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column>
        The sidebar opens over this content, and closes when you pick a page or click here.
    </nb-layout-column>
</nb-layout>
```

A menu in the sidebar takes its colours from the `sidebar-menu-*` variables, e.g. for a dark sidebar beside a light
page, while menus elsewhere, such as context menus, keep the `menu-*` ones. Each is the matching `menu-*` colour
unless a theme sets it. In the sidebar, `sidebar-menu-item-hover-text-color` is also the hover colour of icons and
of submenu items, `sidebar-menu-item-selected-text-color` the selected item's icon and submenu item colour,
`sidebar-menu-item-focus-background-color` the submenu items' focus background, `sidebar-menu-item-highlight-color`
the selected item's bar and `sidebar-menu-item-divider-color` the dividers' colour. In CSS, set them as the
sidebar's, e.g. `--sidebar-menu-text-color`, as the sidebar gives its menu's `--menu-*` colours from them.

Its rows are the menu's too, unless a theme sets `sidebar-menu-item-padding` and `sidebar-menu-item-border-radius`,
and `sidebar-menu-items-padding` and `sidebar-menu-items-gap` put room around them and between them, e.g. for rows
inset from the sidebar's edges with rounded corners, as a compact navigation pane draws them. The other `menu-*`
variables, such as fonts and submenu backgrounds, are shared by every menu; set them on the sidebar's menu in CSS to
change them there alone, e.g. `nb-sidebar nb-menu { --menu-item-icon-end-margin: 0.75rem; }`.

Its header is padded by `sidebar-header-padding`, the sidebar's padding unless a theme sets it, at least
`sidebar-header-height` high, with a `sidebar-header-divider-*` line under it. Set them on the sidebar in CSS for a
header of the app's own, e.g. one that fills it as the layout's header does:
`nb-sidebar.drawer { --sidebar-header-padding: 0; --sidebar-header-divider-width: 0; }`. Its footer is padded by
`sidebar-footer-padding`, the sidebar's padding too unless a theme sets it, at least `sidebar-footer-height` high.

### Inputs

- `closeOnNavigation`: `boolean` — Closes the sidebar when the router navigates or a link in it is picked, while it's expanded over the content.
- `closeOnOutsideClick`: `boolean` — Closes the sidebar when the user clicks outside it, while it's expanded over the content.
- `collapsedBreakpoints`: `string[]` — The breakpoints a `responsive` sidebar collapses on, by name.
- `compactedBreakpoints`: `string[]` — The breakpoints a `responsive` sidebar compacts on, by name.
- `containerFixed`: `boolean` — The sidebar's content stays in place while the page scrolls. A responsive sidebar is also `fixed` on its compacted breakpoints while this is on.
- `drawer`: `boolean` — Expanded, it's a drawer: over the page, with a backdrop that closes it; a `responsive` one on its collapsed breakpoints alone.
- `end`: `boolean` — Places the sidebar on the end edge of the layout.
- `fixed`: `boolean` — The sidebar lies over the layout's content instead of pushing it aside.
- `left`: `boolean` — Places the sidebar on the left, whatever the direction of the page.
- `responsive`: `boolean` — The sidebar follows the screen size: it compacts on the `compactedBreakpoints`, collapses on the `collapsedBreakpoints` and expands on the larger ones, lying over the content on the smaller ones. Turning it off expands the sidebar.
- `right`: `boolean` — Places the sidebar on the right, whatever the direction of the page.
- `start`: `boolean` — Places the sidebar on the start edge of the layout, as it is by default; takes precedence over the others.
- `state`: `NbSidebarState` — The state; `expanded` by default. The sidebar changes it too, on toggles, breakpoints and closing.
- `swipeToOpen`: `boolean` — Whether a touch that starts at the screen's edge on the drawer's side and swipes inward opens a collapsed drawer, as many phone apps' menus open. In Safari, a swipe in from the left edge also goes back a page, so a drawer on the left opens this way best in an app added to the home screen. Android's gesture navigation takes a swipe from either edge as its back gesture, so there it doesn't open the drawer, in the browser or an app.
- `tag`: `string` — Tells the sidebars apart in `NbSidebarService` when a page has several: a call with a tag reaches the sidebar with that tag, and the sidebars without one.

### Outputs

- `responsiveStateChange`: `NbSidebarResponsiveState` — Emits when a `responsive` sidebar moves to another kind of screen: `mobile` on the collapsed breakpoints, `tablet` on the compacted ones, `pc` on the rest.
- `stateChange`: `NbSidebarState` — Emits when `state` changes.

### Properties

- `drawerOpen`: `Signal<boolean>` — Whether it's open as a drawer now.
- `isFixed`: `WritableSignal<boolean>` — Whether the sidebar is fixed: the `fixed` input, until a responsive sidebar changes it on a breakpoint.
- `side`: `Signal<"start" | "end" | "left" | "right">` — The side the sidebar is placed on: `start` unless an input says otherwise.

### Methods

- `collapse(): void`
- `compact(): void`
- `expand(): void`
- `submenuToggle(item: {expanded: boolean}): boolean` — A menu in the sidebar asks before a submenu opens or closes. The sidebar expands to show it, and a compacted one keeps an open submenu open, as it shows none of them.
- `toggle(compact: boolean): void` — Expands a collapsed or compacted sidebar; otherwise collapses it, or with `compact` compacts it. A responsive sidebar on a mobile screen always collapses.

### Theme variables

- `sidebar-background-color`: `#ffffff`, following `background-basic-color-1`
- `sidebar-drawer-backdrop-color`: `rgba(0, 0, 0, 0.35)`, following `overlay-backdrop-background-color`
- `sidebar-text-color`: `#222b45`, following `text-basic-color`
- `sidebar-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `sidebar-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `sidebar-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `sidebar-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `sidebar-height`: `100dvh`
- `sidebar-width`: `16rem`
- `sidebar-width-compact`: `3.5rem`
- `sidebar-transition-duration`: `0.2s`
- `sidebar-padding`: `1.25rem`
- `sidebar-safe-area-overlap`: `1.25rem`
- `sidebar-header-padding`: `1.25rem`, following `sidebar-padding`
- `sidebar-header-height`: `3.5rem`
- `sidebar-header-divider-color`: `#edf1f7`, following `divider-color`
- `sidebar-header-divider-style`: `solid`, following `divider-style`
- `sidebar-header-divider-width`: `1px`, following `divider-width`
- `sidebar-footer-padding`: `1.25rem`, following `sidebar-padding`
- `sidebar-footer-height`: `3.5rem`
- `sidebar-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `sidebar-menu-item-highlight-color`: `#3469d1`, following `menu-item-selected-indicator-color`
- `sidebar-menu-text-color`: `#222b45`, following `menu-text-color`
- `sidebar-menu-group-text-color`: `#8f9bb3`, following `menu-group-text-color`
- `sidebar-menu-item-icon-color`: `#8f9bb3`, following `menu-item-icon-color`
- `sidebar-menu-item-hover-background-color`: `#f7f9fc`, following `menu-item-hover-background-color`
- `sidebar-menu-item-hover-text-color`: `#5c89e4`, following `menu-item-hover-text-color`
- `sidebar-menu-item-focus-background-color`: `#edf1f7`, following `menu-item-focus-background-color`
- `sidebar-menu-item-selected-background-color`: `rgba(52, 105, 209, 0.08)`, following `menu-item-selected-background-color`
- `sidebar-menu-item-selected-text-color`: `#3469d1`, following `menu-item-selected-text-color`
- `sidebar-menu-item-divider-color`: `#edf1f7`, following `menu-item-divider-color`
- `sidebar-menu-submenu-text-color`: `#222b45`, following `menu-submenu-text-color`
- `sidebar-menu-item-padding`: `0.75rem 1rem`, following `menu-item-padding`
- `sidebar-menu-item-border-radius`: `0`, following `menu-item-border-radius`
- `sidebar-menu-items-padding`: `0`
- `sidebar-menu-items-gap`: `0`
- `sidebar-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `sidebar-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `sidebar-scrollbar-width`: `0.3125rem`, following `scrollbar-width`

## NbSidebarHeaderComponent

The top of a sidebar, outside its scrolling content. It's a block, which an app's CSS can make a row, e.g.
`nb-sidebar-header { display: flex; }`.

## NbSidebarFooterComponent

The bottom of a sidebar, outside its scrolling content. It's a block, which an app's CSS can make a row, e.g.
`nb-sidebar-footer { display: flex; }`.

## NbSidebarService

Controls the sidebars from anywhere in the app, e.g. a toggle button in the header. Provided by
`provideNbSidebar()`.

A call with a `tag` reaches the sidebar with that tag, and the sidebars without one; a call without a tag reaches
only the sidebars without one.

### Example: Sidebar State

`sidebar/sidebar-toggle.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbSidebarService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbSidebarComponent,
    NbMenuComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-sidebar-toggle',
    templateUrl: './sidebar-toggle.component.html',
    styles: [
        `
      :host nb-layout-header button:last-child {
        margin-inline-start: auto;
      }
    `
    ],
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbButtonComponent,
        NbSidebarComponent,
        NbLayoutColumnComponent,
        NbMenuComponent
    ]
})
export class SidebarToggleComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(false, 'left')
    }

    toggleCompact() {
        this.sidebarService.toggle(true, 'right')
    }
}
```

`sidebar/sidebar-toggle.component.html`:

```html
<nb-layout>
    <nb-layout-header fixed>
        <button nbButton
            status="success"
            size="tiny"
            (click)="toggle()">Toggle</button>
        <button nbButton
            status="info"
            size="tiny"
            (click)="toggleCompact()">Toggle Compact</button>
    </nb-layout-header>

    <!-- Collapsed on a phone until toggled, expanded otherwise. -->
    <nb-sidebar tag="left"
        responsive
        [compactedBreakpoints]="[]">
        <nb-menu [items]="items" />
    </nb-sidebar>
    <nb-sidebar end
        state="compacted"
        tag="right">
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column class="colored-column-warning">Layout Content</nb-layout-column>
</nb-layout>
```

### Methods

- `collapse(tag: string): void`
- `compact(tag: string): void`
- `expand(tag: string): void`
- `getSidebarResponsiveState(tag: string): Observable<NbSidebarResponsiveState>` — The current responsive state of the sidebar, once per sidebar the tag reaches; it doesn't follow later changes.
- `getSidebarState(tag: string): Observable<NbSidebarState>` — The current state of the sidebar, once per sidebar the tag reaches; it doesn't follow later changes.
- `onCollapse(): Observable<{tag: string}>` — The `collapse` calls, for the sidebars.
- `onCompact(): Observable<{tag: string}>` — The `compact` calls, for the sidebars.
- `onExpand(): Observable<{tag: string}>` — The `expand` calls, for the sidebars.
- `onToggle(): Observable<{compact: boolean, tag: string}>` — The `toggle` calls, for the sidebars.
- `toggle(compact: , tag: string): void` — Expands a collapsed or compacted sidebar; otherwise collapses it, or with `compact` compacts it. See `NbSidebarComponent.toggle`.

This page on the web: https://liquid-js.github.io/lyra/components/navigation/sidebar/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
