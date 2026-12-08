import { NgModule } from '@angular/core'

import { NbIconModule } from '@liquid-js/lyr-core/icon'
import { NbRouteTabsetComponent } from './route-tabset.component'
import { NbActiveLinkOptionsPipe } from './active-link-options.pipe'

@NgModule({
    imports: [NbIconModule, NbRouteTabsetComponent, NbActiveLinkOptionsPipe],
    exports: [NbRouteTabsetComponent]
})
export class NbRouteTabsetModule {}
