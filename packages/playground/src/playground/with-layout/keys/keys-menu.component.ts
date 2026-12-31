import { Component, DestroyRef, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { filter } from 'rxjs/operators'
import { NbCardBodyComponent, NbCardComponent, NbContextMenuDirective, NbMenuItem, NbMenuService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-menu',
    templateUrl: './keys-menu.component.html',
    styleUrls: ['./keys-menu.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbContextMenuDirective]
})
export class KeysMenuComponent {
    // Each platform's keys for these actions, e.g. Redo is ⇧⌘Z on a Mac, Ctrl+Y on Windows and Ctrl+Shift+Z on Linux.
    readonly items: NbMenuItem[] = [
        { title: 'Undo', keys: { action: 'undo' } },
        { title: 'Redo', keys: { action: 'redo' } },
        NbMenuItem.divider(),
        { title: 'Cut', keys: { action: 'cut' } },
        { title: 'Copy', keys: { action: 'copy' } },
        { title: 'Paste', keys: { action: 'paste' } },
        NbMenuItem.divider(),
        { title: 'Rename', keys: { action: 'rename' } },
        { title: 'Delete', status: 'danger', keys: { action: 'delete' } },
        NbMenuItem.divider(),
        { title: 'Settings…', keys: { action: 'preferences' } }
    ]

    readonly lastAction = signal('Nothing yet')

    constructor() {
        inject(NbMenuService)
            .onItemClick()
            .pipe(filter(({ tag }) => tag === 'keys-document'), takeUntilDestroyed(inject(DestroyRef)))
            .subscribe(({ item }) => this.lastAction.set(item.title))
    }
}
