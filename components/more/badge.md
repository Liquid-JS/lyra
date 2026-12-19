# Badge

## NbBadgeComponent

Badge is a simple labeling component.
It can be used to add additional information to any content or highlight unread items.

Element is absolute positioned, so parent should be
[positioned element](https://developer.mozilla.org/en-US/docs/Web/CSS/position).
It means parent `position` should be set to anything except `static`, e.g. `relative`,
`absolute`, `fixed`, or `sticky`.

### Installation

Import `NbBadgeComponent` into your standalone component:
```ts
@Component({
  imports: [NbBadgeComponent],
})
export class PageComponent { }
```

### Usage

Badge with default position and status(color):

```html
<nb-badge text="badgeText"></nb-badge>
```

For example, badge can be placed into nb-card header:

### Example: Showcase

`badge/badge-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbBadgeComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-badge-showcase',
    templateUrl: './badge-showcase.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbBadgeComponent, NbCardBodyComponent]
})
export class BadgeShowcaseComponent {
}
```

`badge/badge-showcase.component.html`:

```html
<nb-card>
    <nb-card-header style="position: relative;">
        <nb-badge text="new"
            status="success"
            position="top right" />
        <nb-badge text="99+"
            status="danger"
            position="top left" />
    </nb-card-header>
    <nb-card-body>
        Card body.
    </nb-card-body>
</nb-card>
```

Badge located on the bottom right with warning status:

```html
<nb-badge text="badgeText" status="warning" position="bottom right">
</nb-badge>
```

With `position="inline"` the badge is part of the text instead, so its parent doesn't need to be positioned.
In dot mode it's centred on the text, e.g. to show a status before a label:

```html
<nb-badge dotMode status="success" position="inline" /> Paid
```

### Example: Inline

`badge/badge-inline.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbBadgeComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbComponentStatus,
    NbListComponent,
    NbListItemComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-badge-inline',
    templateUrl: './badge-inline.component.html',
    styleUrls: ['./badge-inline.component.scss'],
    imports: [NbBadgeComponent, NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent]
})
export class BadgeInlineComponent {
    readonly orders: Array<{ id: number, status: NbComponentStatus, label: string }> = [
        { id: 1042, status: 'info', label: 'Processing' },
        { id: 1041, status: 'warning', label: 'Awaiting payment' },
        { id: 1040, status: 'success', label: 'Paid' },
        { id: 1039, status: 'danger', label: 'Cancelled' }
    ]
}
```

`badge/badge-inline.component.html`:

```html
<nb-card>
    <nb-card-header>
        Orders
        <nb-badge text="3 new"
            status="primary"
            position="inline" />
    </nb-card-header>
    <nb-list>
        @for (order of orders; track order.id) {
        <nb-list-item>
            <span class="order">#{{ order.id }}</span>
            <span>
                <nb-badge dotMode
                    [status]="order.status"
                    position="inline" />
                {{ order.label }}
            </span>
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`badge/badge-inline.component.scss`:

```scss
nb-card-header nb-badge {
    margin-inline-start: 0.5rem;
}

nb-list-item {
    justify-content: space-between;
}

.order {
    font-weight: bold;
}
```

### Inputs

- `dotMode`: `boolean` — Shows the badge as a dot, without text.
- `position`: `NbBadgePosition | NbBadgeInlinePosition` — Badge position, `top end` by default (also for an empty value), the top right corner in a left to right page and the top left in a right to left one: a logical corner or side such as `bottom start`, a physical one such as `center right`, or `inline` to show it in the flow of text.
- `status`: `NbComponentOrCustomStatus | undefined` — Badge status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom one.
- `text`: `string | undefined` — Text to show; hidden in `dotMode`.

### Theme variables

- `badge-border-radius`: `0.25rem`, following `border-radius`
- `badge-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `badge-dot-mode-padding`: `0.3rem`
- `badge-text-font-size`: `0.625rem`, following `text-button-tiny-font-size`
- `badge-text-font-weight`: `700`, following `text-button-font-weight`
- `badge-text-line-height`: `0.75rem`, following `text-button-tiny-line-height`
- `badge-padding`: `0.25rem,0.4rem`
- `badge-basic-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `badge-dot-mode-border-radius`: `0.5rem`
- `badge-basic-text-color`: `#222b45`, following `text-basic-color`
- `badge-primary-background-color`: `#3469d1`, following `color-primary-default`
- `badge-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `badge-success-background-color`: `#03ce86`, following `color-success-default`
- `badge-success-text-color`: `#ffffff`, following `text-control-success-color`
- `badge-info-background-color`: `#0095ff`, following `color-info-default`
- `badge-info-text-color`: `#ffffff`, following `text-control-info-color`
- `badge-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `badge-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `badge-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `badge-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `badge-control-background-color`: `#ffffff`, following `color-control-default`
- `badge-control-text-color`: `#222b45`, following `color-basic-800`

This page on the web: https://liquid-js.github.io/lyra/components/more/badge/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
