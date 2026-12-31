import { ComponentRef, computed, Signal, signal } from '@angular/core'
import { Observable, Subject } from 'rxjs'

import { disposeAfterBackdrop } from '../cdk/overlay/overlay-backdrop'
import { NbOverlayRef } from '../cdk/overlay/mapping'
import { animateDialog } from './dialog-animation'
import { NbSheetDetent } from './dialog-config'
import { NbSheetDetents } from './sheet-detents'

/**
 * A dialog `NbDialogService.open` opened: `close` closes it with a result, which `onClose` emits, `componentRef` is
 * the rendered component, as with `NbWindowRef`, and `onBackdropClick` the clicks on its backdrop. The dialog's
 * component can inject it.
 */
export class NbDialogRef<T, R = unknown> {

    /**
     * The rendered component, for a dialog opened with a component (not a template).
     */
    componentRef?: ComponentRef<T>

    /**
     * Emits the clicks on the backdrop, whether or not they close the dialog.
     */
    readonly onBackdropClick: Observable<MouseEvent>
    protected onClose$ = new Subject<R | undefined>()
    /**
     * Emits the result the dialog closes with: `undefined` when it's closed without one, e.g. by its backdrop.
     */
    readonly onClose: Observable<R | undefined> = this.onClose$.asObservable()

    /**
     * @param sheet Whether the dialog is a sheet, which slides back down as it closes rather than fading.
     */
    constructor(protected overlayRef: NbOverlayRef, protected sheet = false) {
        this.onBackdropClick = this.overlayRef.backdropClick()
    }

    protected readonly detents = signal<NbSheetDetents | undefined>(undefined)

    /**
     * The detent a sheet with `sheetDetents` is at, as they give it, e.g. `50%`, following drags as they settle;
     * `undefined` for a dialog without detents.
     */
    readonly sheetDetent: Signal<NbSheetDetent | undefined> = computed(() => this.detents()?.detent())

    /** Moves a sheet with `sheetDetents` to one of them, e.g. to `100%` as a search in it starts. */
    setSheetDetent(detent: NbSheetDetent) {
        this.detents()?.moveTo(detent)
    }

    /** @internal */
    attachSheetDetents(detents: NbSheetDetents) {
        this.detents.set(detents)
    }

    protected closing = false

    /**
     * Closes the dialog: it fades out, then it's removed and `onClose` emits `res`. Closing it again meanwhile does
     * nothing.
     */
    close(res?: R) {
        if (this.closing) {
            return
        }
        this.closing = true
        // The backdrop fades out along with the pane, and the overlay goes once both have.
        this.overlayRef.detachBackdrop()
        const detents = this.detents()
        const closed = animateDialog(this.overlayRef.overlayElement, false, this.sheet)
        // The page follows the sheet down as it goes.
        detents?.track()
        void closed.then(() => {
            detents?.destroy()
            this.overlayRef.detach()
            disposeAfterBackdrop(this.overlayRef)
            this.onClose$.next(res)
            this.onClose$.complete()
        })
    }
}
