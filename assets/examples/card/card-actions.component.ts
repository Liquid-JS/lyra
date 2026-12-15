import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbCardActionsComponent,
    NbButtonComponent,
    NbIconComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-actions-example',
    templateUrl: './card-actions.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardHeaderComponent, NbCardActionsComponent, NbButtonComponent, NbIconComponent]
})
export class CardActionsComponent {}
