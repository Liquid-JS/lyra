import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCalendarMonthPickerComponent } from '@liquid-js/lyr-core'
import { CalendarKitMonthCellComponent } from './components/calendar-kit-month-cell.component'

@Component({
    selector: 'nb-calendar-kit-full-calendar-showcase',
    templateUrl: './calendar-kit-full-calendar.component.html',
    styles: [
        `
      /* A row's months, each a whole month, wrap onto the next line where they don't fit beside each other. */
      :host ::ng-deep nb-calendar-month-picker > nb-calendar-picker > nb-calendar-picker-row {
        flex-wrap: wrap;
      }
    `
    ],
    imports: [NbCardComponent, NbCardBodyComponent, NbCalendarMonthPickerComponent]
})
export class CalendarKitFullCalendarShowcaseComponent {
    month = new Date()
    monthCellComponent = CalendarKitMonthCellComponent
}
