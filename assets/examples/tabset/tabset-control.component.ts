import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-control',
    templateUrl: './tabset-control.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetControlComponent {
}
