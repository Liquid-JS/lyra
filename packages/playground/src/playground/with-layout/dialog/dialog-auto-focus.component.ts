import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { AutoFocusDialogComponent } from './components/auto-focus-dialog.component'

@Component({
    selector: 'nb-dialog-auto-focus',
    templateUrl: './dialog-auto-focus.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogAutoFocusComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithAutoFocus() {
        this.open(true)
    }

    openWithoutAutoFocus() {
        this.open(false)
    }

    protected open(autoFocus: boolean) {
        const context = autoFocus
            ? { title: 'With auto focus', text: 'Its first control, the Close button, has the focus as it opens, so Enter closes it. The focus stays in the dialog, and goes back to the button that opened it.' }
            : { title: 'Without auto focus', text: 'The dialog itself has the focus as it opens, not a control in it: Tab goes to the Close button. The focus stays in the dialog, and goes back to the button that opened it.' }
        this.dialogService.open(AutoFocusDialogComponent, { autoFocus, context })
    }
}
