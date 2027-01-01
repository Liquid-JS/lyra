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

The menu is an `nb-menu` in `menu` mode: a `menu` of `menuitem`s to assistive tech, which the arrow keys, Home, End
and typed letters move through, passing over disabled items. Enter and Space choose an item, which closes the menu
with the focus back on the host; the arrow towards the end opens a submenu and the one towards the start closes it;
Escape closes one level, and the menu at the top; Tab closes it, the focus going on from the host.

An item's `children` open under it, or, with `provideNbMenu({ submenus: 'drill' })` or a platform look that drills
into context menus' submenus, in place of the menu's items, with a row at the top to go back, so the menu needn't
grow on a phone; with `submenus: 'flyout'`, they cascade beside the menu, on a card of their own at the item's row,
as a desktop's menus open theirs.

Disabled items, checkable ones, radios in a group and submenus:

### Example: Kinds of items

`context-menu/context-menu-items.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbContextMenuDirective,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-items',
    templateUrl: './context-menu-items.component.html',
    styles: [
        `
      :host nb-layout-column {
        height: 50cqw;
      }
    `
    ],
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbButtonComponent, NbContextMenuDirective]
})
export class ContextMenuItemsComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Open' },
        { title: 'Paste', disabled: true },
        NbMenuItem.divider(),
        { title: 'Sort by', group: true },
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Date modified', ariaRole: 'radio', checked: false },
        NbMenuItem.divider(),
        { title: 'Show hidden files', checked: false },
        {
            title: 'Move to',
            children: [
                { title: 'Documents' },
                { title: 'Shared', disabled: true },
                { title: 'Archive', children: [{ title: '2025' }, { title: '2026' }] }
            ]
        },
        NbMenuItem.divider(),
        { title: 'Delete', icon: 'trash-2-outline', status: 'danger' }
    ]
}
```

`context-menu/context-menu-items.component.html`:

```html
<nb-layout>
    <nb-layout-column>
        <button nbButton
            [nbContextMenu]="items">
            File actions
        </button>
    </nb-layout-column>
</nb-layout>
```

Items are `NbMenuItem`s, as in `nb-menu`: e.g. `keys` gives an item a keyboard shortcut, shown at its end as the
platform writes it, which works while the menu is closed too: for a menu a right click opens, while the host has the
focus or the menu is open; for one a click opens, in the `nbKeysScope` the host is in, or anywhere on the page. See
[Keyboard Shortcuts](https://liquid-js.github.io/lyra/components/navigation/keyboard-shortcuts.md):

```ts
items = [{ title: 'Copy', keys: { action: 'copy' } }, { title: 'Rename', keys: { action: 'rename' } }];
```

`nbContextMenuPlacement` puts the menu at the host's `bottom` (default), `top`, `start`, `end`, `left` or `right`,
or at a corner, which names the side and then the edge the menu lines up with: `bottom-start` lines the menu up
with the host's start, and `bottom-end` with its end, e.g. for a button at the end of a row:

```html
<button [nbContextMenu]="items" nbContextMenuPlacement="right"></button>
```

```ts
items = [{ title: 'Profile' }, { title: 'Log out' }];
```

When the menu doesn't fit the viewport it moves above or below the host, never beside it, where it would cover the
host's neighbours (`nbContextMenuAdjustment`, `vertical` by default): a corner flips over and keeps the edge it lines
up with, e.g. from `bottom-end` to `top-end` for a "More" button at the end of a row near the bottom of the page, and
the middle of a side moves to a corner first, e.g. from `bottom` to `bottom-end` for a button at the window's edge.
`clockwise` and `counterclockwise` move it round the host instead, `horizontal` to its other side, and `noop` keeps
it where it is:

```html
<button [nbContextMenu]="items" nbContextMenuPlacement="bottom-end"></button>
```

```ts
items = [{ title: 'Profile' }, { title: 'Log out' }];
```
`nbContextMenuTrigger` sets what opens and closes the menu:

- `click` (default) opens it with a click on the host and closes it with a click elsewhere on the page. The host
says it opens a menu then, with `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`; a menu opened by
keyboard takes the focus to its first item that isn't disabled, and Escape brings it back.
- `contextmenu` opens it where the pointer is, with a right click on the host or a touch held on it for half a
second (moving the finger cancels), instead of the browser's menu; the ContextMenu key and Shift+F10 open it at the
host, in its `nbContextMenuPlacement`, with the focus on its first item. It closes as `click`'s does, and with a
right click elsewhere. Text fields in the host keep the browser's menu. It's a shortcut, so give the host's actions
another way too, such as a "More" button.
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

While the menu is open, its host has the `overlay-open` class, whatever the trigger, as a popover's has, e.g. for a
Sort button that shows pressed, or a row that stays highlighted, while its menu is open.

`noop` is for a menu opened from code, e.g. after a request or a check:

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
        height: 50cqw;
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

`show()` works with any trigger, and as the page starts too, e.g. from an effect that reads a state in the URL: called
before the view initialises, it opens the menu once it's built. A menu shown from code closes as its trigger closes
it, e.g. `click`'s on a click elsewhere or Escape; with `noop`, only `hide()` does.

A right click or a long press on a row opens its menu with `contextmenu`, and its "More" button with `click`:

### Example: Right Click

`context-menu/context-menu-right-click.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardComponent,
    NbContextMenuDirective,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbListComponent,
    NbListItemActionsComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-right-click',
    templateUrl: './context-menu-right-click.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbListItemActionsComponent,
        NbIconComponent,
        NbButtonComponent,
        NbContextMenuDirective
    ]
})
export class ContextMenuRightClickComponent {
    readonly files = ['Annual report.pdf', 'Budget 2027.xlsx', 'Meeting notes.docx']

    readonly items: NbMenuItem[] = [
        { title: 'Open' },
        { title: 'Rename' },
        { title: 'Pinned', checked: false },
        NbMenuItem.divider(),
        { title: 'Delete', status: 'danger' }
    ]
}
```

`context-menu/context-menu-right-click.component.html`:

```html
<nb-layout>
    <nb-layout-column class="colored-column-basic">
        <nb-card>
            <nb-list arrowKeys>
                @for (file of files; track file) {
                <nb-list-item [nbContextMenu]="items"
                    nbContextMenuTrigger="contextmenu"
                    nbContextMenuTag="file-actions">
                    <nb-icon icon="file-text-outline" />
                    <nb-list-item-title>{{ file }}</nb-list-item-title>
                    <nb-list-item-actions>
                        <button nbButton
                            edge="end"
                            ghost
                            size="small"
                            type="button"
                            [attr.aria-label]="'More for ' + file"
                            [nbContextMenu]="items"
                            nbContextMenuTag="file-actions"
                            nbContextMenuPlacement="bottom-end">
                            <nb-icon icon="more-horizontal-outline" />
                        </button>
                    </nb-list-item-actions>
                </nb-list-item>
                }
            </nb-list>
        </nb-card>
    </nb-layout-column>
</nb-layout>
```

It fades in from the theme's `overlay-hidden-transform`, a slight drop, and out to it, over the times and
curves of the `overlay-enter-animation-*` and `overlay-leave-animation-*` variables, as lists, pickers and
popovers do. With a duration of `0`, an animation of the app's own on `nb-context-menu` takes over; Lyra's never
replaces or restarts it.

### Inputs

- `nbContextMenuAdjustment`: `NbAdjustment` — Where the menu moves when it doesn't fit the viewport: above or below the host, `vertical` (default), a corner to its mirror image, from `bottom-start` to `top-start`, then to its other edge; to the next side `clockwise` or `counterclockwise`; to the opposite side `horizontal`ly; or nowhere with `noop`.
- `nbContextMenuBackdrop`: `boolean` — Dims the page under the open menu with the theme's backdrop, `overlay-backdrop-background-color`, as a dialog's is, e.g. a phone's menu; a click on it closes the menu.
- `nbContextMenuClass`: `string` — Classes, space-separated, for the overlay pane (`.cdk-overlay-pane`) that holds the `nb-context-menu`, not for the menu itself: style it as `.my-class nb-context-menu`, or its `nb-menu` inside.
- `nbContextMenuDisabled`: `boolean` — Keeps the menu from opening, as a popover's `nbPopoverDisabled`.
- `nbContextMenu`: `NbMenuItem[]` — The menu items. Without any, the menu doesn't open.
- `nbContextMenuOffset`: `number` — The menu's distance from its host, as a popover's `nbPopoverOffset`.
- `nbContextMenuPlacement`: `NbPosition` — Where the menu opens, relative to the host: `bottom` (default), `top`, `start`, `end`, `left`, `right`, or a corner such as `bottom-start`, below the host and lined up with its start.
- `nbContextMenuTag`: `string` — The tag of the `nb-menu` inside, which tells its events apart in `NbMenuService`.
- `nbContextMenuTrigger`: `NbTrigger` — What opens and closes the menu: `click` (default), `contextmenu`, `hover`, `hint`, `focus` or `noop`.

### Properties

- `isOpen`: `Signal<boolean>` — Whether the menu is open now.

### Methods

- `hide(): void`
- `ngAfterViewInit(): void`
- `ngOnChanges(): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `rebuild(): void`
- `show(): void` — Opens the context menu. Called before the view initialises, e.g. from an effect as the page starts, it opens once the context menu is built.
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
- `context-menu-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `overlay-enter-animation-duration`: `120ms`
- `overlay-enter-animation-timing-function`: `ease-out`
- `overlay-leave-animation-duration`: `100ms`
- `overlay-leave-animation-timing-function`: `ease-out`
- `overlay-hidden-transform`: `translateY(-0.25rem)`

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/context-menu/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
