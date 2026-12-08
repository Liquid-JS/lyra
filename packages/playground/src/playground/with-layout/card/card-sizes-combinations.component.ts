import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-card-sizes-combinations',
    templateUrl: './card-sizes-combinations.component.html',
    styleUrls: ['./card-sizes-combinations.component.scss'],
    imports: [NbCardComponent, NbCardHeaderComponent]
})
export class CardSizesCombinationsComponent {}
