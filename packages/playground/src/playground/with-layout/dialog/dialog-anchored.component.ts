import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-anchored',
    templateUrl: './dialog-anchored.component.html',
    imports: [NbButtonComponent]
})
export class DialogAnchoredComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly items = signal(['Desk lamp', 'Notebook', 'Fountain pen'])

    // The button clicked is the confirmation's anchor.
    async empty(event: Event) {
        const button = event.currentTarget as HTMLElement
        const emptied = await this.dialogService.confirm(
            { title: 'Empty the cart?', message: 'All items will be removed.', confirmText: 'Empty cart', destructive: true },
            { anchor: button }
        )
        if (emptied) {
            this.items.set([])
        }
    }

    async remove(item: string, event: Event) {
        const button = event.currentTarget as HTMLElement
        const removed = await this.dialogService.confirm(
            { title: `Remove ${item}?`, confirmText: 'Remove', destructive: true },
            { anchor: button, anchorPlacement: 'end' }
        )
        if (removed) {
            this.items.update((items) => items.filter((i) => i !== item))
        }
    }
}
