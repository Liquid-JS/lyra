import { Component, signal } from '@angular/core'
import { NbActionComponent, NbActionsComponent, NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-action-loading',
    templateUrl: './action-loading.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbActionsComponent, NbActionComponent]
})
export class ActionLoadingComponent {
    readonly syncing = signal(false)

    sync() {
        this.syncing.set(true)
        setTimeout(() => this.syncing.set(false), 2000)
    }
}
