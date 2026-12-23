import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-ask',
    templateUrl: './dialog-ask.component.html',
    imports: [NbButtonComponent]
})
export class DialogAskComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly answer = signal('')

    async close() {
        const answer = await this.dialogService.ask({
            title: 'Save the changes to "Quarterly report"?',
            message: 'Your changes will be lost if you don\'t save them.',
            responses: [
                // Stands in for a request.
                { value: 'saved', text: 'Save', role: 'confirm', action: () => new Promise((resolve) => setTimeout(resolve, 1000)) },
                { value: 'discarded', text: 'Don\'t save', role: 'destructive' },
                { value: 'kept open', text: 'Cancel', role: 'cancel' }
            ]
        })
        this.answer.set(answer ? `The report was ${answer}.` : 'The question was dismissed.')
    }
}
