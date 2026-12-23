import { Component, ComponentRef, inject, input, Service, Type } from '@angular/core'
import { outputFromObservable, outputToObservable } from '@angular/core/rxjs-interop'
import { EMPTY, Observable } from 'rxjs'

import { NbCalendarTimeModelService } from '../calendar-kit/services/calendar-time-model.service'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { setComponentContext } from '../component-context'
import { NbDateService } from '../calendar-kit/services/date.service'
import { NbCalendarWithTimeComponent } from './calendar-with-time.component'
import { NbBasePickerComponent } from './datepicker.component'
import { NbDatepickerAdapter } from './datepicker.model'

/**
 * The adapter of `nb-date-timepicker`: as the date adapter, but `min` and `max` are compared with the time.
 */
@Service({ autoProvided: false })
export class NbDateTimeAdapterService<D> extends NbDatepickerAdapter<D> {
    protected readonly dateService = inject<NbDateService<D>>(NbDateService)

    // The picker it's for, defined below: a field's initial value is read when an adapter is made, not when this is.
    picker: Type<NbDateTimePickerComponent<D>> = NbDateTimePickerComponent
    override readonly comparesTime = true

    parse(date: string, format?: string): D {
        return this.dateService.parse(date, format)
    }

    format(date?: D, format?: string): string {
        return date ? this.dateService.format(date, format) : ''
    }

    isValid(date: string, format?: string): boolean {
        return this.dateService.isValidDateString(date, format)
    }
}

/**
 * The calendar with a time picker an `input[nbDatepicker]` opens to pick a date and time, with `nb-calendar`'s
 * options. The value is applied with the OK button, or set to now with the current time button.
 */
@Component({
    selector: 'nb-date-timepicker',
    template: '',
    // Its calendar is an overlay, so its element takes no room in the page.
    styles: ':host { display: none; }'
})
export class NbDateTimePickerComponent<D>
    extends NbBasePickerComponent<D, D, NbCalendarWithTimeComponent<D>> {
    override readonly adapter = new NbDateTimeAdapterService<D>()

    protected readonly calendarWithTimeModelService = inject<NbCalendarTimeModelService<D>>(NbCalendarTimeModelService)

    protected override get pickerClass(): Type<NbCalendarWithTimeComponent<D>> {
        return NbCalendarWithTimeComponent
    }

    override get value(): D | undefined {
        return this.picker ? this.picker.selectedDate() : undefined
    }
    override set value(date: D | undefined) {
        const pickerRef = this.pickerRef
        if (!pickerRef) {
            this.queue = date
            return
        }

        if (date) {
            this.visibleDate.set(date)
            setComponentContext(pickerRef, { visibleDate: date, date })
        }
    }

    /**
     * Minutes between the times a `singleColumn` picker lists, e.g. 20 for 12:00, 12:20, 12:40; 60 by default.
     */
    readonly step = input<number>()

    /** Text above the time picker. */
    readonly title = input<string>()
    /** Text of the button that applies the value; "ok" by default. */
    readonly applyButtonText = input<string>()
    /** Text of the button that sets the current time; "now" by default. */
    readonly currentTimeButtonText = input<string>()
    /** Shows the button that sets the current time (default). */
    readonly showCurrentTimeButton = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /**
     * Shows times in the 12-hour format, e.g. 07:00 PM.
     */
    readonly twelveHoursFormat = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Shows the AM/PM label with `twelveHoursFormat` (default).
     */
    readonly showAmPmLabel = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /**
     * Adds a seconds column to the time picker; ignored with `singleColumn`.
     */
    readonly withSeconds = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Lists whole times in one column, `step` minutes apart, instead of hour and minute columns.
     */
    readonly singleColumn = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Emits the date with its time when the user applies it, or sets the current time.
     */
    readonly dateTimeChange = outputFromObservable(this.valueChange as Observable<D>)

    /**
     * The date format: the `format` input, or one built from the time inputs.
     */
    override get format(): string {
        return this.formatInput() || this.buildTimeFormat()
    }

    // The format is always set here, so the base check that one is set doesn't apply.
    override ngOnInit() {
        this.init$.next()
    }

    protected override patchWithInputs(pickerRef: ComponentRef<NbCalendarWithTimeComponent<D>>) {
        let timeFormat: string
        if (this.twelveHoursFormat()) {
            timeFormat = this.dateService.getTwelveHoursFormat()
        } else {
            timeFormat =
                this.withSeconds() && !this.singleColumn()
                    ? this.dateService.getTwentyFourHoursFormatWithSeconds()
                    : this.dateService.getTwentyFourHoursFormat()
        }
        setComponentContext(pickerRef, {
            singleColumn: this.singleColumn(),
            twelveHoursFormat: this.twelveHoursFormat(),
            showAmPmLabel: this.showAmPmLabel(),
            withSeconds: this.withSeconds(),
            step: this.step(),
            title: this.title(),
            applyButtonText: this.applyButtonText(),
            currentTimeButtonText: this.currentTimeButtonText(),
            showCurrentTimeButton: this.showCurrentTimeButton(),
            timeFormat
        })
        super.patchWithInputs(pickerRef)
    }

    protected override get pickerValueChange(): Observable<D> {
    // It's subscribed to once the picker is created.
        return this.picker ? outputToObservable(this.picker.dateChange) : EMPTY
    }

    protected override writeQueue() {
        if (this.queue) {
            const date = this.queue
            this.queue = undefined
            this.value = date
        }
    }

    protected buildTimeFormat(): string {
        if (this.singleColumn()) {
            return this.calendarWithTimeModelService.buildDateFormat(this.twelveHoursFormat())
        } else {
            return this.calendarWithTimeModelService.buildDateFormat(this.twelveHoursFormat(), this.withSeconds())
        }
    }
}
