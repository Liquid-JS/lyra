import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbComponentSize,
    NbFormFieldComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbSpinButtonsComponent,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-spin-buttons-layouts',
    templateUrl: './input-spin-buttons-layouts.component.html',
    styles: '.row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }',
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
export class InputSpinButtonsLayoutsComponent {
    readonly sizes: NbComponentSize[] = ['small', 'medium', 'large']
    readonly quantity = new FormControl(3)
}
