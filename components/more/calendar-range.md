# Calendar Range

## NbCalendarRangeComponent

Picks a range of dates: the first date picked is its start, the second its end, and a date before the start becomes
the start, the old start the end.

```html
<nb-calendar-range [(range)]="range"></nb-calendar-range>
<nb-calendar-range [range]="range" (rangeChange)="handleRangeChange($event)"></nb-calendar-range>
```

Basic usage example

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

### Installation

Import `NbCalendarRangeComponent` into your standalone component:
```ts
@Component({
  imports: [NbCalendarRangeComponent],
})
export class PageComponent { }
```

### Usage

It has the calendar's inputs; see the [Calendar component docs](https://liquid-js.github.io/lyra/components/more/calendar.md).

### Inputs

- `boundingMonth`: `boolean` — Fills the first and last weeks with the days of the months around the one shown; without it those cells are empty.
- `dayCellComponent`: `Type<NbCalendarCell<D, NbCalendarRange<D>>>` — A component to render the days with, implementing `NbCalendarCell`; one that shows the range by default.
- `disabled`: `boolean` — Disables every day; a form control's disabled state does too.
- `filter`: `(date: D) => boolean` — Disables the days for which it returns `false`. Months and years aren't filtered.
- `firstDayOfWeek`: `number` — The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.
- `marked`: `(date: D) => boolean` — Marks the days for which it returns `true` with a dot, e.g. those with an event; a marked day can still be picked. Give `markedLabel` too, so screen readers say what the mark means.
- `markedLabel`: `string` — What a mark means, which screen readers say with a marked day's date, e.g. `Event`.
- `max`: `D` — The latest date that can be picked: later days are disabled, its own day whatever its time, and so are the months and years that start after it.
- `min`: `D` — The earliest date that can be picked: earlier days are disabled, its own day whatever its time, and so are the months and years that end before it.
- `monthCellComponent`: `Type<NbCalendarCell<D, NbCalendarRange<D>>>` — A component to render the months with, implementing `NbCalendarCell`; one that shows the range by default.
- `range`: `NbCalendarRange<D>` — The selected range. `rangeChange` emits once with the start alone, and again with the end.
- `showNavigation`: `boolean` — Shows the header with the view mode button and the previous and next buttons (default).
- `showWeekNumber`: `boolean` — Shows a column with the week numbers before the days; off by default.
- `size`: `NbCalendarSize` — Size of the calendar and its cells: `medium` (default) or `large`.
- `startView`: `NbCalendarViewMode` — The view the calendar opens on: `date` (default), `month` or `year`.
- `visibleDate`: `D` — The date whose month the calendar shows; the range's start, or today, by default. It supports two-way binding, which follows the user's navigation.
- `weekNumberSymbol`: `string` — The header of the week numbers column; `#` by default.
- `weeks`: `number | undefined` — Shows this many weeks from the visible date's, rather than its month, e.g. `2` for the next fortnight in a strip; the arrows move by as many weeks. Unset by default, so it shows months.
- `yearCellComponent`: `Type<NbCalendarCell<D, NbCalendarRange<D>>>` — A component to render the years with, implementing `NbCalendarCell`; one that shows the range by default.

### Outputs

- `rangeChange`: `NbCalendarRange<D>` — Emits when `range` changes.
- `visibleDateChange`: `D` — Emits when `visibleDate` changes.

### Properties

- `isDisabled`: `WritableSignal<boolean>` — Whether the days are disabled: the `disabled` input, or the form's disabled state, whichever changed last.

### Methods

- `onFocusOut(event: FocusEvent): void`
- `pick(date: D): void`
- `registerOnChange(fn: (value: NbCalendarRange<D>) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `writeValue(value: NbCalendarRange<D> | null | undefined): void`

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

This page on the web: https://liquid-js.github.io/lyra/components/more/calendar-range/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
