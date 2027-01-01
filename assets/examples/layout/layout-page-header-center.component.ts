import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderCenterDirective,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-page-header-center',
    templateUrl: './layout-page-header-center.component.html',
    imports: [
        NbButtonComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderCenterDirective,
        NbPageHeaderComponent,
        NbPageHeaderEndDirective,
        NbPageHeaderOutletComponent,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderTitleDirective
    ]
})
export class LayoutPageHeaderCenterComponent {
    readonly view = signal('photos')
}
