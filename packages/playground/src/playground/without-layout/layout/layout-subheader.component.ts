import { Component, inject } from '@angular/core'
import {
    NbActionComponent,
    NbActionsComponent,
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
    selector: 'nb-layout-subheader',
    templateUrl: './layout-subheader.component.html',
    imports: [
        NbActionComponent,
        NbActionsComponent,
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbMenuComponent,
        NbSidebarComponent
    ]
})
export class LayoutSubheaderComponent {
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
