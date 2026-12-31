import { Component, signal } from '@angular/core'
import {
    bindNbKeys,
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbKeysDirective,
    NbKeysScopeDirective,
    NbTooltipDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-keys',
    templateUrl: './tooltip-keys.component.html',
    styleUrls: ['./tooltip-examples.scss', './tooltip-keys.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbIconComponent, NbTooltipDirective, NbKeysDirective],
    hostDirectives: [NbKeysScopeDirective]
})
export class TooltipKeysComponent {
    readonly last = signal('Nothing yet')

    constructor() {
        // Bound in code, in the example's scope, so the Undo button names its keys with `nbTooltipKeys`.
        bindNbKeys({ action: 'undo' }, () => this.undo())
    }

    undo() {
        this.last.set('Undo')
    }
}
