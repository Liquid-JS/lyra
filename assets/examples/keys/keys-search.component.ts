import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbInputDirective,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbPrefixDirective,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-search',
    templateUrl: './keys-search.component.html',
    styleUrls: ['./keys-search.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbInputDirective,
        NbPrefixDirective,
        NbSuffixDirective,
        NbKeysDirective,
        NbKeysLabelDirective
    ]
})
export class KeysSearchComponent {}
