import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-marked',
    templateUrl: './calendar-marked.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarMarkedComponent {
    date = new Date()

    // The days with a team event this month.
    readonly events = new Set([3, 8, 14, 15, 22, 27])
    readonly hasEvent = (date: Date) => date.getMonth() === this.date.getMonth() && this.events.has(date.getDate())
}
