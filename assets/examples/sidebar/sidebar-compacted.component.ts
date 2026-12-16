import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutColumnComponent, NbMenuComponent, NbMenuItem, NbSidebarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-sidebar-compacted',
    templateUrl: './sidebar-compacted.component.html',
    imports: [NbLayoutComponent, NbSidebarComponent, NbLayoutColumnComponent, NbMenuComponent]
})
export class SidebarCompactedComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]
}
