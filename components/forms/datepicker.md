# Datepicker

## NbDatepickerDirective

A form control that picks a date, a range or a date with a time in a calendar, which opens under the input when the
user focuses or clicks it; a focus from a script, such as a dialog's autofocus, doesn't open it. The input's text is
the value in the picker's `format`, and dates typed into it are read back.

```html
<input [nbDatepicker]="datepicker">
<nb-datepicker #datepicker></nb-datepicker>
```

### Example: Showcase

`datepicker/datepicker-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbDatepickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-datepicker-showcase',
    templateUrl: './datepicker-showcase.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        NbDatepickerComponent
    ]
})
export class DatepickerShowcaseComponent {}
```

`datepicker/datepicker-showcase.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            placeholder="Pick Date"
            [nbDatepicker]="dateTimePicker" />
        <nb-datepicker #dateTimePicker />
    </nb-card-body>
</nb-card>
```

The picker is a dialog the input controls. Arrow Down moves the focus into its calendar, which works by keyboard,
and Escape closes it and returns to the input.

### Installation

Import `NbDatepickerDirective`, `NbDatepickerComponent` into your standalone component:
```ts
@Component({
  imports: [NbDatepickerDirective, NbDatepickerComponent],
})
export class PageComponent { }
```

and add `provideNbDatepicker()` to the application providers:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbDatepicker()],
});
```

With NgModules:

Import `NbDatepickerModule.forRoot()` to your root module.
```ts
@NgModule({
  imports: [
    // ...
    NbDatepickerModule.forRoot(),
  ],
})
export class AppModule { }
```
And `NbDatepickerModule` to your feature module.
```ts
@NgModule({
  imports: [
    // ...
    NbDatepickerModule,
  ],
})

export class PageModule { }
```
### Usage

`NbRangepickerComponent` picks a range, written as `start – end` with an en dash and typed with a hyphen too. With
`startFormat`, the start leaves out what it shares with the end, e.g. `Nov 1 – Nov 24, 2026`:

```html
<input [nbDatepicker]="rangepicker">
<nb-rangepicker #rangepicker format="MMM d, y" startFormat="MMM d"></nb-rangepicker>
```

Both pickers have the calendar's inputs; see `NbCalendarComponent`.

### Example: Range showcase

`datepicker/rangepicker-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbRangepickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-rangepicker-showcase',
    templateUrl: './rangepicker-showcase.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        NbRangepickerComponent
    ]
})
export class RangepickerShowcaseComponent {}
```

`datepicker/rangepicker-showcase.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            placeholder="Pick Date Range"
            [nbDatepicker]="formpicker" />
        <nb-rangepicker #formpicker />
    </nb-card-body>
</nb-card>
```

The input binds to a form control or `ngModel`. The value has the type of the configured `NbDateService`: `Date`
with the native and date-fns services, `Moment` with the moment service. Rangepickers use `NbCalendarRange` with
that type.

### Example: Forms

`datepicker/datepicker-forms.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbDatepickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-datepicker-forms',
    templateUrl: './datepicker-forms.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        FormsModule,
        ReactiveFormsModule,
        NbDatepickerComponent
    ]
})
export class DatepickerFormsComponent {
    formControl = new FormControl(new Date())
    ngModelDate = new Date()
}
```

`datepicker/datepicker-forms.component.html`:

```html
<nb-card size="large">
    <nb-card-body class="two-inputs">
        <input nbInput
            placeholder="Pick Date"
            [nbDatepicker]="formcontrol"
            [formControl]="formControl" />
        <nb-datepicker #formcontrol />

        <input nbInput
            placeholder="Form Picker"
            [nbDatepicker]="ngmodel"
            [(ngModel)]="ngModelDate" />
        <nb-datepicker #ngmodel />
    </nb-card-body>
</nb-card>
```

The datepicker's `min`, `max` and `filter` limit the dates the calendar offers, and the date typed in the input:
outside them the field has the `nbDatepickerMin`, `nbDatepickerMax` or `nbDatepickerFilter` error. While the text
isn't a date, the value stays the last date and the field has the `nbDatepickerParse` error. The errors are
`{ kind, message, …data }`, with the messages of `nb-validation-errors`, in reactive, template-driven and signal
forms alike.

### Example: Validation

`datepicker/datepicker-validation.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbDateService,
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbDatepickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-datepicker-validation',
    templateUrl: './datepicker-validation.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        NbDatepickerComponent
    ]
})
export class DatepickerValidationComponent {
    protected readonly dateService = inject<NbDateService<Date>>(NbDateService)

    min: Date
    max: Date

    constructor() {
        this.min = this.dateService.addMonth(this.dateService.today(), -1)
        this.max = this.dateService.addMonth(this.dateService.today(), 1)
    }
}
```

`datepicker/datepicker-validation.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            placeholder="Pick Date"
            [nbDatepicker]="picker" />
        <nb-datepicker #picker
            [min]="min"
            [max]="max" />
    </nb-card-body>
</nb-card>
```

`filter` is a predicate that receives a date and returns whether it can be picked.

### Example: Filter

`datepicker/datepicker-filter.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbDatepickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-datepicker-filter',
    templateUrl: './datepicker-filter.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        NbDatepickerComponent
    ]
})
export class DatepickerFilterComponent {
    filterFn = (date: Date) => date.getDay() === 0
}
```

`datepicker/datepicker-filter.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            placeholder="Pick Date"
            [nbDatepicker]="dateTimePicker" />
        <nb-datepicker #dateTimePicker
            [filter]="filterFn" />
    </nb-card-body>
</nb-card>
```

`pickerMode="month"` or `"year"` picks a month or a year, e.g. a card's expiry or a graduation year: the calendar
starts on the months or the years, and the value is the first day of the one picked. Its text is in the date
service's month or year format (`2026-03`, `2026`), or the datepicker's `format`, e.g. `MMM yyyy` with date-fns.

### Example: Month and year pickers

`datepicker/datepicker-picker-mode.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardModule,
    NbDatepickerModule,
    NbInputModule,
    NbValidationModule
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-datepicker-picker-mode',
    templateUrl: './datepicker-picker-mode.component.html',
    styles: `
    .fields {
      display: grid;
      gap: 1rem;
      max-width: 16rem;
    }
  `,
    imports: [ReactiveFormsModule, NbCardModule, NbInputModule, NbDatepickerModule, NbValidationModule]
})
export class DatepickerPickerModeComponent {
    readonly expiry = new FormControl<Date | null>(new Date(2027, 4, 1))
    readonly graduation = new FormControl<Date | null>(null)
}
```

`datepicker/datepicker-picker-mode.component.html`:

```html
<nb-card size="large">
    <nb-card-body class="fields">
        <div>
            <label nbLabel
                [for]="expiryField">Card expiry</label>
            <input nbInput
                placeholder="YYYY-MM"
                [nbDatepicker]="month"
                [formControl]="expiry"
                nbValidation
                #expiryField="nbValidation" />
            <nb-datepicker #month
                pickerMode="month" />
        </div>

        <div>
            <label nbLabel
                [for]="graduationField">Graduation year</label>
            <input nbInput
                placeholder="YYYY"
                [nbDatepicker]="year"
                [formControl]="graduation"
                nbValidation
                #graduationField="nbValidation" />
            <nb-datepicker #year
                pickerMode="year" />
        </div>
    </nb-card-body>
</nb-card>
```

`nb-date-timepicker` picks a time along with the date; the value is applied with its OK button. It needs
`provideNbDatepicker()` alone; its times follow the locale's format, unless `provideNbTimepicker({ twelveHoursFormat:
true })` sets one for the app:

```html
<input nbInput placeholder="Pick Date" [nbDatepicker]="dateTimePicker">
<nb-date-timepicker withSeconds #dateTimePicker></nb-date-timepicker>
```

### Example: Date timepicker

`datepicker/date-timepicker-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbDateTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-date-timepicker-showcase',
    templateUrl: './date-timepicker-showcase.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        NbDateTimePickerComponent
    ]
})
export class DateTimepickerShowcaseComponent {}
```

`datepicker/date-timepicker-showcase.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            placeholder="Pick Date"
            [nbDatepicker]="dateTimePicker" />
        <nb-date-timepicker withSeconds
            #dateTimePicker />
    </nb-card-body>
</nb-card>
```

With `singleColumn` the times are one list, `step` minutes apart, instead of hour and minute columns:

### Example: Date timepicker single column

`datepicker/date-timepicker-single-column.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbDatepickerDirective,
    NbDateTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-date-timepicker-single-column',
    templateUrl: './date-timepicker-single-column.component.html',
    styleUrls: ['./datepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbDatepickerDirective,
        NbDateTimePickerComponent
    ]
})
export class DateTimepickerSingleColumnComponent {
}
```

`datepicker/date-timepicker-single-column.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            placeholder="Pick Date"
            [nbDatepicker]="dateTimePicker">
        <nb-date-timepicker #dateTimePicker
            singleColumn
            [step]="10" />
    </nb-card-body>
</nb-card>
```

The `NbDatepickerComponent` supports date formatting:

```html
<input [nbDatepicker]="datepicker">
<nb-datepicker #datepicker format="MM\dd\yyyy"></nb-datepicker>
```
<span id="formatting-issue"></span>
## Formats

By default, datepicker uses Angular's `LOCALE_ID` for localization, and native dates: it shows dates with
`DatePipe`, in its patterns (e.g. `MMM d, y`) or named formats (e.g. `mediumDate`), and reads typed dates back in
the same format, with the locale's month and day names. Text that isn't in the format, e.g. `2027-03-19`, is read as
`Date.parse` reads it. Formats with other parts, e.g. week numbers or quarters, and other date libraries need an
adapter, from one of the following packages:

- `@liquid-js/lyr-moment` - provides moment date adapter that uses moment for date objects. This means datepicker than
will operate only moment date objects. If you want to use it you have to install it: `npm i @liquid-js/lyr-moment`, and
import `NbMomentDateModule` from this package. moment is only published as CommonJS, so add it to the
`allowedCommonJsDependencies` build option to silence the Angular CLI warning.

- `@liquid-js/lyr-date-fns` - adapter for popular date-fns library. This way is preferred if you need only date formatting.
Because date-fns is treeshakable, tiny and operates native date objects. If you want to use it you have to
install it: `npm i @liquid-js/lyr-date-fns date-fns`, and import `NbDateFnsDateModule` from this package.

Today, which the calendars mark, is the date service's `today()`. For sample data of a day of its own, e.g. a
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

### NbDateFnsDateModule

Format is required when using `NbDateFnsDateModule`. You can set it via `format` input on datepicker component:
```html
<nb-datepicker format="dd.MM.yyyy"></nb-datepicker>
```
Also format can be set globally with `NbDateFnsDateModule.forRoot({ format: 'dd.MM.yyyy' })` and
`NbDateFnsDateModule.forChild({ format: 'dd.MM.yyyy' })` methods.

Please note to use some of the formatting tokens you also need to pass
`{ useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true }` to date-fns parse and format functions.
You can configure options passed this functions by setting `formatOptions` and
`parseOptions` of options object passed to `NbDateFnsDateModule.forRoot` and `NbDateFnsDateModule.forChild` methods.
```ts
NbDateFnsDateModule.forRoot({
  parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
  formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
})
```
Further info on `date-fns` formatting tokens could be found at
[date-fns docs](https://date-fns.org/docs/Unicode-Tokens).

You can also use `parseOptions` and `formatOptions` to provide locale.
```ts
import { eo } from 'date-fns/locale';

@NgModule({
  imports: [
    NbDateFnsDateModule.forRoot({
      parseOptions: { locale: eo },
      formatOptions: { locale: eo },
    }),
  ],
})
```

### Inputs

- `nbDatepicker`: `NbDatepicker<D>` — The picker to open: an `nb-datepicker`, `nb-rangepicker` or `nb-date-timepicker`.

### Methods

- `ngOnChanges({ datepicker }: SimpleChanges): void`
- `onKeydown(event: KeyboardEvent): void` — Arrow Down moves into the picker's calendar, opening it if needed, and Escape closes it.
- `registerOnChange(fn: (value: D | null) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `validate(): ValidationErrors | null` — The parse, `min`, `max` and `filter` errors of the input's text, or `null`.
- `writeValue(value: D | null): void` — Writes the form's value to the picker and the input, or queues it until the picker is ready. `null` and an Invalid Date clear them.

### Theme variables

- `datepicker-background-color`: `#ffffff`, following `background-basic-color-1`
- `datepicker-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `datepicker-border-style`: `solid`
- `datepicker-border-width`: `0.0625rem`
- `datepicker-border-radius`: `0.25rem`, following `border-radius`
- `datepicker-shadow`: `none`

## NbDatepickerComponent

The calendar an `input[nbDatepicker]` opens to pick a date, with `nb-calendar`'s options.

### Inputs

- `adjustment`: `NbAdjustment` — Where the picker moves when it doesn't fit below the input: to the next side `counterclockwise` (default) or `clockwise`, to the opposite side `vertical`ly or `horizontal`ly, or nowhere with `noop`.
- `boundingMonth`: `boolean` — Fills the first and last weeks with the days of the months around the one shown; without it those cells are empty.
- `date`: `D` — The selected date. Two-way bindable: `dateChange` emits as a date is picked.
- `dayCellComponent`: `Type<NbCalendarCell<D, D>> | undefined` — A component to render the days with, implementing `NbCalendarCell`.
- `filter`: `((date: D) => boolean) | undefined` — Disables the days for which it returns `false`, in the calendar and in validation.
- `firstDayOfWeek`: `number` — The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.
- `format`: `string` — The format the input shows dates in and reads them back from: `DatePipe`'s patterns and named formats with the native date service, or the adapter's with moment or date-fns.
- `hideOnSelect`: `boolean` — Closes the picker once a date, or a whole range, is picked (default).
- `max`: `D | undefined` — The latest date that can be picked; later dates are disabled in the calendar and fail validation.
- `min`: `D | undefined` — The earliest date that can be picked; earlier dates are disabled in the calendar and fail validation.
- `monthCellComponent`: `Type<NbCalendarCell<D, D>> | undefined` — A component to render the months with, implementing `NbCalendarCell`.
- `overlayOffset`: `number` — The picker's distance from the input, in pixels.
- `pickerMode`: `NbCalendarPickerMode` — What the datepicker picks: a day (`date`, default), a month or a year, as the first day of the month or year. Its text is in the date service's month or year format, e.g. `2026-03`, unless `format` is set.
- `showNavigation`: `boolean` — Shows the calendar's header with the view mode button and the previous and next buttons (default).
- `showWeekNumber`: `boolean` — Shows a column with the week numbers before the days; off by default.
- `size`: `NbCalendarSize` — Size of the calendar and its cells: `medium` (default) or `large`.
- `startView`: `NbCalendarViewMode` — The view the calendar opens on: `date` (default), `month` or `year`.
- `visibleDate`: `D | undefined` — The date whose month the calendar opens on; the value, once there is one. Two-way bindable.
- `weekNumberSymbol`: `string` — The header of the week numbers column; `#` by default.
- `yearCellComponent`: `Type<NbCalendarCell<D, D>> | undefined` — A component to render the years with, implementing `NbCalendarCell`.

### Outputs

- `dateChange`: `D` — Emits when `date` changes.
- `visibleDateChange`: `D | undefined` — Emits when `visibleDate` changes.

### Properties

- `dialogId`: `string` — The id of the picker's dialog, which the input controls while it's open.
- `expanded`: `WritableSignal<boolean>` — Whether the picker is open, for the input's `aria-expanded`.
- `blur`: `Observable<void>` — Emits when the picker closes because the focus left the input and the picker.
- `picker`: `NbCalendarComponent<D> | undefined` — The calendar, while the picker is open.
- `startFormat`: `string | undefined` — A range's start's format where it shares its year with the end, e.g. `MMM d`; the range picker's.
- `valueChange`: `Observable<D>` — Emits the value as it's picked in the calendar.

### Methods

- `attach(hostRef: ElementRef): void` — Called by `NbDatepickerDirective` with the input the picker opens from, on focus or a click.
- `focusCalendar(): void` — Shows the picker if it's hidden, and moves focus into its calendar, to the selected date, today or the first one.
- `getValidatorConfig(): NbPickerValidatorConfig<D>`
- `hide(): void`
- `ngOnChanges(changes: SimpleChanges): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `shouldHide(): boolean`
- `show(): void`

## NbRangepickerComponent

The calendar an `input[nbDatepicker]` opens to pick a range of dates, with `nb-calendar-range`'s options. It closes
once both ends are picked.

### Inputs

- `adjustment`: `NbAdjustment` — Where the picker moves when it doesn't fit below the input: to the next side `counterclockwise` (default) or `clockwise`, to the opposite side `vertical`ly or `horizontal`ly, or nowhere with `noop`.
- `boundingMonth`: `boolean` — Fills the first and last weeks with the days of the months around the one shown; without it those cells are empty.
- `dayCellComponent`: `Type<NbCalendarCell<D, NbCalendarRange<D>>> | undefined` — A component to render the days with, implementing `NbCalendarCell`.
- `filter`: `((date: D) => boolean) | undefined` — Disables the days for which it returns `false`, in the calendar and in validation.
- `firstDayOfWeek`: `number` — The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.
- `format`: `string` — The format the input shows dates in and reads them back from: `DatePipe`'s patterns and named formats with the native date service, or the adapter's with moment or date-fns.
- `hideOnSelect`: `boolean` — Closes the picker once a date, or a whole range, is picked (default).
- `max`: `D | undefined` — The latest date that can be picked; later dates are disabled in the calendar and fail validation.
- `min`: `D | undefined` — The earliest date that can be picked; earlier dates are disabled in the calendar and fail validation.
- `monthCellComponent`: `Type<NbCalendarCell<D, NbCalendarRange<D>>> | undefined` — A component to render the months with, implementing `NbCalendarCell`.
- `overlayOffset`: `number` — The picker's distance from the input, in pixels.
- `range`: `NbCalendarRange<D>` — The selected range. Two-way bindable: `rangeChange` emits once with the start alone, and again with the end.
- `showNavigation`: `boolean` — Shows the calendar's header with the view mode button and the previous and next buttons (default).
- `showWeekNumber`: `boolean` — Shows a column with the week numbers before the days; off by default.
- `size`: `NbCalendarSize` — Size of the calendar and its cells: `medium` (default) or `large`.
- `startFormat`: `string` — The start's format where it's in the end's year, e.g. `MMM d` with a `format` of `MMM d, y` for `Nov 1 – Nov 24, 2026`; the start is in `format` without it, or across years.
- `startView`: `NbCalendarViewMode` — The view the calendar opens on: `date` (default), `month` or `year`.
- `visibleDate`: `D | undefined` — The date whose month the calendar opens on; the value, once there is one. Two-way bindable.
- `weekNumberSymbol`: `string` — The header of the week numbers column; `#` by default.
- `yearCellComponent`: `Type<NbCalendarCell<D, NbCalendarRange<D>>> | undefined` — A component to render the years with, implementing `NbCalendarCell`.

### Outputs

- `rangeChange`: `NbCalendarRange<D>` — Emits when `range` changes.
- `visibleDateChange`: `D | undefined` — Emits when `visibleDate` changes.

### Properties

- `dialogId`: `string` — The id of the picker's dialog, which the input controls while it's open.
- `expanded`: `WritableSignal<boolean>` — Whether the picker is open, for the input's `aria-expanded`.
- `blur`: `Observable<void>` — Emits when the picker closes because the focus left the input and the picker.
- `picker`: `NbCalendarRangeComponent<D> | undefined` — The calendar, while the picker is open.
- `valueChange`: `Observable<NbCalendarRange<D>>` — Emits the value as it's picked in the calendar.

### Methods

- `attach(hostRef: ElementRef): void` — Called by `NbDatepickerDirective` with the input the picker opens from, on focus or a click.
- `focusCalendar(): void` — Shows the picker if it's hidden, and moves focus into its calendar, to the selected date, today or the first one.
- `getValidatorConfig(): NbPickerValidatorConfig<D>`
- `hide(): void`
- `ngOnChanges(changes: SimpleChanges): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `shouldHide(): boolean`
- `show(): void`

## NbDateTimePickerComponent

The calendar with a time picker an `input[nbDatepicker]` opens to pick a date and time, with `nb-calendar`'s
options. The value is applied with the OK button, or set to now with the current time button.

### Inputs

- `adjustment`: `NbAdjustment` — Where the picker moves when it doesn't fit below the input: to the next side `counterclockwise` (default) or `clockwise`, to the opposite side `vertical`ly or `horizontal`ly, or nowhere with `noop`.
- `applyButtonText`: `string` — Text of the button that applies the value; "ok" by default.
- `boundingMonth`: `boolean` — Fills the first and last weeks with the days of the months around the one shown; without it those cells are empty.
- `currentTimeButtonText`: `string` — Text of the button that sets the current time; "now" by default.
- `dayCellComponent`: `Type<NbCalendarCell<D, D>> | undefined` — A component to render the days with, implementing `NbCalendarCell`.
- `filter`: `((date: D) => boolean) | undefined` — Disables the days for which it returns `false`, in the calendar and in validation.
- `firstDayOfWeek`: `number` — The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.
- `format`: `string` — The format the input shows dates in and reads them back from: `DatePipe`'s patterns and named formats with the native date service, or the adapter's with moment or date-fns.
- `hideOnSelect`: `boolean` — Closes the picker once a date, or a whole range, is picked (default).
- `max`: `D | undefined` — The latest date that can be picked; later dates are disabled in the calendar and fail validation.
- `min`: `D | undefined` — The earliest date that can be picked; earlier dates are disabled in the calendar and fail validation.
- `monthCellComponent`: `Type<NbCalendarCell<D, D>> | undefined` — A component to render the months with, implementing `NbCalendarCell`.
- `overlayOffset`: `number` — The picker's distance from the input, in pixels.
- `showAmPmLabel`: `boolean` — Shows the AM/PM label with `twelveHoursFormat` (default).
- `showCurrentTimeButton`: `boolean` — Shows the button that sets the current time (default).
- `showNavigation`: `boolean` — Shows the calendar's header with the view mode button and the previous and next buttons (default).
- `showWeekNumber`: `boolean` — Shows a column with the week numbers before the days; off by default.
- `singleColumn`: `boolean` — Lists whole times in one column, `step` minutes apart, instead of hour and minute columns.
- `size`: `NbCalendarSize` — Size of the calendar and its cells: `medium` (default) or `large`.
- `startView`: `NbCalendarViewMode` — The view the calendar opens on: `date` (default), `month` or `year`.
- `step`: `number` — Minutes between the times a `singleColumn` picker lists, e.g. 20 for 12:00, 12:20, 12:40; 60 by default.
- `title`: `string` — Text above the time picker.
- `twelveHoursFormat`: `boolean` — Shows times in the 12-hour format, e.g. 07:00 PM.
- `visibleDate`: `D | undefined` — The date whose month the calendar opens on; the value, once there is one. Two-way bindable.
- `weekNumberSymbol`: `string` — The header of the week numbers column; `#` by default.
- `withSeconds`: `boolean` — Adds a seconds column to the time picker; ignored with `singleColumn`.
- `yearCellComponent`: `Type<NbCalendarCell<D, D>> | undefined` — A component to render the years with, implementing `NbCalendarCell`.

### Outputs

- `dateTimeChange`: `D` — Emits the date with its time when the user applies it, or sets the current time.
- `visibleDateChange`: `D | undefined` — Emits when `visibleDate` changes.

### Properties

- `dialogId`: `string` — The id of the picker's dialog, which the input controls while it's open.
- `expanded`: `WritableSignal<boolean>` — Whether the picker is open, for the input's `aria-expanded`.
- `blur`: `Observable<void>` — Emits when the picker closes because the focus left the input and the picker.
- `format`: `string` — The date format: the `format` input, or one built from the time inputs.
- `picker`: `NbCalendarWithTimeComponent<D> | undefined` — The calendar, while the picker is open.
- `startFormat`: `string | undefined` — A range's start's format where it shares its year with the end, e.g. `MMM d`; the range picker's.
- `valueChange`: `Observable<D>` — Emits the value as it's picked in the calendar.

### Methods

- `attach(hostRef: ElementRef): void` — Called by `NbDatepickerDirective` with the input the picker opens from, on focus or a click.
- `focusCalendar(): void` — Shows the picker if it's hidden, and moves focus into its calendar, to the selected date, today or the first one.
- `getValidatorConfig(): NbPickerValidatorConfig<D>`
- `hide(): void`
- `ngOnChanges(changes: SimpleChanges): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`
- `shouldHide(): boolean`
- `show(): void`

This page on the web: https://liquid-js.github.io/lyra/components/forms/datepicker/
