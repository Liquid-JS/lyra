import { NgModule } from '@angular/core'

import { NbRouteTabsetComponent } from './route-tabset.component'
import { NbActiveLinkOptionsPipe } from './active-link-options.pipe'
import { NbIconModule } from '@liquid-js/lyr-core/icon'

@NgModule({
    imports: [NbIconModule, NbRouteTabsetComponent, NbActiveLinkOptionsPipe],
    exports: [NbRouteTabsetComponent]
})
export class NbRouteTabsetModule {}
