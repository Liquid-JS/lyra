import {
    AfterViewInit,
    computed,
    DestroyRef,
    Directive,
    ElementRef,
    inject,
    input,
    OnChanges,
    OnDestroy,
    OnInit,
    output,
    signal
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'

import { skip } from 'rxjs/operators'
import { NbDynamicOverlay, NbDynamicOverlayController } from '../cdk/overlay/dynamic/dynamic-overlay'
import { NbDynamicOverlayHandler, nbCreateDynamicOverlayHandler } from '../cdk/overlay/dynamic/dynamic-overlay-handler'
import { NbAdjustment, NbPosition, NbPositionValues, NbAdjustmentValues } from '../cdk/overlay/overlay-position'
import { NbOverlayContent } from '../cdk/overlay/overlay-service'
import { NbTrigger, NbTriggerValues } from '../cdk/overlay/overlay-trigger'
import { NbOverlayConfig } from '../cdk/overlay/mapping'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbPopoverComponent } from './popover.component'

let lastPopoverId = 0

/**
 * Opens a popover with a template, a component or a text beside its host element.
 *
 * @stacked-example(Showcase, popover/popover-showcase.component)
 *
 * A template, with `nbPopoverContext` as its `$implicit` context, e.g. the item it's about:
 *
 * ```html
 * <button [nbPopover]="templateRef" [nbPopoverContext]="item"></button>
 * <ng-template #templateRef let-item>
 *   <span>{{ item.name }}</span>
 * </ng-template>
 * ```
 * ### Installation
 *
 * Import `NbPopoverDirective` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbPopoverDirective],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * A component:
 *
 * ```html
 * <button [nbPopover]="MyPopoverComponent"></button>
 * ```
 *
 * A component gets `nbPopoverContext` as its inputs. `popover-padding` pads a text: a template or a component brings
 * its own, e.g. an `nb-card`'s body.
 *
 * A text:
 *
 * ```html
 * <button nbPopover="Hello, Popover!"></button>
 * ```
 *
 * `nbPopoverPlacement` places it on a side of the host: `top` (default), `bottom`, `left`, `right`, `start` or `end`,
 * or at a corner, e.g. `top-start`:
 * @stacked-example(Placements, popover/popover-placements.component)
 *
 * Where the popover doesn't fit the viewport, it moves to another side, `clockwise` by default; `nbPopoverAdjustment`
 * picks another order, or `noop` keeps the placement:
 *
 * ```html
 * <button nbPopover="Hello, Popover!" nbPopoverAdjustment="noop"></button>
 * ```
 *
 * `nbPopoverTrigger` sets what shows and hides it:
 *
 * - `click` (default) shows it on a click on the host and hides it on a click anywhere else, including the popover,
 * except an overlay opened from it (such as a select's options), and on Escape. The host gets `aria-expanded` and
 * `aria-controls`, as a disclosure button.
 * - `hint` shows it while the mouse is over the host or the keyboard focus is in it, and hides it on Escape.
 * - `hover` is `hint` for the mouse only, and keeps the popover open while the mouse moves into it, so its content
 * can be used.
 * - `focus` shows it while the focus is in the host or the popover, and hides it on a click outside both.
 * - `contextmenu` shows it where the pointer is, on a right click or a touch held on the host, and at the host with the
 * ContextMenu key or Shift+F10, as a context menu's `contextmenu` trigger does; it hides as `click`'s does.
 * - `noop` leaves it to `show()`, `hide()` and `toggle()`.
 * @stacked-example(Available Triggers, popover/popover-modes.component.html)
 *
 * While the popover is open, its host has the `overlay-open` class, whatever the trigger, e.g. for a toolbar button
 * that shows pressed while its popover is open:
 *
 * ```css
 * [nbButton].overlay-open {
 *   background-color: var(--button-ghost-basic-active-background-color);
 * }
 * ```
 *
 * `noop` fits a popover the app controls, e.g. shown after a request or a validation check:
 * @stacked-example(Manual Control, popover/popover-noop.component)
 *
 * `show()` works with any trigger, and as the page starts too, e.g. from an effect that reads a state in the URL: called
 * before the view initialises, it opens the popover once it's built. A popover shown from code closes as its trigger
 * closes it; with `noop`, only `hide()` does.
 *
 * `nbPopoverArrow` set to `false` leaves out the arrow, e.g. for a popover that's a menu, as on macOS; a theme leaves
 * it out of every popover with `popover-arrow-size: 0`. A context menu has none.
 *
 * The settings are inputs, so bindings can change them while the popover is in use, and it follows at once:
 * @stacked-example(Popover Settings, popover/popover-dynamic.component)
 *
 * It fades in from the theme's `overlay-hidden-transform`, a slight drop, and out to it, over the times and
 * curves of the `overlay-enter-animation-*` and `overlay-leave-animation-*` variables, as lists, pickers and
 * context menus do. With a duration of `0`, an animation of the app's own on `nb-popover` takes over; Lyra's never
 * replaces or restarts it.
 * @additional-example(Template Ref, popover/popover-template-ref.component)
 * @additional-example(Custom Component, popover/popover-custom-component.component)
 * */
@Directive({
    selector: '[nbPopover]',
    exportAs: 'nbPopover',
    host: {
    // A host the popover opens from on click says whether it's open, and what it opens, as a disclosure does.
        '[attr.aria-expanded]': 'discloses() ? expanded() : null',
        '[attr.aria-controls]': 'discloses() && expanded() ? containerId : null',
        // Whatever opened it, e.g. for a button that shows pressed while its popover is open.
        '[class.overlay-open]': 'expanded()'
    }
})
export class NbPopoverDirective implements NbDynamicOverlayController, OnChanges, AfterViewInit, OnDestroy, OnInit {
    protected readonly hostRef = inject(ElementRef)
    protected readonly destroyRef = inject(DestroyRef)

    protected popoverComponent = NbPopoverComponent
    protected dynamicOverlay?: NbDynamicOverlay
    /** Whether `show()` was called before the popover was built. */
    protected openOnBuild = false

    /** The popover's content: a template, a component or a text. */
    readonly content = input<NbOverlayContent>(undefined, { alias: 'nbPopover' })

    /** A template's `$implicit` context, or a component's inputs. */
    readonly context = input<object>({}, { alias: 'nbPopoverContext' })

    /**
     * The side of the host the popover opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a
     * corner such as `top-start`, above the host and lined up with its start, or `end-bottom`.
     */
    readonly position = input<NbPosition, NbPositionValues>(NbPosition.TOP, {
        alias: 'nbPopoverPlacement',
        transform: (value) => value as NbPosition
    })

    /**
     * The order in which other sides are tried when the popover doesn't fit the viewport: `clockwise` (default),
     * `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a
     * corner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`; `vertical` then tries the other edge,
     * and from a side's middle its corners first, so it stays above or below the host.
     */
    readonly adjustment = input<NbAdjustment, NbAdjustmentValues>(NbAdjustment.CLOCKWISE, {
        alias: 'nbPopoverAdjustment',
        transform: (value) => value as NbAdjustment
    })

    /** What shows and hides the popover: `click` (default), `hover`, `hint`, `focus`, `contextmenu` or `noop`. */
    readonly trigger = input<NbTrigger, NbTriggerValues>(NbTrigger.CLICK, {
        alias: 'nbPopoverTrigger',
        transform: (value) => value as NbTrigger
    })

    /** The distance from the host, in pixels. */
    readonly offset = input(15, { alias: 'nbPopoverOffset' })

    /** Keeps the popover closed; a disabled popover doesn't open on its trigger. */
    readonly disabled = input<boolean, NbBooleanInput>(false, {
        alias: 'nbPopoverDisabled',
        transform: convertToBoolProperty
    })

    /**
     * Classes, space-separated, for the overlay pane (`.cdk-overlay-pane`) that holds the `nb-popover`, not for the
     * popover itself: style it as `.my-class nb-popover`, or size the pane.
     */
    readonly popoverClass = input('', { alias: 'nbPopoverClass' })

    /**
     * Shows the arrow that points at the host (`true` by default). Without it, e.g. for a popover that's a menu, a
     * smaller `nbPopoverOffset` brings it closer to the host.
     */
    readonly arrow = input<boolean, NbBooleanInput>(true, { alias: 'nbPopoverArrow', transform: convertToBoolProperty })

    /** Emits when the popover opens or closes, after the view initialises. */
    readonly nbPopoverShowStateChange = output<{ isShown: boolean }>()

    protected readonly overlayConfig = computed<NbOverlayConfig>(() => ({
        panelClass: this.arrow() ? this.popoverClass() : [this.popoverClass(), 'nb-overlay-no-arrow'].filter(Boolean)
    }))

    protected readonly expanded = signal(false)
    protected readonly containerId = `nb-popover-${lastPopoverId++}`
    protected readonly discloses = computed(() => this.trigger() === NbTrigger.CLICK)

    get isShown(): boolean {
        return !!(this.dynamicOverlay && this.dynamicOverlay.isAttached)
    }

    protected readonly dynamicOverlayHandler =
        inject(NbDynamicOverlayHandler, { optional: true, self: true }) ?? nbCreateDynamicOverlayHandler()

    ngOnInit() {
        this.dynamicOverlayHandler.host(this.hostRef).componentType(this.popoverComponent)
    }

    ngOnChanges() {
        this.rebuild()
    }

    ngAfterViewInit() {
        this.dynamicOverlay = this.configureDynamicOverlay().build()

        const overlay = this.dynamicOverlay
        overlay.isShown.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((isShown: boolean) => {
            this.expanded.set(isShown)
            overlay.containerElement?.setAttribute('id', this.containerId)
        })
        overlay.isShown
            .pipe(skip(1), takeUntilDestroyed(this.destroyRef))
            .subscribe((isShown: boolean) => this.nbPopoverShowStateChange.emit({ isShown }))
        if (this.openOnBuild) {
            overlay.show()
        }
    }

    /** Applies settings changed in code; bindings apply on their own. */
    rebuild() {
        this.dynamicOverlay = this.configureDynamicOverlay().rebuild()
    }

    /**
     * Opens the popover. Called before the view initialises, e.g. from an effect as the page starts, it opens once the
     * popover is built.
     */
    show() {
        if (this.dynamicOverlay) {
            this.dynamicOverlay.show()
        } else {
            this.openOnBuild = true
        }
    }

    hide() {
        if (this.dynamicOverlay) {
            this.dynamicOverlay.hide()
        } else {
            this.openOnBuild = false
        }
    }

    toggle() {
        if (this.dynamicOverlay) {
            this.dynamicOverlay.toggle()
        } else {
            this.openOnBuild = !this.openOnBuild
        }
    }

    ngOnDestroy() {
        this.dynamicOverlayHandler.destroy()
    }

    protected configureDynamicOverlay() {
        return this.dynamicOverlayHandler
            .position(this.position())
            .trigger(this.trigger())
            .disabled(this.disabled())
            .offset(this.offset())
            .adjustment(this.adjustment())
            .content(this.content())
            .context(this.context())
            .overlayConfig(this.overlayConfig())
    }
}
