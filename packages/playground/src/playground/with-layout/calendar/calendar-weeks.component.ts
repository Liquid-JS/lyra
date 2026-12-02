import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-weeks',
    templateUrl: './calendar-weeks.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarWeeksComponent {
    date = new Date()
}
