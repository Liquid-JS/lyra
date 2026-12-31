import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbInputDirective,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbKeysScopeDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-scopes',
    templateUrl: './keys-scopes.component.html',
    styleUrls: ['./keys-scopes.component.scss'],
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbInputDirective,
        NbKeysDirective,
        NbKeysLabelDirective,
        NbKeysScopeDirective
    ]
})
export class KeysScopesComponent {
    // Each editor is a scope of its own, so the same shortcuts work only in the one with the focus.
    readonly editors = [
        { name: 'Summary', text: 'Sales grew in every region this quarter.', bold: signal(false), italic: signal(false) },
        { name: 'Next steps', text: 'Hire two engineers and open the London office.', bold: signal(false), italic: signal(false) }
    ]
}
