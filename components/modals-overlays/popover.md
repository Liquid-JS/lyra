# Popover

## NbPopoverDirective

Opens a popover with a template, a component or a text beside its host element.

### Example: Showcase

`popover/popover-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbButtonComponent, NbPopoverDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-popover-showcase',
    templateUrl: './popover-showcase.component.html',
    styles: [
        `
      :host {
        display: block;
        padding-bottom: 5rem;
      }
    `
    ],
    imports: [NbButtonComponent, NbPopoverDirective]
})
export class PopoverShowcaseComponent {}
```

`popover/popover-showcase.component.html`:

```html
<button nbButton
    nbPopover="Hi, I'm popover!"
    nbPopoverPlacement="bottom">Open Popover</button>
```

A template:

```html
<button [nbPopover]="templateRef"></button>
<ng-template #templateRef>
  <span>Hello, Popover!</span>
</ng-template>
```
### Installation

Import `NbPopoverDirective` into your standalone component:
```ts
@Component({
  imports: [NbPopoverDirective],
})
export class PageComponent { }
```

With NgModules:

Import `NbPopoverModule` to your feature module.
```ts
@NgModule({
  imports: [
    // ...
    NbPopoverModule,
  ],
})
export class PageModule { }
```
### Usage

A component:

```html
<button [nbPopover]="MyPopoverComponent"></button>
```

A template gets `nbPopoverContext` as its `$implicit` context, a component as its inputs.

A text:

```html
<button nbPopover="Hello, Popover!"></button>
```

`nbPopoverPlacement` places it on a side of the host: `top` (default), `bottom`, `left`, `right`, `start` or `end`,
or at a corner, e.g. `top-start`:

### Example: Placements

`popover/popover-placements.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbButtonComponent, NbPopoverDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-popover-placements',
    templateUrl: './popover-placements.component.html',
    styles: [
        `
      :host {
        display: block;
        margin: 4rem 0;
      }

      button {
        margin: 1rem;
      }
    `
    ],
    imports: [NbButtonComponent, NbPopoverDirective]
})
export class PopoverPlacementsComponent {}
```

`popover/popover-placements.component.html`:

```html
<button nbButton
    nbPopover="Bottom Popover!"
    nbPopoverPlacement="bottom">
    Bottom
</button>

<button nbButton
    nbPopover="Right Popover!"
    nbPopoverPlacement="right">
    Right
</button>

<button nbButton
    nbPopover="Left Popover!"
    nbPopoverPlacement="left">
    Left
</button>

<button nbButton
    nbPopover="End Popover!"
    nbPopoverPlacement="end">
    End
</button>

<button nbButton
    nbPopover="Start Popover!"
    nbPopoverPlacement="start">
    Start
</button>

<button nbButton
    nbPopover="Top Popover!"
    nbPopoverPlacement="top">
    Top
</button>
```

Where the popover doesn't fit the viewport, it moves to another side, `clockwise` by default; `nbPopoverAdjustment`
picks another order, or `noop` keeps the placement:

```html
<button nbPopover="Hello, Popover!" nbPopoverAdjustment="noop"></button>
```

`nbPopoverTrigger` sets what shows and hides it:

- `click` (default) shows it on a click on the host and hides it on a click anywhere else, including the popover,
except an overlay opened from it (such as a select's options), and on Escape. The host gets `aria-expanded` and
`aria-controls`, as a disclosure button.
- `hint` shows it while the mouse is over the host or the keyboard focus is in it, and hides it on Escape.
- `hover` is `hint` for the mouse only, and keeps the popover open while the mouse moves into it, so its content
can be used.
- `focus` shows it while the focus is in the host or the popover, and hides it on a click outside both.
- `noop` leaves it to `show()`, `hide()` and `toggle()`.

### Example: Available Triggers

`popover/popover-modes.component.html`:

```html
<div>
    <button nbButton
        nbPopover="Click Mode"
        nbPopoverTrigger="click"
        nbPopoverPlacement="bottom">
        Click Mode
    </button>

    <button nbButton
        nbPopover="Hint Mode"
        nbPopoverTrigger="hint"
        nbPopoverPlacement="bottom">
        Hint Mode
    </button>

    <button nbButton
        nbPopover="Hover Mode"
        nbPopoverTrigger="hover"
        nbPopoverPlacement="bottom">
        Hover Mode
    </button>
</div>
```

`noop` fits a popover the app controls, e.g. shown after a request or a validation check:

### Example: Manual Control

`popover/popover-noop.component.ts`:

```ts
import { Component, viewChild } from '@angular/core'
import {
    NbPopoverDirective,
    NbInputDirective,
    NbPopoverDirective as NbPopoverDirective_1,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-popover-noop',
    templateUrl: './popover-noop.component.html',
    styles: [
        `
      button {
        margin-inline-end: 1rem;
        margin-top: 1rem;
      }
    `
    ],
    imports: [NbInputDirective, NbPopoverDirective_1, NbButtonComponent]
})
export class PopoverNoopComponent {
    readonly popover = viewChild.required(NbPopoverDirective)

    open() {
        this.popover().show()
    }

    close() {
        this.popover().hide()
    }
}
```

`popover/popover-noop.component.html`:

```html
<input placeholder="Enter your username"
    nbInput
    nbPopover="Username is already taken"
    nbPopoverTrigger="noop">

<div>
    <button nbButton
        size="small"
        status="success"
        (click)="open()">Open Popover</button>
    <button nbButton
        size="small"
        status="danger"
        (click)="close()">Close Popover</button>
</div>
```

The settings can change while the popover is in use, through bindings or in code:

### Example: Popover Settings

`popover/popover-dynamic.component.ts`:

```ts
import { AfterViewInit, Component, OnDestroy, TemplateRef, signal, viewChild } from '@angular/core'
import {
    NbPopoverDirective,
    NbPosition,
    NbTrigger,
    NbOverlayContent,
    NbButtonComponent,
    NbPopoverDirective as NbPopoverDirective_1,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbTabsetComponent,
    NbTabComponent,
    NbListComponent,
    NbListItemComponent
} from '@liquid-js/lyr-core'

import { PopoverListComponent, PopoverTabsComponent } from './components/dynamic.components'

@Component({
    selector: 'nb-popover-dynamic',
    templateUrl: './popover-dynamic.component.html',
    styleUrls: ['./popover-dynamic.scss'],
    imports: [
        NbButtonComponent,
        NbPopoverDirective_1,
        NbCardComponent,
        NbCardHeaderComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbCardBodyComponent,
        NbListComponent,
        NbListItemComponent
    ]
})
export class PopoverDynamicComponent implements OnDestroy, AfterViewInit {
    readonly popover = viewChild.required(NbPopoverDirective)
    readonly templateTabs = viewChild.required('tabs', { read: TemplateRef })
    readonly templateList = viewChild.required('list', { read: TemplateRef })

    componentList = PopoverListComponent
    componentTabs = PopoverTabsComponent
    textContent = 'Hello World'
    readonly component = signal<NbOverlayContent>(this.componentList)
    readonly trigger = signal<NbTrigger | `${NbTrigger}`>(NbTrigger.CLICK)
    readonly position = signal<NbPosition | `${NbPosition}`>(NbPosition.BOTTOM)
    items = new Array<NbOverlayContent>()
    interval?: ReturnType<typeof setInterval>

    stopRuntimeChange() {
        if (this.interval) {
            clearInterval(this.interval)
            this.interval = undefined
        }
    }

    changeComponent(component: NbOverlayContent) {
        this.component.set(component)
    }

    changeTrigger(trigger: NbTrigger | `${NbTrigger}`) {
        this.trigger.set(trigger)
    }

    changePlacement(placement: NbPosition | `${NbPosition}`) {
        this.position.set(placement)
    }

    startRuntimeChange() {
        if (!this.interval) {
            this.interval = setInterval(() => {
                const random = this.items[Math.floor(Math.random() * this.items.length)]
                this.changeComponent(random)
            }, 2000)
        }
    }

    ngAfterViewInit() {
        this.items = [this.componentList, this.componentTabs, this.templateList(), this.templateTabs(), this.textContent]
    }

    ngOnDestroy() {
        clearInterval(this.interval)
    }
}
```

`popover/popover-dynamic.component.html`:

```html
<div class="popover-container">
    <button [nbPopover]="component()"
        [nbPopoverPlacement]="position()"
        [nbPopoverTrigger]="trigger()"
        nbPopoverClass="flat-cards-popover"
        nbButton>Show popover</button>
</div>

<div class="section">
    <h6>Change Content</h6>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(componentList)">Use List Component</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(componentTabs)">Use Tabs Component</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(list)">Use List Template</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(tabs)">Use Tabs Template</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(textContent)">Use String</button>
    @if (!interval) {
    <button nbButton
        size="small"
        status="warning"
        (click)="startRuntimeChange()">Enable Runtime Change</button>
    }
    @if (interval) {
    <button nbButton
        size="small"
        status="warning"
        (click)="stopRuntimeChange()">Disable Runtime Change</button>
    }

    <div>
        <small>When "Runtime Change" is enabled, open the Popover to see a component change every 2 seconds.</small>
    </div>
</div>

<div class="section">
    <h6>Change trigger</h6>
    <button nbButton
        size="small"
        status="success"
        (click)="changeTrigger('click')">Click Trigger</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeTrigger('hover')">Hover Trigger</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeTrigger('hint')">Hint Trigger</button>
</div>

<div class="section">
    <h6>Change placement</h6>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('top')">Top Placement</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('right')">Right Placement</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('bottom')">Bottom Placement</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('left')">Left Placement</button>
</div>

<ng-template #tabs>
    <nb-card class="margin-bottom-0">
        <nb-card-header>Template Shopping list</nb-card-header>
        <nb-tabset>
            <nb-tab tabTitle="Fruits">
                <nb-card class="margin-bottom-0">
                    <nb-card-body>Fruits list</nb-card-body>
                </nb-card>
            </nb-tab>
            <nb-tab tabTitle="Vegetables">
                <nb-card class="margin-bottom-0">
                    <nb-card-body>Vegetables list</nb-card-body>
                </nb-card>
            </nb-tab>
        </nb-tabset>
    </nb-card>
</ng-template>

<ng-template #list>
    <nb-card class="margin-bottom-0">
        <nb-card-header>Template Shopping list</nb-card-header>
        <nb-list>
            <nb-list-item>Apple</nb-list-item>
            <nb-list-item>Orange</nb-list-item>
        </nb-list>
    </nb-card>
</ng-template>
```

`popover/components/dynamic.components.ts`:

```ts
import { Component, input } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbListComponent,
    NbListItemComponent,
    NbTabsetComponent,
    NbTabComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dynamic-to-add',
    templateUrl: './dynamic-to-add.component.html'
})
export class DynamicToAddComponent {
    readonly text = input<string>('')
}

@Component({
    selector: 'nb-popover-list',
    styles: [
        `
      nb-card {
        border: 0;
      }
    `
    ],
    templateUrl: './popover-list.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent]
})
export class PopoverListComponent {}

@Component({
    selector: 'nb-popover-tabs',
    styles: [
        `
      nb-card {
        border: 0;
      }
    `
    ],
    templateUrl: './popover-tabs.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbCardBodyComponent
    ]
})
export class PopoverTabsComponent {}
```

Settings changed in code take effect once `rebuild()` is called.

### Example: Popover Settings Code

`popover/popover-dynamic-code.component.ts`:

```ts
import { Component, OnDestroy, signal, TemplateRef, viewChild } from '@angular/core'
import {
    NbButtonComponent,
    NbPopoverDirective,
    NbOverlayContent,
    NbPosition,
    NbTrigger,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbTabsetComponent,
    NbTabComponent,
    NbListComponent,
    NbListItemComponent
} from '@liquid-js/lyr-core'
import { PopoverListComponent, PopoverTabsComponent } from './components/dynamic.components'

@Component({
    selector: 'nb-popover-dynamic-code',
    templateUrl: './popover-dynamic-code.component.html',
    styleUrls: ['./popover-dynamic.scss'],
    imports: [
        NbButtonComponent,
        NbPopoverDirective,
        NbCardComponent,
        NbCardHeaderComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbCardBodyComponent,
        NbListComponent,
        NbListItemComponent
    ]
})
export class PopoverDynamicCodeComponent implements OnDestroy {
    readonly templateTabs = viewChild.required('tabs', { read: TemplateRef })
    readonly templateList = viewChild.required('list', { read: TemplateRef })

    readonly componentList = PopoverListComponent
    readonly componentTabs = PopoverTabsComponent
    readonly textContent = 'Hello World'

    // The popover's inputs are bound to these, so changing them rebuilds the popover.
    readonly content = signal<NbOverlayContent>(this.componentList)
    readonly trigger = signal<NbTrigger | `${NbTrigger}`>(NbTrigger.CLICK)
    readonly placement = signal<NbPosition | `${NbPosition}`>(NbPosition.BOTTOM)

    readonly interval = signal<ReturnType<typeof setInterval> | undefined>(undefined)

    stopRuntimeChange() {
        clearInterval(this.interval())
        this.interval.set(undefined)
    }

    changeComponent(component: NbOverlayContent) {
        this.content.set(component)
    }

    changeTrigger(trigger: NbTrigger | `${NbTrigger}`) {
        this.trigger.set(trigger)
    }

    changePlacement(placement: NbPosition | `${NbPosition}`) {
        this.placement.set(placement)
    }

    startRuntimeChange() {
        if (!this.interval()) {
            const items = [
                this.componentList,
                this.componentTabs,
                this.templateList(),
                this.templateTabs(),
                this.textContent
            ]
            this.interval.set(
                setInterval(() => this.changeComponent(items[Math.floor(Math.random() * items.length)]), 2000)
            )
        }
    }

    ngOnDestroy() {
        clearInterval(this.interval())
    }
}
```

`popover/popover-dynamic-code.component.html`:

```html
<div class="popover-container">
    <button [nbPopover]="content()"
        [nbPopoverTrigger]="trigger()"
        [nbPopoverPlacement]="placement()"
        nbPopoverClass="flat-cards-popover"
        nbButton>Show popover</button>
</div>

<div class="section">
    <h6>Change Component</h6>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(componentList)">Use List Component</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(componentTabs)">Use Tabs Component</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(list)">Use List Template</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(tabs)">Use Tabs Template</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeComponent(textContent)">Use String</button>
    @if (!interval()) {
    <button nbButton
        size="small"
        status="warning"
        (click)="startRuntimeChange()">Enable Runtime Change</button>
    }
    @if (interval()) {
    <button nbButton
        size="small"
        status="warning"
        (click)="stopRuntimeChange()">Disable Runtime Change</button>
    }

    <div>
        <small>When "Runtime Change" is enabled, open the Popover to see a component change every 2 seconds.</small>
    </div>
</div>

<div class="section">
    <h6>Change trigger</h6>
    <button nbButton
        size="small"
        status="success"
        (click)="changeTrigger('click')">Click Trigger</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeTrigger('hover')">Hover Trigger</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changeTrigger('hint')">Hint Trigger</button>
</div>

<div class="section">
    <h6>Change placement</h6>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('top')">Top Placement</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('right')">Right Placement</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('bottom')">Bottom Placement</button>
    <button nbButton
        size="small"
        status="success"
        (click)="changePlacement('left')">Left Placement</button>
</div>

<ng-template #tabs>
    <nb-card class="margin-bottom-0">
        <nb-card-header>Template Shopping list</nb-card-header>
        <nb-tabset>
            <nb-tab tabTitle="Fruits">
                <nb-card class="margin-bottom-0">
                    <nb-card-body>Fruits list</nb-card-body>
                </nb-card>
            </nb-tab>
            <nb-tab tabTitle="Vegetables">
                <nb-card class="margin-bottom-0">
                    <nb-card-body>Vegetables list</nb-card-body>
                </nb-card>
            </nb-tab>
        </nb-tabset>
    </nb-card>
</ng-template>

<ng-template #list>
    <nb-card class="margin-bottom-0">
        <nb-card-header>Template Shopping list</nb-card-header>
        <nb-list>
            <nb-list-item>Apple</nb-list-item>
            <nb-list-item>Orange</nb-list-item>
        </nb-list>
    </nb-card>
</ng-template>
```

`popover/components/dynamic.components.ts`, as above.

### Inputs

- `nbPopoverAdjustment`: `NbAdjustment` — The order in which other sides are tried when the popover doesn't fit the viewport: `clockwise` (default), `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a corner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`.
- `nbPopover`: `NbOverlayContent` — The popover's content: a template, a component or a text.
- `nbPopoverContext`: `object` — A template's `$implicit` context, or a component's inputs.
- `nbPopoverDisabled`: `boolean` — Keeps the popover closed; a disabled popover doesn't open on its trigger.
- `nbPopoverOffset`: `number` — The distance from the host, in pixels.
- `nbPopoverClass`: `string` — A class for the overlay pane, e.g. to size the popover.
- `nbPopoverPlacement`: `NbPosition` — The side of the host the popover opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a corner such as `top-start`, above the host and reaching from its end toward its start, or `end-bottom`.
- `nbPopoverTrigger`: `NbTrigger` — What shows and hides the popover: `click` (default), `hover`, `hint`, `focus` or `noop`.

### Outputs

- `nbPopoverShowStateChange`: `{isShown: boolean}` — Emits when the popover opens or closes, after the view initialises.

### Properties

- `isDisabled`: `Signal<boolean>` — Whether the popover is disabled, through `nbPopoverDisabled` or the deprecated `nbTooltipDisabled`.

### Methods

- `hide(): void`
- `ngAfterViewInit(): void`
- `ngOnChanges(): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `rebuild(): void` — Applies settings changed in code; bindings apply on their own.
- `show(): void`
- `toggle(): void`

## NbPopoverComponent

The container `nbPopover` opens: an arrowed overlay with the directive's content, a template, a component or a
string.

### Methods

- `renderContent(): void`

### Theme variables

- `popover-text-color`: `#222b45`, following `text-basic-color`
- `popover-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `popover-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `popover-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `popover-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `popover-background-color`: `#ffffff`, following `background-basic-color-1`
- `popover-border-width`: `1px`
- `popover-border-color`: `rgba(0, 0, 0, 0)`
- `popover-border-radius`: `0.25rem`, following `border-radius`
- `popover-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `shadow`
- `popover-arrow-size`: `0.6875rem`
- `popover-padding`: `0.75rem,1rem`

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/popover/
