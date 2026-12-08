import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbInputModule } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-autosize',
    templateUrl: './input-autosize.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputModule]
})
export class InputAutosizeComponent {}
