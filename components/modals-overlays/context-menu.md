# Context Menu

## NbContextMenuDirective

Opens a menu of items from an element, e.g. a profile button, in an overlay beside it.

### Example: Showcase

`context-menu/context-menu-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbContextMenuDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-showcase',
    templateUrl: './context-menu-showcase.component.html',
    styles: [
        `
      :host nb-layout-header ::ng-deep nav {
        justify-content: flex-end;
      }
    `
    ],
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbButtonComponent,
        NbContextMenuDirective,
        NbLayoutColumnComponent
    ]
})
export class ContextMenuShowcaseComponent {
    items = [{ title: 'Profile' }, { title: 'Logout' }]
}
```

`context-menu/context-menu-showcase.component.html`:

```html
<nb-layout>
    <nb-layout-header>
        <button outline
            nbButton
            [nbContextMenu]="items">
            Show Menu
        </button>
    </nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
</nb-layout>
```

Pass the menu items:

```html
<button [nbContextMenu]="items"></button>
...
items = [{ title: 'Profile' }, { title: 'Log out' }];
```
### Installation

Import `NbContextMenuDirective` into your standalone component:
```ts
@Component({
  imports: [NbContextMenuDirective],
})
export class PageComponent { }
```

and add `provideNbMenu()` to the application providers:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbMenu()],
});
```

With NgModules:

Import `NbContextMenuModule` to your feature module.
```ts
@NgModule({
  imports: [
    // ...
    NbContextMenuModule,
  ],
})
export class PageModule { }
```
Also make sure `NbMenuModule` is imported to your `app.module`.
```ts
@NgModule({
  imports: [
    // ...
    NbMenuModule.forRoot(),
  ],
})
export class AppModule { }
```

### Usage

The menu inside is an `nb-menu`, so item clicks come through `NbMenuService`: give the menu an `nbContextMenuTag`
and listen for clicks with that tag. The menu closes after a click on an item.

### Example: Menu item click

`context-menu/context-menu-click.component.ts`:

```ts
import { Component, OnInit, inject } from '@angular/core'
import {
    NB_WINDOW,
    NbMenuService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbUserComponent,
    NbContextMenuDirective
} from '@liquid-js/lyr-core'
import { filter, map } from 'rxjs/operators'

@Component({
    selector: 'nb-context-menu-click',
    templateUrl: './context-menu-click.component.html',
    styles: [
        `
      :host nb-layout-header ::ng-deep nav {
        justify-content: flex-end;
      }
    `
    ],
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbUserComponent,
        NbContextMenuDirective,
        NbLayoutColumnComponent
    ]
})
export class ContextMenuClickComponent implements OnInit {
    private readonly nbMenuService = inject(NbMenuService)
    private readonly window = inject(NB_WINDOW)

    items = [{ title: 'Profile' }, { title: 'Logout' }]

    ngOnInit() {
        this.nbMenuService
            .onItemClick()
            .pipe(
                filter(({ tag }) => tag === 'my-context-menu'),
                map(({ item: { title } }) => title)
            )
            .subscribe((title) => this.window?.alert(`${title} was clicked!`))
    }
}
```

`context-menu/context-menu-click.component.html`:

```html
<nb-layout>
    <nb-layout-header>
        <nb-user name="Jane Doe"
            title="full-stack developer"
            [nbContextMenu]="items"
            nbContextMenuTag="my-context-menu" />
    </nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
</nb-layout>
```

`nbContextMenuPlacement` puts the menu at the host's `bottom` (default), `top`, `start`, `end`, `left` or `right`,
or at a corner, which names the side and then the way the menu reaches from there: `bottom-start` lines the menu up
with the host's end and reaches toward its start, e.g. for a button at the end of a row, and `bottom-end` the other
way:

```html
<button [nbContextMenu]="items" nbContextMenuPlacement="right"></button>
```

```ts
items = [{ title: 'Profile' }, { title: 'Log out' }];
```

When the menu doesn't fit the viewport it moves to another side, `clockwise` by default; `nbContextMenuAdjustment`
changes that to `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep it where it is. `vertical` moves a
corner above or below the host and keeps the side it lines up with, e.g. from `bottom-start` to `top-start`, for a
menu near the bottom of a page:

```html
<button [nbContextMenu]="items" nbContextMenuPlacement="bottom-start" nbContextMenuAdjustment="vertical"></button>
```

```ts
items = [{ title: 'Profile' }, { title: 'Log out' }];
```
`nbContextMenuTrigger` sets what opens and closes the menu:

- `click` (default) opens it with a click on the host and closes it with a click elsewhere on the page. The host
is a disclosure then, with `aria-expanded` and `aria-controls`; a menu opened by keyboard takes the focus to its
first item, and Escape brings it back.
- `hint` opens it while the pointer is over the host.
- `hover` is `hint`, but the menu stays open while the pointer moves from the host onto it, so its items can be
clicked.
- `focus` opens it while the host has focus.
- `noop` leaves it to `show()`, `hide()` and `toggle()`.

### Example: Available Triggers

`context-menu/context-menu-modes.component.html`:

```html
<nb-layout>
    <nb-layout-column>
        <button nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="click">
            Click Mode
        </button>

        <button nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="focus">
            Focus (Tab) Mode
        </button>

        <button nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="hover">
            Hover Mode
        </button>
    </nb-layout-column>
</nb-layout>
```

`noop` is for a menu opened from code, e.g. after a request or a check, or on a right click:

### Example: Manual Control

`context-menu/context-menu-noop.component.ts`:

```ts
import { Component, viewChild } from '@angular/core'
import {
    NbContextMenuDirective,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbContextMenuDirective as NbContextMenuDirective_1
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-noop',
    templateUrl: './context-menu-noop.component.html',
    styles: [
        `
      :host nb-layout-column {
        height: 50vw;
      }
      .menu-target {
        margin-bottom: 7rem;
      }
      button {
        margin-inline-end: 1rem;
        margin-top: 1rem;
      }
    `
    ],
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbButtonComponent, NbContextMenuDirective_1]
})
export class ContextMenuNoopComponent {
    readonly contextMenu = viewChild.required(NbContextMenuDirective)

    items = [{ title: 'Profile' }, { title: 'Logout' }]

    open() {
        this.contextMenu().show()
    }

    close() {
        this.contextMenu().hide()
    }
}
```

`context-menu/context-menu-noop.component.html`:

```html
<nb-layout>
    <nb-layout-column>
        <button class="menu-target"
            nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="noop">Menu Target</button>

        <div>
            <button nbButton
                size="small"
                status="success"
                (click)="open()">Open Context Menu</button>
            <button nbButton
                size="small"
                status="danger"
                (click)="close()">Close Context Menu</button>
        </div>
    </nb-layout-column>
</nb-layout>
```

### Example: Manual Control

`context-menu/context-menu-right-click.component.ts`:

```ts
import { Component, viewChild } from '@angular/core'
import {
    NbContextMenuDirective,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbContextMenuDirective as NbContextMenuDirective_1
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-right-click',
    templateUrl: './context-menu-right-click.component.html',
    styles: [
        `
      button {
        margin-inline-end: 1rem;
        margin-top: 1rem;
      }
    `
    ],
    host: { '(document:click)': 'close()' },
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbButtonComponent, NbContextMenuDirective_1]
})
export class ContextMenuRightClickComponent {
    readonly contextMenu = viewChild.required(NbContextMenuDirective)

    items = [{ title: 'Profile' }, { title: 'Logout' }]

    open() {
        this.contextMenu().show()
        return false
    }

    close() {
        this.contextMenu().hide()
    }
}
```

`context-menu/context-menu-right-click.component.html`:

```html
<nb-layout>
    <nb-layout-column class="colored-column-basic">
        <button class="menu-target"
            nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="noop"
            (contextmenu)="open()">
            Right Click
        </button>
    </nb-layout-column>
</nb-layout>
```

### Inputs

- `nbContextMenuAdjustment`: `NbAdjustment` — Where the menu moves when it doesn't fit the viewport: to the next side `clockwise` (default) or `counterclockwise`, to the opposite side `vertical`ly or `horizontal`ly, or nowhere with `noop`. A corner moves to its mirror image: `vertical`ly from `bottom-start` to `top-start`, `horizontal`ly to `bottom-end`.
- `nbContextMenuBackdrop`: `boolean` — Dims the page under the open menu with the theme's backdrop, `overlay-backdrop-background-color`, as a dialog's is, e.g. a phone's menu; a click on it closes the menu.
- `nbContextMenuClass`: `string` — Class added to the overlay pane, for styling the menu.
- `nbContextMenuDisabled`: `boolean` — Keeps the menu from opening, as a popover's `nbPopoverDisabled`.
- `nbContextMenu`: `NbMenuItem[]` — The menu items. Without any, the menu doesn't open.
- `nbContextMenuOffset`: `number` — The menu's distance from its host, as a popover's `nbPopoverOffset`.
- `nbContextMenuPlacement`: `NbPosition` — Where the menu opens, relative to the host: `bottom` (default), `top`, `start`, `end`, `left`, `right`, or a corner such as `bottom-start`, below the host and reaching from its end toward its start.
- `nbContextMenuTag`: `string` — The tag of the `nb-menu` inside, which tells its events apart in `NbMenuService`.
- `nbContextMenuTrigger`: `NbTrigger` — What opens and closes the menu: `click` (default), `hover`, `hint`, `focus` or `noop`.

### Properties

- `isOpen`: `Signal<boolean>` — Whether the menu is open now.

### Methods

- `hide(): void`
- `ngAfterViewInit(): void`
- `ngOnChanges(): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `rebuild(): void`
- `show(): void`
- `toggle(): void`

## NbContextMenuComponent

The overlay `NbContextMenuDirective` opens: an `nb-menu` of its items.

### Methods

- `renderContent(): void` — Nothing to do: change detection renders the menu from `context`.

### Theme variables

- `context-menu-background-color`: `#ffffff`, following `background-basic-color-1`
- `context-menu-border-color`: `rgba(0, 0, 0, 0)`
- `context-menu-border-style`: `solid`
- `context-menu-border-width`: `0`
- `context-menu-border-radius`: `0.25rem`, following `border-radius`
- `context-menu-text-align`: `start`
- `context-menu-min-width`: `10rem`
- `context-menu-max-width`: `15rem`
- `context-menu-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `shadow`

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/context-menu/
