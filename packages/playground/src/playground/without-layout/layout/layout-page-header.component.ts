import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderStartDirective,
    NbPageHeaderTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-page-header',
    templateUrl: './layout-page-header.component.html',
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderComponent,
        NbPageHeaderEndDirective,
        NbPageHeaderOutletComponent,
        NbPageHeaderStartDirective,
        NbPageHeaderTitleDirective
    ]
})
export class LayoutPageHeaderComponent {
    readonly saved = signal(false)
}
