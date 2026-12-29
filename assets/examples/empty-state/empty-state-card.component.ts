import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-card',
    templateUrl: './empty-state-card.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateCardComponent {}
