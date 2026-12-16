import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { BackdropClickDialogComponent } from './components/backdrop-click-dialog.component'

@Component({
    selector: 'nb-dialog-backdrop-click',
    templateUrl: './dialog-backdrop-click.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogBackdropClickComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithBackdropClick() {
        this.open(true)
    }

    openWithoutBackdropClick() {
        this.open(false)
    }

    protected open(closeOnBackdropClick: boolean) {
        const context = closeOnBackdropClick
            ? { title: 'Closes on a backdrop click', text: 'A click on the backdrop, outside the dialog, closes it.' }
            : { title: 'Stays open on a backdrop click', text: 'A click on the backdrop leaves it open, e.g. so a form doesn\'t lose what was typed in it: close it with the button or Escape.' }
        this.dialogService.open(BackdropClickDialogComponent, { closeOnBackdropClick, context })
    }
}
