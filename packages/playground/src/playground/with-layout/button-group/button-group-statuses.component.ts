import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-statuses',
    templateUrl: './button-group-statuses.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonComponent]
})
export class ButtonGroupStatusesComponent {
}
