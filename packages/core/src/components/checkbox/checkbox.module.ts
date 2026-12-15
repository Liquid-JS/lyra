import { NgModule } from '@angular/core'

import { NbCheckboxComponent } from './checkbox.component'
import { NbIconModule } from '@liquid-js/lyr-core/icon'

@NgModule({
    imports: [NbIconModule, NbCheckboxComponent],
    exports: [NbCheckboxComponent]
})
export class NbCheckboxModule { }
