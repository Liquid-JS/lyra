# Actions

## NbActionsComponent

Shows a row of actions, vertically centred, in several sizes.

### Example: Showcase

`action/action-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbIconConfig,
    NbCardComponent,
    NbCardBodyComponent,
    NbActionsComponent,
    NbActionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-showcase',
    templateUrl: './action-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionShowcaseComponent {
    disabledIconConfig: NbIconConfig = { icon: 'settings-2-outline', pack: 'icons' }
}
```

`action/action-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>

        <!-- On a phone, the icons with a title fold into a menu button. -->
        <nb-actions size="medium"
            collapse="menu"
            below="sm">
            <nb-action icon="search-outline"
                title="Search" />
            <nb-action icon="power-outline"
                title="Sign out" />
            <nb-action icon="person-outline"
                title="Profile" />
            <nb-action icon="home-outline"
                title="Home" />
            <nb-action [icon]="disabledIconConfig"
                title="Settings"
                disabled />
            <nb-action>
                Custom Action
            </nb-action>
        </nb-actions>

    </nb-card-body>
</nb-card>
```

Basic actions setup:
```html
<nb-actions size="small">
  <nb-action icon="search-outline"></nb-action>
  <nb-action icon="power-outline"></nb-action>
  <nb-action icon="person-outline"></nb-action>
</nb-actions>
```
### Installation

Import `NbActionsComponent`, `NbActionComponent` into your standalone component:
```ts
@Component({
  imports: [NbActionsComponent, NbActionComponent],
})
export class PageComponent { }
```

### Usage

Its sizes are the sizes of its icons, from 1rem for `tiny` to 4rem for `giant`, not the heights of controls, so the
app's size for controls doesn't change them:

### Example: Multiple Sizes

`action/action-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbComponentSize,
    NbCardComponent,
    NbCardBodyComponent,
    NbActionsComponent,
    NbActionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-sizes',
    templateUrl: './action-sizes.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .row {
      overflow-x: auto;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionSizesComponent {
    sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
}
```

`action/action-sizes.component.html`:

```html
@for (size of sizes; track size) {
<nb-card>
    <!-- The larger sizes scroll sideways where they don't fit. -->
    <nb-card-body class="row">
        <nb-actions [size]="size">
            <nb-action icon="search-outline"
                title="Search" />
            <nb-action icon="power-outline"
                title="Sign out" />
            <nb-action icon="person-outline"
                title="Profile" />
            <nb-action icon="home-outline"
                title="Home" />
            <nb-action>Some Action</nb-action>
        </nb-actions>
    </nb-card-body>
</nb-card>
}
```

It is also possible to specify a `badge` value:

### Example: Action Badge

`action/action-badge.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-badge',
    templateUrl: './action-badge.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionBadgeComponent {
}
```

`action/action-badge.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-actions size="medium">
            <nb-action icon="search-outline"
                badgeText="99+"
                badgeStatus="danger" />
            <nb-action icon="power-outline"
                badgeText="12"
                badgePosition="bottom right"
                badgeStatus="warning" />
            <nb-action icon="person-outline"
                badgeText="M"
                badgePosition="top right"
                badgeStatus="info" />
        </nb-actions>

    </nb-card-body>
</nb-card>
```

and we can set it to full a width of a parent component

### Example: Full Width

`action/action-width.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-width',
    templateUrl: './action-width.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionWidthComponent {
}
```

`action/action-width.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-actions size="small"
            fullWidth>
            <nb-action icon="search-outline" />
            <nb-action icon="power-outline" />
        </nb-actions>

    </nb-card-body>
</nb-card>
```

Action dot mode

### Example: Action badge in dot mode

`action/action-dot-mode.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-dot-mode',
    templateUrl: './action-dot-mode.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionDotModeComponent {
}
```

`action/action-dot-mode.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-actions size="medium">
            <nb-action icon="bell-outline"
                badgeDot
                badgePosition="top right"
                badgeStatus="danger" />
            <nb-action icon="person-outline"
                badgeDot
                badgePosition="top start"
                badgeStatus="warning" />
            <nb-action icon="email-outline"
                badgeDot
                badgePosition="top left"
                badgeStatus="danger" />
            <nb-action icon="calendar-outline"
                badgeDot
                badgePosition="top right"
                badgeStatus="info" />
        </nb-actions>
    </nb-card-body>
</nb-card>
```

Set an action's `loading` while what it started runs, e.g. a sync: a spinner takes the icon's place, as on a
loading button, and clicks do nothing. Folded into the menu, it's a disabled item meanwhile:

### Example: Loading action

`action/action-loading.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { NbActionComponent, NbActionsComponent, NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-loading',
    templateUrl: './action-loading.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionLoadingComponent {
    readonly syncing = signal(false)

    sync() {
        this.syncing.set(true)
        setTimeout(() => this.syncing.set(false), 2000)
    }
}
```

`action/action-loading.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-actions size="medium">
            <nb-action icon="refresh-outline"
                title="Sync"
                [loading]="syncing()"
                (click)="sync()" />
            <nb-action icon="bell-outline"
                title="Notifications" />
            <nb-action icon="settings-2-outline"
                title="Settings" />
        </nb-actions>
    </nb-card-body>
</nb-card>
```

On a phone, the actions that are icons with a `title` fold into a menu button below a breakpoint, as an app bar's
do; the others, e.g. a user's picture, stay:
```html
<nb-actions collapse="menu" below="md">
  <nb-action icon="search-outline" title="Search" link="/search" />
  <nb-action icon="settings-2-outline" title="Settings" (click)="openSettings()" />
  <nb-action><nb-user onlyPicture name="Jane Doe" /></nb-action>
</nb-actions>
```

### Inputs

- `below`: `string` — The media breakpoint, e.g. `md`, below which the actions `collapse`.
- `collapse`: `'menu'` — Folds the actions that are icons with a `title` into a menu button below the `below` breakpoint: `menu`.
- `fullWidth`: `boolean` — Fills the width of the container, the actions sharing it equally.
- `size`: `NbComponentSize` — Size of the icons: `tiny`, `small` (default), `medium`, `large` or `giant`.

### Properties

- `collapsed`: `Signal<boolean>` — Whether the actions are folded into a menu button now.

### Theme variables

- `actions-background-color`: `rgba(0, 0, 0, 0)`
- `actions-divider-color`: `#edf1f7`, following `divider-color`
- `actions-divider-style`: `solid`, following `divider-style`
- `actions-divider-width`: `1px`, following `divider-width`
- `actions-icon-color`: `#8f9bb3`, following `text-hint-color`
- `actions-text-color`: `#222b45`, following `text-basic-color`
- `actions-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `actions-text-font-weight`: `700`, following `text-button-font-weight`
- `actions-text-line-height`: `1rem`, following `text-button-medium-line-height`
- `actions-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `actions-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `actions-tiny-height`: `1rem`
- `actions-tiny-icon-height`: `1rem`, following `actions-tiny-height`
- `actions-tiny-padding`: `0 1.25rem`
- `actions-tiny-text-font-size`: `0.625rem`, following `text-button-tiny-font-size`
- `actions-small-height`: `1.5rem`
- `actions-small-icon-height`: `1.5rem`, following `actions-small-height`
- `actions-small-padding`: `0 1.25rem`
- `actions-small-text-font-size`: `0.75rem`, following `text-button-small-font-size`
- `actions-medium-height`: `2.25rem`
- `actions-medium-icon-height`: `2.25rem`, following `actions-medium-height`
- `actions-medium-padding`: `0 1.25rem`
- `actions-medium-text-font-size`: `0.875rem`, following `text-button-medium-font-size`
- `actions-large-height`: `3.5rem`
- `actions-large-icon-height`: `3.5rem`, following `actions-large-height`
- `actions-large-padding`: `0 1.25rem`
- `actions-large-text-font-size`: `1rem`, following `text-button-large-font-size`
- `actions-giant-height`: `4rem`
- `actions-giant-icon-height`: `4rem`, following `actions-giant-height`
- `actions-giant-padding`: `0 1.25rem`
- `actions-giant-text-font-size`: `1.125rem`, following `text-button-giant-font-size`

## NbActionComponent

An action in `nb-actions`: a link with an icon, or any content given instead of an icon.

### Inputs

- `badgeDot`: `boolean` — Shows the badge as a dot, without text.
- `badgePosition`: `NbBadgePosition` — Badge position, `top right` by default: a physical corner such as `bottom left`, or a logical one such as `top end`.
- `badgeStatus`: `NbComponentOrCustomStatus` — Badge status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom one.
- `badgeText`: `string` — Text of the badge, which shows when this or `badgeDot` is set.
- `disabled`: `boolean` — Disables the item: dimmed, skipped by Tab and `aria-disabled`.
- `href`: `string` — Plain `href` of the icon. Without `link` or `href` the icon is a link that goes nowhere.
- `icon`: `string | NbIconConfig` — Icon name or config. Without it the action shows its content instead.
- `link`: `string` — Router link of the icon; wins over `href`.
- `loading`: `boolean` — Shows a spinner in place of the icon and ignores clicks while the action it started runs, as a button's `loading` does: it keeps its size and focus, and tells assistive technology it is busy. An action without an icon ignores it.
- `title`: `string` — Title (tooltip) of the icon link.

### Properties

- `foldable`: `Signal<boolean>` — Whether it's an icon with a title, which `nb-actions` can fold into its menu.
- `folded`: `Signal<boolean>` — Whether it's in its `nb-actions`' menu now, rather than in the row.

This page on the web: https://liquid-js.github.io/lyra/components/navigation/actions/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
