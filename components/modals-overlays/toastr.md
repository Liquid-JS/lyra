# Toastr

## NbToastrService

Shows toast notifications.

### Example: Showcase

`toastr/toastr-showcase.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { NbComponentStatus, NbGlobalPhysicalPosition, NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-showcase',
    templateUrl: './toastr-showcase.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrShowcaseComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    positions = NbGlobalPhysicalPosition

    showToast(position: NbGlobalPhysicalPosition, status: NbComponentStatus) {
        this.index += 1
        this.toastrService.show(status || 'Success', `Toast ${this.index}`, { position, status })
    }
}
```

`toastr/toastr-showcase.component.html`:

```html
<button nbButton
    (click)="showToast(positions.TOP_RIGHT, 'success')">Top Right</button>
<button nbButton
    (click)="showToast(positions.BOTTOM_LEFT, 'info')">Bottom left</button>
```

`NbToastrService.show(message, title, config)` takes a message; the title and config are optional.

### Installation

Add `provideNbToastr()` to the application providers:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbToastr(config)],
});
```

### Usage

`NbToastrService.show(...)` renders a toast and returns its `NbToastRef`, whose `close` method closes it:

```ts
const toastRef: NbToastRef = this.toastrService.show(...);
toastRef.close();
```

The config's options:

`position` - where on the screen the toast appears: at a corner, by the layout's direction (`top-end`) or its sides
(`top-right`), or centred at the top or the bottom (`top-center`, `bottom-center`), where it slides in from that edge.
Default is `top-end`. The theme's `toastr-offset` keeps toasts clear of what's fixed at the screen's edges, e.g.
`calc(var(--header-height) + 0.5rem) 1.5rem 0` below a fixed header; each toast has a margin of 0.5rem besides. At the
bottom, toasts show above a fixed `nb-layout-footer`, e.g. a phone's tab bar, by its height.

### Example: Position

`toastr/toastr-positions.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbGlobalLogicalPosition,
    NbGlobalPhysicalPosition,
    NbGlobalPosition,
    NbToastrService,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-positions',
    templateUrl: './toastr-positions.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrPositionsComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    physicalPositions = NbGlobalPhysicalPosition
    logicalPositions = NbGlobalLogicalPosition

    showToast(position: NbGlobalPosition) {
        this.toastrService.show('This is super toast message', `This is toast number: ${++this.index}`, { position })
    }
}
```

`toastr/toastr-positions.component.html`:

```html
<button nbButton
    (click)="showToast(physicalPositions.TOP_RIGHT)">Top Right</button>
<button nbButton
    (click)="showToast(physicalPositions.BOTTOM_RIGHT)">Bottom Right</button>
<button nbButton
    (click)="showToast(physicalPositions.TOP_LEFT)">Top Left</button>
<button nbButton
    (click)="showToast(physicalPositions.BOTTOM_LEFT)">Bottom Left</button>
<button nbButton
    (click)="showToast(logicalPositions.TOP_END)">Top End</button>
<button nbButton
    (click)="showToast(logicalPositions.BOTTOM_END)">Bottom End</button>
<button nbButton
    (click)="showToast(logicalPositions.TOP_START)">Top Start</button>
<button nbButton
    (click)="showToast(logicalPositions.BOTTOM_START)">Bottom Start</button>
<button nbButton
    (click)="showToast(logicalPositions.TOP_CENTER)">Top Center</button>
<button nbButton
    (click)="showToast(logicalPositions.BOTTOM_CENTER)">Bottom Center</button>
```

`status` - the colour and icon of the toast.
Default is `basic`.

### Example: Status

`toastr/toastr-statuses.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbToastrService,
    NbComponentStatus,
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-statuses',
    templateUrl: './toastr-statuses.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent]
})
export class ToastrStatusesComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showToast(status: NbComponentStatus) {
        this.toastrService.show(status, `Toast: ${++this.index}`, { status })
    }
}
```

`toastr/toastr-statuses.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbButton
            status="basic"
            (click)="showToast('basic')">Basic</button>
        <button nbButton
            status="primary"
            (click)="showToast('primary')">Primary</button>
        <button nbButton
            status="success"
            (click)="showToast('success')">Success</button>
        <button nbButton
            status="info"
            (click)="showToast('info')">Info</button>
        <button nbButton
            status="warning"
            (click)="showToast('warning')">Warning</button>
        <button nbButton
            status="danger"
            (click)="showToast('danger')">Danger</button>
        <button nbButton
            status="control"
            (click)="showToast('control')">Control</button>
    </nb-card-body>
</nb-card>
```

`duration` - how long the toast stays, in ms. `0` keeps it until it's closed: by a click, its close button or
an action.
Default is 3000.

### Example: Duration

`toastr/toastr-duration.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-duration',
    templateUrl: './toastr-duration.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrDurationComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showToast(duration: number) {
        this.toastrService.show('This is super toast message', `This is toast number: ${++this.index}`, { duration })
    }
}
```

`toastr/toastr-duration.component.html`:

```html
<button nbButton
    (click)="showToast(3000)">Default 3000ms</button>
<button nbButton
    (click)="showToast(1000)">1000ms</button>
<button nbButton
    (click)="showToast(0)">Infinite</button>
```

`destroyByClick` - a click on the toast closes it.
Default is true.

### Example: Destroy by click

`toastr/toastr-destroy-by-click.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-destroy-by-click',
    templateUrl: './toastr-destroy-by-click.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrDestroyByClickComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showToast(destroyByClick: boolean) {
        this.toastrService.show('This is super toast message', `This is toast number: ${++this.index}`, { destroyByClick })
    }
}
```

`toastr/toastr-destroy-by-click.component.html`:

```html
<button nbButton
    (click)="showToast(true)">Destroy by click</button>
<button nbButton
    (click)="showToast(false)">Destroy by timeout only</button>
```

`preventDuplicates` - drops a toast with the same title, message and status as one shown; `show` then returns
`undefined`.
Default is false.

### Example: Prevent duplicates

`toastr/toastr-prevent-duplicates.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-prevent-duplicates',
    templateUrl: './toastr-prevent-duplicates.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrPreventDuplicatesComponent {
    private readonly toastrService = inject(NbToastrService)

    showToast(preventDuplicates: boolean) {
        this.toastrService.show('This is super toast message', 'This is toast title', { preventDuplicates })
    }
}
```

`toastr/toastr-prevent-duplicates.component.html`:

```html
<button nbButton
    (click)="showToast(true)">Prevent duplicates</button>
<button nbButton
    (click)="showToast(false)">Without prevent duplicates</button>
```

`duplicatesBehaviour` - what a duplicate is compared with: the previous toast (`previous`) or all visible ones
(`all`).

### Example: Prevent duplicates behaviour

`toastr/toastr-prevent-duplicates-behaviour.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbComponentStatus,
    NbDuplicateToastBehaviour,
    NbToastrService,
    NbButtonComponent,
    NbRadioGroupComponent,
    NbRadioComponent
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-toastr-prevent-duplicates-behaviour',
    templateUrl: './toastr-prevent-duplicates-behaviour.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent, NbRadioGroupComponent, FormsModule, NbRadioComponent]
})
export class ToastrPreventDuplicatesBehaviourComponent {
    private readonly toastrService = inject(NbToastrService)

    options = [
        { value: 'previous', label: 'Duplicate previous', checked: true },
        { value: 'all', label: 'Duplicate all' }
    ]

    option: NbDuplicateToastBehaviour = 'previous'

    showToast(message: string, status: NbComponentStatus) {
        this.toastrService.show(message, 'This is toast title', {
            preventDuplicates: true,
            duplicatesBehaviour: this.option,
            status
        })
    }
}
```

`toastr/toastr-prevent-duplicates-behaviour.component.html`:

```html
<button nbButton
    (click)="showToast('Toast 1', 'success')">Show toast 1</button>
<button nbButton
    (click)="showToast('Toast 2', 'danger')">Show toast 2</button>

<nb-radio-group [(ngModel)]="option">
    @for (option of options; track option) {
    <nb-radio [value]="option.value">
        {{ option.label }}
    </nb-radio>
    }
</nb-radio-group>
```

`limit` - how many toasts a position shows at once; the oldest goes when a new one exceeds it. Unlimited by
default.

### Example: Prevent duplicates behaviour

`toastr/toastr-limit.component.ts`:

```ts
import { NbGlobalLogicalPosition, NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'
import { Component, inject } from '@angular/core'

@Component({
    selector: 'nb-toastr-limit',
    template: ' <button nbButton (click)="showToast()">Show only 3 toasts</button> ',
    imports: [NbButtonComponent]
})
export class ToastrLimitComponent {
    private readonly toastrService = inject(NbToastrService)

    i = 1

    showToast() {
        this.toastrService.show(`Toast number ${this.i}`, 'Toast with the limit', {
            limit: 3,
            position: NbGlobalLogicalPosition.TOP_END
        })
        this.i++
    }
}
```

`icon` - a custom icon, by name or config; the status's icon by default. `hasIcon: false`, or `icon: ''`, leaves
it out.

### Example: Has icon

`toastr/toastr-icon.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { NbToastrService, NbIconConfig, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-icon',
    templateUrl: './toastr-icon.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrIconComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showDefaultIcon() {
        this.toastrService.show('Message', `Toast: ${++this.index}`)
    }

    showWithoutIcon() {
        this.toastrService.show('Message', `Toast: ${++this.index}`, { hasIcon: false })
    }

    showCustomIcon(icon: string) {
        const iconConfig: NbIconConfig = { icon, pack: 'icons' }
        this.toastrService.show('Message', `Toast: ${++this.index}`, { icon: iconConfig })
    }
}
```

`toastr/toastr-icon.component.html`:

```html
<button nbButton
    (click)="showDefaultIcon()">With icon</button>
<button nbButton
    (click)="showWithoutIcon()">Without icon</button>
<button nbButton
    (click)="showCustomIcon('headphones-outline')">Custom icon</button>
```

`actions` - buttons under the message (or at its end, by the theme), e.g. to undo what the toast tells about. The toast closes after an action
(unless it sets `close: false`); an action that returns a promise shows a loading button until it completes. The
toast's timer is paused while the focus is in it, or an action runs.

### Example: Actions

`toastr/toastr-actions.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbToastrService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-actions',
    templateUrl: './toastr-actions.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrActionsComponent {
    private readonly toastrService = inject(NbToastrService)

    readonly archived = signal(0)

    archive() {
        this.archived.update((count) => count + 1)
        this.toastrService.success('The conversation was moved to the archive.', 'Archived', {
            duration: 6000,
            actions: [
                // Takes a moment, e.g. a request: the button is loading until it's done.
                { text: 'Undo', action: () => new Promise((resolve) => setTimeout(resolve, 1000)).then(() => this.archived.update((count) => count - 1)) }
            ]
        })
    }

    share() {
        this.toastrService.show('Anyone with the link can view the file.', 'Link copied', {
            duration: 0,
            closeButton: true,
            destroyByClick: false,
            actions: [
                { text: 'Settings', close: false, action: () => this.toastrService.info('Opening the sharing settings.') },
                { text: 'Stop sharing', status: 'danger', appearance: 'outline' }
            ]
        })
    }
}
```

`toastr/toastr-actions.component.html`:

```html
<button nbButton
    status="success"
    (click)="archive()">Archive ({{ archived() }} archived)</button>
<button nbButton
    (click)="share()">Copy link</button>
```

### Layout

The theme lays toasts out, e.g. as a platform's snackbars, with no CSS of the app's own:

- `toastr-width` (by default `27.125rem`), within `toastr-min-width` and `toastr-max-width`: `fit-content` makes a
  toast as wide as its text; `toastr-margin` keeps toasts apart and from the screen's edges;
- `toastr-message-position`: `auto`, under the title with an icon and beside it without; `below` the title; or
  `inline`, on one line with the title, both cut short with an ellipsis;
- `toastr-actions-position`: on a line of their own at the `bottom`, or at the `end` of the message's line, while
  the title and the message fit beside them, and otherwise under the message, at the end;
- `toastr-animation`: toasts `slide` in from the screen's edge, `rise` a little from it and fade, or `fade`.

```scss
$nb-themes: nb-register-theme(
  (
    toastr-width: fit-content,
    toastr-max-width: 36rem,
    toastr-message-position: inline,
    toastr-actions-position: end,
    toastr-animation: rise,
  ),
  default,
  default
);
```

The toast's own layout rules are weaker than an app's, so a theme's CSS for its parts wins over them.

### Methods

- `control(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `control` status.
- `danger(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `danger` status.
- `default(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `basic` status.
- `info(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `info` status.
- `primary(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `primary` status.
- `show(message: string, title: string, userConfig: Partial<NbToastrConfig>): NbToastRef | undefined` — Shows a toast and returns its ref, or `undefined` when `preventDuplicates` drops it.
  - `message`: the toast's text
  - `title`: its title, above the text
  - `userConfig`: an `NbToastrConfig`'s options over `provideNbToastr()`'s, e.g. its `status`, `icon`
or `duration`; `success()` and the other statuses' methods take them too
- `success(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `success` status.
- `warning(message: string, title: string, config: Partial<NbToastrConfig>): NbToastRef | undefined` — `show` with the `warning` status.

## NbToastComponent

A toast, as `NbToastrService` shows it. A `danger` or `warning` toast is a live `alert`, announced at once; the
others are a polite `status`. Its auto-dismiss timer pauses while the focus is in it, an action runs, or (with
`pauseOnHover`) the pointer is over it. The theme lays it out: its width, where its message and actions go, and how
it comes and goes; its own layout rules are weaker than an app's CSS.

### Outputs

- `holdChange`: `boolean` — Whether the toast's auto-dismiss timer is paused: the pointer is over it (with `pauseOnHover`), the focus is in it, or an action runs.

### Properties

- `hasIcon`: `Signal<boolean>` — Whether the toast shows an icon: unless `hasIcon` is off, or its icon is `''` or a config without a name.
- `ref`: `NbToastRef` — The toast's ref, which actions get; set by its container.

### Methods

- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `onClick(): void`
- `onCloseClick(event: MouseEvent): void`
- `onMouseEnter(): void`
- `onMouseLeave(): void`

### Theme variables

- `toastr-width`: `27.125rem`
- `toastr-min-width`: `0`
- `toastr-max-width`: `100%`
- `toastr-margin`: `0.5rem`
- `toastr-small-min-width`: `0`, following `toastr-min-width`
- `toastr-small-margin`: `0.5rem`, following `toastr-margin`
- `toastr-message-position`: `auto`
- `toastr-actions-position`: `bottom`
- `toastr-animation`: `slide`
- `toastr-border-style`: `solid`
- `toastr-border-width`: `1px`
- `toastr-border-radius`: `0.25rem`, following `border-radius`
- `toastr-padding`: `1rem`
- `toastr-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `toastr-icon-size`: `1.5rem`
- `toastr-icon-container-size`: `2.5rem`
- `toastr-icon-gap`: `1.25rem`
- `toastr-enter-animation-duration`: `100ms`
- `toastr-enter-animation-timing-function`: `linear`
- `toastr-leave-animation-duration`: `100ms`
- `toastr-leave-animation-timing-function`: `linear`
- `toastr-text-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `toastr-text-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `toastr-text-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `toastr-text-line-height`: `1.125rem`, following `text-paragraph-2-line-height`
- `toastr-title-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `toastr-title-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `toastr-title-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `toastr-title-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `toastr-basic-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-basic-border-color`: `rgba(0, 0, 0, 0)`
- `toastr-basic-text-color`: `#222b45`, following `text-basic-color`
- `toastr-icon-basic-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-icon-basic-color`: `#222b45`, following `text-basic-color`
- `toastr-destroyable-basic-hover-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-destroyable-basic-hover-border-color`: `#edf1f7`, following `border-basic-color-3`
- `toastr-primary-background-color`: `#3469d1`, following `color-primary-default`
- `toastr-primary-border-color`: `#3469d1`, following `color-primary-default`
- `toastr-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `toastr-icon-primary-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-icon-primary-color`: `#3469d1`, following `color-primary-default`
- `toastr-destroyable-primary-hover-background-color`: `#5c89e4`, following `color-primary-hover`
- `toastr-destroyable-primary-hover-border-color`: `#5c89e4`, following `color-primary-hover`
- `toastr-success-background-color`: `#03ce86`, following `color-success-default`
- `toastr-success-border-color`: `#03ce86`, following `color-success-default`
- `toastr-success-text-color`: `#ffffff`, following `text-control-success-color`
- `toastr-icon-success-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-icon-success-color`: `#03ce86`, following `color-success-default`
- `toastr-destroyable-success-hover-background-color`: `#3ae195`, following `color-success-hover`
- `toastr-destroyable-success-hover-border-color`: `#3ae195`, following `color-success-hover`
- `toastr-info-background-color`: `#0095ff`, following `color-info-default`
- `toastr-info-border-color`: `#0095ff`, following `color-info-default`
- `toastr-info-text-color`: `#ffffff`, following `text-control-info-color`
- `toastr-icon-info-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-icon-info-color`: `#0095ff`, following `color-info-default`
- `toastr-destroyable-info-hover-background-color`: `#42aaff`, following `color-info-hover`
- `toastr-destroyable-info-hover-border-color`: `#42aaff`, following `color-info-hover`
- `toastr-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `toastr-warning-border-color`: `#ffaa00`, following `color-warning-default`
- `toastr-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `toastr-icon-warning-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-icon-warning-color`: `#ffaa00`, following `color-warning-default`
- `toastr-destroyable-warning-hover-background-color`: `#ffc94d`, following `color-warning-hover`
- `toastr-destroyable-warning-hover-border-color`: `#ffc94d`, following `color-warning-hover`
- `toastr-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `toastr-danger-border-color`: `#ff3d71`, following `color-danger-default`
- `toastr-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `toastr-icon-danger-background-color`: `#ffffff`, following `background-basic-color-1`
- `toastr-icon-danger-color`: `#ff3d71`, following `color-danger-default`
- `toastr-destroyable-danger-hover-background-color`: `#ff708d`, following `color-danger-hover`
- `toastr-destroyable-danger-hover-border-color`: `#ff708d`, following `color-danger-hover`
- `toastr-control-background-color`: `#ffffff`, following `color-control-default`
- `toastr-control-border-color`: `#ffffff`, following `color-control-default`
- `toastr-control-text-color`: `#222b45`, following `color-basic-800`
- `toastr-icon-control-background-color`: `#ffffff`, following `color-control-default`
- `toastr-icon-control-color`: `#222b45`, following `color-basic-800`
- `toastr-destroyable-control-hover-background-color`: `#f7f9fc`, following `color-control-hover`
- `toastr-destroyable-control-hover-border-color`: `#f7f9fc`, following `color-control-hover`

## NbToastrConfig

A toast's options: the app's defaults from `provideNbToastr()`, which `NbToastrService.show` takes overrides of.

### Properties

- `actions`: `NbToastAction[]` — Buttons shown under the message, e.g. to undo what the toast tells about. While the focus is in a toast, or an action runs, its auto-dismiss timer is paused; the full duration starts again after.
- `closeButton`: `boolean` — Renders a close button in the top-end corner of the toast that destroys it, its icon the components' defaults' `closeIcon`, e.g. a platform look's.
- `closeButtonLabel`: `string` — Accessible label of the close button; the `toastr` text of `NbTextsService` by default.
- `destroyByClick`: `boolean` — A click on the toast closes it.
- `duplicatesBehaviour`: `NbDuplicateToastBehaviour` — What `preventDuplicates` compares a toast with: the previous toast, or all the visible ones.
- `duration`: `number` — How long the toast stays, in ms. `0` keeps it until it's closed by a click, the close button or an action.
- `hasIcon`: `boolean` — Shows the toast's icon; `false` leaves it out, as `icon: ''` does, and lays the toast out without it.
- `icon`: `string | NbIconConfig` — A custom icon, by name or config. By default the status's icon, from `statusIcons` or the built-in ones; `''` for none.
- `limit`: `number` — How many toasts a position shows at once; the oldest goes when a new one exceeds it. Unlimited by default.
- `pauseOnHover`: `boolean` — Pauses the auto-dismiss timer while the pointer is over the toast. The full duration starts again once the pointer leaves.
- `position`: `NbGlobalPosition` — Where on the screen the toast appears: at a corner, or centred at the top or the bottom (`top-center`, `bottom-center`). Toasts in one place stack, the newest nearest the screen's edge.
- `preventDuplicates`: `boolean` — Drops a toast with the same title, message and status as the one `duplicatesBehaviour` compares it with; `show` then returns `undefined`.
- `status`: `NbComponentOrCustomStatus` — The colour and icon of the toast. A `danger` or `warning` toast is announced as an alert, the others politely.
- `statusIcons`: `Partial<Record<NbComponentStatus, string | NbIconConfig>>` — Replaces the built-in status icons for the statuses it lists, unless a toast sets its own `icon`.
- `toastClass`: `string` — A class added to the toast's element.

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/toastr/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
