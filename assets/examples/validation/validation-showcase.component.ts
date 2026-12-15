import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-showcase',
    templateUrl: './validation-showcase.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbSelectComponent,
        NbOptionComponent,
        NbCheckboxComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbLabelComponent
    ]
})
export class ValidationShowcaseComponent {
    readonly form = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(8)]),
        plan: new FormControl('', Validators.required),
        terms: new FormControl(false, Validators.requiredTrue)
    })
}
