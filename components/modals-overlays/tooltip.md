# Tooltip

## NbTooltipDirective

Shows a short hint, text and/or an icon, beside its host element.

### Installation

Import `NbTooltipDirective` into your standalone component:
```ts
@Component({
  imports: [NbTooltipDirective],
})
export class PageComponent { }
```

### Usage

### Example: Showcase

`tooltip/tooltip-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-showcase',
    templateUrl: './tooltip-showcase.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipShowcaseComponent {}
```

`tooltip/tooltip-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <button nbTooltip="This is a tooltip"
            nbTooltipStatus="primary"
            nbButton
            status="primary">Show Tooltip</button>
    </nb-card-body>
</nb-card>
```

`nbTooltipIcon` adds an icon before the text, or stands alone:

### Example: With Icon

`tooltip/tooltip-with-icon.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-with-icon',
    templateUrl: './tooltip-with-icon.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipWithIconComponent {}
```

`tooltip/tooltip-with-icon.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbTooltip="This is a tooltip"
            nbTooltipIcon="home-outline"
            nbButton>Show Tooltip</button>

        <button nbTooltip
            nbTooltipIcon="alert-triangle-outline"
            nbTooltipStatus="danger"
            nbButton>Show Tooltip</button>

        <button nbTooltip
            [nbTooltipIcon]="{icon: 'alert-triangle-outline', pack: 'icons'}"
            nbTooltipStatus="danger"
            nbButton>
            Show Tooltip
        </button>
    </nb-card-body>
</nb-card>
```

`nbTooltipPlacement` places it on a side of the host, as a popover's does:

### Example: Placements

`tooltip/tooltip-placements.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-placements',
    templateUrl: './tooltip-placements.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipPlacementsComponent {}
```

`tooltip/tooltip-placements.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbButton>Top</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="right"
            nbButton>Right</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="end"
            nbButton>End</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="bottom"
            nbButton>Bottom</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="left"
            nbButton>Left</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="start"
            nbButton>Start</button>
    </nb-card-body>
</nb-card>
```

A text tooltip on an element with a keyboard shortcut (`nbKeys`) ends with its keys in parentheses, as Windows and
KDE write them, where shortcuts show (`NbComponentDefaults.keys.show`): `Bold (⌘B)` on a Mac, `Bold (Ctrl+B)`
elsewhere. Assistive tech reads the description without them, as it reads the host's `aria-keyshortcuts`.
`nbTooltipKeys` names the keys of a shortcut bound elsewhere, e.g. by `bindNbKeys`; both come with `NbKeysDirective`:

```html
<button nbButton ghost size="small" aria-label="Bold" nbTooltip="Bold" nbKeys="Mod+B">
  <nb-icon icon="bold-outline" />
</button>
```

### Example: Keyboard shortcuts

`tooltip/tooltip-keys.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    bindNbKeys,
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbKeysDirective,
    NbKeysScopeDirective,
    NbTooltipDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-keys',
    templateUrl: './tooltip-keys.component.html',
    styleUrls: ['./tooltip-examples.scss', './tooltip-keys.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbIconComponent, NbTooltipDirective, NbKeysDirective],
    hostDirectives: [NbKeysScopeDirective]
})
export class TooltipKeysComponent {
    readonly last = signal('Nothing yet')

    constructor() {
        // Bound in code, in the example's scope, so the Undo button names its keys with `nbTooltipKeys`.
        bindNbKeys({ action: 'undo' }, () => this.undo())
    }

    undo() {
        this.last.set('Undo')
    }
}
```

`tooltip/tooltip-keys.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <div class="toolbar"
            role="toolbar"
            aria-label="Format">
            <button nbButton
                ghost
                size="small"
                aria-label="Bold"
                nbTooltip="Bold"
                nbKeys="Mod+B"
                (click)="last.set('Bold')">
                <nb-icon icon="bold-outline" />
            </button>
            <button nbButton
                ghost
                size="small"
                aria-label="Italic"
                nbTooltip="Italic"
                nbKeys="Mod+I"
                (click)="last.set('Italic')">
                <nb-icon icon="italic-outline" />
            </button>
            <button nbButton
                ghost
                size="small"
                aria-label="Strikethrough"
                nbTooltip="Strikethrough"
                nbKeys="Mod+Shift+X"
                (click)="last.set('Strikethrough')">
                <nb-icon icon="strikethrough-outline" />
            </button>
            <button nbButton
                ghost
                size="small"
                aria-label="Undo"
                nbTooltip="Undo"
                [nbTooltipKeys]="{ action: 'undo' }"
                (click)="undo()">
                <nb-icon icon="undo-outline" />
            </button>
        </div>
        <p aria-live="polite">Last: {{ last() }}</p>
    </nb-card-body>
</nb-card>
```

`tooltip/tooltip-keys.component.scss`:

```scss
.toolbar {
    display: flex;
    gap: 0.25rem;
}
```

A template shows richer content, such as a few lines, with a shortcut where it says, e.g. in a `kbd` with
`nbKeysLabel`. `nbTooltipContext` is the template's `$implicit` context. Keep it to text and icons: a tooltip can't
be reached with the keyboard, so it must not hold links or buttons (use a popover for those).

```html
<button nbButton [nbTooltip]="draft" [nbKeys]="{ action: 'save' }">Save</button>
<ng-template #draft>Save the draft <kbd [nbKeysLabel]="{ action: 'save' }"></kbd></ng-template>
```

### Example: Template content

`tooltip/tooltip-template.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent, NbCardBodyComponent, NbCardComponent, NbKeysDirective, NbKeysLabelDirective, NbKeysScopeDirective,
    NbTooltipDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-template',
    templateUrl: './tooltip-template.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective, NbKeysDirective, NbKeysLabelDirective,
        NbKeysScopeDirective]
})
export class TooltipTemplateComponent {
    readonly storage = { used: '3.2 GB', total: '5 GB' }
}
```

`tooltip/tooltip-template.component.html`:

```html
<nb-card nbKeysScope>
    <nb-card-body class="example-items-rows">
        <button nbButton
            [nbTooltip]="draft"
            [nbKeys]="{ action: 'save' }">Save</button>

        <button nbButton
            [nbTooltip]="usage"
            [nbTooltipContext]="storage"
            nbTooltipIcon="info-outline">Storage</button>
    </nb-card-body>
</nb-card>

<ng-template #draft>Save the draft <kbd [nbKeysLabel]="{ action: 'save' }"></kbd></ng-template>

<ng-template #usage
    let-storage>
    <strong>{{ storage.used }}</strong> of {{ storage.total }} used
</ng-template>
```

`nbTooltipArrow` set to `false` leaves out its arrow, as desktops' tooltips have none; a theme leaves it out of
every tooltip with `tooltip-arrow-size: 0`.

`nbTooltipStatus` colours it:

### Example: Colored Tooltips

`tooltip/tooltip-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-colors',
    templateUrl: './tooltip-colors.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipColorsComponent {}
```

`tooltip/tooltip-colors.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbButton
            status="basic">
            Default
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="basic"
            nbButton
            status="basic">
            Basic
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="primary"
            nbButton
            status="primary">
            Primary
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="success"
            nbButton
            status="success">
            Success
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="danger"
            nbButton
            status="danger">
            Danger
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="info"
            nbButton
            status="info">
            Info
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="warning"
            nbButton
            status="warning">
            Warning
        </button>
        <div class="control-status-example">
            <button nbTooltip="This is a tooltip"
                nbTooltipPlacement="top"
                nbTooltipStatus="control"
                nbButton
                status="control">
                Control
            </button>
        </div>
    </nb-card-body>
</nb-card>
```

While it shows, the tooltip describes its host element (`aria-describedby`), so assistive technologies read it.

`nbTooltipTrigger` sets what shows and hides it:

- `hint` (default) shows it while the mouse is over the host or the keyboard focus is in it, and hides it on
Escape.
- `hover` is `hint` for the mouse only, and keeps the tooltip open while the mouse moves into it.
- `click` shows it on a click on the host and hides it on a click anywhere else, and on Escape.
- `focus` shows it while the focus is in the host, and hides it on a click outside.
- `noop` leaves it to `show()`, `hide()` and `toggle()`.

### Inputs

- `nbTooltipAdjustment`: `NbAdjustment` — The order in which other sides are tried when the tooltip doesn't fit the viewport: `clockwise` (default), `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a corner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`; `vertical` then tries the other edge, and from a side's middle its corners first, so it stays above or below the host.
- `nbTooltipArrow`: `boolean` — Shows the arrow that points at the host (`true` by default), as a popover's `nbPopoverArrow`.
- `nbTooltip`: `string | TemplateRef<unknown>` — The hint: text, or a template. Without text or an icon the tooltip doesn't show.
- `nbTooltipDisabled`: `boolean` — Keeps the tooltip closed.
- `nbTooltipIcon`: `string | NbIconConfig` — An icon before the text: its name, or an `NbIconConfig` with its pack, status or options.
- `nbTooltipOffset`: `number` — The distance from the host, in pixels; read once, when the directive initialises.
- `nbTooltipPlacement`: `NbPosition` — The side of the host the tooltip opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a corner such as `top-start`, above the host and lined up with its start, or `end-bottom`.
- `nbTooltipStatus`: `NbComponentOrCustomStatus` — Colours the tooltip: `basic`, `primary`, `success`, `info`, `warning`, `danger` or `control`.
- `nbTooltipContext`: `unknown` — The `$implicit` context of a template in `nbTooltip`.
- `nbTooltipClass`: `string` — A class for the overlay pane.
- `nbTooltipTrigger`: `NbTrigger` — What shows and hides the tooltip: `hint` (default), `hover`, `click`, `focus` or `noop`.

### Outputs

- `nbTooltipShowStateChange`: `{isShown: boolean}` — Emits when the tooltip opens or closes, after the view initialises.

### Properties

- `context`: `Signal<{ keys?: string | undefined; templateContext?: {} | null | undefined; status?: string | undefined; icon?: string | NbIconConfig | undefined; id: string; }>` — The context the tooltip renders its icon, status and template with.

### Methods

- `hide(): void`
- `ngAfterViewInit(): void`
- `ngOnChanges(): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `rebuild(): void` — Applies settings changed in code; bindings apply on their own.
- `show(): void` — Opens the tooltip. Called before the view initialises, e.g. from an effect as the page starts, it opens once the tooltip is built.
- `toggle(): void`

## NbTooltipComponent

The bubble `nbTooltip` opens, with the directive's text or template and an optional icon. A text ends with its host's
keyboard shortcut in parentheses, hidden from assistive tech, which reads the host's `aria-keyshortcuts`. The
shortcut has the text's type and colour, in every status, unless the `tooltip-shortcut-text-*` variables set others.

### Inputs

- `context`: `{icon: string | NbIconConfig, status: NbComponentOrCustomStatus, templateContext: unknown, keys: string, id: string}` — The directive's icon, status and template context, its host's shortcut as the platform writes it, and the id its host is described by.
- `position`: `NbPosition` — The side of the host the tooltip is on, which places its arrow.

### Methods

- `renderContent(): void`

### Theme variables

- `tooltip-background-color`: `#151a30`, following `background-alternative-color-3`
- `tooltip-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-border-style`: `solid`
- `tooltip-border-width`: `0`
- `tooltip-border-radius`: `0.25rem`, following `border-radius`
- `tooltip-padding`: `0.5rem 1rem`
- `tooltip-text-color`: `#ffffff`, following `text-alternate-color`
- `tooltip-text-font-family`: `Inter, sans-serif`, following `text-caption-font-family`
- `tooltip-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `tooltip-text-font-weight`: `400`, following `text-caption-font-weight`
- `tooltip-text-line-height`: `1rem`, following `text-caption-line-height`
- `tooltip-shortcut-text-color`: `inherit`
- `tooltip-shortcut-text-font-size`: `inherit`
- `tooltip-shortcut-text-font-weight`: `inherit`
- `tooltip-shortcut-text-font-style`: `inherit`
- `tooltip-icon-height`: `1rem`
- `tooltip-icon-width`: `1rem`
- `tooltip-max-width`: `16rem`
- `tooltip-arrow-size`: `6px`
- `tooltip-basic-background-color`: `#edf1f7`, following `background-basic-color-3`
- `tooltip-basic-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-basic-text-color`: `#222b45`, following `text-basic-color`
- `tooltip-primary-background-color`: `#3469d1`, following `color-primary-default`
- `tooltip-primary-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `tooltip-info-background-color`: `#0095ff`, following `color-info-default`
- `tooltip-info-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-info-text-color`: `#ffffff`, following `text-control-info-color`
- `tooltip-success-background-color`: `#03ce86`, following `color-success-default`
- `tooltip-success-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-success-text-color`: `#ffffff`, following `text-control-success-color`
- `tooltip-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `tooltip-warning-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `tooltip-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `tooltip-danger-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `tooltip-control-background-color`: `#ffffff`, following `color-control-default`
- `tooltip-control-border-color`: `rgba(0, 0, 0, 0)`
- `tooltip-control-text-color`: `#222b45`, following `color-basic-800`
- `tooltip-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `tooltip-enter-animation-duration`: `100ms`
- `tooltip-enter-animation-timing-function`: `linear`
- `tooltip-leave-animation-duration`: `100ms`
- `tooltip-leave-animation-timing-function`: `linear`
- `tooltip-hidden-transform`: `none`

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/tooltip/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
