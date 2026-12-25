import { Component } from '@angular/core'
import {
    NbButtonAppearance,
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbComponentStatus,
    NbMenuItem,
    NbSplitButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-split-button-appearances',
    templateUrl: './split-button-appearances.component.html',
    styles: '.row { display: flex; flex-wrap: wrap; gap: 1rem; }',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbSplitButtonComponent]
})
export class SplitButtonAppearancesComponent {
    readonly appearances: NbButtonAppearance[] = ['filled', 'outline', 'ghost', 'hero']
    readonly statuses: NbComponentStatus[] = ['basic', 'primary', 'danger']
    readonly items: NbMenuItem[] = [{ title: 'Export as PDF' }, { title: 'Export as CSV' }]
}
