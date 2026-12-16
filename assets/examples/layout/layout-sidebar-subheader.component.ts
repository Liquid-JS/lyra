import { Component, inject } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbMenuItem,
    NbSidebarComponent,
    NbSidebarService
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-sidebar-subheader',
    templateUrl: './layout-sidebar-subheader.component.html',
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbMenuComponent,
        NbSidebarComponent
    ]
})
export class LayoutSidebarSubheaderComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(true)
    }
}
