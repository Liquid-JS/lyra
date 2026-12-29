import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbOptionComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-showcase',
    templateUrl: './form-layout-showcase.component.html',
    imports: [
        ReactiveFormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCheckboxComponent,
        NbFormLayoutComponent,
        NbInputDirective,
        NbLabelComponent,
        NbOptionComponent,
        NbRadioComponent,
        NbRadioGroupComponent,
        NbSelectComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class FormLayoutShowcaseComponent {
    readonly form = new FormGroup({
        name: new FormControl('', Validators.required),
        email: new FormControl('', [Validators.required, Validators.email]),
        country: new FormControl('us'),
        contact: new FormControl('email'),
        terms: new FormControl(false, Validators.requiredTrue)
    })
}
