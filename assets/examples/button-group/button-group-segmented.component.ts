import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-segmented',
    templateUrl: './button-group-segmented.component.html',
    styleUrls: ['./button-group-spacing.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupSegmentedComponent {
    readonly priority = signal('medium')
    readonly view = signal('week')
}
