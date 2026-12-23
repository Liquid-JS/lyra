import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbOptionComponent,
    NbSelectComponent,
    NbToggleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-list',
    templateUrl: './form-layout-list.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbOptionComponent,
        NbSelectComponent,
        NbToggleComponent
    ]
})
export class FormLayoutListComponent {
    readonly reminders = signal(true)
    readonly digest = signal('morning')
}
