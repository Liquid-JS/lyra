import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbConfirmDialogOptions, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-confirm-buttons',
    templateUrl: './dialog-confirm-buttons.component.html',
    imports: [NbButtonComponent]
})
export class DialogConfirmButtonsComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly answer = signal('')

    private readonly question: NbConfirmDialogOptions = {
        title: 'Delete the project?',
        message: 'Its 12 tasks are deleted too. This can\'t be undone.',
        confirmText: 'Delete',
        status: 'danger'
    }

    // Stacked full-width buttons, the confirming one on top, as phone apps lay them out.
    stacked() {
        void this.ask({ buttonLayout: 'stack', buttonOrder: 'confirm-first', cancelAppearance: 'ghost' })
    }

    // Buttons sharing the width, the confirming one first, as some desktops order them.
    filled() {
        void this.ask({ buttonLayout: 'fill', buttonOrder: 'confirm-first' })
    }

    // Text buttons at the end, the confirming one focused.
    text() {
        void this.ask({ confirmAppearance: 'ghost', cancelAppearance: 'ghost', cancelStatus: 'primary', focusedButton: 'confirm' })
    }

    // A warning icon before the title, the buttons left as they are.
    withIcon() {
        void this.ask({ icon: { icon: 'alert-triangle-outline', status: 'warning' }, status: 'basic', confirmAppearance: 'outline' })
    }

    private async ask(options: Partial<NbConfirmDialogOptions>) {
        const confirmed = await this.dialogService.confirm({ ...this.question, ...options })
        this.answer.set(confirmed ? 'Deleted' : 'Kept')
    }
}
