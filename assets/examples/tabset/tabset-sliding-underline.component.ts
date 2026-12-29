import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-sliding-underline',
    templateUrl: './tabset-sliding-underline.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetSlidingUnderlineComponent {
}
