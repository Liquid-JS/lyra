import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { HasBackdropDialogComponent } from './components/has-backdrop-dialog.component'

@Component({
    selector: 'nb-dialog-has-backdrop',
    templateUrl: './dialog-has-backdrop.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogHasBackdropComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithBackdrop() {
        this.open(true)
    }

    openWithoutBackdrop() {
        this.open(false)
    }

    protected open(hasBackdrop: boolean) {
        const context = hasBackdrop
            ? { title: 'With a backdrop', text: 'The backdrop covers what\'s behind the dialog, which can\'t be used until it closes. A click on the backdrop closes it.' }
            : { title: 'Without a backdrop', text: 'What\'s behind the dialog can still be used while it\'s open: try the buttons that open it.' }
        this.dialogService.open(HasBackdropDialogComponent, { hasBackdrop, context })
    }
}
