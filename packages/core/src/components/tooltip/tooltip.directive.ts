import {
    AfterViewInit,
    computed,
    DestroyRef,
    Directive,
    effect,
    ElementRef,
    inject,
    input,
    OnChanges,
    OnDestroy,
    OnInit,
    output,
    TemplateRef,
    untracked
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { skip } from 'rxjs/operators'

import { NbComponentOrCustomStatus } from '../component-status'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbValidationRef } from '../validation-ref'
import { NbKeysRef } from '../keys-ref'
import { NbAdjustment, NbPosition, NbPositionValues, NbAdjustmentValues } from '../cdk/overlay/overlay-position'
import { NbTrigger, NbTriggerValues } from '../cdk/overlay/overlay-trigger'
import { NbDynamicOverlay } from '../cdk/overlay/dynamic/dynamic-overlay'
import { NbDynamicOverlayHandler, nbCreateDynamicOverlayHandler } from '../cdk/overlay/dynamic/dynamic-overlay-handler'
import { NbOverlayConfig } from '../cdk/overlay/mapping'
import { NbIconConfig } from '../icon/icon.component'
import { NbTooltipComponent } from './tooltip.component'

let lastTooltipId = 0

/**
 * Shows a short hint, text and/or an icon, beside its host element.
 *
 * ### Installation
 *
 * Import `NbTooltipDirective` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbTooltipDirective],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * @stacked-example(Showcase, tooltip/tooltip-showcase.component)
 *
 * `nbTooltipIcon` adds an icon before the text, or stands alone:
 * @stacked-example(With Icon, tooltip/tooltip-with-icon.component)
 *
 * `nbTooltipPlacement` places it on a side of the host, as a popover's does:
 * @stacked-example(Placements, tooltip/tooltip-placements.component)
 *
 * A text tooltip on an element with a keyboard shortcut (`nbKeys`) ends with its keys in parentheses, as Windows and
 * KDE write them, where shortcuts show (`NbComponentDefaults.keys.show`): `Bold (⌘B)` on a Mac, `Bold (Ctrl+B)`
 * elsewhere. Assistive tech reads the description without them, as it reads the host's `aria-keyshortcuts`.
 * `nbTooltipKeys` names the keys of a shortcut bound elsewhere, e.g. by `bindNbKeys`; both come with `NbKeysDirective`:
 *
 * ```html
 * <button nbButton ghost size="small" aria-label="Bold" nbTooltip="Bold" nbKeys="Mod+B">
 *   <nb-icon icon="bold-outline" />
 * </button>
 * ```
 * @stacked-example(Keyboard shortcuts, tooltip/tooltip-keys.component)
 *
 * A template shows richer content, such as a few lines, with a shortcut where it says, e.g. in a `kbd` with
 * `nbKeysLabel`. `nbTooltipContext` is the template's `$implicit` context. Keep it to text and icons: a tooltip can't
 * be reached with the keyboard, so it must not hold links or buttons (use a popover for those).
 *
 * ```html
 * <button nbButton [nbTooltip]="draft" [nbKeys]="{ action: 'save' }">Save</button>
 * <ng-template #draft>Save the draft <kbd [nbKeysLabel]="{ action: 'save' }"></kbd></ng-template>
 * ```
 * @stacked-example(Template content, tooltip/tooltip-template.component)
 *
 * `nbTooltipArrow` set to `false` leaves out its arrow, as desktops' tooltips have none; a theme leaves it out of
 * every tooltip with `tooltip-arrow-size: 0`.
 *
 * `nbTooltipStatus` colours it:
 * @stacked-example(Colored Tooltips, tooltip/tooltip-colors.component)
 *
 * While it shows, the tooltip describes its host element (`aria-describedby`), so assistive technologies read it.
 *
 * `nbTooltipTrigger` sets what shows and hides it:
 *
 * - `hint` (default) shows it while the mouse is over the host or the keyboard focus is in it, and hides it on
 * Escape.
 * - `hover` is `hint` for the mouse only, and keeps the tooltip open while the mouse moves into it.
 * - `click` shows it on a click on the host and hides it on a click anywhere else, and on Escape.
 * - `focus` shows it while the focus is in the host, and hides it on a click outside.
 * - `noop` leaves it to `show()`, `hide()` and `toggle()`.
 */
@Directive({
    selector: '[nbTooltip]',
    exportAs: 'nbTooltip'
})
export class NbTooltipDirective implements OnInit, OnChanges, AfterViewInit, OnDestroy {
    protected readonly hostRef = inject(ElementRef)
    protected readonly destroyRef = inject(DestroyRef)

    protected tooltipComponent = NbTooltipComponent
    protected dynamicOverlay?: NbDynamicOverlay
    /** Whether `show()` was called before the tooltip was built. */
    protected openOnBuild = false
    protected readonly tooltipId = `nb-tooltip-${lastTooltipId++}`
    // A host with `nbValidation` binds its own `aria-describedby`; the tooltip joins its descriptions.
    protected readonly validation = inject(NbValidationRef, { self: true, optional: true })
    // A host with `nbKeys` or `nbTooltipKeys` has a shortcut, which a text tooltip ends with.
    protected readonly keysRef = inject(NbKeysRef, { self: true, optional: true })
    protected describing = false

    /** The hint: text, or a template. Without text or an icon the tooltip doesn't show. */
    readonly content = input<string | TemplateRef<unknown>>(undefined, { alias: 'nbTooltip' })

    /** The `$implicit` context of a template in `nbTooltip`. */
    readonly templateContext = input<unknown>(undefined, { alias: 'nbTooltipContext' })

    /**
     * The side of the host the tooltip opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a
     * corner such as `top-start`, above the host and lined up with its start, or `end-bottom`.
     */
    readonly position = input<NbPosition, NbPositionValues>(NbPosition.TOP, {
        alias: 'nbTooltipPlacement',
        transform: (value) => value as NbPosition
    })

    /**
     * The order in which other sides are tried when the tooltip doesn't fit the viewport: `clockwise` (default),
     * `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a
     * corner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`; `vertical` then tries the other edge,
     * and from a side's middle its corners first, so it stays above or below the host.
     */
    readonly adjustment = input<NbAdjustment, NbAdjustmentValues>(NbAdjustment.CLOCKWISE, {
        alias: 'nbTooltipAdjustment',
        transform: (value) => value as NbAdjustment
    })

    /** A class for the overlay pane. */
    readonly tooltipClass = input('', { alias: 'nbTooltipClass' })

    /** Shows the arrow that points at the host (`true` by default), as a popover's `nbPopoverArrow`. */
    readonly arrow = input<boolean, NbBooleanInput>(true, { alias: 'nbTooltipArrow', transform: convertToBoolProperty })

    /** An icon before the text: its name, or an `NbIconConfig` with its pack, status or options. */
    readonly icon = input<string | NbIconConfig>(undefined, { alias: 'nbTooltipIcon' })

    /** Colours the tooltip: `basic`, `primary`, `success`, `info`, `warning`, `danger` or `control`. */
    readonly status = input<NbComponentOrCustomStatus>(undefined, { alias: 'nbTooltipStatus' })

    /** What shows and hides the tooltip: `hint` (default), `hover`, `click`, `focus` or `noop`. */
    readonly trigger = input<NbTrigger, NbTriggerValues>(NbTrigger.HINT, {
        alias: 'nbTooltipTrigger',
        transform: (value) => value as NbTrigger
    })

    /** The distance from the host, in pixels; read once, when the directive initialises. */
    readonly offset = input(8, { alias: 'nbTooltipOffset' })

    /** Keeps the tooltip closed. */
    readonly disabled = input<boolean, NbBooleanInput>(false, {
        alias: 'nbTooltipDisabled',
        transform: convertToBoolProperty
    })

    /** Emits when the tooltip opens or closes, after the view initialises. */
    readonly nbTooltipShowStateChange = output<{ isShown: boolean }>()

    /** The context the tooltip renders its icon, status and template with. */
    readonly context = computed(() => {
        const icon = this.icon()
        const status = this.status()
        const templateContext = this.templateContext()
        const keys = this.keysRef?.label()
        return {
            id: this.tooltipId,
            ...(icon !== undefined && { icon }),
            ...(status !== undefined && { status }),
            ...(templateContext !== undefined && { templateContext }),
            ...(keys !== undefined && { keys })
        }
    })

    protected readonly overlayConfig = computed<NbOverlayConfig>(() => ({
        panelClass: this.arrow() ? this.tooltipClass() : [this.tooltipClass(), 'nb-overlay-no-arrow'].filter(Boolean)
    }))

    get isShown(): boolean {
        return !!(this.dynamicOverlay && this.dynamicOverlay.isAttached)
    }

    protected readonly dynamicOverlayHandler =
        inject(NbDynamicOverlayHandler, { optional: true, self: true }) ?? nbCreateDynamicOverlayHandler()

    constructor() {
        // The host's shortcut isn't an input, so its changes, e.g. as a mouse is plugged in, rebuild the tooltip here.
        const keysRef = this.keysRef
        if (keysRef) {
            effect(() => {
                keysRef.label()
                untracked(() => this.dynamicOverlay && this.rebuild())
            })
        }
    }

    ngOnInit() {
        this.dynamicOverlayHandler.host(this.hostRef).componentType(this.tooltipComponent).offset(this.offset())
    }

    ngOnChanges() {
        this.rebuild()
    }

    ngAfterViewInit() {
        this.dynamicOverlay = this.configureDynamicOverlay().build()

        this.dynamicOverlay.isShown
            .pipe(skip(1), takeUntilDestroyed(this.destroyRef))
            .subscribe((isShown: boolean) => this.nbTooltipShowStateChange.emit({ isShown }))
        this.dynamicOverlay.isShown
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((isShown: boolean) => this.describeHost(isShown))
        if (this.openOnBuild) {
            this.dynamicOverlay.show()
        }
    }

    /** Applies settings changed in code; bindings apply on their own. */
    rebuild() {
        this.dynamicOverlay = this.configureDynamicOverlay().rebuild()
    }

    /**
     * Opens the tooltip. Called before the view initialises, e.g. from an effect as the page starts, it opens once the
     * tooltip is built.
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
        this.describeHost(false)
        this.dynamicOverlayHandler.destroy()
    }

    /** Adds the shown tooltip to the host's `aria-describedby`, or takes it away. */
    protected describeHost(describe: boolean) {
        if (describe === this.describing) {
            return
        }
        this.describing = describe
        if (this.validation) {
            if (describe) {
                this.validation.addDescription(this.tooltipId)
            } else {
                this.validation.removeDescription(this.tooltipId)
            }
            return
        }
        const host: HTMLElement = this.hostRef.nativeElement
        const ids = (host.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((id) => id && id !== this.tooltipId)
        if (describe) {
            ids.push(this.tooltipId)
        }
        if (ids.length) {
            host.setAttribute('aria-describedby', ids.join(' '))
        } else {
            host.removeAttribute('aria-describedby')
        }
    }

    protected configureDynamicOverlay() {
        const content = this.content()
        return this.dynamicOverlayHandler
            .position(this.position())
            .trigger(this.trigger())
        // Without text or an icon the tooltip would be an empty bubble.
            .disabled(this.disabled() || ((content == null || content === '') && !this.icon()))
            .adjustment(this.adjustment())
            .content(content)
            .context(this.context())
            .overlayConfig(this.overlayConfig())
    }
}
