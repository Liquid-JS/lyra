import {
    afterNextRender,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ComponentRef,
    computed,
    DestroyRef,
    ElementRef,
    EmbeddedViewRef,
    inject,
    Injector,
    OnDestroy,
    OnInit,
    signal,
    viewChild
} from '@angular/core'
import { InputModalityDetector } from '@angular/cdk/a11y'
import { fromEvent, merge, Observable, Subscription } from 'rxjs'

import { NbComponentPortal, NbPortalOutletDirective, NbTemplatePortal } from '../cdk/overlay/mapping'
import { NbFocusTrap, NbFocusTrapFactoryService } from '../cdk/a11y/focus-trap'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbDialogConfig, nbDialogAnchor, nbDialogShowsAnchored } from './dialog-config'
import { NbSheetDetents } from './sheet-detents'

/** @internal */
declare const $localize: NbLocalize

/** The side of an anchored dialog that faces its anchor, where its arrow is. */
type NbArrowSide = 'top' | 'bottom' | 'left' | 'right'

// What names a dialog whose config doesn't say: its card's header, or else its first heading.
const NB_DIALOG_TITLE = 'nb-card-header, h1, h2, h3, h4, h5, h6'
let lastDialogTitleId = 0

// What a phone's home bar adds below a sheet's content: what the sheet's offset and the content's own bottom padding,
// as much of it as `--nb-sheet-safe-area-overlap` says, leave of it.
const SHEET_PADDING_BOTTOM = `max(0px, calc(
    var(--nb-safe-area-bottom, env(safe-area-inset-bottom, 0px)) - var(--nb-sheet-offset, 0px) - var(--nb-sheet-safe-area-overlap, 0px)
))`

// A length of zero in any unit, e.g. `0` or `0px`.
function isZeroLength(length: string) {
    return /^\s*[+-]?(0+\.?0*|\.0+)[a-z%]*\s*$/i.test(length)
}

/**
 * The element a dialog's content renders in: it carries the dialog's role and ARIA attributes, and traps the focus
 * while it's open, returning it when it closes, to its `anchor` if it has one. With `autoFocus` it gives the focus to
 * its first focusable element; without, a modal one takes it itself and one without a backdrop leaves it where it is.
 * An anchored one has the `anchored` class, and `arrow-top`, `arrow-bottom`, `arrow-left` or `arrow-right` for its
 * side that faces the anchor, with `--nb-dialog-arrow-offset` along it to the anchor's middle.
 */
@Component({
    selector: 'nb-dialog-container',
    // A sheet's handle comes first, over the room the content's top padding makes for it: a button where it resizes or
    // closes the sheet, as iOS's grabber and Android's drag handle are.
    template: `
        @if (handle === 'button') {
            <button type="button" class="nb-sheet-handle" #handleButton
                [attr.aria-label]="handleLabel()"
                (pointerdown)="detents()?.dragFrom($event)"
                (click)="cycle()"
                (keydown)="onHandleKey($event)"></button>
        } @else if (handle === 'drawn') {
            <span class="nb-sheet-handle" aria-hidden="true"></span>
        }
        <ng-template nbPortalOutlet />
    `,
    // The overlay pane is capped to the viewport, and a dialog keeps 1rem from its edges, e.g. on a phone; dialogs taller
    // or wider than that scroll instead of overflowing it.
    // A sheet spans the screen up to 36rem, its content flush with the bottom and clear of a phone's home bar, sharing
    // its space with as much of the content's own bottom padding as `--nb-sheet-safe-area-overlap` says, e.g. a card's.
    // With `sheetOffset` it floats that far from the screen's sides and bottom, its corners round, the offset sharing
    // the home bar's space too. Its handle is the theme's, as `::before`.
    // A full-screen dialog fills the window, its content stretched as a flex item, whatever its own display; with
    // `fullScreenSafeArea`, the content is padded clear of a phone's notch, home bar and rounded corners, its own top
    // and bottom padding sharing their space as a sheet's does.
    // What draws the dialog takes its shape: the content, or the card that a content component's template is.
    // A card that draws it is kept to the room, its body scrolling, so its shadow shows round it.
    styles: `
        :host { display: block; max-width: 100%; max-height: 100%; overflow: auto; overscroll-behavior: contain; }
        /* It takes the focus itself only so that the focus is in it, with nothing to show the keyboard there. */
        :host:focus { outline: none; }
        :host(:not(.sheet):not(.full-screen)) { max-width: calc(100vw - 2rem); max-height: calc(100dvh - 2rem); }
        :host(.full-screen) { display: flex; flex-direction: column; width: 100vw; height: 100dvh; }
        :host(.full-screen) ::ng-deep > :not(.nb-sheet-handle),
        :host(.full-screen) ::ng-deep > :not(nb-card) > nb-card:only-child { flex: 1 0 auto; margin: 0; border-radius: 0; }
        :host(.full-screen) ::ng-deep > :has(> nb-card:only-child):not(nb-card) { display: flex; flex-direction: column; }
        :host(.full-screen.safe-area) ::ng-deep > :not(.nb-sheet-handle):not(:has(> nb-card:only-child)),
        :host(.full-screen.safe-area) ::ng-deep > nb-card,
        :host(.full-screen.safe-area) ::ng-deep > :not(nb-card) > nb-card:only-child {
            padding: max(0px, calc(
                var(--nb-safe-area-top, env(safe-area-inset-top, 0px)) - var(--nb-sheet-safe-area-overlap, 0px)
            )) var(--nb-safe-area-right, env(safe-area-inset-right, 0px)) max(0px, calc(
                var(--nb-safe-area-bottom, env(safe-area-inset-bottom, 0px)) - var(--nb-sheet-safe-area-overlap, 0px)
            )) var(--nb-safe-area-left, env(safe-area-inset-left, 0px));
        }
        :host(:not(.full-screen):has(> nb-card:only-of-type, > :not(nb-card) > nb-card:only-child)) {
            display: flex; flex-direction: column; overflow: visible;
        }
        :host(:not(.full-screen)) ::ng-deep > :not(nb-card):has(> nb-card:only-child) {
            display: flex; flex-direction: column; min-height: 0;
        }
        :host(:not(.full-screen)) ::ng-deep > nb-card:only-child,
        :host(:not(.full-screen)) ::ng-deep > :not(nb-card) > nb-card:only-child { min-height: 0; }
        :host(.sheet) { width: 100vw; max-width: 36rem; }
        /* At a detent, the content fills the sheet's height, a card's body scrolling. */
        :host(.detents) { display: flex; flex-direction: column; }
        :host(.detents) ::ng-deep > :not(.nb-sheet-handle),
        :host(.detents) ::ng-deep > :not(nb-card) > nb-card:only-child { flex: 1 1 auto; min-height: 0; }
        :host(.detents) ::ng-deep > :not(nb-card):not(.nb-sheet-handle):not(:has(> nb-card:only-child)) { overflow: auto; }
        :host(.sheet.floating) {
            width: calc(100vw - 2 * var(--nb-sheet-offset));
            margin: 0 var(--nb-sheet-offset) var(--nb-sheet-offset);
        }
        :host(.sheet) ::ng-deep > :not(.nb-sheet-handle),
        :host(.sheet) ::ng-deep > :not(nb-card) > nb-card:only-child { margin: 0; }
        :host(.sheet) ::ng-deep > :not(.nb-sheet-handle):not(:has(> nb-card:only-child)) { padding-bottom: ${SHEET_PADDING_BOTTOM}; }
        /* A card's is weak, so an app's own styles on its card win. Each in a rule of its own, as Angular scopes them. */
        :where(:host(.sheet)) ::ng-deep > :where(nb-card) { padding-bottom: ${SHEET_PADDING_BOTTOM}; }
        :where(:host(.sheet)) ::ng-deep > :where(:not(nb-card)) > :where(nb-card:only-child) {
            padding-bottom: ${SHEET_PADDING_BOTTOM};
        }
        :host(.sheet:not(.floating)) ::ng-deep > :not(.nb-sheet-handle):not(:has(> nb-card:only-child)),
        :host(.sheet:not(.floating)) ::ng-deep > nb-card,
        :host(.sheet:not(.floating)) ::ng-deep > :not(nb-card) > nb-card:only-child {
            border-end-start-radius: 0;
            border-end-end-radius: 0;
        }
    `,
    host: {
        '[class.sheet]': 'config.sheet',
        '[class.full-screen]': 'config.fullScreen && !config.sheet',
        '[class.safe-area]': 'config.fullScreenSafeArea',
        '[class.floating]': '!!sheetOffset',
        '[style.--nb-sheet-offset]': 'sheetOffset || null',
        '[class.sheet-handle]': '!!handle',
        '[class.anchored]': 'anchored',
        '[class]': 'arrowSide() ? "arrow-" + arrowSide() : ""',
        '[style.--nb-dialog-arrow-offset.px]': 'arrowOffset()',
        // Without a backdrop the page stays usable, so the dialog isn't modal.
        '[attr.aria-modal]': 'modal()',
        '[attr.role]': 'config.role',
        '[attr.aria-labelledby]': 'config.ariaLabelledBy ?? titleId()',
        '[attr.aria-describedby]': 'config.ariaDescribedBy',
        'tabindex': '-1'
    },
    // Hosted content may not use signals, so it's checked on every change detection.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NbPortalOutletDirective]
})
export class NbDialogContainerComponent implements OnInit, OnDestroy {
    protected readonly config = inject(NbDialogConfig)
    protected readonly elementRef = inject(ElementRef)
    protected readonly focusTrapFactory = inject(NbFocusTrapFactoryService)
    protected readonly injector = inject(Injector)
    protected readonly changeDetectorRef = inject(ChangeDetectorRef)
    protected readonly inputModality = inject(InputModalityDetector)

    readonly portalOutlet = viewChild.required(NbPortalOutletDirective)
    protected readonly handleButton = viewChild<ElementRef<HTMLButtonElement>>('handleButton')

    protected readonly texts = injectNbTexts('sheet', () => ({
        expand: $localize`:@@nb.sheet.expand:Expand sheet`,
        collapse: $localize`:@@nb.sheet.collapse:Collapse sheet`,
        close: $localize`:@@nb.sheet.close:Close sheet`
    }))

    /**
     * A sheet's handle: a `button` where it has detents to cycle through, or closes it as a swipe would, `drawn` where
     * it only shows, or none.
     */
    protected readonly handle: 'button' | 'drawn' | undefined = !this.config.sheet
        ? undefined
        : (this.config.sheetDetents?.length ?? 0) > 1
            ? 'button'
            : this.config.sheetHandle ? (this.config.closeOnBackdropClick ? 'button' : 'drawn') : undefined

    /** The sheet's detents, once the service has given them. */
    readonly detents = signal<NbSheetDetents | undefined>(undefined)

    /** Whether the dialog is modal: with its backdrop, at a detent from `sheetBackdropFrom` up for a sheet with one. */
    readonly modal = signal(this.config.hasBackdrop)

    /** Whether the handle grows the sheet, or takes it back to its smallest detent. */
    protected readonly expands = computed(() => this.detents()?.cycleExpands() ?? true)
    protected readonly handleLabel = () => {
        const texts = this.texts()
        const detents = this.detents()
        return !detents ? texts.close : this.expands() ? texts.expand : texts.collapse
    }

    /** A sheet's offset from the screen's edges, if it floats: none for a zero length, e.g. `0px`, which is flush. */
    protected readonly sheetOffset =
        this.config.sheet && this.config.sheetOffset && !isZeroLength(this.config.sheetOffset) ? this.config.sheetOffset : ''

    protected focusTrap?: NbFocusTrap

    /** The element the dialog is about, if it has one. */
    protected readonly anchor = nbDialogAnchor(this.config)
    /** Whether the dialog shows by its anchor. */
    protected readonly anchored = nbDialogShowsAnchored(this.config)
    protected readonly arrowSide = signal<NbArrowSide | undefined>(undefined)
    protected readonly arrowOffset = signal<number | undefined>(undefined)
    protected anchorSubscription?: Subscription

    /** The id of the dialog's own title, which names it when the config doesn't say what does. */
    protected readonly titleId = signal<string | undefined>(undefined)

    constructor() {
        // Once placed, it grows from its anchor, and an anchored one points at it.
        afterNextRender({ read: () => this.followAnchorPlacement() })
        inject(DestroyRef).onDestroy(() => this.anchorSubscription?.unsubscribe())
        afterNextRender(() => {
            if (this.config.ariaLabelledBy) {
                return
            }
            const title = (this.elementRef.nativeElement as HTMLElement).querySelector<HTMLElement>(NB_DIALOG_TITLE)
            if (title) {
                title.id ||= `nb-dialog-title-${lastDialogTitleId++}`
                this.titleId.set(title.id)
            }
        })
    }

    ngOnInit() {
        // A dialog without a backdrop leaves the page usable, so without `autoFocus` it leaves the focus there.
        if (!this.config.autoFocus && !this.config.hasBackdrop) {
            return
        }
        const element = this.elementRef.nativeElement as HTMLElement
        const focusTrap = this.focusTrapFactory.create(element)
        this.focusTrap = focusTrap
        focusTrap.blurPreviouslyFocusedElement()
        // The dialog's content is attached after the container starts, and renders with the next change detection, so
        // its first focusable element is there to take focus only once that has run. Without `autoFocus` the dialog
        // takes it: the element that opened it, behind it, doesn't keep it, e.g. for Space to open another.
        // Opened by a click or a tap, its first element doesn't show the focus ring, as a clicked button doesn't; a
        // browser shows it for focus from code once the keyboard has been used, e.g. in a field before the click.
        afterNextRender(() => {
            const pointer = ['mouse', 'touch'].includes(this.inputModality.mostRecentModality ?? '')
            // The handle is first in the sheet, but the focus goes to the content: Tab back reaches the handle.
            const handle = this.handleButton()?.nativeElement
            handle?.setAttribute('tabindex', '-1')
            const focused = this.config.autoFocus && focusTrap.focusInitialElement(pointer ? { focusVisible: false } : undefined)
            handle?.removeAttribute('tabindex')
            if (!focused) {
                element.focus({ preventScroll: true })
            }
        }, { injector: this.injector })
    }

    ngOnDestroy() {
        if (this.focusTrap && this.anchor instanceof HTMLElement && this.anchor.isConnected) {
            this.anchor.focus()
        } else {
            this.focusTrap?.restoreFocus()
        }
    }

    /**
     * Keeps an anchored dialog's arrow and the origin of its animation at the anchor as the overlay moves it.
     *
     * @param positionChange where the overlay placed it, each time it moves to another side
     */
    followAnchor(positionChange: Observable<unknown>) {
        this.anchorSubscription?.unsubscribe()
        const view = this.elementRef.nativeElement.ownerDocument.defaultView as Window | null
        this.anchorSubscription = merge(positionChange, view ? fromEvent(view, 'resize') : [])
            .subscribe(() => this.followAnchorPlacement())
    }

    /** Points the arrow and the pane's transform origin at the anchor's middle. */
    protected followAnchorPlacement() {
        const anchor = this.anchor
        const element = this.elementRef.nativeElement as HTMLElement
        const pane = element.parentElement
        if (!anchor?.isConnected || !pane) {
            return
        }
        const anchorRect = anchor.getBoundingClientRect()
        const x = anchorRect.left + anchorRect.width / 2
        const y = anchorRect.top + anchorRect.height / 2
        // Where the pane is laid out, whatever its animation's transform: from its offset parent, which isn't animated.
        const parentRect = pane.offsetParent?.getBoundingClientRect()
        const paneLeft = (parentRect?.left ?? 0) + pane.offsetLeft
        const paneTop = (parentRect?.top ?? 0) + pane.offsetTop
        pane.style.transformOrigin = `${x - paneLeft}px ${y - paneTop}px`
        if (!this.anchored) {
            return
        }
        const rect = {
            left: paneLeft + element.offsetLeft,
            top: paneTop + element.offsetTop,
            width: element.offsetWidth,
            height: element.offsetHeight
        }
        const right = rect.left + rect.width
        const bottom = rect.top + rect.height
        const side: NbArrowSide = rect.top >= anchorRect.bottom - 1
            ? 'top'
            : bottom <= anchorRect.top + 1
                ? 'bottom'
                : rect.left >= anchorRect.right - 1 ? 'left' : right <= anchorRect.left + 1 ? 'right' : 'top'
        const vertical = side === 'top' || side === 'bottom'
        const offset = vertical ? x - rect.left : y - rect.top
        this.arrowSide.set(side)
        this.arrowOffset.set(Math.round(Math.min(Math.max(offset, 0), vertical ? rect.width : rect.height)))
    }

    /** Gives the sheet its detents, which its handle then drives. */
    attachDetents(detents: NbSheetDetents) {
        this.detents.set(detents)
    }

    /** Sets whether the dialog is modal, e.g. a sheet below its `sheetBackdropFrom`; the focus stays in it only while it is. */
    setModal(modal: boolean) {
        this.modal.set(modal)
        if (this.focusTrap) {
            this.focusTrap.enabled = modal
        }
    }

    /** The handle's action: the next detent, or closing a sheet without detents, as a swipe down does. */
    protected cycle() {
        const detents = this.detents()
        if (detents) {
            detents.cycle()
        } else {
            this.closeSheet?.()
        }
    }

    /** Closes the dialog, for the handle of a sheet without detents. */
    closeSheet?: () => void

    /** Arrow keys step the detents one at a time, Home and End go to the smallest and the largest. */
    protected onHandleKey(event: KeyboardEvent) {
        const detents = this.detents()
        const steps: Record<string, number> = { ArrowUp: 1, ArrowDown: -1, PageUp: 1, PageDown: -1, Home: -Infinity, End: Infinity }
        const by = steps[event.key]
        if (!detents || by === undefined) {
            return
        }
        event.preventDefault()
        detents.step(by)
    }

    attachComponentPortal<T>(portal: NbComponentPortal<T>): ComponentRef<T> {
        return this.portalOutlet().attachComponentPortal(portal)
    }

    attachTemplatePortal<C>(portal: NbTemplatePortal<C>): EmbeddedViewRef<C> {
        return this.portalOutlet().attachTemplatePortal(portal)
    }

    /**
     * Renders the dialog and its attached content now.
     */
    detectChanges() {
        this.changeDetectorRef.detectChanges()
    }
}
