import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbInputDirective,
    NbInputGroupComponent,
    NbOptionComponent,
    NbPrefixDirective,
    NbSelectComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-group-showcase',
    templateUrl: './input-group-showcase.component.html',
    imports: [
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbInputDirective,
        NbInputGroupComponent,
        NbOptionComponent,
        NbPrefixDirective,
        NbSelectComponent
    ]
})
export class InputGroupShowcaseComponent {}
