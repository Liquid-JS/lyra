import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-disabled',
    templateUrl: './button-group-disabled.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupDisabledComponent {
}
