import { Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutFooterComponent,
    NbListComponent,
    NbListItemComponent,
    NbRouteTab,
    NbRouteTabsetComponent,
    NbTabBarAccessoryDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-tab-bar-accessory',
    templateUrl: './layout-tab-bar-accessory.component.html',
    styleUrl: './layout-tab-bar-accessory.component.scss',
    imports: [
        RouterLink,
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutFooterComponent,
        NbListComponent,
        NbListItemComponent,
        NbRouteTabsetComponent,
        NbTabBarAccessoryDirective
    ]
})
export class LayoutTabBarAccessoryComponent {
    readonly walking = signal(true)
    readonly places = ['Riverside', 'Old town', 'Harbour', 'Park Lane', 'Market Street', 'Hilltop', 'Station', 'Gardens', 'Bridge', 'Library']
    readonly tabs: NbRouteTab[] = [
        { title: 'Walk', icon: 'navigation-2-outline', route: '.', queryParams: { tab: 'walk' } },
        { title: 'Album', icon: 'grid-outline', route: '.', queryParams: { tab: 'album' } },
        { title: 'Letters', icon: 'email-outline', route: '.', queryParams: { tab: 'letters' } }
    ]
}
