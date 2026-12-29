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
    NbToggleComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-start',
    templateUrl: './form-layout-start.component.html',
    styleUrls: ['./form-layout-start.component.scss'],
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
        NbToggleComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class FormLayoutStartComponent {
    readonly form = new FormGroup({
        name: new FormControl('Jane Cooper', Validators.required),
        language: new FormControl('en-US'),
        updates: new FormControl('weekly'),
        sync: new FormControl(true),
        reports: new FormControl(false)
    })
}
