import { NgModule } from '@angular/core'

import { NbBaseCalendarComponent } from './base-calendar.component'
import { NbCalendarKitModule } from '@liquid-js/lyr-core/calendar-kit'
import { NbCardModule } from '@liquid-js/lyr-core/card'

@NgModule({
    imports: [NbCalendarKitModule, NbCardModule, NbBaseCalendarComponent],
    exports: [NbBaseCalendarComponent]
})
export class NbBaseCalendarModule {
}
