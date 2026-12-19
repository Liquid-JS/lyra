# Calendar

## NbCalendarComponent

Picks a date from a grid of days, months or years.

```html
<nb-calendar [(date)]="date"></nb-calendar>
<nb-calendar [date]="date" (dateChange)="handleDateChange($event)"></nb-calendar>
```

Basic usage example

### Example: Showcase

`calendar/calendar-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-showcase',
    templateUrl: './calendar-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarShowcaseComponent {
    date = new Date()
}
```

`calendar/calendar-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [(date)]="date" />
    </nb-card-body>
</nb-card>
```

It's a form control too, with `formControl`, `ngModel` or `formField`: the form's value is the selected date, which
the form sets and restores, and validators such as `required` apply; the form's disabled state, or `disabled`,
disables every day. `nb-calendar-range` is one too, its value the range:

### Example: Form

`calendar/calendar-form.component.ts`:

```ts
import { DatePipe } from '@angular/common'
import { Component, inject } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCalendarComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbDateService,
    NbToggleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-calendar-form',
    templateUrl: './calendar-form.component.html',
    styles: `
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem;
      margin-top: 1rem;
    }
  `,
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        NbButtonComponent,
        NbToggleComponent,
        ReactiveFormsModule,
        DatePipe
    ]
})
export class CalendarFormComponent {
    protected readonly dateService = inject<NbDateService<Date>>(NbDateService)

    readonly today = this.dateService.today()
    readonly day = new FormControl<Date | null>(this.dateService.addDay(this.today, 3), Validators.required)
    /** The day saved, to restore. */
    saved = this.day.value

    toggleDisabled(disabled: boolean) {
        if (disabled) {
            this.day.disable()
        } else {
            this.day.enable()
        }
    }
}
```

`calendar/calendar-form.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Delivery day: {{ day.value ? (day.value | date) : 'none' }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [formControl]="day"
            [min]="today" />
        <div class="actions">
            <button nbButton
                size="small"
                (click)="saved = day.value">Save</button>
            <button nbButton
                size="small"
                appearance="outline"
                (click)="day.setValue(saved)">Restore</button>
            <button nbButton
                size="small"
                appearance="ghost"
                (click)="day.reset(null)">Clear</button>
            <nb-toggle (checkedChange)="toggleDisabled($event)">Disabled</nb-toggle>
        </div>
    </nb-card-body>
</nb-card>
```

The grid works by keyboard: the arrow keys move between cells, Home and End to the ends of the row, Page Up and
Page Down by a month (with Shift, a year) among days or by a page among months and years, and Enter or Space picks
the cell. The cells are named with their full dates for assistive technologies.

### Installation

Import `NbCalendarComponent` into your standalone component:
```ts
@Component({
  imports: [NbCalendarComponent],
})
export class PageComponent { }
```

### Usage

`NbCalendarRangeComponent` picks a range of dates:

```html
<nb-calendar-range [(range)]="range"></nb-calendar-range>
<nb-calendar-range [range]="range" (rangeChange)="handleRangeChange($event)"></nb-calendar-range>
```

### Example: Range

`calendar/calendar-range-showcase.component.ts`:

```ts
import { Component, inject } from '@angular/core'

import {
    NbCalendarRange,
    NbDateService,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCalendarRangeComponent
} from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-range-showcase',
    templateUrl: './calendar-range-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarRangeComponent,
        DatePipe
    ]
})
export class CalendarRangeShowcaseComponent {
    protected readonly dateService = inject<NbDateService<Date>>(NbDateService)

    range: NbCalendarRange<Date>

    constructor() {
        this.range = {
            start: this.dateService.addDay(this.monthStart, 3),
            end: this.dateService.addDay(this.monthEnd, -3)
        }
    }

    get monthStart(): Date {
        return this.dateService.getMonthStart(new Date())
    }

    get monthEnd(): Date {
        return this.dateService.getMonthEnd(new Date())
    }
}
```

`calendar/calendar-range-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected range: {{ range.start | date }} - {{ range.end | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar-range [(range)]="range" />
    </nb-card-body>
</nb-card>
```

The header, with the view mode button and the previous and next buttons, goes with `showNavigation="false"`:

### Example: Without navigation

`calendar/calendar-without-navigation.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-without-header',
    templateUrl: './calendar-without-navigation.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarWithoutNavigationComponent {
    date = new Date()
}
```

`calendar/calendar-without-navigation.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [showNavigation]="false"
            [(date)]="date"
            showWeekNumber="true" />
    </nb-card-body>
</nb-card>
```

The days of the months around the one shown fill its first and last weeks; `boundingMonth="false"` leaves those
cells empty:

### Example: Bounding months

`calendar/calendar-bounding-month.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-bounding-month',
    templateUrl: './calendar-bounding-month.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarBoundingMonthComponent {
    date = new Date()
}
```

`calendar/calendar-bounding-month.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [(date)]="date"
            [boundingMonth]="false" />
    </nb-card-body>
</nb-card>
```

`startView` opens the calendar on its years, its months or its days (`date`, the default):

### Example: Start view

`calendar/calendar-start-view.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-start-view',
    templateUrl: './calendar-start-view.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarStartViewComponent {
    date = new Date()
}
```

`calendar/calendar-start-view.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar startView="month"
            [(date)]="date" />
    </nb-card-body>
</nb-card>
```

`pickerMode="month"` or `"year"` makes the calendar pick a month or a year: it starts on the months or the years, and
picks the first day of the one chosen. A month picker's title still changes to the years.

`size="large"` is a larger calendar:

### Example: Size

`calendar/calendar-size.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-size',
    templateUrl: './calendar-size.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarSizeComponent {
    date = new Date()
}
```

`calendar/calendar-size.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar size="large"
            [(date)]="date" />
    </nb-card-body>
</nb-card>
```

The theme draws it as a card: its own border with `calendar-border-*` and its corners with `calendar-border-radius`;
its days', months' and years' corners with `calendar-cell-border-radius`, and their sizes with
`calendar-day-cell-width` and `calendar-day-cell-height`, `calendar-day-cell-large-*` for `size="large"`. It's as
wide as `calendar-width`, or `calendar-large-width`, or narrower where it has less room, and its element is inline:
centre it in what holds it, e.g. with `display: flex; justify-content: center`, rather than with its margins.

A percentage, e.g. `calendar-large-width: 100%` for a calendar across a phone, is of what holds it, and its days
widen to fill it. In a flex row, give the element `flex: 1`: the card takes no width from its days, so a flex
item that sizes to its content has none, and the calendar doesn't show.

Days before `min` and after `max` are disabled, as are the months and years with no day in between:

### Example: Min and max

`calendar/calendar-min-max.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbDateService,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCalendarComponent
} from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-min-max',
    templateUrl: './calendar-min-max.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarMinMaxComponent {
    date: Date
    min: Date
    max: Date

    constructor() {
        const dateService = inject<NbDateService<Date>>(NbDateService)

        this.date = dateService.today()
        this.date.setDate(15)
        this.min = dateService.addDay(this.date, -7)
        this.max = dateService.addDay(this.date, 7)
    }
}
```

`calendar/calendar-min-max.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [(date)]="date"
            [min]="min"
            [max]="max" />
    </nb-card-body>
</nb-card>
```

`filter` disables the days for which it returns `false`, here the weekends:

### Example: Filter

`calendar/calendar-filter.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'

@Component({
    selector: 'nb-calendar-filter',
    templateUrl: './calendar-filter.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarFilterComponent {
    date = new Date()
    filter = (date: Date) => date.getDay() !== 0 && date.getDay() !== 6
}
```

`calendar/calendar-filter.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [(date)]="date"
            [filter]="filter" />
    </nb-card-body>
</nb-card>
```

`weeks` shows that many weeks from the visible date's rather than its month, e.g. a fortnight to pick a day from in
a strip, and its arrows move by as many weeks:

### Example: Weeks

`calendar/calendar-weeks.component.ts`:

```ts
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
```

`calendar/calendar-weeks.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [(date)]="date"
            [weeks]="2" />
    </nb-card-body>
</nb-card>
```

`marked` marks the days for which it returns `true` with a dot, e.g. those with an event, and `markedLabel` tells
screen readers what a mark means. A custom day cell shows them by injecting `NB_CALENDAR_MARKS`:

### Example: Marked days

`calendar/calendar-marked.component.ts`:

```ts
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
```

`calendar/calendar-marked.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [(date)]="date"
            [marked]="hasEvent"
            markedLabel="Team event" />
    </nb-card-body>
</nb-card>
```

Today, which the calendar marks, is the date service's `today()`. For sample data of a day of its own, e.g. a
design's, extend the date service and provide it after `provideNbTheme`:
```ts
@Injectable()
export class DemoDateService extends NbNativeDateService {
  override today(): Date {
    return new Date(2027, 4, 11);
  }
}

providers: [provideNbTheme(), { provide: NbDateService, useClass: DemoDateService }]
```

`showWeekNumber` adds a column with the week numbers:

### Example: Week number

`calendar/calendar-week-number.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbDateService,
    NbCalendarRange,
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent,
    NbCalendarComponent,
    NbCalendarRangeComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-calendar-week-number',
    templateUrl: './calendar-week-number.component.html',
    styles: [
        `
      button {
        margin-bottom: 1rem;
      }
    `
    ],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbCalendarComponent,
        NbCalendarRangeComponent
    ]
})
export class CalendarWeekNumberComponent {
    showWeekNumber = false
    size: 'large' | 'medium' = 'medium'
    date: Date
    dateRange: NbCalendarRange<Date>

    constructor() {
        const dateService = inject<NbDateService<Date>>(NbDateService)

        this.date = dateService.today()
        const yesterday = dateService.addDay(this.date, -1)
        const tomorrow = dateService.addDay(this.date, 1)
        this.dateRange = { start: yesterday, end: tomorrow }
    }

    toggleWeekNumber() {
        this.showWeekNumber = !this.showWeekNumber
    }

    toggleSize() {
        this.size = this.size === 'medium' ? 'large' : 'medium'
    }
}
```

`calendar/calendar-week-number.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="example-items-rows">
            <button (click)="toggleSize()"
                nbButton>Change to {{ this.size === 'medium' ? 'large' : 'medium' }}</button>
            <button (click)="toggleWeekNumber()"
                nbButton>
                {{ this.showWeekNumber ? 'Hide' : 'Show' }} week number column
            </button>
        </div>

        <div class="example-items-rows">
            <nb-calendar [(date)]="date"
                [showWeekNumber]="showWeekNumber"
                [size]="size" />
            <nb-calendar-range [(range)]="dateRange"
                [showWeekNumber]="showWeekNumber"
                [size]="size" />
        </div>
    </nb-card-body>
</nb-card>
```

Custom cell components render the days, months or years, e.g. a day cell with a price under its date. They
implement `NbCalendarCell`:

### Example: Custom day cell

`calendar/calendar-custom-day-cell-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCalendarComponent } from '@liquid-js/lyr-core'
import { DatePipe } from '@angular/common'
import { CalendarCustomDayCellComponent } from './components/calendar-custom-day-cell.component'

@Component({
    selector: 'nb-calendar-custom-day-cell-showcase',
    templateUrl: './calendar-custom-day-cell-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCalendarComponent,
        DatePipe
    ]
})
export class CalendarCustomDayCellShowcaseComponent {
    date = new Date()
    dayCellComponent = CalendarCustomDayCellComponent
}
```

`calendar/calendar-custom-day-cell-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h1 class="h5">Selected date: {{ date | date }}</h1>
    </nb-card-header>
    <nb-card-body>
        <nb-calendar [dayCellComponent]="dayCellComponent"
            [(date)]="date"
            size="large" />
    </nb-card-body>
</nb-card>
```

`calendar/components/calendar-custom-day-cell.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCalendarDayCellComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-calendar-custom-day-cell',
    styles: [
        `
      .cell-content {
        flex-direction: column;
      }
    `
    ],
    templateUrl: './calendar-custom-day-cell.component.html'
})
export class CalendarCustomDayCellComponent extends NbCalendarDayCellComponent<Date> {}
```

`calendar/components/calendar-custom-day-cell.component.html`:

```html
<div class="cell-content">
    <div>{{ day }}</div>
    @if (day) {
    <span class="caption"
        [class.text-control]="selected()">${{ 80 + day * 7 % 60 }}</span>
    }
</div>
```

### Inputs

- `boundingMonth`: `boolean` — Fills the first and last weeks with the days of the months around the one shown; without it those cells are empty.
- `date`: `D` — The selected date.
- `dayCellComponent`: `Type<NbCalendarCell<D, D>>` — A component to render the days with, implementing `NbCalendarCell`.
- `disabled`: `boolean` — Disables every day; a form control's disabled state does too.
- `filter`: `(date: D) => boolean` — Disables the days for which it returns `false`. Months and years aren't filtered.
- `firstDayOfWeek`: `number` — The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.
- `marked`: `(date: D) => boolean` — Marks the days for which it returns `true` with a dot, e.g. those with an event; a marked day can still be picked. Give `markedLabel` too, so screen readers say what the mark means.
- `markedLabel`: `string` — What a mark means, which screen readers say with a marked day's date, e.g. `Event`.
- `max`: `D` — The latest date that can be picked: later days are disabled, its own day whatever its time, and so are the months and years that start after it.
- `min`: `D` — The earliest date that can be picked: earlier days are disabled, its own day whatever its time, and so are the months and years that end before it.
- `monthCellComponent`: `Type<NbCalendarCell<D, D>>` — A component to render the months with, implementing `NbCalendarCell`.
- `pickerMode`: `NbCalendarPickerMode` — What the calendar picks: a day (`date`, default), a month or a year, as the first day of the month or year.
- `showNavigation`: `boolean` — Shows the header with the view mode button and the previous and next buttons (default).
- `showWeekNumber`: `boolean` — Shows a column with the week numbers before the days; off by default.
- `size`: `NbCalendarSize` — Size of the calendar and its cells: `medium` (default) or `large`.
- `startView`: `NbCalendarViewMode` — The view the calendar opens on: `date` (default), `month` or `year`. A month or year `pickerMode` opens on its own view instead.
- `visibleDate`: `D` — The date whose month the calendar shows; the selected date, or today, by default. It supports two-way binding, which follows the user's navigation.
- `weekNumberSymbol`: `string` — The header of the week numbers column; `#` by default.
- `weeks`: `number | undefined` — Shows this many weeks from the visible date's, rather than its month, e.g. `2` for the next fortnight in a strip; the arrows move by as many weeks. Unset by default, so it shows months.
- `yearCellComponent`: `Type<NbCalendarCell<D, D>>` — A component to render the years with, implementing `NbCalendarCell`.

### Outputs

- `dateChange`: `D` — Emits the picked day, or the first day of the picked month or year in those picker modes.
- `visibleDateChange`: `D` — Emits when `visibleDate` changes.

### Properties

- `isDisabled`: `WritableSignal<boolean>` — Whether the days are disabled: the `disabled` input, or the form's disabled state, whichever changed last.

### Methods

- `onFocusOut(event: FocusEvent): void`
- `pick(date: D): void`
- `registerOnChange(fn: (value: D) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `writeValue(value: D | null | undefined): void`

### Theme variables

- `calendar-width`: `20.625rem`
- `calendar-background-color`: `#ffffff`, following `background-basic-color-1`
- `calendar-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `calendar-border-style`: `solid`
- `calendar-border-width`: `0.0625rem`
- `calendar-border-radius`: `0.25rem`, following `card-border-radius`
- `calendar-cell-border-radius`: `0.25rem`, following `border-radius`
- `calendar-cell-marked-color`: `#3469d1`, following `color-primary-default`
- `calendar-cell-marked-selected-color`: `#ffffff`, following `text-control-primary-color`
- `calendar-cell-marked-size`: `0.25rem`
- `calendar-cell-marked-offset`: `0.25rem`
- `calendar-text-color`: `#222b45`, following `text-basic-color`
- `calendar-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `calendar-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `calendar-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `calendar-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `calendar-picker-padding-top`: `0.25rem`
- `calendar-picker-padding-bottom`: `0.625rem`
- `calendar-picker-padding-start`: `0.625rem`
- `calendar-picker-padding-end`: `0.625rem`
- `calendar-navigation-text-color`: `#222b45`, following `text-basic-color`
- `calendar-navigation-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `calendar-navigation-title-text-font-size`: `0.875rem`, following `text-button-medium-font-size`
- `calendar-navigation-title-text-font-weight`: `700`, following `text-button-font-weight`
- `calendar-navigation-title-text-line-height`: `1rem`, following `text-button-medium-line-height`
- `calendar-navigation-padding`: `0.5rem,0.625rem`
- `calendar-cell-inactive-text-color`: `#8f9bb3`, following `text-hint-color`
- `calendar-cell-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `calendar-cell-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `calendar-cell-hover-border-color`: `#f7f9fc`, following `background-basic-color-2`
- `calendar-cell-hover-text-color`: `#222b45`, following `text-basic-color`
- `calendar-cell-hover-text-font-size`: `0.9375rem`, following `calendar-text-font-size`
- `calendar-cell-hover-text-font-weight`: `600`, following `calendar-text-font-weight`
- `calendar-cell-hover-text-line-height`: `1.5rem`, following `calendar-text-line-height`
- `calendar-cell-active-background-color`: `#2955b1`, following `color-primary-active`
- `calendar-cell-active-border-color`: `#2955b1`, following `color-primary-active-border`
- `calendar-cell-active-text-color`: `#ffffff`, following `text-control-primary-color`
- `calendar-cell-active-text-font-size`: `0.9375rem`, following `calendar-text-font-size`
- `calendar-cell-active-text-font-weight`: `600`, following `calendar-text-font-weight`
- `calendar-cell-active-text-line-height`: `1.5rem`, following `calendar-text-line-height`
- `calendar-cell-today-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-default`
- `calendar-cell-today-border-color`: `#3469d1`, following `color-primary-transparent-default-border`
- `calendar-cell-today-text-color`: `#222b45`, following `text-basic-color`
- `calendar-cell-today-text-font-size`: `0.9375rem`, following `calendar-text-font-size`
- `calendar-cell-today-text-font-weight`: `600`, following `calendar-text-font-weight`
- `calendar-cell-today-text-line-height`: `1.5rem`, following `calendar-text-line-height`
- `calendar-cell-today-hover-background-color`: `rgba(52, 105, 209, 0.16)`, following `color-primary-transparent-hover`
- `calendar-cell-today-hover-border-color`: `#3469d1`, following `color-primary-transparent-hover-border`
- `calendar-cell-today-active-background-color`: `rgba(52, 105, 209, 0.24)`, following `color-primary-transparent-active`
- `calendar-cell-today-active-border-color`: `#3469d1`, following `color-primary-transparent-active-border`
- `calendar-cell-today-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `calendar-cell-today-selected-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `calendar-cell-today-selected-border-color`: `rgba(0, 0, 0, 0)`
- `calendar-cell-today-selected-text-color`: `#ffffff`, following `text-control-color`
- `calendar-cell-today-selected-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `calendar-cell-today-selected-hover-border-color`: `rgba(0, 0, 0, 0)`
- `calendar-cell-today-selected-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `calendar-cell-today-selected-active-border-color`: `rgba(0, 0, 0, 0)`
- `calendar-cell-range-joined-border-radius`: `0`
- `calendar-cell-today-in-range-background-color`: `rgba(255, 255, 255, 0.08)`, following `color-control-transparent-default`
- `calendar-cell-today-in-range-border-color`: `rgba(0, 0, 0, 0)`
- `calendar-cell-today-in-range-text-color`: `#ffffff`, following `text-control-color`
- `calendar-cell-today-in-range-hover-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-control-transparent-hover`
- `calendar-cell-today-in-range-hover-border-color`: `rgba(0, 0, 0, 0)`
- `calendar-cell-today-in-range-active-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-control-transparent-active`
- `calendar-cell-today-in-range-active-border-color`: `rgba(0, 0, 0, 0)`
- `calendar-cell-selected-background-color`: `#3469d1`, following `color-primary-default`
- `calendar-cell-selected-border-color`: `#3469d1`, following `color-primary-default-border`
- `calendar-cell-selected-text-color`: `#ffffff`, following `text-control-primary-color`
- `calendar-cell-selected-text-font-size`: `0.9375rem`, following `calendar-text-font-size`
- `calendar-cell-selected-text-font-weight`: `600`, following `calendar-text-font-weight`
- `calendar-cell-selected-text-line-height`: `1.5rem`, following `calendar-text-line-height`
- `calendar-cell-selected-hover-background-color`: `#5c89e4`, following `color-primary-hover`
- `calendar-cell-selected-hover-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `calendar-cell-selected-active-background-color`: `#2955b1`, following `color-primary-active`
- `calendar-cell-selected-active-border-color`: `#2955b1`, following `color-primary-active-border`
- `calendar-day-cell-width`: `2.75rem`
- `calendar-day-cell-height`: `2.75rem`
- `calendar-month-cell-width`: `4.8125rem`
- `calendar-month-cell-height`: `2.75rem`, following `calendar-day-cell-height`
- `calendar-year-cell-width`: `4.8125rem`, following `calendar-month-cell-width`
- `calendar-year-cell-height`: `2.75rem`, following `calendar-month-cell-height`
- `calendar-weekday-background`: `rgba(0, 0, 0, 0)`
- `calendar-weekday-divider-color`: `#edf1f7`, following `divider-color`
- `calendar-weekday-divider-width`: `1px`, following `divider-width`
- `calendar-weekday-text-color`: `#8f9bb3`, following `text-hint-color`
- `calendar-weekday-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `calendar-weekday-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `calendar-weekday-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `calendar-weekday-holiday-text-color`: `#8f9bb3`, following `calendar-weekday-text-color`
- `calendar-weekday-height`: `2.75rem`, following `calendar-day-cell-height`
- `calendar-weekday-width`: `2.75rem`, following `calendar-day-cell-width`
- `calendar-weeknumber-background`: `rgba(0, 0, 0, 0)`
- `calendar-weeknumber-divider-color`: `#edf1f7`, following `divider-color`
- `calendar-weeknumber-divider-width`: `1px`, following `divider-width`
- `calendar-weeknumber-text-color`: `#8f9bb3`, following `text-hint-color`
- `calendar-weeknumber-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `calendar-weeknumber-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `calendar-weeknumber-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `calendar-weeknumber-height`: `2.75rem`, following `calendar-weekday-height`
- `calendar-weeknumber-width`: `2.75rem`, following `calendar-weekday-width`
- `calendar-large-width`: `22.375rem`
- `calendar-day-cell-large-width`: `3rem`
- `calendar-day-cell-large-height`: `3rem`
- `calendar-weekday-large-height`: `3rem`, following `calendar-day-cell-large-width`
- `calendar-weekday-large-width`: `3rem`, following `calendar-day-cell-large-height`
- `calendar-weeknumber-large-height`: `3rem`, following `calendar-weekday-large-height`
- `calendar-weeknumber-large-width`: `3rem`, following `calendar-weekday-large-width`
- `calendar-month-cell-large-width`: `5.25rem`
- `calendar-month-cell-large-height`: `3rem`, following `calendar-day-cell-large-height`
- `calendar-year-cell-large-width`: `5.25rem`, following `calendar-month-cell-large-width`
- `calendar-year-cell-large-height`: `3rem`, following `calendar-month-cell-large-height`

This page on the web: https://liquid-js.github.io/lyra/components/more/calendar/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
