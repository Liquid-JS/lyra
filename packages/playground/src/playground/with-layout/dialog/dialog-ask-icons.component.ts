import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-ask-icons',
    templateUrl: './dialog-ask-icons.component.html',
    imports: [NbButtonComponent]
})
export class DialogAskIconsComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly answer = signal('')

    async delete() {
        const answer = await this.dialogService.ask({
            title: 'Delete "Quarterly report"?',
            message: 'It moves to the bin, where it stays for 30 days.',
            responses: [
                // No status on the icon: it takes the button's text colour.
                { value: 'deleted', text: 'Delete', role: 'destructive', icon: 'trash-2-outline' },
                { value: 'archived', text: 'Archive', role: 'other', icon: 'archive-outline' },
                { value: 'kept', text: 'Cancel', role: 'cancel' }
            ]
        })
        this.answer.set(answer ? `The report was ${answer}.` : 'The question was dismissed.')
    }
}
