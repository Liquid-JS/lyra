import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardComponent,
    NbContextMenuDirective,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbListComponent,
    NbListItemActionsComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-right-click',
    templateUrl: './context-menu-right-click.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbListItemActionsComponent,
        NbIconComponent,
        NbButtonComponent,
        NbContextMenuDirective
    ]
})
export class ContextMenuRightClickComponent {
    readonly files = ['Annual report.pdf', 'Budget 2027.xlsx', 'Meeting notes.docx']

    readonly items: NbMenuItem[] = [
        { title: 'Open' },
        { title: 'Rename' },
        { title: 'Pinned', checked: false },
        { title: '', divider: true },
        { title: 'Delete', status: 'danger' }
    ]
}
