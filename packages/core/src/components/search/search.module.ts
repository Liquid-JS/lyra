import { NgModule } from '@angular/core'

import { NbSearchComponent, NbSearchFieldComponent } from './search.component'
import { NbOverlayModule } from '@liquid-js/lyr-core/cdk'
import { NbIconModule } from '@liquid-js/lyr-core/icon'
import { NbButtonModule } from '@liquid-js/lyr-core/button'

@NgModule({
    imports: [
        NbOverlayModule,
        NbIconModule,
        NbButtonModule,
        NbSearchComponent,
        NbSearchFieldComponent
    ],
    exports: [NbSearchComponent, NbSearchFieldComponent]
})
export class NbSearchModule {
}
