import { NgModule } from '@angular/core'
import { NbToggleComponent } from './toggle.component'
import { NbIconModule } from '@liquid-js/lyr-core/icon'

@NgModule({
    imports: [NbIconModule, NbToggleComponent],
    exports: [NbToggleComponent]
})
export class NbToggleModule { }
