# Alert

## NbAlertComponent

A message that stands out from the page, coloured by its status.

Basic alert example:

### Example: Showcase

`alert/alert-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbAlertComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-alert-showcase',
    templateUrl: './alert-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbAlertComponent]
})
export class AlertShowcaseComponent {
}
```

`alert/alert-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="example-last-child-no-b-margin">
        <nb-alert status="success"
            closable>You have been successfully authenticated!</nb-alert>
    </nb-card-body>
</nb-card>
```

Alert configuration:

```html
<nb-alert status="success">
  You have been successfully authenticated!
</nb-alert>
```
### Installation

Import `NbAlertComponent`, and `NbAlertTitleComponent` and `NbAlertActionsComponent` for its parts, into your
standalone component:
```ts
@Component({
  imports: [NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent],
})
export class PageComponent { }
```

### Usage

Alert could additionally have a `close` button when `closable` property is set, its icon the components' defaults'
`closeIcon`, e.g. a platform look's:
```html
<nb-alert status="success" closable (close)="onClose()">
  You have been successfully authenticated!
</nb-alert>
```

An alert can have an `icon` at its start, a title above its message, `nb-alert-title`, and actions,
`nb-alert-actions`, such as buttons. In a closable alert, the actions go on a row of their own under the message, at
the end, clear of the close button; otherwise they sit beside the text, centred on it, while they fit beside it, and
go under it, at the end, when they don't, so a long message keeps the alert's width:

```html
<nb-alert status="warning" icon="alert-triangle-outline">
  <nb-alert-title>Storage almost full</nb-alert-title>
  Free up space or upgrade your plan.
  <nb-alert-actions>
    <button nbButton size="small" status="control" (click)="manage()">Manage</button>
  </nb-alert-actions>
</nb-alert>
```

### Example: Icon and parts

`alert/alert-parts.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbAlertActionsComponent, NbAlertComponent, NbAlertTitleComponent, NbButtonComponent, NbCardBodyComponent, NbCardComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-alert-parts',
    templateUrl: './alert-parts.component.html',
    styleUrls: ['./alert-example.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent, NbButtonComponent]
})
export class AlertPartsComponent {
}
```

`alert/alert-parts.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-alert status="info"
            icon="info-outline"
            closable>
            <nb-alert-title>Sync is paused</nb-alert-title>
            Your changes stay on this device until you're back online.
            <nb-alert-actions>
                <button nbButton
                    size="small"
                    status="control">Retry</button>
            </nb-alert-actions>
        </nb-alert>
        <nb-alert status="warning"
            icon="alert-triangle-outline">
            <nb-alert-title>Storage almost full</nb-alert-title>
            Free up space or upgrade your plan.
            <nb-alert-actions>
                <button nbButton
                    size="small"
                    status="control">Manage</button>
            </nb-alert-actions>
        </nb-alert>
        <nb-alert status="success"
            outline
            icon="checkmark-circle-2-outline">
            Jane Doe accepted your invitation to the Marketing project.
            <nb-alert-actions>
                <button nbButton
                    size="small"
                    status="basic">View project</button>
            </nb-alert-actions>
        </nb-alert>
    </nb-card-body>
</nb-card>
```

The icon lines up with the first line of the text, the title's or the message's, in the theme's colour for the
status and appearance, or its own `status`'s. Without an `icon`, an alert shows its status's icon from the app's
defaults, `alert.statusIcons` in `provideNbComponentDefaults`, if they give one, as some platform looks do; `icon=""`
shows none:

```ts
provideNbComponentDefaults({
  alert: { statusIcons: { info: 'info-outline', warning: 'alert-triangle-outline', danger: 'alert-circle-outline' } },
})
```

### Banner

A banner, as GNOME's and Android's are, is an alert across the page under its header, about the whole app or the
page, e.g. that it's offline, with an action or two. Put it first in the column, and, in the app's global styles,
give the column's padding to the page under it, so the banner reaches the column's edges:

```html
<nb-layout-column>
  <nb-alert class="banner" status="warning" icon="wifi-off-outline">
    You're offline. Changes are saved on this device.
    <nb-alert-actions><button nbButton size="small" status="control">Retry</button></nb-alert-actions>
  </nb-alert>
  <div class="page">…</div>
</nb-layout-column>
```

```scss
// The column's padding goes to the page, under the banner, which runs from edge to edge, square.
nb-layout:has(nb-alert.banner) {
  --nb-layout-column-padding: 0;
}

nb-layout-column > nb-alert.banner {
  border-radius: 0;
}

nb-layout-column > .page {
  padding: var(--nb-layout-padding);
}
```

Colored alerts could be simply configured by providing a `status` property:

### Example: Alert status

`alert/alert-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbAlertComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-alert-colors',
    templateUrl: './alert-colors.component.html',
    styleUrls: ['./alert-example.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAlertComponent]
})
export class AlertColorsComponent {
}
```

`alert/alert-colors.component.html`:

```html
<nb-card>
    <nb-card-body class="example-last-child-no-b-margin">
        <nb-alert status="basic">Basic. You have been successfully authenticated!</nb-alert>
        <nb-alert status="primary">Primary. You have been successfully authenticated!</nb-alert>
        <nb-alert status="success">Success. You have been successfully authenticated!</nb-alert>
        <nb-alert status="info">Info. You have been successfully authenticated!</nb-alert>
        <nb-alert status="danger">Danger. You have been successfully authenticated!</nb-alert>
        <nb-alert status="warning">Warning. You have been successfully authenticated!</nb-alert>
        <div class="control-status-example">
            <nb-alert status="control">Control. You have been successfully authenticated!</nb-alert>
        </div>
    </nb-card-body>
</nb-card>
```

The `appearance` shows the status in other ways: `accent` with a coloured top border, for a slight highlight,
set with `appearance="accent"` or the `accent` attribute:

### Example: Alert accent

`alert/alert-accents.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbAlertComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-alert-accents',
    templateUrl: './alert-accents.component.html',
    styleUrls: ['./alert-example.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAlertComponent]
})
export class AlertAccentsComponent {
}
```

`alert/alert-accents.component.html`:

```html
<nb-card>
    <nb-card-body class="example-last-child-no-b-margin">
        <nb-alert status="basic"
            accent>Basic. You have been successfully authenticated!</nb-alert>
        <nb-alert status="primary"
            accent>Primary. You have been successfully authenticated!</nb-alert>
        <nb-alert status="success"
            accent>Success. You have been successfully authenticated!</nb-alert>
        <nb-alert status="info"
            accent>Info. You have been successfully authenticated!</nb-alert>
        <nb-alert status="warning"
            accent>Warning. You have been successfully authenticated!</nb-alert>
        <nb-alert status="danger"
            accent>Danger. You have been successfully authenticated!</nb-alert>
        <div class="control-status-example">
            <nb-alert status="control"
                accent>Control. You have been successfully authenticated!</nb-alert>
        </div>
    </nb-card-body>
</nb-card>
```

And `outline`, tinted with a border in the status' colour:

### Example: Outline Alert

`alert/alert-outline.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbAlertComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-alert-outline',
    templateUrl: './alert-outline.component.html',
    styleUrls: ['./alert-example.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAlertComponent]
})
export class AlertOutlineComponent {
}
```

`alert/alert-outline.component.html`:

```html
<nb-card>
    <nb-card-body class="example-last-child-no-b-margin">
        <nb-alert status="basic"
            outline>Basic. You have been successfully authenticated!</nb-alert>
        <nb-alert status="primary"
            outline>Primary. You have been successfully authenticated!</nb-alert>
        <nb-alert status="success"
            outline>Success. You have been successfully authenticated!</nb-alert>
        <nb-alert status="info"
            outline>Info. You have been successfully authenticated!</nb-alert>
        <nb-alert status="danger"
            outline>Danger. You have been successfully authenticated!</nb-alert>
        <nb-alert status="warning"
            outline>Warning. You have been successfully authenticated!</nb-alert>
        <div class="control-status-example">
            <nb-alert status="control"
                outline>Control. You have been successfully authenticated!</nb-alert>
        </div>
    </nb-card-body>
</nb-card>
```

### Inputs

- `accent`: `boolean` — Sets the `accent` appearance, a top border in the status' colour, over `appearance` and `filled`.
- `appearance`: `NbAlertAppearance | undefined` — How the alert shows its status: `filled`, `outline` or `accent`. Unset, it follows the app's default, or `filled`.
- `closable`: `boolean` — Shows a close button, which emits `close`.
- `filled`: `boolean` — Sets the `filled` appearance, over `appearance`.
- `icon`: `string | NbIconConfig | undefined` — An icon at the start, by name or config, e.g. the status's, lined up with the first line of the text: the title's, or the message's. Unset, the status's icon from the app's defaults (`alert.statusIcons`, e.g. a platform look's), or none; `''` for none.
- `outline`: `boolean` — Sets the `outline` appearance, tinted with a border in the status' colour, over `appearance` and the other boolean appearances.
- `size`: `'' | NbComponentSize` — A fixed height: `tiny`, `small`, `medium`, `large` or `giant`. Unset by default, so the alert is as tall as its content.
- `status`: `NbComponentOrCustomStatus` — Alert status: `basic` (default), `primary`, `success`, `info`, `warning`, `danger`, `control` or a custom one.

### Outputs

- `close`: `void` — Emits when the close button is clicked. The alert stays until the app removes it.

### Properties

- `appearance`: `WritableSignal<NbAlertAppearance>` — The appearance in use: the input's, the app's default, or 'filled'.
- `hasIcon`: `Signal<boolean>` — Whether the alert shows an icon: unless it has none, or its icon is `''` or a config without a name.
- `icon`: `WritableSignal<string | NbIconConfig | undefined>` — The icon in use: the input's, or the status's from the app's defaults.

### Methods

- `onClose(): void` — The close button's click handler; emits `close`.

### Theme variables

- `alert-border-radius`: `0.25rem`, following `border-radius`
- `alert-bottom-margin`: `0`
- `alert-padding`: `1rem 1.125rem`
- `alert-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `alert-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `alert-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `alert-shadow`: `none`
- `alert-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `alert-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `alert-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `alert-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `alert-closable-start-padding`: `3rem`
- `alert-icon-size`: `1.25rem`
- `alert-icon-gap`: `0.75rem`
- `alert-actions-gap`: `0.75rem`
- `alert-title-text-font-family`: `Inter, sans-serif`, following `alert-text-font-family`
- `alert-title-text-font-size`: `0.9375rem`, following `alert-text-font-size`
- `alert-title-text-font-weight`: `800`
- `alert-title-text-line-height`: `1.5rem`, following `alert-text-line-height`
- `alert-tiny-height`: `4.5rem`
- `alert-small-height`: `5.75rem`
- `alert-medium-height`: `7rem`
- `alert-large-height`: `8.25rem`
- `alert-giant-height`: `9.5rem`
- `alert-basic-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `alert-basic-text-color`: `#222b45`, following `text-basic-color`
- `alert-basic-icon-color`: `#222b45`, following `alert-basic-text-color`
- `alert-primary-background-color`: `#3469d1`, following `color-primary-default`
- `alert-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `alert-primary-icon-color`: `#ffffff`, following `alert-primary-text-color`
- `alert-success-background-color`: `#03ce86`, following `color-success-default`
- `alert-success-text-color`: `#ffffff`, following `text-control-success-color`
- `alert-success-icon-color`: `#ffffff`, following `alert-success-text-color`
- `alert-info-background-color`: `#0095ff`, following `color-info-default`
- `alert-info-text-color`: `#ffffff`, following `text-control-info-color`
- `alert-info-icon-color`: `#ffffff`, following `alert-info-text-color`
- `alert-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `alert-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `alert-warning-icon-color`: `#ffffff`, following `alert-warning-text-color`
- `alert-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `alert-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `alert-danger-icon-color`: `#ffffff`, following `alert-danger-text-color`
- `alert-control-background-color`: `#ffffff`, following `color-control-default`
- `alert-control-text-color`: `#222b45`, following `color-basic-800`
- `alert-control-icon-color`: `#222b45`, following `alert-control-text-color`
- `alert-accent-basic-color`: `#edf1f7`, following `border-basic-color-3`
- `alert-accent-primary-color`: `#3469d1`, following `color-primary-default`
- `alert-accent-info-color`: `#0095ff`, following `color-info-default`
- `alert-accent-success-color`: `#03ce86`, following `color-success-default`
- `alert-accent-warning-color`: `#ffaa00`, following `color-warning-default`
- `alert-accent-danger-color`: `#ff3d71`, following `color-danger-default`
- `alert-accent-control-color`: `#ffffff`, following `color-control-default`
- `alert-accent-basic-icon-color`: `#8f9bb3`, following `text-hint-color`
- `alert-accent-primary-icon-color`: `#3469d1`, following `alert-accent-primary-color`
- `alert-accent-info-icon-color`: `#0095ff`, following `alert-accent-info-color`
- `alert-accent-success-icon-color`: `#03ce86`, following `alert-accent-success-color`
- `alert-accent-warning-icon-color`: `#ffaa00`, following `alert-accent-warning-color`
- `alert-accent-danger-icon-color`: `#ff3d71`, following `alert-accent-danger-color`
- `alert-accent-control-icon-color`: `#222b45`, following `alert-basic-text-color`
- `alert-outline-width`: `1px`
- `alert-outline-basic-color`: `#c5cee0`, following `color-basic-focus-border`
- `alert-outline-primary-color`: `#1e4396`, following `color-primary-focus-border`
- `alert-outline-info-color`: `#0057c2`, following `color-info-focus-border`
- `alert-outline-success-color`: `#00997a`, following `color-success-focus-border`
- `alert-outline-warning-color`: `#b86e00`, following `color-warning-focus-border`
- `alert-outline-danger-color`: `#b81d5b`, following `color-danger-focus-border`
- `alert-outline-control-color`: `#c5cee0`, following `color-control-focus-border`
- `alert-outline-basic-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-default`
- `alert-outline-primary-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `alert-outline-info-background-color`: `rgba(0, 149, 255, 0.08)`, following `color-info-transparent-default`
- `alert-outline-success-background-color`: `rgba(3, 206, 134, 0.08)`, following `color-success-transparent-default`
- `alert-outline-warning-background-color`: `rgba(255, 170, 0, 0.08)`, following `color-warning-transparent-default`
- `alert-outline-danger-background-color`: `rgba(255, 61, 113, 0.08)`, following `color-danger-transparent-default`
- `alert-outline-control-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `alert-outline-basic-text-color`: `#222b45`, following `text-basic-color`
- `alert-outline-primary-text-color`: `#222b45`, following `text-basic-color`
- `alert-outline-info-text-color`: `#222b45`, following `text-basic-color`
- `alert-outline-success-text-color`: `#222b45`, following `text-basic-color`
- `alert-outline-warning-text-color`: `#222b45`, following `text-basic-color`
- `alert-outline-danger-text-color`: `#222b45`, following `text-basic-color`
- `alert-outline-control-text-color`: `#ffffff`, following `text-control-color`
- `alert-outline-basic-icon-color`: `#8f9bb3`, following `text-hint-color`
- `alert-outline-primary-icon-color`: `#3469d1`, following `color-primary-default`
- `alert-outline-info-icon-color`: `#0095ff`, following `color-info-default`
- `alert-outline-success-icon-color`: `#03ce86`, following `color-success-default`
- `alert-outline-warning-icon-color`: `#ffaa00`, following `color-warning-default`
- `alert-outline-danger-icon-color`: `#ff3d71`, following `color-danger-default`
- `alert-outline-control-icon-color`: `#ffffff`, following `alert-outline-control-text-color`

This page on the web: https://liquid-js.github.io/lyra/components/more/alert/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
