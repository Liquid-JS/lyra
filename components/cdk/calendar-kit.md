# Calendar Kit

## NbCalendarKitModule

The parts the calendars are built from, for building a calendar of your own: the day, month and year pickers and
their cells, the weekday names, the week numbers, the view mode and previous/next navigation, and the actions of a
time picker.

For example, a full calendar:

### Example: Full calendar

`calendar-kit/calendar-kit-full-calendar.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCalendarMonthPickerComponent } from '@liquid-js/lyr-core'
import { CalendarKitMonthCellComponent } from './components/calendar-kit-month-cell.component'

@Component({
    selector: 'nb-calendar-kit-full-calendar-showcase',
    templateUrl: './calendar-kit-full-calendar.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbCalendarMonthPickerComponent]
})
export class CalendarKitFullCalendarShowcaseComponent {
    month = new Date()
    monthCellComponent = CalendarKitMonthCellComponent
}
```

`calendar-kit/calendar-kit-full-calendar.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-calendar-month-picker [(month)]="month"
            [date]="month"
            [cellComponent]="monthCellComponent" />
    </nb-card-body>
</nb-card>
```

`calendar-kit/components/calendar-kit-month-cell.component.ts`:

```ts
import { Component, computed, inject, input, output } from '@angular/core'
import {
    NbCalendarCell,
    NbCalendarDayPickerComponent,
    NbDateService,
    NbCalendarDayPickerComponent as NbCalendarDayPickerComponent_1
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-calendar-kit-month-cell',
    templateUrl: './calendar-kit-month-cell.component.html',
    styles: [
        `
      :host {
        flex: 1 0 auto;
        padding: 1rem;
      }
    `
    ],
    imports: [NbCalendarDayPickerComponent_1]
})
export class CalendarKitMonthCellComponent
    extends NbCalendarDayPickerComponent<Date, Date>
    implements NbCalendarCell<Date, Date> {
    private readonly dateService = inject<NbDateService<Date>>(NbDateService)

    readonly select = output<Date>()
    readonly selectedValue = input<Date>()

    readonly title = computed(() => {
        const date = this.date()
        return date && this.dateService.getMonthName(date, 'wide')
    })
}
```

`calendar-kit/components/calendar-kit-month-cell.component.html`:

```html
@if (date(); as date) {
<h4>{{ title() }}</h4>
<nb-calendar-day-picker [boundingMonths]="false"
    [visibleDate]="date"
    [date]="selectedValue()"
    (dateChange)="select.emit($event)" />
}
```

This page on the web: https://liquid-js.github.io/lyra/components/cdk/calendar-kit/
