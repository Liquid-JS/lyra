import { afterNextRender, Component, inject, ViewEncapsulation } from '@angular/core'
import { NbCardComponent, NbDialogService } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/** A sheet's content: a card of its own, empty, for a design's content. */
@Component({
    template: '<nb-card></nb-card>',
    imports: [NbCardComponent]
})
export class SheetContentComponent {}

/**
 * A sheet, as the dialog service opens one at a phone's width: with its handle, at a detent of half the screen, which
 * only sets its height. The sheet is tagged once it's open, as the service, not this template, renders it. The room
 * above the handle, its margin in code, is inside its box, where the kit draws it.
 */
@Component({
    template: `
        <div class="specimens">
            <p>A sheet opens over this page.</p>
        </div>
    `,
    styles: `
        nb-dialog-container[data-kit] > .nb-sheet-handle {
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding-top: var(--dialog-sheet-handle-margin);
        }

        nb-dialog-container[data-kit] > .nb-sheet-handle::before {
            margin: 0;
        }
    `,
    encapsulation: ViewEncapsulation.None
})
export class SheetSpecimenComponent {
    private readonly dialogs = inject(NbDialogService)

    constructor() {
        afterNextRender(() => {
            this.dialogs.open(SheetContentComponent, { sheet: true, sheetDetents: ['50%', '100%'], hasBackdrop: false, autoFocus: false })
            setTimeout(() => document.querySelector('nb-dialog-container')?.setAttribute('data-kit', kit('sheet', {})), 600)
        })
    }
}
