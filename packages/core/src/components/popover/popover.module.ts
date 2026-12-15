import { NgModule } from '@angular/core'

import { NbPopoverDirective } from './popover.directive'
import { NbPopoverComponent } from './popover.component'
import { NbOverlayModule } from '@liquid-js/lyr-core/cdk'

@NgModule({
    imports: [NbOverlayModule, NbPopoverDirective, NbPopoverComponent],
    exports: [NbPopoverDirective]
})
export class NbPopoverModule {
}
