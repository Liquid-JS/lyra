import { NgModule } from '@angular/core'

import { NbTagListComponent } from './tag-list.component'
import { NbTagInputDirective } from './tag-input.directive'
import { NbIconModule } from '@liquid-js/lyr-core/icon'
import { NbTagComponent } from '@liquid-js/lyr-core/tag'

@NgModule({
    imports: [
        NbIconModule,
        NbTagComponent,
        NbTagListComponent,
        NbTagInputDirective
    ],
    exports: [NbTagComponent, NbTagListComponent, NbTagInputDirective]
})
export class NbTagModule { }
