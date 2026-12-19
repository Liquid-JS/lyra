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

The parents of the selected item show as selected too. With `highlightParents` set to `false`, only the item does,
and a parent while its closed submenu hides the item. An item with `collapsible: false` always shows its children,
without a toggle, e.g. the sections of the page it links to:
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
- `items`: `NbMenuItem[]` — The items. The menu changes them in place: it sets `parent`, `selected` and `expanded`.
- `orientation`: `NbMenuOrientation` — Shows the top-level items in a column, or in a row with their children in dropdowns.
- `tag`: `string` — Names the menu, so `NbMenuService` can address it and tell its events apart when there are several menus.

### Methods

- `ngAfterViewInit(): void`
- `ngOnChanges(changes: SimpleChanges): void`
- `ngOnInit(): void`
- `onAddItem(data: {tag: string, items: NbMenuItem[]}): void`
- `onDocumentClick(event: MouseEvent): void`
- `onEscape(event: Event): void`
- `onFocusOut(event: FocusEvent): void`
- `onHoverItem(item: NbMenuItem): void`
- `onItemClick(item: NbMenuItem): void`
- `onSelectItem(item: NbMenuItem): void`
- `onToggleSubMenu(item: NbMenuItem): void`

### Theme variables

- `menu-background-color`: `rgba(0, 0, 0, 0)`
- `menu-text-color`: `#222b45`, following `text-basic-color`
- `menu-text-font-family`: `Inter, sans-serif`, following `text-subtitle-2-font-family`
- `menu-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `menu-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `menu-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `menu-group-text-color`: `#8f9bb3`, following `text-hint-color`
- `menu-item-border-radius`: `0`
- `menu-item-padding`: `0.75rem,1rem`
- `menu-header-item-padding`: `0.5rem,1rem`
- `menu-item-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `menu-item-hover-cursor`: `pointer`
- `menu-item-focus-background-color`: `#edf1f7`, following `background-basic-color-3`
- `menu-item-outline-width`: `0.375rem`, following `outline-width`
- `menu-item-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `menu-item-hover-text-color`: `#5c89e4`, following `text-primary-hover-color`
- `menu-item-icon-hover-color`: `#5c89e4`, following `menu-item-hover-text-color`
- `menu-item-active-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-100`
- `menu-item-active-text-color`: `#3469d1`, following `text-primary-color`
- `menu-item-icon-active-color`: `#3469d1`, following `menu-item-active-text-color`
- `menu-item-active-indicator-width`: `0.25rem`
- `menu-item-active-indicator-color`: `#3469d1`, following `menu-item-active-text-color`
- `menu-item-icon-color`: `#8f9bb3`, following `text-hint-color`
- `menu-item-icon-end-margin`: `0.5rem`
- `menu-item-icon-width`: `1.25rem`
- `menu-item-divider-color`: `#edf1f7`, following `divider-color`
- `menu-item-divider-style`: `solid`, following `divider-style`
- `menu-item-divider-width`: `1px`, following `divider-width`
- `menu-submenu-background-color`: `rgba(0, 0, 0, 0)`, following `menu-background-color`
- `menu-submenu-text-color`: `#222b45`, following `text-basic-color`
- `menu-submenu-margin`: `0`
- `menu-submenu-start-padding`: `1.25rem`
- `menu-submenu-item-border-color`: `rgba(0, 0, 0, 0)`, following `menu-submenu-background-color`
- `menu-submenu-item-border-style`: `solid`
- `menu-submenu-item-border-width`: `0`
- `menu-submenu-item-border-radius`: `0`, following `menu-item-border-radius`
- `menu-submenu-item-padding`: `0.75rem,1rem`, following `menu-item-padding`
- `menu-submenu-item-hover-background-color`: `#f7f9fc`, following `menu-item-hover-background-color`
- `menu-submenu-item-focus-background-color`: `#edf1f7`, following `menu-item-focus-background-color`
- `menu-submenu-item-hover-border-color`: `rgba(0, 0, 0, 0)`, following `menu-submenu-item-border-color`
- `menu-submenu-item-hover-text-color`: `#5c89e4`, following `menu-item-hover-text-color`
- `menu-submenu-item-icon-hover-color`: `#5c89e4`, following `menu-item-icon-hover-color`
- `menu-submenu-item-active-background-color`: `rgba(52, 105, 209, 0.08)`, following `menu-item-active-background-color`
- `menu-submenu-item-active-border-color`: `#3469d1`, following `color-primary-default`
- `menu-submenu-item-active-text-color`: `#3469d1`, following `menu-item-active-text-color`
- `menu-submenu-item-icon-active-color`: `#3469d1`, following `menu-item-icon-active-color`
- `menu-submenu-item-active-hover-background-color`: `#f7f9fc`, following `menu-submenu-item-hover-background-color`
- `menu-submenu-item-active-hover-border-color`: `#5c89e4`, following `color-primary-hover`
- `menu-submenu-item-active-hover-text-color`: `#5c89e4`, following `menu-submenu-item-hover-text-color`
- `menu-submenu-item-icon-active-hover-color`: `#5c89e4`, following `menu-submenu-item-icon-hover-color`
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

- `ariaRole`: `string` — ARIA role of the link; an item with neither `link` nor `url` is a `button` by default.
- `badge`: `NbMenuBadgeConfig` — A badge shown after the title.
- `children`: `Array<NbMenuItem<D>>` — The items of the submenu.
- `collapsible`: `boolean` — Whether the submenu opens and closes (`true` by default). With `false` the children always show and the item has no toggle, e.g. the sections of the page it links to. A horizontal menu's dropdowns still open and close.
- `data`: `D` — The app's own data of the item.
- `expanded`: `boolean` — Whether the submenu is open; the menu updates it as the user opens and closes submenus.
- `group`: `boolean` — A heading rather than a link: shown as plain text.
- `hidden`: `boolean` — Leaves the item out of the menu; a parent whose children are all hidden shows as a plain item.
- `home`: `boolean` — The item `NbMenuService.navigateHome()` goes to.
- `icon`: `string | NbIconConfig` — Icon name, or an icon config.
- `link`: `string` — Link for the router (`routerLink`).
- `pathMatch`: `'full' | 'prefix'` — How the URL must match `link` for the item to be selected: wholly (`full`, the default), or as a prefix ending at a path segment (`prefix`). `queryParams` and `fragment` are matched the same way.
- `queryParams`: `Params` — Query params of the `routerLink`; they also tell items with the same `link` apart when selecting from the URL.
- `skipLocationChange`: `boolean` — The `routerLink`'s `skipLocationChange`.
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
