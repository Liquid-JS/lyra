import { Component } from '@angular/core'
import {
    NbAlertActionsComponent, NbAlertComponent, NbAlertTitleComponent, NbButtonComponent, NbCardBodyComponent, NbCardComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-alert-parts',
    templateUrl: './alert-parts.component.html',
    styleUrls: ['./alert-example.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent, NbButtonComponent]
})
export class AlertPartsComponent {
}
