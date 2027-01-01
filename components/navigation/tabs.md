# Tabs

## NbTabsetComponent

Tabs that each show their content when selected.

### Example: Showcase

`tabset/tabset-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-showcase',
    templateUrl: './tabset-showcase.component.html',
    styles: [`
    :host nb-tab {
      padding: 1.25rem;
    }
  `],
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetShowcaseComponent {
}
```

`tabset/tabset-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tabset>
            <nb-tab tabTitle="Users">
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Orders">
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Transactions"
                disabled>
                <p>List of <strong>transactions</strong>.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>
```

```html
<nb-tabset>
 <nb-tab tabTitle="Simple Tab #1">
   Tab content 1
 </nb-tab>
 <nb-tab tabTitle="Simple Tab #2">
   Tab content 2
 </nb-tab>
</nb-tabset>
```

### Installation

Import `NbTabsetComponent`, `NbTabComponent` into your standalone component:
```ts
@Component({
  imports: [NbTabsetComponent, NbTabComponent],
})
export class PageComponent { }
```

### Usage

A tab can carry a badge, e.g. a count (`badgeText`) or a dot (`badgeDot`):

### Example: Tab With Badge

`tabset/tabset-badge.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-badge',
    templateUrl: './tabset-badge.component.html',
    styles: [`
    :host nb-tab {
      padding: 1.25rem;
    }
  `],
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetBadgeComponent {
}
```

`tabset/tabset-badge.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tabset>
            <nb-tab tabTitle="Users"
                badgeText="99+"
                badgeStatus="danger">
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Orders"
                badgeText="12"
                badgePosition="bottom right"
                badgeStatus="warning">
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Transactions"
                badgeText="new"
                badgePosition="top right"
                badgeStatus="success">
                <p>List of <strong>transactions</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Notifications"
                badgeDot
                badgePosition="center start"
                badgeStatus="danger">
                <p>List of <strong>notifications</strong>.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>
```

With `fullWidth`, the tabs share the width of the tabset:

### Example: Full Width

`tabset/tabset-width.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-width',
    templateUrl: './tabset-width.component.html',
    styles: [`
    :host nb-tab {
      padding: 1.25rem;
    }
  `],
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetWidthComponent {
}
```

`tabset/tabset-width.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tabset fullWidth>
            <nb-tab tabTitle="Users">
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Orders">
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>
```

Tabs short of room stay on one line that scrolls sideways, keeping the selected tab in view, e.g. a phone's days of
the week: where they're cut off they fade out, and with a mouse a button at that edge scrolls on. `overflow` says
what else they do: with `more`, those that don't fit go into a menu at the row's end, the selected one staying in
the row; with `wrap`, they share the row, their titles wrapping onto more lines, centred under first lines that
line up.

### Example: Overflow

`tabset/tabset-overflow.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-overflow',
    templateUrl: './tabset-overflow.component.html',
    styles: [`
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1rem;
    }

    nb-card {
      margin: 0;
    }

    nb-tab {
      padding: 1.25rem;
    }

    .phone {
      max-width: 24rem;
    }
  `],
    imports: [NbCardComponent, NbCardHeaderComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetOverflowComponent {
    readonly sections = ['Overview', 'Activity', 'Files', 'Members', 'Integrations', 'Billing', 'Notifications', 'Security', 'Advanced settings']

    readonly places = [
        { title: 'Inbox', icon: 'email-outline' },
        { title: 'Calendar', icon: 'calendar-outline' },
        { title: 'Saved searches', icon: 'search-outline' },
        { title: 'Profile', icon: 'person-outline' }
    ]
}
```

`tabset/tabset-overflow.component.html`:

```html
<nb-card>
    <nb-card-header>Scroll</nb-card-header>
    <nb-tabset overflow="scroll">
        @for (section of sections; track section) {
        <nb-tab [tabTitle]="section">The project's <strong>{{ section.toLowerCase() }}</strong>.</nb-tab>
        }
    </nb-tabset>
</nb-card>

<nb-card>
    <nb-card-header>More</nb-card-header>
    <nb-tabset overflow="more">
        @for (section of sections; track section) {
        <nb-tab [tabTitle]="section">The project's <strong>{{ section.toLowerCase() }}</strong>.</nb-tab>
        }
    </nb-tabset>
</nb-card>

<!-- A phone's navigation: a few tabs sharing its width. -->
<nb-card class="phone">
    <nb-card-header>Wrap</nb-card-header>
    <nb-tabset overflow="wrap">
        @for (place of places; track place.title) {
        <nb-tab [tabTitle]="place.title"
            [tabIcon]="place.icon">Your <strong>{{ place.title.toLowerCase() }}</strong>.</nb-tab>
        }
    </nb-tabset>
</nb-card>
```

In a card, a tab's content is
padded by the card's `card-padding`, to line up with its header: the tabset's `tabset-content-padding` and
`tabset-content-small-padding` are the card's, unless set on the tabset itself, e.g. `--tabset-content-padding: 0`
for a table reaching the card's edges.

`tabIcon` adds an icon to a tab, with or without a title. A `responsive` tab hides its title on screens narrower
than the theme's `$tabset-tab-text-hide-breakpoint`, keeping the icon: make the window narrower, and the titles
of the last tabset go.

### Example: Icon

`tabset/tabset-icon.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbIconConfig,
    NbCardComponent,
    NbCardBodyComponent,
    NbTabsetComponent,
    NbTabComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-icon',
    templateUrl: './tabset-icon.component.html',
    styles: [`
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    :host nb-tab {
      padding: 1.25rem;
    }
  `],
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetIconComponent {
    bellIconConfig: NbIconConfig = { icon: 'bell-outline', pack: 'icons' }
}
```

`tabset/tabset-icon.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tabset>
            <nb-tab tabIcon="person-outline">
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab [tabIcon]="bellIconConfig">
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab tabIcon="email-outline">
                <p>List of <strong>transactions</strong>.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <nb-tabset fullWidth>
            <nb-tab tabIcon="person-outline">
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab tabIcon="bell-outline">
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab tabIcon="email-outline">
                <p>List of <strong>transactions</strong>.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <nb-tabset>
            <nb-tab tabTitle="Users"
                tabIcon="person-outline"
                responsive>
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Orders"
                tabIcon="bell-outline"
                responsive>
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Transactions"
                tabIcon="email-outline"
                responsive>
                <p>List of <strong>transactions</strong>.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>
```

A `disabled` tab can't be selected:

### Example: Disabled Tab

`tabset/tabset-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-disabled',
    templateUrl: './tabset-disabled.component.html',
    styles: [`
    :host nb-tab {
      padding: 1.25rem;
    }
  `],
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetDisabledComponent {
}
```

`tabset/tabset-disabled.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tabset>
            <nb-tab tabTitle="Users">
                <p>List of <strong>users</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Orders">
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab tabTitle="Disabled Tab"
                disabled />
        </nb-tabset>

    </nb-card-body>
</nb-card>
```

On a coloured surface, e.g. a header or a card in the brand's colour, `status="control"` draws the tabs light, with
their underline, hover and focus, and their content's text:

### Example: Control

`tabset/tabset-control.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-control',
    templateUrl: './tabset-control.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetControlComponent {
}
```

`tabset/tabset-control.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="control-status-example">
            <nb-tabset status="control">
                <nb-tab tabTitle="Users">
                    <p>List of <strong>users</strong>.</p>
                </nb-tab>
                <nb-tab tabTitle="Orders">
                    <p>List of <strong>orders</strong>.</p>
                </nb-tab>
                <nb-tab tabTitle="Archive"
                    disabled />
            </nb-tabset>
        </div>
    </nb-card-body>
</nb-card>
```

With `swipe`, a touch swiping the content sideways selects the next or the previous tab, as a phone's tabs often
do; what scrolls sideways in a tab, e.g. a wide table, scrolls instead.

With `slidingUnderline`, the underline slides from the tab selected before to the one selected, rather than fading
from one to the other, over the time the theme's `tabset-tab-underline-animation-duration` gives, one that suits
the distance while it's `auto`. It doesn't move with reduced motion.

### Example: Sliding Underline

`tabset/tabset-sliding-underline.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-sliding-underline',
    templateUrl: './tabset-sliding-underline.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetSlidingUnderlineComponent {
}
```

`tabset/tabset-sliding-underline.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-tabset slidingUnderline>
            <nb-tab tabTitle="Overview">
                <p>What the product is.</p>
            </nb-tab>
            <nb-tab tabTitle="Reviews">
                <p>What customers say about it.</p>
            </nb-tab>
            <nb-tab tabTitle="Shipping and returns">
                <p>How it's delivered, and sent back.</p>
            </nb-tab>
        </nb-tabset>

    </nb-card-body>
</nb-card>
```

A tab's content is created with the tabset. Content in an `nbTabContent` template is created when the tab is
first selected, and kept from then on:
```html
<nb-tabset>
  <nb-tab>
    <some-component *nbTabContent>Lazy content</some-component>
  </nb-tab>
  <nb-tab>
    <ng-template nbTabContent>
      Lazy content with template syntax
    </ng-template>
  </nb-tab>
</nb-tabset>
```

An `nbTabTitle` template takes the place of a tab's `tabTitle` text:

### Example: Tab title template

`tabset/tabset-template-title.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbTabsetComponent,
    NbTabComponent,
    NbTabTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-template-title',
    templateUrl: './tabset-template-title.component.html',
    styles: [
        `
      :host nb-tab {
        padding: 1.25rem;
      }
    `
    ],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbTabTitleDirective
    ]
})
export class TabsetTemplateTitleComponent {}
```

`tabset/tabset-template-title.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-tabset>
            <nb-tab>
                <ng-template nbTabTitle>
                    <span>Orders</span>
                </ng-template>
                <p>List of <strong>orders</strong>.</p>
            </nb-tab>
            <nb-tab>
                <span *nbTabTitle>Transactions</span>
                <p>List of <strong>transactions</strong>.</p>
            </nb-tab>
        </nb-tabset>
    </nb-card-body>
</nb-card>
```

The tabs are a tab list: Tab reaches the selected tab, the arrow keys, Home and End move between the others, and
Enter or Space selects one. With `routeParam`, the tabset selects the tab whose `route` is the param's value, and
the app navigates in `tabChange`.

### Inputs

- `fullWidth`: `boolean` — The tabs share the tabset's width.
- `overflow`: `NbTabsetOverflow` — What it does with tabs that don't fit: `scroll` sideways on one line, the default, move them into a `more` menu, or `wrap` their titles.
- `routeParam`: `string` — A route param the tabset selects the tab by: the tab whose `route` is its value.
- `slidingUnderline`: `boolean` — The underline slides from the tab selected before to the one selected, rather than fading.
- `status`: `NbTabsetStatus` — `control` draws the tabs and their content's text light, for a coloured surface, e.g. a card in the brand's colour; `basic` by default.
- `swipe`: `boolean` — Whether a touch swiping its content sideways selects the next or the previous tab, as a phone's tabs often do, by the page's direction; what scrolls sideways in a tab, e.g. a table, scrolls instead.

### Outputs

- `tabChange`: `NbTabComponent` — Emits the tab selected by the user, the route or at the start.

### Methods

- `isTabbable(tab: NbTabComponent): boolean`
- `ngAfterContentInit(): void`
- `onKeydown(event: KeyboardEvent, tab: NbTabComponent): void`
- `selectTab(selectedTab: NbTabComponent): void` — Selects a tab, unless it's disabled.

### Theme variables

- `tabset-background-color`: `rgba(0, 0, 0, 0)`
- `tabset-border-radius`: `0`
- `tabset-shadow`: `none`
- `tabset-tab-background-color`: `rgba(0, 0, 0, 0)`
- `tabset-tab-padding`: `1rem 1.5rem`
- `tabset-tab-small-padding`: `0.75rem 1rem`
- `tabset-tab-text-color`: `#8f9bb3`, following `text-hint-color`
- `tabset-tab-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `tabset-tab-text-font-size`: `0.75rem`, following `text-button-small-font-size`
- `tabset-tab-text-font-weight`: `700`, following `text-button-font-weight`
- `tabset-tab-text-line-height`: `1rem`, following `text-button-medium-line-height`
- `tabset-tab-text-transform`: `uppercase`
- `tabset-tab-underline-width`: `0.25rem`
- `tabset-tab-underline-color`: `rgba(0, 0, 0, 0)`
- `tabset-tab-underline-animation-duration`: `auto`
- `tabset-tab-underline-animation-timing-function`: `cubic-bezier(0.4, 0, 0.2, 1)`
- `tabset-tab-selected-background-color`: `rgba(0, 0, 0, 0)`
- `tabset-tab-selected-text-color`: `#3469d1`, following `text-primary-color`
- `tabset-tab-selected-underline-color`: `#3469d1`, following `text-primary-color`
- `tabset-tab-focus-background-color`: `#edf1f7`, following `background-basic-color-3`
- `tabset-tab-focus-text-color`: `#2955b1`, following `text-primary-focus-color`
- `tabset-tab-focus-underline-color`: `#2955b1`, following `text-primary-focus-color`
- `tabset-tab-outline-width`: `0.375rem`, following `outline-width`
- `tabset-tab-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `tabset-tab-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `tabset-tab-hover-text-color`: `#5c89e4`, following `text-primary-hover-color`
- `tabset-tab-hover-underline-color`: `#5c89e4`, following `text-primary-hover-color`
- `tabset-tab-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `tabset-tab-badge-dot-mode-horizontal-offset`: `0.45rem`
- `tabset-tab-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `tabset-tab-disabled-underline-color`: `rgba(0, 0, 0, 0)`
- `tabset-divider-color`: `#edf1f7`, following `divider-color`
- `tabset-divider-style`: `solid`, following `divider-style`
- `tabset-divider-width`: `1px`, following `divider-width`
- `tabset-control-tab-background-color`: `rgba(0, 0, 0, 0)`, following `tabset-tab-background-color`
- `tabset-control-tab-text-color`: `#ffffff`, following `text-control-color`
- `tabset-control-tab-underline-color`: `rgba(0, 0, 0, 0)`, following `tabset-tab-underline-color`
- `tabset-control-tab-selected-background-color`: `rgba(0, 0, 0, 0)`, following `tabset-tab-selected-background-color`
- `tabset-control-tab-selected-text-color`: `#ffffff`, following `text-control-color`
- `tabset-control-tab-selected-underline-color`: `#ffffff`, following `text-control-color`
- `tabset-control-tab-focus-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `tabset-control-tab-focus-text-color`: `#ffffff`, following `text-control-color`
- `tabset-control-tab-focus-underline-color`: `#ffffff`, following `text-control-color`
- `tabset-control-tab-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `tabset-control-tab-hover-text-color`: `#ffffff`, following `text-control-color`
- `tabset-control-tab-hover-underline-color`: `rgba(255, 255, 255, 0.48)`, following `color-basic-control-transparent-600`
- `tabset-control-tab-disabled-background-color`: `rgba(0, 0, 0, 0)`, following `tabset-tab-disabled-background-color`
- `tabset-control-tab-disabled-text-color`: `rgba(255, 255, 255, 0.48)`, following `color-basic-control-transparent-600`
- `tabset-control-tab-disabled-underline-color`: `rgba(0, 0, 0, 0)`, following `tabset-tab-disabled-underline-color`
- `tabset-control-divider-color`: `rgba(255, 255, 255, 0.24)`, following `color-basic-control-transparent-300`
- `tabset-control-content-text-color`: `#ffffff`, following `text-control-color`
- `tabset-content-background-color`: `rgba(0, 0, 0, 0)`
- `tabset-content-padding`: `1rem 1.5rem`
- `tabset-content-small-padding`: `1rem`
- `tabset-content-text-color`: `#222b45`, following `text-basic-color`
- `tabset-content-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `tabset-content-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `tabset-content-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `tabset-content-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `tabset-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `tabset-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `tabset-scrollbar-width`: `0.3125rem`, following `scrollbar-width`

## NbTabComponent

A tab of an `nb-tabset`: its title, icon and badge, and its content.

```html
<nb-tab tabTitle="Users" badgeText="99+" badgeStatus="danger">
  <p>List of <strong>users</strong>.</p>
</nb-tab>
```

### Inputs

- `active`: `boolean` — The same as `selected`, which it sets as well; deprecated, it goes in the next major version.
- `badgeDot`: `boolean` — Shows the badge as a dot, without its text; in the top right corner unless `badgePosition` says otherwise.
- `badgePosition`: `NbBadgePosition` — Where the badge sits on the tab, e.g. 'top end' or 'bottom start'. Without one, a badge's text follows the tab's title and a dot sits in the top right corner.
- `badgeStatus`: `NbComponentOrCustomStatus` — The badge's status colour; 'basic' by default.
- `badgeText`: `string` — The badge's text.
- `disabled`: `boolean` — The tab can't be selected, by a click or the keyboard, which skips it.
- `lazyLoad`: `boolean` — Renders an `nbTabContent` from the start, rather than when the tab is first selected.
- `responsive`: `boolean` — Hides the title, leaving the icon, on screens narrower than the theme's `$tabset-tab-text-hide-breakpoint` (36rem by default).
- `route`: `string` — The value of the tabset's `routeParam` that selects this tab. The tabset doesn't navigate: the app navigates in `tabChange`, e.g. to `['..', tab.route()]`. For tabs that are links, see `nb-route-tabset`.
- `selected`: `boolean` — Selected at the start. Without a selected tab, or a `routeParam`, the tabset selects its first tab.
- `tabIcon`: `string | NbIconConfig` — An icon before the title, by name or as an icon config.
- `tabId`: `string` — Set as `data-tab-id` on the tab, e.g. for tests.
- `tabTitle`: `string` — The title; an `nbTabTitle` template in the tab takes its place.

### Properties

- `init`: `WritableSignal<boolean>` — Whether the tab's `nbTabContent` is rendered: since the tab was first selected, or from the start with `lazyLoad`.
- `isActive`: `WritableSignal<boolean>` — Whether the tab is selected: the `selected` input (or `active`), until the tabset selects another tab.
- `labelId`: `string`
- `panelId`: `string`

## NbTabTitleDirective

A template for a tab's title, in place of its `tabTitle` text: `<ng-template nbTabTitle>` in an `nb-tab`.

## NbTabContentDirective

A tab's content, rendered when the tab is first opened and then kept: `<ng-template nbTabContent>` in an
`nb-tab`.

## NbRouteTabsetComponent

Tabs that are router links, with a `router-outlet` under them for the active route's content. Without the outlet,
`outlet="false"`, the tabs are navigation alone, such as a header's links to the app's pages:

```html
<nb-layout-header>
  <nb-route-tabset [tabs]="pages" outlet="false" />
</nb-layout-header>
```

```ts
tabs: NbRouteTab[] = [
  {
    title: 'Route tab #1',
    route: '/pages/description',
    icon: 'home',
    responsive: true, // hides the title on screens narrower than `$route-tabset-tab-text-hide-breakpoint`
  },
  {
    title: 'Route tab #2',
    route: '/pages/images',
  },
];
```

```html
<nb-route-tabset [tabs]="tabs" />
```

A tab is active while its link is, by `activeLinkOptions`; a tab's own `activeLinkOptions` add to the tabset's.
A `disabled` tab is shown but isn't a link, and a tab's `badgeText` or `badgeDot` shows a badge on it: in a `bar`,
over its icon's top end corner, which the `route-tabset-bar-badge-*-offset` variables move it from, as `translate`
does (percentages of the badge's size), e.g. for a platform's own placement. In the other appearances, a dot is over
the icon's corner too, as a view switcher marks a page, and a count follows the title; without an icon, both do.

A tab with a `url` rather than a `route` is a plain link, e.g. to a page outside the app beside the app's own, in
the tab row and in the menu the tabs fold into alike; `target` says where it opens:

```ts
{ title: 'Help', url: 'https://example.com/help', target: '_blank' }
```

On a phone, the same tabs can be the navigation along the bottom, `appearance="bar"`, in a fixed footer shown below
a breakpoint, while the header shows them above it:

```html
<nb-layout-header fixed>
  <nb-route-tabset *nbShownAbove="'md'" [tabs]="sections" outlet="false" showIcons="false" />
</nb-layout-header>
<nb-layout-footer fixed *nbShownBelow="'md'">
  <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
</nb-layout-footer>
```

`showIcons="false"` leaves the tabs' icons out, here the header's, so one list of tabs serves both. Tabs short of
room stay on one line that scrolls sideways, keeping the active tab in view: where they're cut off they fade out,
and with a mouse a button at that edge scrolls on. `overflow` says what else they do, as a tabset's: with `more`,
e.g. a header's links, those that don't fit go into a menu at the row's end, the active one staying in the row;
with `wrap`, they share the row, their titles wrapping onto more lines, centred under first lines that line up, as
a `bar`'s always do.

Or the header's tabs fold into a menu button below a breakpoint, `collapse="menu" below="md"`: at the header's end,
after its calls to action, with the page dimmed under the open menu, unless `backdrop="false"`; the menu opens at the
header's bottom, whatever the header's height. The menu is a
context menu: a theme styles it with the Context Menu's variables, e.g. its width `context-menu-min-width`, and its
items with the Menu's, e.g. `menu-item-padding`.

In a header in the brand's colour, or on another coloured surface, `status="control"` draws the tabs light, with
their underline, hover and focus, and the buttons beside them, e.g. the one they fold into:

```html
<nb-route-tabset [tabs]="sections" outlet="false" status="control" />
```

### Installation

Import `NbRouteTabsetComponent` into your standalone component:
```ts
@Component({
  imports: [NbRouteTabsetComponent],
})
export class PageComponent { }
```

### Example: Route Tabset

`tabset/route-tabset-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbRouteTab, NbCardComponent, NbCardBodyComponent, NbRouteTabsetComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-route-tabset-showcase',
    templateUrl: './route-tabset-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbRouteTabsetComponent]
})
export class RouteTabsetShowcaseComponent {
    tabs: NbRouteTab[] = [
        {
            title: 'Users',
            icon: 'person',
            route: './tab1'
        },
        {
            title: 'Orders',
            icon: 'paper-plane-outline',
            responsive: true,
            route: ['./tab2']
        },
        {
            title: 'Query params',
            icon: 'flash-outline',
            responsive: true,
            route: './tab3',
            queryParams: { param1: 123456, param2: 'test' }
        },
        {
            title: 'Transaction',
            icon: 'flash-outline',
            responsive: true,
            disabled: true
        },
        {
            title: 'Help',
            icon: 'external-link-outline',
            responsive: true,
            url: 'https://example.com/help',
            target: '_blank'
        }
    ]
}
```

`tabset/route-tabset-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-route-tabset [tabs]="tabs"
            fullWidth />
    </nb-card-body>
</nb-card>
```

### Inputs

- `activeLinkOptions`: `RouterLinkActive['routerLinkActiveOptions']` — The `routerLinkActiveOptions` of the tabs' links. By default a tab is active on its route's own path, whatever the page's query, fragment and matrix parameters, e.g. on `/days?day=16` for `/days`.
- `appearance`: `NbRouteTabsetAppearance` — `tabs`, the default, or `bar`: a phone's navigation along the bottom, its tabs sharing the width.
- `backdrop`: `boolean` — Whether the page dims under the menu the tabs fold into, as under a dialog: `overlay-backdrop-background-color`.
- `below`: `string` — The media breakpoint, e.g. `md`, below which the tabs `collapse`.
- `collapse`: `'menu'` — Folds the tabs into a menu button below the `below` breakpoint, e.g. in a phone's header: `menu`. The button shows a close icon while the menu is open, and the menu marks the active tab's item, by the same `activeLinkOptions`. In a layout's header, the button goes after the header's other content, e.g. its calls to action, at its end.
- `fullWidth`: `boolean` — The tabs share the tabset's width.
- `outlet`: `boolean` — Shows the active route's content in a `router-outlet` under the tabs; off, the tabs are navigation alone.
- `overflow`: `NbTabsetOverflow` — What it does with tabs that don't fit: `scroll` sideways on one line, the default, move them into a `more` menu, or `wrap` their titles. A `bar`'s tabs always wrap, sharing its width.
- `showIcons`: `boolean` — Shows the tabs' icons; off, the tabs show their titles alone, e.g. in a header whose tabs are text while the same tabs in a phone's `bar` have icons.
- `slidingUnderline`: `boolean` — The underline, or a bar's line, slides from the tab of the page before to the tab of the page, rather than fading; the theme's `route-tabset-tab-underline-animation-duration` gives its time, one that suits the distance while it's `auto`. It doesn't move with reduced motion.
- `status`: `NbTabsetStatus` — `control` draws the tabs light, for a coloured surface, e.g. a header in the brand's colour, and the buttons beside them and the one they fold into with them; `basic` by default.
- `tabs`: `NbRouteTab[]` — The tabs, each a link to its `route`, or its `url`.

### Outputs

- `tabChange`: `NbRouteTab` — Emits the tab whose link was clicked, also in the menu the tabs fold into.

### Properties

- `collapsed`: `Signal<boolean>` — Whether the tabs are folded into a menu button now.

### Methods

- `selectTab(tab: NbRouteTab): void`

### Theme variables

- `route-tabset-background-color`: `rgba(0, 0, 0, 0)`
- `route-tabset-border-radius`: `0`
- `route-tabset-shadow`: `none`
- `route-tabset-tab-background-color`: `rgba(0, 0, 0, 0)`
- `route-tabset-tab-padding`: `1rem 1.5rem`
- `route-tabset-tab-small-padding`: `0.75rem 1rem`
- `route-tabset-tab-text-color`: `#8f9bb3`, following `text-hint-color`
- `route-tabset-tab-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `route-tabset-tab-text-font-size`: `0.75rem`, following `text-button-small-font-size`
- `route-tabset-tab-text-font-weight`: `700`, following `text-button-font-weight`
- `route-tabset-tab-text-line-height`: `1rem`, following `text-button-medium-line-height`
- `route-tabset-tab-text-transform`: `uppercase`
- `route-tabset-tab-underline-width`: `0.25rem`
- `route-tabset-tab-underline-color`: `rgba(0, 0, 0, 0)`
- `route-tabset-tab-underline-animation-duration`: `auto`
- `route-tabset-tab-underline-animation-timing-function`: `cubic-bezier(0.4, 0, 0.2, 1)`
- `route-tabset-tab-selected-background-color`: `rgba(0, 0, 0, 0)`
- `route-tabset-tab-selected-text-color`: `#3469d1`, following `text-primary-color`
- `route-tabset-tab-selected-underline-color`: `#3469d1`, following `text-primary-color`
- `route-tabset-tab-focus-background-color`: `#edf1f7`, following `background-basic-color-3`
- `route-tabset-tab-focus-text-color`: `#2955b1`, following `text-primary-focus-color`
- `route-tabset-tab-focus-underline-color`: `#2955b1`, following `text-primary-focus-color`
- `route-tabset-tab-outline-width`: `0.375rem`, following `outline-width`
- `route-tabset-tab-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `route-tabset-tab-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `route-tabset-tab-hover-text-color`: `#5c89e4`, following `text-primary-hover-color`
- `route-tabset-tab-hover-underline-color`: `#5c89e4`, following `text-primary-hover-color`
- `route-tabset-tab-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `route-tabset-tab-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `route-tabset-tab-disabled-underline-color`: `rgba(0, 0, 0, 0)`
- `route-tabset-divider-color`: `#edf1f7`, following `divider-color`
- `route-tabset-divider-style`: `solid`, following `divider-style`
- `route-tabset-divider-width`: `1px`, following `divider-width`
- `route-tabset-control-tab-background-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-tab-background-color`
- `route-tabset-control-tab-text-color`: `#ffffff`, following `text-control-color`
- `route-tabset-control-tab-underline-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-tab-underline-color`
- `route-tabset-control-tab-selected-background-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-tab-selected-background-color`
- `route-tabset-control-tab-selected-text-color`: `#ffffff`, following `text-control-color`
- `route-tabset-control-tab-selected-underline-color`: `#ffffff`, following `text-control-color`
- `route-tabset-control-tab-focus-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-focus`
- `route-tabset-control-tab-focus-text-color`: `#ffffff`, following `text-control-color`
- `route-tabset-control-tab-focus-underline-color`: `#ffffff`, following `text-control-color`
- `route-tabset-control-tab-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `route-tabset-control-tab-hover-text-color`: `#ffffff`, following `text-control-color`
- `route-tabset-control-tab-hover-underline-color`: `rgba(255, 255, 255, 0.48)`, following `color-basic-control-transparent-600`
- `route-tabset-control-tab-disabled-background-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-tab-disabled-background-color`
- `route-tabset-control-tab-disabled-text-color`: `rgba(255, 255, 255, 0.48)`, following `color-basic-control-transparent-600`
- `route-tabset-control-tab-disabled-underline-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-tab-disabled-underline-color`
- `route-tabset-control-divider-color`: `rgba(255, 255, 255, 0.24)`, following `color-basic-control-transparent-300`
- `route-tabset-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `route-tabset-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `route-tabset-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `route-tabset-bar-background-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-background-color`
- `route-tabset-bar-tab-padding`: `0.5rem 0.25rem`
- `route-tabset-bar-tab-gap`: `0.25rem`
- `route-tabset-bar-tab-icon-size`: `1.5rem`
- `route-tabset-bar-tab-text-font-family`: `Inter, sans-serif`, following `text-caption-2-font-family`
- `route-tabset-bar-tab-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `route-tabset-bar-tab-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `route-tabset-bar-tab-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `route-tabset-bar-tab-text-transform`: `none`
- `route-tabset-bar-tab-selected-background-color`: `rgba(0, 0, 0, 0)`, following `route-tabset-tab-selected-background-color`
- `route-tabset-bar-badge-horizontal-offset`: `50%`
- `route-tabset-bar-badge-vertical-offset`: `-50%`
- `route-tabset-bar-badge-dot-mode-horizontal-offset`: `50%`, following `route-tabset-bar-badge-horizontal-offset`
- `route-tabset-bar-badge-dot-mode-vertical-offset`: `-50%`, following `route-tabset-bar-badge-vertical-offset`

## NbRouteTab

A tab of an `nb-route-tabset`: a router link, with the `routerLink` options it passes on, and its look. A tab is
active while its route is the page's, by `activeLinkOptions`. A tab with a `url` is a plain link instead, e.g. to
the app's repository beside its pages.

### Properties

- `activeLinkOptions`: `RouterLinkActive['routerLinkActiveOptions']` — When the tab is active, over the tabset's `activeLinkOptions`: e.g. `{ paths: 'subset' }` keeps a section's tab active on the routes under it, such as `/problems/12` for `/problems`.
- `badgeDot`: `boolean` — Shows the badge as a dot, without its text: over the icon, if the tab shows one.
- `badgeStatus`: `NbComponentOrCustomStatus` — The badge's status colour; `basic` by default.
- `badgeText`: `string` — A badge's text, e.g. a count, after the title, or over the icon in a `bar`.
- `disabled`: `boolean` — Shows the tab without making it a link; in the `more` menu, or the menu the tabs fold into, it's a disabled item.
- `icon`: `string | NbIconConfig` — An icon before the title, or over it in a `bar`: its name in the default pack, or an `NbIconConfig`.
- `responsive`: `boolean` — Hides the title on a screen up to 576 px wide, `$route-tabset-tab-text-hide-breakpoint`, e.g. to leave its icon.
- `route`: `RouterLink['routerLink']` — The route, as `routerLink` takes it.
- `selectedIcon`: `string | NbIconConfig` — The icon while the tab is selected, e.g. a filled one for `home-outline`, drawn as named. Unset, the tab's `icon` shows, in `NbComponentDefaults.selectedIconStyle` if the app or its look sets one.
- `target`: `string` — The `url` link's `target`, e.g. `_blank` to open it in a new browser tab.
- `title`: `string` — The tab's title; without one, its icon alone, which then needs a name in its `icon` config's `options`.
- `url`: `string` — A plain `href` in place of `route`, e.g. a page outside the app. The tab opens it as any link does, in the tab row and in the menu the tabs fold into, and is never the active tab; the `routerLink` options don't apply to it.

This page on the web: https://liquid-js.github.io/lyra/components/navigation/tabs/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
