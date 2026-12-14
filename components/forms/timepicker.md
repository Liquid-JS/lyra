# Timepicker

## NbTimePickerDirective

A form control on an input that picks a time: the time picker opens when the user focuses or clicks the input (a
focus from a script, such as a dialog's autofocus, doesn't open it), and the input's text is parsed as the user
types.

Arrow Down in the input moves into the timepicker, a named dialog, to its selected time. Its columns are listboxes:
the arrow keys, Home, End, Page Up and Page Down move in a column, Enter or Space picks, and Tab goes to the next
column. Escape closes it, keeping the time, back in the input.
```html
<input [nbTimepicker]="timepicker">
<nb-timepicker #timepicker></nb-timepicker>
```

### Example: Showcase

`timepicker/timepicker-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTimePickerDirective,
    NbTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-timepicker-showcase',
    templateUrl: './timepicker-showcase.component.html',
    styleUrls: ['./timepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbTimePickerDirective,
        NbTimePickerComponent
    ]
})
export class TimepickerShowcaseComponent {
}
```

`timepicker/timepicker-showcase.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            type="text"
            [nbTimepicker]="timepicker" />
        <nb-timepicker #timepicker />
    </nb-card-body>
</nb-card>
```

### Installation

Import `NbTimePickerDirective`, `NbTimePickerComponent` into your standalone component:
```ts
@Component({
  imports: [NbTimePickerDirective, NbTimePickerComponent],
})
export class PageComponent { }
```

Its times follow the locale's format, 12 or 24 hours. `provideNbTimepicker()` is optional: it sets one format for
the app, e.g. 12 hours:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbTimepicker({ twelveHoursFormat: true })],
});
```
In a lazy loaded route, add it to the route's `providers` instead, for that route's pickers.

With NgModules:

Import `NbTimepickerModule.forRoot()` to your root module.
```ts
@NgModule({
  imports: [
    // ...
    NbTimepickerModule.forRoot(),
  ],
})
export class AppModule { }
```
And `NbTimepickerModule` to your feature module.
```ts
@NgModule({
  imports: [
    // ...
    NbTimepickerModule,
  ],
})
export class PageModule { }

```
<div id="native-parse-issue" class="note note-warning">
<div class="note-title">Note</div>
<div class="note-body">
The native date service, the default, reads a typed time in the picker's format: `14:30` in a 24-hour one, `HH:mm`,
and `2:30 PM` in a 12-hour one, `hh:mm a`, which needs its AM or PM. Text in another format, e.g. `14.30`, doesn't
parse. For other formats, `provideNbDateFnsDate()` or `provideNbMomentDate()` read times with date-fns or moment;
see "Formatting Issue" at
<a href="https://liquid-js.github.io/lyra/components/forms/datepicker/overview#formatting-issue">Date picker docs</a>
for installation instructions.
</div>
</div>

---

### Usage

`withSeconds` adds a seconds column to the hours and minutes:

```html
<input [nbTimepicker]="timepicker">
<nb-timepicker #timepicker withSeconds></nb-timepicker>
```

### Example: Time picker with seconds

`timepicker/timepicker-with-seconds.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTimePickerDirective,
    NbTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-timepicker-with-seconds',
    templateUrl: './timepicker-with-seconds.component.html',
    styleUrls: ['./timepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbTimePickerDirective,
        NbTimePickerComponent
    ]
})
export class TimepickerWithSecondsComponent {
}
```

`timepicker/timepicker-with-seconds.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            type="text"
            [nbTimepicker]="timepicker" />
        <nb-timepicker #timepicker
            withSeconds />
    </nb-card-body>
</nb-card>
```

`twelveHoursFormat` on the time picker forces 12-hour times; by default it follows the `provideNbTimepicker()`
config, or else the application's locale.

```html
<input [nbTimepicker]="timepicker">
<nb-timepicker #timepicker twelveHoursFormat></nb-timepicker>
```

### Example: Twelve hours format showcase

`timepicker/timepicker-twelve-hours-format.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTimePickerDirective,
    NbTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-timepicker-twelve-hours-format',
    templateUrl: './timepicker-twelve-hours-format.component.html',
    styleUrls: ['./timepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbTimePickerDirective,
        NbTimePickerComponent
    ]
})
export class TimepickerTwelveHoursFormatComponent {
}
```

`timepicker/timepicker-twelve-hours-format.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            type="text"
            [nbTimepicker]="timepicker" />
        <nb-timepicker #timepicker="nbTimepicker"
            twelveHoursFormat />
    </nb-card-body>
</nb-card>
```

`singleColumn` lists whole times instead of hours and minutes to pick separately; `step` sets the minutes between
them, e.g. 11:00, 11:20, 11:40…

### Example: Single column

`timepicker/timepicker-single-column.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTimePickerDirective,
    NbTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-timepicker-single-column',
    templateUrl: './timepicker-single-column.component.html',
    styleUrls: ['./timepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbTimePickerDirective,
        NbTimePickerComponent
    ]
})
export class TimepickerSingleColumnComponent {
}
```

`timepicker/timepicker-single-column.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            type="text"
            [nbTimepicker]="timepicker" />
        <nb-timepicker #timepicker="nbTimepicker"
            singleColumn
            [step]="10" />
    </nb-card-body>
</nb-card>
```

The input is a form control, so `formControl` and `ngModel` go on it:

### Example: Form control

`timepicker/timepicker-form-control.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTimePickerDirective,
    NbTimePickerComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-timepicker-form-control',
    templateUrl: './timepicker-form-control.component.html',
    styleUrls: ['./timepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbTimePickerDirective,
        ReactiveFormsModule,
        NbTimePickerComponent
    ]
})
export class TimepickerFormControlComponent {
    formControl = new FormControl(new Date())
}
```

`timepicker/timepicker-form-control.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            type="text"
            [formControl]="formControl"
            [nbTimepicker]="timepicker" />
        <nb-timepicker #timepicker />
    </nb-card-body>
</nb-card>
```

```html
<input [nbTimepicker]="timepicker" [formControl]="formControl">
<nb-timepicker #timepicker></nb-timepicker>
```

### Example: Ngmodel

`timepicker/timepicker-ng-model.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTimePickerDirective,
    NbTimePickerComponent
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-timepicker-ng-model',
    templateUrl: './timepicker-ng-model.component.html',
    styleUrls: ['./timepicker-example.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbTimePickerDirective,
        NbTimePickerComponent
    ]
})
export class TimepickerNgModelComponent {
    date = new Date()
}
```

`timepicker/timepicker-ng-model.component.html`:

```html
<nb-card size="large">
    <nb-card-body>
        <input nbInput
            [ngModel]="date"
            type="text"
            [nbTimepicker]="timepicker" />
        <nb-timepicker #timepicker />
    </nb-card-body>
</nb-card>
```

```html
<input [nbTimepicker]="timepicker" [ngModel]="date">
<nb-timepicker #timepicker></nb-timepicker>
```

### Validation

`min` and `max` on the timepicker limit the times to pick, by time of day: the list disables the others. Text in
the input that isn't a time has the `nbTimepickerParse` error, and the value stays the last time, as Angular's
controls report text they can't parse; a time out of range has `nbTimepickerMin` or `nbTimepickerMax`, with
`minText` or `maxText`. Emptying the input clears the value. Errors are `{ kind, message, …data }`, and
`nb-validation-errors` shows them:

### Example: Validation

`timepicker/timepicker-validation.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbTimePickerComponent,
    NbTimePickerDirective,
    NbValidationModule
} from '@liquid-js/lyr-core'

const at = (hours: number, minutes: number) => {
    const date = new Date()
    date.setHours(hours, minutes, 0, 0)
    return date
}

@Component({
    selector: 'nb-timepicker-validation',
    templateUrl: './timepicker-validation.component.html',
    styleUrls: ['./timepicker-example.scss'],
    styles: `
    .validation-example {
      display: block;
      max-width: 22rem;
      text-align: start;
    }

    .label {
      display: block;
      margin-bottom: 0.25rem;
    }
  `,
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbTimePickerComponent,
        NbTimePickerDirective,
        NbValidationModule
    ]
})
export class TimepickerValidationComponent {
    /** The shop's opening hours. */
    readonly opens = at(9, 0)
    readonly closes = at(17, 30)

    readonly form = new FormGroup({
        pickup: new FormControl<Date | null>(at(12, 0), Validators.required)
    })
}
```

`timepicker/timepicker-validation.component.html`:

```html
<nb-card size="large">
    <nb-card-body class="validation-example"
        [formGroup]="form">
        <label class="label"
            for="timepicker-pickup">Pickup time (9:00 to 17:30)</label>
        <input nbInput
            id="timepicker-pickup"
            formControlName="pickup"
            [nbTimepicker]="picker"
            nbValidation
            #pickup="nbValidation" />
        <nb-timepicker #picker
            [twelveHoursFormat]="false"
            [min]="opens"
            [max]="closes" />
        <nb-validation-errors [for]="pickup">We prepare orders during opening hours.</nb-validation-errors>
    </nb-card-body>
</nb-card>
```

```html
<input nbInput [nbTimepicker]="picker" formControlName="start" nbValidation #start="nbValidation" />
<nb-timepicker #picker [min]="opens" [max]="closes" />
<nb-validation-errors [for]="start" />
```

The texts come from `NbTextsService`'s `timepicker` texts. The config's `localization`, passed to
`provideNbTimepicker()` or `NbTimepickerModule.forRoot()`, overrides them:
```ts
provideNbTimepicker({
  localization: {
    hoursText: 'Hr',
    minutesText: 'Min',
    secondsText: 'Sec',
    ampmText: 'Am/Pm',
  },
})
```

### Inputs

- `overlayOffset`: `number` — The gap between the input and the time picker, in px.
- `nbTimepicker`: `NbTimePickerComponent<D>` — The timepicker that opens for this input.

### Methods

- `hide(): void`
- `ngAfterViewInit(): void`
- `onKeydown(event: KeyboardEvent): void` — Arrow Down moves into the time picker, opening it if needed, to its selected times; Escape closes it.
- `registerOnChange(fn: (value: D | null) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `setupTimepicker(): void`
- `show(): void`
- `validate(): ValidationErrors | null` — The input's text that isn't a time (`nbTimepickerParse`), or a time before the timepicker's `min` (`nbTimepickerMin`) or after its `max` (`nbTimepickerMax`), by time of day.
- `writeValue(value: D | null): void`

### Theme variables

- `timepicker-cell-text-color`: `#222b45`, following `text-basic-color`
- `timepicker-cell-hover-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `timepicker-cell-hover-text-color`: `#222b45`, following `text-basic-color`
- `timepicker-cell-focus-background-color`: `#e4e9f2`, following `color-basic-focus`
- `timepicker-cell-focus-text-color`: `#222b45`, following `text-basic-color`
- `timepicker-cell-active-background-color`: `#3469d1`, following `color-primary-default`
- `timepicker-cell-active-text-color`: `#ffffff`, following `text-control-primary-color`
- `timepicker-cell-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `timepicker-cell-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `timepicker-cell-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `timepicker-cell-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `timepicker-cell-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `timepicker-cell-height`: `2.75rem`
- `timepicker-header-cell-text-color`: `#8f9bb3`, following `text-hint-color`
- `timepicker-header-cell-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `timepicker-header-cell-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `timepicker-header-cell-height`: `2.75rem`
- `timepicker-header-cell-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `timepicker-header-cell-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `timepicker-border-color`: `#e4e9f2`, following `datepicker-border-color`
- `timepicker-border-style`: `solid`, following `datepicker-border-style`
- `timepicker-border-width`: `0.0625rem`, following `datepicker-border-width`
- `timepicker-border-radius`: `0.25rem`, following `datepicker-border-radius`
- `timepicker-background-color`: `#ffffff`, following `datepicker-background-color`
- `timepicker-shadow`: `none`, following `datepicker-shadow`
- `timepicker-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `timepicker-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `timepicker-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `timepicker-single-column-width`: `5rem`
- `timepicker-multiple-column-width`: `13.875rem`
- `timepicker-title-height`: `3.75rem`
- `timepicker-title-padding`: `1.25rem`, following `text-paragraph-line-height`
- `timepicker-container-width`: `20rem`
- `timepicker-container-height`: `26.1875rem`

## NbTimePickerComponent

The time picker's popup: columns of hours, minutes, seconds and AM/PM, or a single column of times, with the
format, limits and texts. An input with `nbTimepicker` opens it.

### Inputs

- `ampmText`: `string` — The AM/PM column's heading and label; the picker's texts' by default.
- `applyButtonText`: `string` — The apply button's text; the picker's texts' by default.
- `currentTimeButtonText`: `string` — The current-time button's text; the picker's texts' by default.
- `date`: `D` — The time shown as selected. The `nbTimepicker` directive sets it from the input.
- `hoursText`: `string` — The hours column's heading and label; the picker's texts' by default.
- `max`: `D` — The latest time to pick, as a time of day: later times are disabled in the list, and a later time in the input has the `nbTimepickerMax` error.
- `min`: `D` — The earliest time to pick, as a time of day: earlier times are disabled in the list, and an earlier time in the input has the `nbTimepickerMin` error.
- `minutesText`: `string` — The minutes column's heading and label; the picker's texts' by default.
- `secondsText`: `string` — The seconds column's heading and label; the picker's texts' by default.
- `showAmPmLabel`: `boolean` — Whether the AM/PM column, in 12-hour format, has a header label.
- `singleColumn`: `boolean` — One column of whole times, every `step` minutes, instead of a column per part.
- `step`: `number` — The minutes between the times of a single column. By default 60: 12:00, 13:00, 14:00…
- `timeFormat`: `string` — The format times are shown and parsed in. By default the config's `format`, or else one built from `twelveHoursFormat` and `withSeconds`.
- `timeText`: `string` — The heading and label of the times in one column, `singleColumn`; the picker's texts' by default.
- `twelveHoursFormat`: `boolean` — Shows 12-hour times with an AM/PM column. By default the `provideNbTimepicker()` config's, or else the locale's.
- `withSeconds`: `boolean` — Adds a seconds column. Ignored with `singleColumn`.

### Outputs

- `dateChange`: `D` — Emits when `date` changes.
- `onSelectTime`: `NbSelectedTimePayload<D>` — Emits every picked time. `save` is set when the apply or current-time button applies it; the directive then closes the picker.

### Properties

- `computedTimeFormat`: `Signal<string>` — The time format the timepicker formats and parses with: `timeFormat`, the config's format, or one built from the other inputs.
- `dialogLabel`: `Signal<string>` — Names the time picker's popup.
- `blur`: `Observable<void>` — Meant to emit when the time picker loses focus; nothing emits it at present.

### Methods

- `attach(hostRef: ElementRef): void`
- `buildTimeFormat(): string`
- `changeDayPeriod(dayPeriodToSet: NbDayPeriod): void`
- `compareToLimits(time: D): -1 | 0 | 1` — Whether a time is before `min`, after `max`, or neither, by its time of day.
- `getFullTimeString(item: D): string`
- `isDisabledDayPeriod(dayPeriod: NbDayPeriod): boolean` — Whether no time before or after midday can be picked.
- `isDisabledFullTime(time: D): boolean` — Whether a time of the single column can't be picked.
- `isDisabledHour(hour: number): boolean` — Whether no time in an hour can be picked.
- `isDisabledMinute(minute: number): boolean` — Whether no time in a minute of the picked hour can be picked.
- `isDisabledSecond(second: number): boolean` — Whether a second of the picked hour and minute can't be picked.
- `isFirefox(): boolean`
- `isSelectedDayPeriod(dayPeriod: NbDayPeriod): boolean`
- `isSelectedFullTimeValue(value: D): boolean`
- `isSelectedHour(val: number): boolean`
- `isSelectedMinute(val: number): boolean`
- `isSelectedSecond(val: number): boolean`
- `saveValue(): void`
- `selectFullTime(value: D): void`
- `setCurrentTime(): void`
- `setHost(hostRef: ElementRef): void`
- `setHour(value: number): void`
- `setMinute(value: number): void`
- `setSecond(value: number): void`
- `trackByDayPeriod(index: number, item: NbDayPeriod): string`
- `trackBySingleColumnValue(index: number, item: D): number`
- `trackByTimeValues(index: number, item: NbTimePartOption): number`
- `updateValue(date: D): void`

This page on the web: https://liquid-js.github.io/lyra/components/forms/timepicker/
