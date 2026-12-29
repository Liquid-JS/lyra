import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-folder',
    templateUrl: './empty-state-folder.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateFolderComponent {}
