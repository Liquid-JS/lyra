import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbKeysScopeDirective, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-shortcuts',
    templateUrl: './menu-shortcuts.component.html',
    styleUrls: ['./menu-shortcuts.component.scss'],
    imports: [NbCardComponent, NbKeysScopeDirective, NbMenuComponent]
})
export class MenuShortcutsComponent {

    // Standard actions, with each platform's keys; Settings has none on Windows.
    items: NbMenuItem[] = [
        { title: 'Open…', keys: { action: 'open' } },
        { title: 'Save', keys: { action: 'save' } },
        { title: 'Save as…', keys: { action: 'saveAs' } },
        NbMenuItem.divider(),
        { title: 'Print…', keys: { action: 'print' } },
        { title: 'Settings…', keys: { action: 'preferences' } }
    ]
}
