import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbBreadcrumbsComponent,
    NbBreadcrumbComponent,
    NbBreadcrumbSeparatorDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-breadcrumbs-separator',
    templateUrl: './breadcrumbs-separator.component.html',
    styleUrls: ['./breadcrumbs-separator.component.scss'],
    imports: [NbBreadcrumbsComponent, NbBreadcrumbComponent, NbBreadcrumbSeparatorDirective, NbCardComponent, NbCardBodyComponent, NbIconComponent, RouterLink]
})
export class BreadcrumbsSeparatorComponent {}
