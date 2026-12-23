import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbContextMenuDirective,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-items',
    templateUrl: './context-menu-items.component.html',
    styles: [
        `
      :host nb-layout-column {
        height: 50cqw;
      }
    `
    ],
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbButtonComponent, NbContextMenuDirective]
})
export class ContextMenuItemsComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Open' },
        { title: 'Paste', disabled: true },
        { title: '', divider: true },
        { title: 'Sort by', group: true },
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Date modified', ariaRole: 'radio', checked: false },
        { title: '', divider: true },
        { title: 'Show hidden files', checked: false },
        {
            title: 'Move to',
            children: [
                { title: 'Documents' },
                { title: 'Shared', disabled: true },
                { title: 'Archive', children: [{ title: '2025' }, { title: '2026' }] }
            ]
        },
        { title: '', divider: true },
        { title: 'Delete', icon: 'trash-2-outline', status: 'danger' }
    ]
}
