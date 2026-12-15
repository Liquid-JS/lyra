import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbTextareaAutosizeDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-autosize',
    templateUrl: './input-autosize.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective, NbTextareaAutosizeDirective]
})
export class InputAutosizeComponent {}
