# Menu

## NbMenuComponent

A navigation menu of `NbMenuItem`s, with submenus of any depth, in a column or in a row.

Basic example

### Example: Showcase

`menu/menu-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-showcase',
    templateUrl: './menu-showcase.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuShowcaseComponent {

    items: NbMenuItem[] = [
        {
            title: 'Profile',
            icon: 'person-outline'
        },
        {
            title: 'Change Password',
            icon: 'lock-outline'
        },
        {
            title: 'Privacy Policy',
            icon: { icon: 'checkmark-outline', pack: 'icons' }
        },
        {
            title: 'Logout',
            icon: 'unlock-outline'
        }
    ]
}
```

`menu/menu-showcase.component.html`:

```html
<nb-card>
    <nb-menu [items]="items" />
</nb-card>
```

```ts
// ...
items: NbMenuItem[] = [
 {
   title: 'Home',
   link: '/'
 },
 {
   title: 'Dashboard',
   link: 'dashboard'
 }
];
// ...
<nb-menu [items]="items"></nb-menu>
```
### Installation

Import `NbMenuComponent` into your standalone component:
```ts
@Component({
  imports: [NbMenuComponent],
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

Two-level menu example

### Example: Two Levels

`menu/menu-children.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-children',
    templateUrl: './menu-children.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuChildrenComponent {

    items: NbMenuItem[] = [
        {
            title: 'Profile',
            expanded: true,
            children: [
                {
                    title: 'Change Password'
                },
                {
                    title: 'Privacy Policy'
                },
                {
                    title: 'Logout'
                }
            ]
        },
        {
            title: 'Shopping Bag'
        },
        {
            // A parent with its own page: the title goes there, and the chevron opens the submenu.
            title: 'Orders',
            link: '/menu/menu-children.component',
            children: [
                {
                    title: 'Returns'
                },
                {
                    title: 'Invoices'
                }
            ]
        }
    ]
}
```

`menu/menu-children.component.html`:

```html
<nb-card>
    <nb-menu [items]="items" />
</nb-card>
```

An item with children and a `link` or `url` has its own page: its title goes there and opens its submenu, and a
separate button, named "{title} submenu", opens and closes the submenu without leaving the page.


With `autoCollapse`, opening a submenu closes the others:

### Example: Autocollapse Menu

`menu/menu-autocollapse.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'npg-menu-autocollapse',
    templateUrl: './menu-autocollapse.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuAutoCollapseComponent {
    items: NbMenuItem[] = [
        {
            title: 'Profile',
            expanded: true,
            ariaRole: 'button',
            children: [
                {
                    title: 'Change Password'
                },
                {
                    title: 'Privacy Policy'
                },
                {
                    title: 'Logout'
                }
            ]
        },
        {
            title: 'Shopping Bag',
            ariaRole: 'button',
            children: [
                {
                    title: 'First Product'
                },
                {
                    title: 'Second Product'
                },
                {
                    title: 'Third Product'
                }
            ]
        },
        {
            title: 'Orders',
            ariaRole: 'button',
            children: [
                {
                    title: 'First Order'
                },
                {
                    title: 'Second Order'
                },
                {
                    title: 'Third Order'
                }
            ]
        }
    ]
}
```

`menu/menu-autocollapse.component.html`:

```html
<nb-card>
    <nb-menu [items]="items"
        autoCollapse="true" />
</nb-card>
```

The selected item keeps its colours under the pointer; in a submenu, the `menu-submenu-item-selected-hover-*`
variables can change them. The parents of the selected item show as selected too. With `highlightParents` set to
`false`, only the item does, and a parent while its closed submenu hides the item. An item with `collapsible: false`
always shows its children, without a toggle, e.g. the sections of the page it links to:
```html
<nb-menu [items]="[{ title: 'Guide', link: '/guide', collapsible: false, children: sections }]"
         [highlightParents]="false" />
```

An item's `badge` shows an `nb-badge` after its title:

### Example: Menu item badge

`menu/menu-badge.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-badge',
    templateUrl: './menu-badge.component.html',
    styleUrls: ['./menu-badge.component.scss'],
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuBadgeComponent {

    items: NbMenuItem[] = [
        {
            title: 'Profile',
            expanded: true,
            badge: {
                text: '30',
                status: 'primary'
            },
            children: [
                {
                    title: 'Messages',
                    badge: {
                        text: '99+',
                        status: 'danger'
                    }
                },
                {
                    title: 'Notifications',
                    badge: {
                        dotMode: true,
                        status: 'warning'
                    }
                },
                {
                    title: 'Emails',
                    badge: {
                        text: 'new',
                        status: 'success'
                    }
                }
            ]
        }
    ]
}
```

`menu/menu-badge.component.html`:

```html
<nb-card>
    <nb-menu [items]="items" />
</nb-card>
```

`menu/menu-badge.component.scss`:

```scss
nb-card {
    width: 20rem;
}
```

An item with `divider` is a line between groups of items. An item's `status` colours it, e.g. `danger` for one
that deletes. A `disabled` item shows in `menu-item-disabled-text-color`, as one that can't be used now: it has
`aria-disabled`, isn't followed, checked or opened, sends no click or select events, and the keyboard passes over
it. An action item with `checked` is a choice with a check mark: a `checkbox`, or with `ariaRole: 'radio'` one of
the radios up to the next divider or group heading, e.g. a sort order. The menu checks it as it's clicked:
```ts
items: NbMenuItem[] = [
  { title: 'Name', ariaRole: 'radio', checked: true },
  { title: 'Date modified', ariaRole: 'radio', checked: false },
  { title: 'Show archived', checked: false },
  NbMenuItem.divider(),
  { title: 'Delete', icon: 'trash-2-outline', status: 'danger' }
]
```

An item's `keys` give it a keyboard shortcut, e.g. `Mod+O` or a standard action's, `{ action: 'save' }`: it shows at
the item's end, muted, as the platform writes it, e.g. `⌘S` on a Mac and `Ctrl+S` elsewhere, in a menu and in a
context menu alike, assistive tech reads it as the item's `aria-keyshortcuts`, and pressing it does what a click on
the item does, while the menu is on the page, in the `nbKeysScope` it's in. Here they work while the focus is in the
card, its scope. See [Keyboard Shortcuts](https://liquid-js.github.io/lyra/components/navigation/keyboard-shortcuts.md) for how to write them, where they
show and where they work:

### Example: Shortcuts

`menu/menu-shortcuts.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbKeysScopeDirective, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-shortcuts',
    templateUrl: './menu-shortcuts.component.html',
    styleUrls: ['./menu-shortcuts.component.scss'],
    imports: [NbCardComponent, NbKeysScopeDirective, NbMenuComponent]
})
export class MenuShortcutsComponent {

    // Standard actions, with each platform's keys; Settings has none on Windows.
    items: NbMenuItem[] = [
        { title: 'Open…', keys: { action: 'open' } },
        { title: 'Save', keys: { action: 'save' } },
        { title: 'Save as…', keys: { action: 'saveAs' } },
        NbMenuItem.divider(),
        { title: 'Print…', keys: { action: 'print' } },
        { title: 'Settings…', keys: { action: 'preferences' } }
    ]
}
```

`menu/menu-shortcuts.component.html`:

```html
<nb-card nbKeysScope>
    <nb-menu [items]="items" />
</nb-card>
```

`menu/menu-shortcuts.component.scss`:

```scss
nb-card {
    width: 20rem;
}
```

An item's `shortcut` shows text of the app's own there instead, the same on every platform, and `keyShortcuts` names
its keys for assistive tech in `aria-keyshortcuts` syntax, e.g. `Control+N`; the menu binds neither.

The `menu-*` theme variables apply to every menu: in the sidebar, in the header and in context menus. A sidebar's
menu takes its colours from the `sidebar-menu-*` ones (see the sidebar). To size one kind of menu apart, set a
variable on it in CSS, e.g. smaller items in context menus:
```css
nb-context-menu nb-menu {
  --menu-item-padding: 0.375rem 0.75rem;
  --menu-submenu-item-padding: 0.375rem 0.75rem;
}
```
A theme's variables that take another's value, such as `menu-submenu-item-padding` from `menu-item-padding`, get it
as the theme is built, so set them too.

A menu is navigation by default: links to the app's pages, e.g. in a sidebar, the selected one marked as the current
page. With `mode="menu"` it's a menu of actions and choices, as a context menu's is: a `menu` of `menuitem`s,
`menuitemcheckbox`es and `menuitemradio`s, with a group heading naming the `group` of the items after it, and the
keyboard of a menu (see `mode`).

Submenus open under their items by default. With `submenus="drill"` a submenu shows in place of the menu's items,
sliding in from the end, with a row at the top, named by its item's title, to go back, as on phones; a narrow menu,
e.g. a context menu on a phone, then needn't grow to show it. With `submenus="stack"` a submenu shows on a card that
grows over the menu from its item's row, headed by the item, the menu dimmed behind it, as iOS's menus open theirs.
`provideNbMenu({ submenus: 'drill' })` makes it every menu's default. A platform look of `@liquid-js/lyr-native` may
make one context menus' default, as its platform's popup menus open theirs, and may give the row its back icon; a
sidebar's or a page's menu opens submenus under their items unless the app says otherwise.
```html
<nb-menu [items]="items" submenus="drill" />
```

With `orientation="horizontal"` the top-level items are in a row, e.g. in the layout header, and their children
open in a dropdown below them. One dropdown is open at a time, and it closes when an item in it is picked, on
Escape, and when focus or a click goes elsewhere. Deeper levels expand inside the dropdown. In the layout header,
the top-level items take `menu-header-item-padding`, which makes them as tall as the header's medium buttons.

### Example: Horizontal

`menu/menu-horizontal.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { Router } from '@angular/router'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbMenuComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-horizontal',
    templateUrl: './menu-horizontal.component.html',
    styleUrls: ['./menu-horizontal.component.scss'],
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbMenuComponent]
})
export class MenuHorizontalComponent {
    // The items link to sections of this page, wherever it's shown.
    protected readonly link = inject(Router).url.split(/[?#]/)[0]

    readonly items: NbMenuItem[] = [
        { title: 'Overview', link: this.link, fragment: 'overview' },
        {
            title: 'Products',
            children: [
                { title: 'Phones', link: this.link, fragment: 'phones' },
                { title: 'Laptops', link: this.link, fragment: 'laptops' },
                {
                    title: 'Accessories',
                    children: [
                        { title: 'Chargers', link: this.link, fragment: 'chargers' },
                        { title: 'Cases', link: this.link, fragment: 'cases' }
                    ]
                }
            ]
        },
        { title: 'Pricing', link: this.link, fragment: 'pricing' },
        {
            title: 'Support',
            children: [
                { title: 'Documentation', link: this.link, fragment: 'documentation' },
                { title: 'Contact us', link: this.link, fragment: 'contact' }
            ]
        }
    ]
}
```

`menu/menu-horizontal.component.html`:

```html
<nb-card>
    <nb-card-header>
        <nb-menu orientation="horizontal"
            tag="horizontal"
            [items]="items" />
    </nb-card-header>
    <nb-card-body>
        The menu's dropdowns open over the page content.
    </nb-card-body>
</nb-card>
```

`menu/menu-horizontal.component.scss`:

```scss
nb-card-header {
    padding-block: 0;
}

// Room for the dropdowns in the example.
nb-card-body {
    min-height: 16rem;
}
```

### Inputs

- `autoCollapse`: `boolean` — Closes the other submenus when one opens, and when an item is selected.
- `highlightParents`: `boolean` — Shows the parents of the selected item as selected too (`true` by default). With `false` only the item shows as selected, and a parent while its closed submenu hides the item.
- `items`: `NbMenuItem[]` — The items. The menu changes them in place: it sets `parent`, `selected` and `expanded`. A new array, e.g. from a `computed()`, keeps the rendered items and open submenus of those with the same place, title and link, unless an item sets `expanded` itself.
- `mode`: `NbMenuMode` — What the menu is to assistive tech and the keyboard: `navigation` (default), links to the app's pages, e.g. a sidebar's, the selected one the current page (`aria-current`); or `menu`, a menu of actions and choices, e.g. a context menu's, which takes this: a `menu` of `menuitem`s, `menuitemcheckbox`es and `menuitemradio`s, the arrow keys, Home, End and typed letters moving between them and passing over disabled ones, Enter and Space choosing one, the arrow towards the end opening a submenu and the one towards the start closing it, Escape closing one level and Tab closing the context menu.
- `orientation`: `NbMenuOrientation` — Shows the top-level items in a column, or in a row with their children in dropdowns.
- `submenus`: `NbMenuSubmenus | undefined` — How submenus show: `inline` (default), their items opening under their item; `drill`, their items in place of the menu's, sliding in, with a row at the top, named by their item's title, to go back; `stack`, their items on a card that grows over the menu from their item's row, headed by the item with its chevron turned down, the menu dimmed behind it, where a click goes back, as iOS's menus open theirs; or `flyout`, on a card of their own beside the menu, at their item's row, past the menu's end or, where there's no room there, its start, as a desktop's cascading menus open theirs. Unset, it's `provideNbMenu`'s `submenus`, or in a context menu a platform look's. A horizontal menu's dropdowns open under their items whatever it is.
- `tag`: `string` — Names the menu, so `NbMenuService` can address it and tell its events apart when there are several menus.

### Properties

- `drills`: `Signal<boolean>`
- `flyout`: `Signal<boolean>`
- `submenus`: `WritableSignal<NbMenuSubmenus>` — How submenus show: the `submenus` input, or the defaults'.

### Methods

- `drillBack(): void` — Goes back from the submenu the menu is drilled into, its item no longer `expanded`, and focuses its item.
- `drillInto(item: NbMenuItem): void` — Shows an item's submenu in place of the menu's items, sliding in, and focuses its first item. The item is `expanded` meanwhile, and `NbMenuService.onSubmenuToggle()` tells of it, as of a submenu opening under its item.
- `isRoving(item: NbMenuItem): boolean`
- `ngAfterViewInit(): void`
- `ngOnChanges(changes: SimpleChanges): void`
- `ngOnInit(): void`
- `onAddItem(data: {tag: string, items: NbMenuItem[]}): void`
- `onDocumentClick(event: MouseEvent): void`
- `onEscape(event: Event): void`
- `onFocusIn(event: FocusEvent): void`
- `onFocusOut(event: FocusEvent): void`
- `onHoverItem(item: NbMenuItem): void`
- `onItemClick(item: NbMenuItem): void`
- `onKeydown(event: KeyboardEvent): void`
- `onPointerOver(event: PointerEvent): void`
- `onSelectItem(item: NbMenuItem): void`
- `onStackClick(event: MouseEvent): void`
- `onToggleSubMenu(item: NbMenuItem): void`
- `placeFlyout(row: HTMLElement, submenu: HTMLElement): void`
- `registerItem(element: Element, item: NbMenuItemComponent): void`

### Theme variables

- `menu-background-color`: `rgba(0, 0, 0, 0)`
- `menu-text-color`: `#222b45`, following `text-basic-color`
- `menu-text-font-family`: `Inter, sans-serif`, following `text-subtitle-2-font-family`
- `menu-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `menu-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `menu-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `menu-group-text-color`: `#8f9bb3`, following `text-hint-color`
- `menu-back-text-align`: `start`
- `menu-back-text-font-weight`: `600`, following `menu-text-font-weight`
- `menu-item-border-radius`: `0`
- `menu-item-padding`: `0.75rem 1rem`
- `menu-header-item-padding`: `0.5rem 1rem`
- `menu-item-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `menu-item-hover-cursor`: `pointer`
- `menu-item-focus-background-color`: `#edf1f7`, following `background-basic-color-3`
- `menu-item-outline-width`: `0.375rem`, following `outline-width`
- `menu-item-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `menu-item-hover-text-color`: `#5c89e4`, following `text-primary-hover-color`
- `menu-item-icon-hover-color`: `#5c89e4`, following `menu-item-hover-text-color`
- `menu-item-selected-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-100`
- `menu-item-selected-text-color`: `#3469d1`, following `text-primary-color`
- `menu-item-icon-selected-color`: `#3469d1`, following `menu-item-selected-text-color`
- `menu-item-selected-indicator-width`: `0.25rem`
- `menu-item-selected-indicator-color`: `#3469d1`, following `menu-item-selected-text-color`
- `menu-item-icon-color`: `#8f9bb3`, following `text-hint-color`
- `menu-item-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `menu-item-icon-disabled-color`: `rgba(143, 155, 179, 0.48)`, following `menu-item-disabled-text-color`
- `menu-item-icon-end-margin`: `0.5rem`
- `menu-item-icon-width`: `1.25rem`
- `menu-item-divider-color`: `#edf1f7`, following `divider-color`
- `menu-item-divider-style`: `solid`, following `divider-style`
- `menu-item-divider-width`: `1px`, following `divider-width`
- `menu-item-checkmark-color`: `#3469d1`, following `menu-item-selected-text-color`
- `menu-item-shortcut-text-color`: `#8f9bb3`, following `text-hint-color`
- `menu-item-shortcut-text-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `menu-item-shortcut-text-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `menu-item-shortcut-text-font-style`: `normal`
- `menu-item-shortcut-start-margin`: `1.5rem`
- `menu-item-basic-text-color`: `#222b45`, following `text-basic-color`
- `menu-item-primary-text-color`: `#3469d1`, following `text-primary-color`
- `menu-item-success-text-color`: `#03ce86`, following `text-success-color`
- `menu-item-info-text-color`: `#0095ff`, following `text-info-color`
- `menu-item-warning-text-color`: `#ffaa00`, following `text-warning-color`
- `menu-item-danger-text-color`: `#ff3d71`, following `text-danger-color`
- `menu-item-control-text-color`: `#ffffff`, following `text-control-color`
- `menu-divider-color`: `#edf1f7`, following `menu-item-divider-color`
- `menu-divider-style`: `solid`, following `menu-item-divider-style`
- `menu-divider-width`: `1px`, following `divider-width`
- `menu-divider-margin`: `0.25rem 0`
- `menu-submenu-background-color`: `rgba(0, 0, 0, 0)`, following `menu-background-color`
- `menu-submenu-text-color`: `#222b45`, following `text-basic-color`
- `menu-submenu-margin`: `0`
- `menu-submenu-start-padding`: `1.25rem`
- `menu-submenu-item-border-color`: `rgba(0, 0, 0, 0)`, following `menu-submenu-background-color`
- `menu-submenu-item-border-style`: `solid`
- `menu-submenu-item-border-width`: `0`
- `menu-submenu-item-border-radius`: `0`, following `menu-item-border-radius`
- `menu-submenu-item-padding`: `0.75rem 1rem`, following `menu-item-padding`
- `menu-submenu-item-hover-background-color`: `#f7f9fc`, following `menu-item-hover-background-color`
- `menu-submenu-item-focus-background-color`: `#edf1f7`, following `menu-item-focus-background-color`
- `menu-submenu-item-hover-border-color`: `rgba(0, 0, 0, 0)`, following `menu-submenu-item-border-color`
- `menu-submenu-item-hover-text-color`: `#5c89e4`, following `menu-item-hover-text-color`
- `menu-submenu-item-icon-hover-color`: `#5c89e4`, following `menu-item-icon-hover-color`
- `menu-submenu-item-selected-background-color`: `rgba(52, 105, 209, 0.08)`, following `menu-item-selected-background-color`
- `menu-submenu-item-selected-border-color`: `#3469d1`, following `color-primary-default`
- `menu-submenu-item-selected-text-color`: `#3469d1`, following `menu-item-selected-text-color`
- `menu-submenu-item-icon-selected-color`: `#3469d1`, following `menu-item-icon-selected-color`
- `menu-submenu-item-selected-hover-background-color`: `rgba(52, 105, 209, 0.08)`, following `menu-submenu-item-selected-background-color`
- `menu-submenu-item-selected-hover-border-color`: `#5c89e4`, following `color-primary-hover`
- `menu-submenu-item-selected-hover-text-color`: `#3469d1`, following `menu-submenu-item-selected-text-color`
- `menu-submenu-item-icon-selected-hover-color`: `#3469d1`, following `menu-submenu-item-icon-selected-color`
- `menu-dropdown-background-color`: `#ffffff`, following `option-list-background-color`
- `menu-dropdown-border-style`: `solid`, following `option-list-border-style`
- `menu-dropdown-border-width`: `0.0625rem`, following `option-list-border-width`
- `menu-dropdown-border-color`: `#e4e9f2`, following `option-list-border-color`
- `menu-dropdown-border-radius`: `0.25rem`, following `option-list-border-radius`
- `menu-dropdown-shadow`: `none`, following `option-list-shadow`
- `menu-dropdown-min-width`: `12rem`
- `menu-dropdown-padding`: `0.25rem`

## NbMenuItem

An item of an `nb-menu`: a router `link`, a plain `url`, an action without either, a `group` heading, or a parent
of `children`. The menu sets `parent`, `selected` and `expanded` on it.

### Example: Menu Link Parameters

`menu/menu-link-params.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-link-params',
    templateUrl: './menu-link-params.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuLinkParamsComponent {

    items: NbMenuItem[] = [
        {
            title: 'Menu link with parameters',
            expanded: true,
            children: [
                {
                    title: 'Router link',
                    link: '' // goes into angular `routerLink`
                },
                {
                    title: 'URL in href',
                    url: '/example/menu/menu-link-params.component#some-location' // goes directly into `href` attribute
                },
                {
                    title: 'Matches the path prefix',
                    link: '/example/menu/menu-link-params.component',
                    queryParams: { someUrlParam: 'true' },
                    pathMatch: 'prefix'
                },
                {
                    title: 'Opens in a new window',
                    url: 'https://github.com/Liquid-JS/lyra',
                    target: '_blank'
                },
                {
                    title: 'With an icon',
                    link: '/example/menu/menu-link-params.component',
                    icon: 'search-outline'
                },
                {
                    title: 'Hidden menu item',
                    link: '',
                    hidden: true
                }
            ]
        }
    ]
}
```

`menu/menu-link-params.component.html`:

```html
<nb-card>
    <nb-menu [items]="items" />
</nb-card>
```

### Properties

- `ariaRole`: `string` — ARIA role of the link; an item with neither `link` nor `url` is a `button` by default, or a `checkbox` when it has `checked`. `radio` makes such a choice one of a set.
- `badge`: `NbMenuBadgeConfig` — A badge shown after the title.
- `checked`: `boolean` — Makes an item without `link`, `url` or children a choice, which shows a check mark at its start while it's `true`; the other items of its level keep the mark's space, so the titles line up. A click turns a `checkbox` on or off; with `ariaRole: 'radio'` it checks the item and unchecks the radios beside it, up to a divider or a group heading, e.g. a sort order; its mark has the `radio` class, for a look that draws a dot. The menu changes `checked` in place, before the click event.
- `children`: `Array<NbMenuItem<D>>` — The items of the submenu.
- `collapsible`: `boolean` — Whether the submenu opens and closes (`true` by default). With `false` the children always show and the item has no toggle, e.g. the sections of the page it links to. A horizontal menu's dropdowns still open and close.
- `data`: `D` — The app's own data of the item.
- `disabled`: `boolean` — Shows the item dimmed, as one that can't be used now: it isn't followed, checked or opened, sends no click or select events, and the keyboard passes over it.
- `divider`: `boolean` — A line between groups of items rather than an item: its other fields don't apply, so `NbMenuItem.divider()` makes one without a title.
- `expanded`: `boolean` — Whether the submenu is open; the menu updates it as the user opens and closes submenus.
- `group`: `boolean` — A heading rather than a link: shown as plain text.
- `hidden`: `boolean` — Leaves the item out of the menu; a parent whose children are all hidden shows as a plain item.
- `home`: `boolean` — The item `NbMenuService.navigateHome()` goes to.
- `icon`: `string | NbIconConfig` — Icon name, or an icon config.
- `keys`: `NbKeys` — The item's keyboard shortcut (`NbKeys`), e.g. `Mod+N` or `{ action: 'redo' }`: it shows at the item's end as the platform writes it (`⇧⌘Z`, `Ctrl+Y`) where shortcuts show (`NbComponentDefaults.keys.show`), assistive tech reads it as `aria-keyshortcuts`, and pressing it does what a click on the item does: in an `nb-menu`, while it's on the page, in the `nbKeysScope` it's in; in a context menu a right click opens, while its host has the focus or the menu is open; in one a click opens, in the scope its host is in, or anywhere on the page. A disabled or hidden item's doesn't work. `shortcut` and `keyShortcuts` win over what it shows and what assistive tech reads. See [Keyboard Shortcuts](https://liquid-js.github.io/lyra/components/navigation/keyboard-shortcuts.md).
- `keyShortcuts`: `string` — The item's keyboard shortcuts for assistive tech, in `aria-keyshortcuts` syntax, e.g. `Control+N Meta+N`, over `keys`'. The menu binds only `keys`. With them, `shortcut` is only shown, so it isn't read twice.
- `link`: `string` — Link for the router (`routerLink`).
- `pathMatch`: `'full' | 'prefix'` — How the URL must match `link` for the item to be selected: wholly (`full`, the default), or as a prefix ending at a path segment (`prefix`). `queryParams` and `fragment` are matched the same way.
- `queryParams`: `Params` — Query params of the `routerLink`; they also tell items with the same `link` apart when selecting from the URL.
- `selectedIcon`: `string | NbIconConfig` — The icon while the item shows as selected, e.g. a filled one for `home-outline`, drawn as named. Unset, the item's `icon` shows, in `NbComponentDefaults.selectedIconStyle` if the app or its look sets one.
- `shortcut`: `string` — The keyboard shortcut shown at the item's end, as display text, e.g. `⌘N` or `Ctrl+N`, over `keys`'. It shows wherever the item does; the menu binds only `keys`. Without `keyShortcuts` or `keys`, assistive tech reads it with the title.
- `skipLocationChange`: `boolean` — The `routerLink`'s `skipLocationChange`.
- `status`: `NbComponentOrCustomStatus` — Colours the title and the icon, e.g. `danger` for an item that deletes. Some platforms don't, e.g. macOS, so a look of their kind leaves it out.
- `target`: `string` — The link's `target`; a link that opens elsewhere (e.g. `_blank`) doesn't take the selection.
- `url`: `string` — Plain `href`, e.g. for a page outside the app.

### Methods

- `static getParents(item: NbMenuItem<D>): Array<NbMenuItem<D>>` — The item's parents, from the top down.
- `static isParent(item: NbMenuItem<D>, possibleChild: NbMenuItem<D>): boolean`

## NbMenuService

Listens to menu events and sends commands to menus. A `tag` addresses the menu with that tag; without one, a command
goes to every menu. Events carry the tag of the menu they come from.

### Example: Menu Service

`menu/menu-service.component.ts`:

```ts
import { Component, DestroyRef, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { Router, RouterOutlet } from '@angular/router'
import { NbMenuService, NbCardComponent, NbMenuComponent, NbButtonComponent } from '@liquid-js/lyr-core'
import { menuServiceItems } from './menu-service-items'

@Component({
    selector: 'nb-menu-services',
    templateUrl: './menu-service.component.html',
    styleUrls: ['./menu-service.component.scss'],
    imports: [NbCardComponent, NbMenuComponent, RouterOutlet, NbButtonComponent]
})
export class MenuServiceComponent {
    private readonly menuService = inject(NbMenuService)
    private readonly destroyRef = inject(DestroyRef)

    // Served at /menu/... in the playground and at /example/menu/... in the docs.
    menuItems = menuServiceItems(inject(Router).url.split('/menu/menu-service.component')[0])

    readonly selectedItem = signal('')

    addMenuItem() {
        this.menuService.addItems(
            [
                {
                    title: '@liquid-js/lyr-core',
                    target: '_blank',
                    icon: 'plus-outline',
                    url: 'https://github.com/Liquid-JS/lyra'
                }
            ],
            'menu'
        )
    }

    collapseAll() {
        this.menuService.collapseAll('menu')
    }

    navigateHome() {
        this.menuService.navigateHome('menu')
    }

    getSelectedItem() {
        this.menuService
            .getSelectedItem('menu')
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((menuBag) => {
                this.selectedItem.set(menuBag?.item?.title ?? 'Nothing selected')
            })
    }
}
```

`menu/menu-service.component.html`:

```html
<nb-card>
    <nb-menu tag="menu"
        [items]="menuItems" />
    <div class="control-panel">
        <router-outlet />
        <h3 class="h4">Selected item: {{ selectedItem() }}</h3>
        <button nbButton
            (click)="addMenuItem()">Add Menu Item</button>
        <button nbButton
            (click)="collapseAll()">Collapse all menu items</button>
        <button nbButton
            (click)="navigateHome()">Home</button>
        <button nbButton
            (click)="getSelectedItem()">Get Selected Item</button>
    </div>
</nb-card>
```

`menu/menu-service.component.scss`:

```scss
// The menu beside the controls where both fit, so they stay in place as its items open and close, in a card at least
// as tall as the menu with them open, which grows with the items added.
nb-card {
    min-height: 25rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    align-items: start;
}

[nbButton] {
    margin-inline-end: 1rem;
    margin-bottom: 1rem;
}

h3 {
    margin-top: 1rem;
    margin-bottom: 1rem;
}

.control-panel {
    padding: 2rem;
}
```

`menu/menu-service-items.ts`:

```ts
import { NbMenuItem } from '@liquid-js/lyr-core'

/**
 * Menu items for the menu service example. The example runs in the playground and inside the docs, where examples
 * live under `/example`, so links are built from the prefix the example is served at.
 */
export function menuServiceItems(base: string): NbMenuItem[] {
    return [
        {
            title: 'Home',
            link: `${base}/menu/menu-service.component`,
            icon: 'home-outline',
            home: true
        },
        {
            title: 'User account',
            link: `${base}/menu/menu-service.component/2`,
            icon: 'person-outline'
        },
        {
            title: 'Shop',
            icon: 'shopping-cart-outline',
            expanded: true,
            children: [
                {
                    title: 'Services',
                    link: `${base}/menu/menu-service.component/3/1`,
                    icon: 'settings-outline'
                },
                {
                    title: 'Hardware',
                    link: `${base}/menu/menu-service.component/3/2`,
                    icon: 'bulb-outline'
                },
                {
                    title: 'Software',
                    icon: 'grid-outline',
                    expanded: true,
                    children: [
                        {
                            title: 'Open Source',
                            link: `${base}/menu/menu-service.component/3/3/1`,
                            icon: 'grid-outline'
                        },
                        {
                            title: 'Commercial',
                            link: `${base}/menu/menu-service.component/3/3/2`,
                            icon: 'grid-outline',
                            queryParams: { param: 2 },
                            fragment: 'fragment'
                        }
                    ]
                }
            ]
        }
    ]
}
```

### Methods

- `addItems(items: NbMenuItem[], tag: string): void` — Adds items to the end of the menu. A command sent before the menu exists waits for it.
- `collapseAll(tag: string): void` — Closes all submenus.
- `getSelectedItem(tag: string): Observable<{tag: string, item: NbMenuItem} | undefined>` — The selected item as it is now, not followed afterwards: the observable emits `undefined` until the menu answers, then once with the item (or none).
- `navigateHome(tag: string): void` — Goes to the item marked `home`.
- `onItemClick(): Observable<NbMenuBag>`
- `onItemHover(): Observable<NbMenuBag>`
- `onItemSelect(): Observable<NbMenuBag>`
- `onSubmenuToggle(): Observable<NbMenuBag>`

This page on the web: https://liquid-js.github.io/lyra/components/navigation/menu/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
