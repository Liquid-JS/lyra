import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-shortcuts',
    templateUrl: './menu-shortcuts.component.html',
    styleUrls: ['./menu-shortcuts.component.scss'],
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuShortcutsComponent {

    items: NbMenuItem[] = [
        { title: 'New document', shortcut: 'Ctrl+N', keyShortcuts: 'Control+N' },
        { title: 'Open…', shortcut: 'Ctrl+O', keyShortcuts: 'Control+O' },
        { title: 'Save', shortcut: 'Ctrl+S', keyShortcuts: 'Control+S' },
        { title: '', divider: true },
        { title: 'Print…', shortcut: 'Ctrl+P', keyShortcuts: 'Control+P' },
        { title: 'Close', shortcut: 'Ctrl+W', keyShortcuts: 'Control+W' }
    ]
}
