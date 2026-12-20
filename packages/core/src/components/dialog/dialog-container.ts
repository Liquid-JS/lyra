import {
    afterNextRender,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ComponentRef,
    ElementRef,
    EmbeddedViewRef,
    inject,
    Injector,
    OnDestroy,
    OnInit,
    signal,
    viewChild
} from '@angular/core'

import { NbComponentPortal, NbPortalOutletDirective, NbTemplatePortal } from '../cdk/overlay/mapping'
import { NbFocusTrap, NbFocusTrapFactoryService } from '../cdk/a11y/focus-trap'
import { NbDialogConfig } from './dialog-config'

// What names a dialog whose config doesn't say: its card's header, or else its first heading.
const NB_DIALOG_TITLE = 'nb-card-header, h1, h2, h3, h4, h5, h6'
let lastDialogTitleId = 0

/**
 * The element a dialog's content renders in: it carries the dialog's role and ARIA attributes, and traps the focus
 * while it's open, returning it when it closes. With `autoFocus` it gives the focus to its first focusable element;
 * without, a modal one takes it itself and one without a backdrop leaves it where it is.
 */
@Component({
    selector: 'nb-dialog-container',
    template: '<ng-template nbPortalOutlet />',
    // The overlay pane is capped to the viewport, and a dialog keeps 1rem from its edges, e.g. on a phone; dialogs taller
    // or wider than that scroll instead of overflowing it.
    // A sheet spans the screen up to 36rem, its content flush with the bottom and clear of a phone's home bar, sharing
    // its space with as much of the content's own bottom padding as `--nb-sheet-safe-area-overlap` says, e.g. a card's.
    // A full-screen dialog fills the window, its content stretched as a flex item, whatever its own display.
    // What draws the dialog takes its shape: the content, or the card that a content component's template is.
    styles: `
        :host { display: block; max-width: 100%; max-height: 100%; overflow: auto; overscroll-behavior: contain; }
        /* It takes the focus itself only so that the focus is in it, with nothing to show the keyboard there. */
        :host:focus { outline: none; }
        :host(:not(.sheet):not(.full-screen)) { max-width: calc(100vw - 2rem); max-height: calc(100dvh - 2rem); }
        :host(.full-screen) { display: flex; flex-direction: column; width: 100vw; height: 100dvh; }
        :host(.full-screen) ::ng-deep > *,
        :host(.full-screen) ::ng-deep > :not(nb-card) > nb-card:only-child { flex: 1 0 auto; margin: 0; border-radius: 0; }
        :host(.full-screen) ::ng-deep > :has(> nb-card:only-child):not(nb-card) { display: flex; flex-direction: column; }
        :host(.sheet) { width: 100vw; max-width: 36rem; }
        :host(.sheet) ::ng-deep > * { margin: 0; }
        :host(.sheet) ::ng-deep > :not(:has(> nb-card:only-child)),
        :host(.sheet) ::ng-deep > nb-card,
        :host(.sheet) ::ng-deep > :not(nb-card) > nb-card:only-child {
            margin: 0;
            border-end-start-radius: 0;
            border-end-end-radius: 0;
            padding-bottom: max(0px, calc(
                var(--nb-safe-area-bottom, env(safe-area-inset-bottom, 0px)) - var(--nb-sheet-safe-area-overlap, 0px)
            ));
        }
    `,
    host: {
        '[class.sheet]': 'config.sheet',
        '[class.full-screen]': 'config.fullScreen && !config.sheet',
        // Without a backdrop the page stays usable, so the dialog isn't modal.
        '[attr.aria-modal]': 'config.hasBackdrop',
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

    readonly portalOutlet = viewChild.required(NbPortalOutletDirective)

    protected focusTrap?: NbFocusTrap

    /** The id of the dialog's own title, which names it when the config doesn't say what does. */
    protected readonly titleId = signal<string | undefined>(undefined)

    constructor() {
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
        afterNextRender(() => {
            if (!this.config.autoFocus || !focusTrap.focusInitialElement()) {
                element.focus({ preventScroll: true })
            }
        }, { injector: this.injector })
    }

    ngOnDestroy() {
        this.focusTrap?.restoreFocus()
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
