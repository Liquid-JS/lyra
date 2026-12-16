import { Component, inject } from '@angular/core'
import {
    NbSidebarService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbSidebarComponent,
    NbMenuComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-sidebar-toggle',
    templateUrl: './sidebar-toggle.component.html',
    styles: [
        `
      :host nb-layout-header button:last-child {
        margin-inline-start: auto;
      }
    `
    ],
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbButtonComponent,
        NbSidebarComponent,
        NbLayoutColumnComponent,
        NbMenuComponent
    ]
})
export class SidebarToggleComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(false, 'left')
    }

    toggleCompact() {
        this.sidebarService.toggle(true, 'right')
    }
}
