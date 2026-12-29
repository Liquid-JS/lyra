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

A template, with `nbPopoverContext` as its `$implicit` context, e.g. the item it's about:

```html
<button [nbPopover]="templateRef" [nbPopoverContext]="item"></button>
<ng-template #templateRef let-item>
  <span>{{ item.name }}</span>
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

### Usage

A component:

```html
<button [nbPopover]="MyPopoverComponent"></button>
```

A component gets `nbPopoverContext` as its inputs. `popover-padding` pads a text: a template or a component brings
its own, e.g. an `nb-card`'s body.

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
- `contextmenu` shows it where the pointer is, on a right click or a touch held on the host, and at the host with the
ContextMenu key or Shift+F10, as a context menu's `contextmenu` trigger does; it hides as `click`'s does.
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

While the popover is open, its host has the `overlay-open` class, whatever the trigger, e.g. for a toolbar button
that shows pressed while its popover is open:

```css
[nbButton].overlay-open {
  background-color: var(--button-ghost-basic-active-background-color);
}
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

`show()` works with any trigger, and as the page starts too, e.g. from an effect that reads a state in the URL: called
before the view initialises, it opens the popover once it's built. A popover shown from code closes as its trigger
closes it; with `noop`, only `hide()` does.

`nbPopoverArrow` set to `false` leaves out the arrow, e.g. for a popover that's a menu, as on macOS; a theme leaves
it out of every popover with `popover-arrow-size: 0`. A context menu has none.

The settings are inputs, so bindings can change them while the popover is in use, and it follows at once:

### Example: Popover Settings

`popover/popover-dynamic.component.ts`:

```ts
import { Component, computed, OnDestroy, signal, TemplateRef, viewChild } from '@angular/core'
import {
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbOverlayContent,
    NbPopoverDirective,
    NbPosition,
    NbTabComponent,
    NbTabsetComponent,
    NbToggleComponent,
    NbTrigger
} from '@liquid-js/lyr-core'

import { PopoverListComponent, PopoverTabsComponent } from './components/dynamic.components'

type ContentKind = 'list-component' | 'tabs-component' | 'list-template' | 'tabs-template' | 'string'

const CONTENT_KINDS: ContentKind[] = ['list-component', 'tabs-component', 'list-template', 'tabs-template', 'string']

/** A popover's content, trigger and placement, each changed while it's on the page: its button shows the latest. */
@Component({
    selector: 'nb-popover-dynamic',
    templateUrl: './popover-dynamic.component.html',
    styleUrls: ['./popover-dynamic.scss'],
    imports: [
        NbButtonComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbPopoverDirective,
        NbToggleComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbListComponent,
        NbListItemComponent
    ]
})
export class PopoverDynamicComponent implements OnDestroy {
    private readonly templateTabs = viewChild.required<TemplateRef<unknown>>('tabs')
    private readonly templateList = viewChild.required<TemplateRef<unknown>>('list')

    readonly contentKind = signal<ContentKind>('list-component')
    readonly trigger = signal<NbTrigger | `${NbTrigger}`>(NbTrigger.CLICK)
    readonly placement = signal<NbPosition | `${NbPosition}`>(NbPosition.BOTTOM)
    readonly interval = signal<ReturnType<typeof setInterval> | undefined>(undefined)

    readonly content = computed((): NbOverlayContent => {
        switch (this.contentKind()) {
            case 'list-component':
                return PopoverListComponent
            case 'tabs-component':
                return PopoverTabsComponent
            case 'list-template':
                return this.templateList()
            case 'tabs-template':
                return this.templateTabs()
            case 'string':
                return 'From a string'
        }
    })

    startRuntimeChange() {
        if (!this.interval()) {
            this.interval.set(setInterval(() => {
                const others = CONTENT_KINDS.filter((kind) => kind !== this.contentKind())
                this.contentKind.set(others[Math.floor(Math.random() * others.length)])
            }, 2000))
        }
    }

    stopRuntimeChange() {
        clearInterval(this.interval())
        this.interval.set(undefined)
    }

    ngOnDestroy() {
        this.stopRuntimeChange()
    }
}
```

`popover/popover-dynamic.component.html`:

```html
<div class="popover-container">
    <button [nbPopover]="content()"
        [nbPopoverPlacement]="placement()"
        [nbPopoverTrigger]="trigger()"
        nbPopoverClass="flat-cards-popover"
        nbButton>Show popover</button>
</div>

<nb-card>
    <nb-card-body>
        <div class="section">
            <h6>Content</h6>
            <nb-button-group separate
                size="small"
                aria-label="Content"
                [value]="contentKind()"
                (valueChange)="$event && contentKind.set($event)">
                <button nbButtonToggle
                    value="list-component">List component</button>
                <button nbButtonToggle
                    value="tabs-component">Tabs component</button>
                <button nbButtonToggle
                    value="list-template">List template</button>
                <button nbButtonToggle
                    value="tabs-template">Tabs template</button>
                <button nbButtonToggle
                    value="string">String</button>
            </nb-button-group>
            <nb-toggle [checked]="!!interval()"
                (checkedChange)="$event ? startRuntimeChange() : stopRuntimeChange()">Change it every 2 seconds, even while it's open</nb-toggle>
        </div>

        <div class="section">
            <h6>Trigger</h6>
            <nb-button-group separate
                size="small"
                aria-label="Trigger"
                [value]="trigger()"
                (valueChange)="$event && trigger.set($event)">
                <button nbButtonToggle
                    value="click">Click</button>
                <button nbButtonToggle
                    value="hover">Hover</button>
                <button nbButtonToggle
                    value="hint">Hint</button>
            </nb-button-group>
        </div>

        <div class="section">
            <h6>Placement</h6>
            <nb-button-group separate
                size="small"
                aria-label="Placement"
                [value]="placement()"
                (valueChange)="$event && placement.set($event)">
                <button nbButtonToggle
                    value="top">Top</button>
                <button nbButtonToggle
                    value="right">Right</button>
                <button nbButtonToggle
                    value="bottom">Bottom</button>
                <button nbButtonToggle
                    value="left">Left</button>
            </nb-button-group>
        </div>
    </nb-card-body>
</nb-card>

<ng-template #tabs>
    <nb-card class="popover-card">
        <nb-card-header>Shopping list</nb-card-header>
        <nb-tabset>
            <nb-tab tabTitle="Fruits">Apple, orange</nb-tab>
            <nb-tab tabTitle="Vegetables">Carrot, leek</nb-tab>
        </nb-tabset>
        <nb-card-footer class="caption">From a template</nb-card-footer>
    </nb-card>
</ng-template>

<ng-template #list>
    <nb-card class="popover-card">
        <nb-card-header>Shopping list</nb-card-header>
        <nb-list>
            <nb-list-item>Apple</nb-list-item>
            <nb-list-item>Orange</nb-list-item>
        </nb-list>
        <nb-card-footer class="caption">From a template</nb-card-footer>
    </nb-card>
</ng-template>
```

`popover/components/dynamic.components.ts`:

```ts
import { Component, input } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardFooterComponent,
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
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardFooterComponent, NbListComponent, NbListItemComponent]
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
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardFooterComponent, NbTabsetComponent, NbTabComponent]
})
export class PopoverTabsComponent {}
```

It fades in from the theme's `overlay-hidden-transform`, a slight drop, and out to it, over the times and
curves of the `overlay-enter-animation-*` and `overlay-leave-animation-*` variables, as lists, pickers and
context menus do. With a duration of `0`, an animation of the app's own on `nb-popover` takes over; Lyra's never
replaces or restarts it.

### Inputs

- `nbPopoverAdjustment`: `NbAdjustment` — The order in which other sides are tried when the popover doesn't fit the viewport: `clockwise` (default), `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a corner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`; `vertical` then tries the other edge, and from a side's middle its corners first, so it stays above or below the host.
- `nbPopoverArrow`: `boolean` — Shows the arrow that points at the host (`true` by default). Without it, e.g. for a popover that's a menu, a smaller `nbPopoverOffset` brings it closer to the host.
- `nbPopover`: `NbOverlayContent` — The popover's content: a template, a component or a text.
- `nbPopoverContext`: `object` — A template's `$implicit` context, or a component's inputs.
- `nbPopoverDisabled`: `boolean` — Keeps the popover closed; a disabled popover doesn't open on its trigger.
- `nbPopoverOffset`: `number` — The distance from the host, in pixels.
- `nbPopoverClass`: `string` — Classes, space-separated, for the overlay pane (`.cdk-overlay-pane`) that holds the `nb-popover`, not for the popover itself: style it as `.my-class nb-popover`, or size the pane.
- `nbPopoverPlacement`: `NbPosition` — The side of the host the popover opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a corner such as `top-start`, above the host and lined up with its start, or `end-bottom`.
- `nbPopoverTrigger`: `NbTrigger` — What shows and hides the popover: `click` (default), `hover`, `hint`, `focus`, `contextmenu` or `noop`.

### Outputs

- `nbPopoverShowStateChange`: `{isShown: boolean}` — Emits when the popover opens or closes, after the view initialises.

### Methods

- `hide(): void`
- `ngAfterViewInit(): void`
- `ngOnChanges(): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `rebuild(): void` — Applies settings changed in code; bindings apply on their own.
- `show(): void` — Opens the popover. Called before the view initialises, e.g. from an effect as the page starts, it opens once the popover is built.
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
- `popover-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `shadow`
- `popover-arrow-size`: `0.6875rem`
- `popover-padding`: `0.75rem 1rem`
- `overlay-enter-animation-duration`: `120ms`
- `overlay-enter-animation-timing-function`: `ease-out`
- `overlay-leave-animation-duration`: `100ms`
- `overlay-leave-animation-timing-function`: `ease-out`
- `overlay-hidden-transform`: `translateY(-0.25rem)`

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/popover/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
