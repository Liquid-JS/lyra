# List

## NbListComponent

A list of `nb-list-item`s, each holding any content, with dividers between them.

### Example: Simple list

`list/simple-list-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent } from '@liquid-js/lyr-core'
import { fruits } from './fruits-list'

@Component({
    selector: 'nb-simple-list-showcase',
    templateUrl: './simple-list-showcase.component.html',
    styleUrls: ['./simple-list-showcase.component.scss'],
    imports: [NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent]
})
export class SimpleListShowcaseComponent {
    fruits = fruits
}
```

`list/simple-list-showcase.component.html`:

```html
<nb-card size="medium">
    <nb-card-header> Some fruits </nb-card-header>
    <nb-list>
        @for (fruit of fruits; track fruit) {
        <nb-list-item>
            {{ fruit }}
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`list/simple-list-showcase.component.scss`:

```scss
nb-card {
    min-width: 10rem;
    max-width: 20rem;
    margin: 0 auto 2rem;
}
```

`list/fruits-list.ts`:

```ts
export const fruits: string[] = [
    'Lemons',
    'Raspberries',
    'Strawberries',
    'Blackberries',
    'Kiwis',
    'Grapefruit',
    'Avocado',
    'Watermelon',
    'Cantaloupe',
    'Oranges',
    'Peaches'
]
```

### Installation

Import `NbListComponent`, `NbListItemComponent` into your standalone component:
```ts
@Component({
  imports: [NbListComponent, NbListItemComponent],
})
export class PageComponent { }
```

### Usage

### Example: Users list

`list/users-list-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbListComponent, NbListItemComponent, NbUserComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-users-list-showcase',
    templateUrl: './users-list-showcase.component.html',
    styleUrls: ['./simple-list-showcase.component.scss'],
    imports: [NbCardComponent, NbListComponent, NbListItemComponent, NbUserComponent]
})
export class UsersListShowcaseComponent {
    users: Array<{ name: string, title: string }> = [
        { name: 'Jane Doe', title: 'Head of design' },
        { name: 'John Smith', title: 'Head of engineering' },
        { name: 'Emma Brown', title: 'Product designer' },
        { name: 'Olivia Wilson', title: 'Finance manager' },
        { name: 'Liam Johnson', title: 'Senior engineer' }
    ]
}
```

`list/users-list-showcase.component.html`:

```html
<nb-card size="small">
    <nb-list>
        @for (user of users; track user) {
        <nb-list-item>
            <nb-user [name]="user.name"
                [title]="user.title" />
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

An item can have a title, with a description under it, between what comes before it, such as an icon or an
avatar, and its actions at the end:

```html
<nb-list-item>
  <nb-icon icon="file-text-outline" />
  <nb-list-item-title>
    Invoice 1042
    <nb-list-item-description>Due 1 March, $120.00</nb-list-item-description>
  </nb-list-item-title>
  <nb-list-item-actions>
    <button nbButton ghost size="small">Pay</button>
  </nb-list-item-actions>
</nb-list-item>
```

An item that leads somewhere has an `nbListItemLink`, an `<a>`, or a `<button>` for an action, usually its title: it
covers the whole item, so the item responds to hover, presses and focus as one, while its actions stay their own.
It's drawn as the title, not as a link or a button.

### Example: Item layout and links

`list/list-item-layout.component.ts`:

```ts
import { Component, computed, inject, signal } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { map } from 'rxjs'
import {
    NbCardComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbListItemDescriptionComponent,
    NbListItemActionsComponent,
    NbListItemLinkDirective,
    NbIconComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-list-item-layout',
    templateUrl: './list-item-layout.component.html',
    imports: [RouterLink, NbCardComponent, NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemDescriptionComponent, NbListItemActionsComponent, NbListItemLinkDirective, NbIconComponent, NbButtonComponent]
})
export class ListItemLayoutComponent {
    readonly invoices = [
        { id: '1042', due: '1 March', amount: '$120.00', paid: false },
        { id: '1041', due: '1 February', amount: '$120.00', paid: true },
        { id: '1040', due: '1 January', amount: '$95.50', paid: true }
    ]

    readonly invoiceId = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('invoice'))))
    readonly opened = computed(() => this.invoiceId() ?? 'none')
    readonly paying = signal('none')
}
```

`list/list-item-layout.component.html`:

```html
<nb-card>
    <nb-list>
        @for (invoice of invoices; track invoice.id) {
        <nb-list-item>
            <nb-icon icon="file-text-outline" />
            <nb-list-item-title>
                <a nbListItemLink
                    routerLink="."
                    [queryParams]="{ invoice: invoice.id }">Invoice {{ invoice.id }}</a>
                <nb-list-item-description>Due {{ invoice.due }}, {{ invoice.amount }}</nb-list-item-description>
            </nb-list-item-title>
            <nb-list-item-actions>
                @if (invoice.paid) {
                <span class="caption">Paid</span>
                } @else {
                <button nbButton
                    edge="end"
                    ghost
                    size="small"
                    status="primary"
                    type="button"
                    (click)="paying.set(invoice.id)">Pay</button>
                }
            </nb-list-item-actions>
        </nb-list-item>
        }
    </nb-list>
</nb-card>

<p class="result">Opened: {{ opened() }}. Paying: {{ paying() }}.</p>
```

The selected item, e.g. the one a list–details layout shows beside the list, as a mail app's folders or a settings
app's sections, takes the menu's selected colours, so a list matches the sidebar. An item whose `nbListItemLink` is
the current page is selected by itself, with `routerLinkActive` and `ariaCurrentWhenActive` setting its
`aria-current`; `selected` marks any other item, which then says so with `aria-current="true"`, or with
`aria-selected="true"` where its `role` takes that, e.g. `option` in a `listbox`. With `arrowKeys`, Tab reaches the
selected item until another has had the focus.

```html
<a nbListItemLink routerLink="drafts" routerLinkActive ariaCurrentWhenActive="page">Drafts</a>
```

### Example: Selected item

`list/list-selected.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router'
import { map } from 'rxjs'
import {
    NbCardComponent,
    NbIconComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemDescriptionComponent,
    NbListItemLinkDirective,
    NbListItemTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-list-selected',
    templateUrl: './list-selected.component.html',
    styleUrls: ['./list-selected.component.scss'],
    imports: [
        RouterLink,
        RouterLinkActive,
        NbCardComponent,
        NbIconComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbListItemDescriptionComponent,
        NbListItemLinkDirective
    ]
})
export class ListSelectedComponent {
    // Inbox is the folder shown without one in the address, so its link has no query parameter.
    readonly folders = [
        { id: null, title: 'Inbox', description: '12 unread', icon: 'inbox-outline' },
        { id: 'drafts', title: 'Drafts', description: '2 drafts', icon: 'edit-outline' },
        { id: 'sent', title: 'Sent', description: 'Yesterday', icon: 'paper-plane-outline' },
        { id: 'archive', title: 'Archive', description: '1,204 messages', icon: 'archive-outline' }
    ]

    readonly shown = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('folder') ?? 'inbox')))
}
```

`list/list-selected.component.html`:

```html
<nb-card>
    <nb-list>
        @for (folder of folders; track folder.title) {
        <nb-list-item>
            <nb-icon [icon]="folder.icon" />
            <nb-list-item-title>
                <a nbListItemLink
                    routerLink="."
                    routerLinkActive
                    ariaCurrentWhenActive="page"
                    [queryParams]="{ folder: folder.id }"
                    [routerLinkActiveOptions]="{ exact: true }">{{ folder.title }}</a>
                <nb-list-item-description>{{ folder.description }}</nb-list-item-description>
            </nb-list-item-title>
        </nb-list-item>
        }
    </nb-list>
</nb-card>

<p class="result">Showing: {{ shown() }}.</p>
```

`list/list-selected.component.scss`:

```scss
nb-card {
    max-width: 20rem;
}
```

A row about a person is an `nb-user` in the item, its `name` and `title` the row's texts, before its actions:

```html
<nb-list-item>
  <nb-user name="Jane Doe" title="Designer" />
  <nb-list-item-actions><nb-tag text="Paid" status="success" size="small" /></nb-list-item-actions>
</nb-list-item>
```

In a card, a list placed straight in `nb-card` lines its items up with the card's header, by
`list-card-edge-padding`, and its dividers reach the card's edges, the card's own lines above and under it. In an
`nb-card-body`, its items line up with the body's text, and so do its dividers, with a line above the first item and
under the last, as a list on its own has:

### Example: Lists in cards

`card/card-without-body.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbListComponent,
    NbListItemComponent
} from '@liquid-js/lyr-core'
import { fruits } from '../list/fruits-list'

@Component({
    selector: 'nb-card-without-body',
    templateUrl: './card-without-body.component.html',
    styles: [
        `
      nb-card {
        min-width: 18rem;
      }
    `
    ],
    host: { class: 'example-height-60 example-horizontal-spread' },
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbListComponent,
        NbListItemComponent
    ]
})
export class CardWithoutBodyComponent {
    fruits = fruits
}
```

`card/card-without-body.component.html`:

```html
<nb-card [size]="'medium'">
    <nb-card-header>List inside nb-card-body</nb-card-header>
    <nb-card-body>
        <nb-list>
            @for (fruit of fruits; track fruit) {
            <nb-list-item>
                {{ fruit }}
            </nb-list-item>
            }
        </nb-list>
    </nb-card-body>
</nb-card>
<nb-card [size]="'medium'">
    <nb-card-header>List inside nb-card</nb-card-header>
    <nb-list>
        @for (fruit of fruits; track fruit) {
        <nb-list-item>
            {{ fruit }}
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`list/fruits-list.ts`, as above.

A list that scrolls, e.g. one with a fixed height, takes the keyboard focus so it can be scrolled with the keys; a
`tabindex` set on it is left alone.

With `arrowKeys`, the list is one Tab stop, as a desktop's lists are: Tab reaches the item that last had the focus,
or the first, and the arrow keys, Home and End move between the items. An item's `nbListItemLink` takes the focus, or
the item itself; other controls in the items, such as their actions, keep their own Tab stops.

```html
<nb-list arrowKeys>
  @for (file of files; track file.id) {
    <nb-list-item><nb-list-item-title><a nbListItemLink [routerLink]="file.id">{{ file.name }}</a></nb-list-item-title></nb-list-item>
  }
</nb-list>
```

### Inputs

- `arrowKeys`: `boolean` — Makes the list one Tab stop, with the arrow keys, Home and End moving the focus between its items.
- `loading`: `boolean` — Shows a spinner as the last item, e.g. while more items load as an infinite list is scrolled to its end.
- `loadingPrevious`: `boolean` — Shows a spinner as the first item, e.g. while earlier items load as an infinite list is scrolled to its start.
- `role`: `string` — The ARIA role; `list` by default.

### Methods

- `ngAfterViewInit(): void`
- `ngOnDestroy(): void`
- `onFocusIn(event: FocusEvent): void`
- `onKeydown(event: KeyboardEvent): void`

### Theme variables

- `list-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `list-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `list-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `list-item-divider-color`: `#edf1f7`, following `divider-color`
- `list-item-divider-style`: `solid`, following `divider-style`
- `list-item-divider-width`: `1px`, following `divider-width`
- `list-item-padding`: `1rem`
- `list-item-padding-inline`: `1.1875rem`, following `control-medium-inset`
- `list-card-edge-padding`: `1.5rem`
- `list-item-text-color`: `#222b45`, following `text-basic-color`
- `list-item-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `list-item-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `list-item-font-weight`: `400`, following `text-paragraph-font-weight`
- `list-item-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `list-item-gap`: `1rem`
- `list-item-title-text-color`: `#222b45`, following `list-item-text-color`
- `list-item-title-font-family`: `Inter, sans-serif`, following `text-subtitle-2-font-family`
- `list-item-title-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `list-item-title-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `list-item-title-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `list-item-description-text-color`: `#8f9bb3`, following `text-hint-color`
- `list-item-description-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `list-item-description-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `list-item-description-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `list-item-description-line-height`: `1.125rem`, following `text-paragraph-2-line-height`
- `list-item-actions-gap`: `0.5rem`
- `list-item-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `list-item-active-background-color`: `#edf1f7`, following `background-basic-color-3`
- `list-item-selected-background-color`: `rgba(52, 105, 209, 0.08)`, following `menu-item-selected-background-color`
- `list-item-selected-text-color`: `#3469d1`, following `menu-item-selected-text-color`
- `list-item-selected-description-text-color`: `#8f9bb3`, following `list-item-description-text-color`
- `list-item-selected-hover-background-color`: `rgba(52, 105, 209, 0.08)`, following `list-item-selected-background-color`
- `list-item-selected-active-background-color`: `rgba(52, 105, 209, 0.08)`, following `list-item-selected-background-color`
- `list-item-outline-width`: `0.375rem`, following `outline-width`
- `list-item-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`

## NbListItemComponent

An item of a `nb-list`, holding any content; a direct child of the list.

### Inputs

- `role`: `string` — The ARIA role; `listitem` by default.
- `selected`: `boolean` — Marks the item as the selected one, e.g. the one a list–details layout shows. An item whose `nbListItemLink` is the current page, its `aria-current` set, as `routerLinkActive` sets it, is selected without it.

## NbListItemTitleComponent

The title of a `nb-list-item`, which takes its free space. A `nb-list-item-description` in it goes under the
title.

## NbListItemDescriptionComponent

A description under the title of a `nb-list-item`, in a `nb-list-item-title`.

## NbListItemActionsComponent

The actions of a `nb-list-item`, such as buttons, at its end.

## NbListItemLinkDirective

Makes a link or button in a `nb-list-item`, usually its title, cover the whole item: a click anywhere on the item
follows it, and the item shows its hover, active and focus states. Its actions stay clickable on their own. It looks
like the text it's in, e.g. the title, not a link or a button; a class on it gives it a look of its own. A
`<button>` without a `tabindex` gets `tabindex="0"`, so a click focuses it in Safari too, as a look whose list shows
its selection while the list has the focus needs.

```html
<nb-list-item>
  <nb-list-item-title><a nbListItemLink routerLink="/invoices/1042">Invoice 1042</a></nb-list-item-title>
</nb-list-item>
```

## NbSectionHeaderDirective

Marks a heading as the header of the section after it, whatever the section holds, e.g. a grid of cards, where a
platform look can't tell it from the markup:

```html
<h2 nbSectionHeader>May 2026</h2>
<div class="tiles">…</div>
```

Each platform look draws it as its section headers: iOS, Android and KDE as they draw a heading right before a list
or a card, GNOME as a preferences group's title, macOS bold at the body's size and Windows in BodyStrong. Lyra's own
themes leave the heading as it is.

### Example: Section headers

`list/list-section-headers.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbListComponent,
    NbListItemComponent,
    NbSectionHeaderDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-list-section-headers',
    templateUrl: './list-section-headers.component.html',
    styleUrl: './list-section-headers.component.scss',
    imports: [NbCardComponent, NbCardBodyComponent, NbListComponent, NbListItemComponent, NbSectionHeaderDirective]
})
export class ListSectionHeadersComponent {}
```

`list/list-section-headers.component.html`:

```html
<h2 class="subtitle"
    nbSectionHeader>Places</h2>
<nb-list>
    <nb-list-item>Riverside</nb-list-item>
    <nb-list-item>Old town</nb-list-item>
</nb-list>

<h2 class="subtitle"
    nbSectionHeader>May 2026</h2>
<div class="tiles">
    <nb-card>
        <nb-card-body>Riverside walk, 12 photos</nb-card-body>
    </nb-card>
    <nb-card>
        <nb-card-body>Old town walk, 8 photos</nb-card-body>
    </nb-card>
</div>
```

`list/list-section-headers.component.scss`:

```scss
:host {
    display: block;
    max-width: 30rem;
}

.tiles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
}

nb-card {
    margin: 0;
}
```

This page on the web: https://liquid-js.github.io/lyra/components/global/list/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
