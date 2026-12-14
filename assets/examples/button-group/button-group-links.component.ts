import { Component } from '@angular/core'
import { IsActiveMatchOptions, Params, RouterLink, RouterLinkActive } from '@angular/router'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-links',
    templateUrl: './button-group-links.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        RouterLink,
        RouterLinkActive
    ]
})
export class ButtonGroupLinksComponent {
    // Each view is a page of its own, at an address of its own.
    readonly views: Array<{ title: string, params?: Params }> = [
        { title: 'Day' },
        { title: 'Week', params: { view: 'week' } },
        { title: 'Month', params: { view: 'month' } }
    ]

    readonly exact: IsActiveMatchOptions = {
        paths: 'exact',
        queryParams: 'exact',
        fragment: 'ignored',
        matrixParams: 'ignored'
    }
}
