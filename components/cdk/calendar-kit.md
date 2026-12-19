# Calendar Kit

## NbCalendarDayPickerComponent

A month of days to pick from: the weekday names, the grid of days and, with `showWeekNumber`, the week numbers.

It's one of the parts the calendars are built from, for building a calendar of your own, with the month and year
pickers and their cells, the weekday names, the week numbers, the view mode and previous/next navigation, and the
actions of a time picker.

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
        flex: 1 1 auto;
        min-width: 0;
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

### Inputs

- `boundingMonths`: `boolean` — Fills the first and last weeks with the days of the months around the one shown; without it those cells are empty.
- `cellComponent`: `Type<NbCalendarCell<D, T>>` — A component to render the days with, implementing `NbCalendarCell`; `nb-calendar-day-cell` by default.
- `date`: `T` — The selected value, which the cells show as selected.
- `filter`: `(date: D) => boolean` — Disables the days for which it returns `false`.
- `firstDayOfWeek`: `number` — The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.
- `max`: `D` — The latest date that can be picked; later days are disabled, its own day whatever its time.
- `min`: `D` — The earliest date that can be picked; earlier days are disabled, its own day whatever its time.
- `showWeekNumber`: `boolean` — Shows a column with the week numbers before the days; off by default.
- `size`: `NbCalendarSize` — Size of the cells: `medium` (default) or `large`.
- `visibleDate`: `D` — A date in the month shown.
- `weeks`: `number | undefined` — Shows this many weeks from the visible date's, rather than its month, e.g. a fortnight's strip.
- `weekNumberSymbol`: `string` — The header of the week numbers column; `#` by default.

### Outputs

- `dateChange`: `D` — Emits the picked day.

### Properties

- `weeks`: `Signal<(D | undefined)[][]>` — The days shown, by week; the cells of the months around are `undefined` without `boundingMonths`. With `weeks`, those weeks' days, of whichever month.

### Methods

- `onSelect(day: D): void`

This page on the web: https://liquid-js.github.io/lyra/components/cdk/calendar-kit/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
