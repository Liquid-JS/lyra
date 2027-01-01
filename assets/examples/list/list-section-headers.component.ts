import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbListComponent,
    NbListItemComponent,
    NbSectionHeaderDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-list-section-headers',
    templateUrl: './list-section-headers.component.html',
    styleUrl: './list-section-headers.component.scss',
    imports: [NbCardComponent, NbCardBodyComponent, NbListComponent, NbListItemComponent, NbSectionHeaderDirective]
})
export class ListSectionHeadersComponent {}
