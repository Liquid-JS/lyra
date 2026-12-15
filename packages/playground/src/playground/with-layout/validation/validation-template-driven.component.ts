import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-template-driven',
    templateUrl: './validation-template-driven.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [FormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbButtonComponent, NbValidationDirective, NbValidationErrorsComponent]
})
export class ValidationTemplateDrivenComponent {
    name = ''
    email = ''
}
