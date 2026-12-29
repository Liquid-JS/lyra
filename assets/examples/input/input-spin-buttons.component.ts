import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbSpinButtonsComponent,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-spin-buttons',
    templateUrl: './input-spin-buttons.component.html',
    // The buttons beside the field, rather than in it.
    styles: '.price { display: flex; align-items: center; gap: 0.5rem; }',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbSuffixDirective,
        NbInputDirective,
        NbNumberInputDirective,
        NbSpinButtonsComponent
    ]
})
export class InputSpinButtonsComponent {
    readonly guests = new FormControl(2)
    readonly nightlyPrice = new FormControl(120)
}
