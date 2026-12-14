import { ElementRef, InjectionToken, signal, Type } from '@angular/core'
import { Observable } from 'rxjs'

/**
 * Reads, writes and checks the input's text for one kind of picker, e.g. dates or ranges. The directive picks the
 * provided adapter whose `picker` the input's picker is an instance of, or else the picker's own `adapter`.
 */
export abstract class NbDatepickerAdapter<D> {
    /**
     * The picker component the adapter is for.
     */
    abstract picker: Type<unknown>

    /**
     * Whether `min` and `max` are compared with the time of day. Date-only pickers compare whole days, so a `min`
     * of today at 10:00 still allows today.
     */
    readonly comparesTime: boolean = false

    /**
     * Reads a value from the input's text, in the format given; a range's start in `startFormat` too, if given.
     */
    abstract parse(value: string, format?: string, startFormat?: string): D

    /**
     * Writes a value as the input's text, in the format given; a range's start in `startFormat` where it shares its
     * year with the end, if given.
     */
    abstract format(value?: D, format?: string, startFormat?: string): string

    /**
     * Whether the text is a value `parse` reads, in the formats given.
     */
    abstract isValid(value: string, format?: string, startFormat?: string): boolean
}

/**
 * The limits the directive validates the input against.
 */
export interface NbPickerValidatorConfig<D> {
    /**
     * The earliest date allowed.
     */
    min?: D

    /**
     * The latest date allowed.
     */
    max?: D

    /**
     * Whether a date is allowed.
     */
    filter?: (date: D) => boolean
}

let nextDialogId = 0

/**
 * What `input[nbDatepicker]` binds to: a picker of values of `T` made of dates `D`, such as a date, a range or a date
 * with a time.
 */
export abstract class NbDatepicker<T, D = T> {
    /**
     * The format of the input's text.
     */
    abstract format?: string

    /** A range's start's format where it shares its year with the end, e.g. `MMM d`; the range picker's. */
    get startFormat(): string | undefined {
        return undefined
    }

    /**
     * The adapter the input reads and writes the picker's values with, unless the app provides one for its class in
     * `NB_DATE_ADAPTER`. A picker bringing its own keeps the adapters of pickers an app doesn't use out of it.
     */
    readonly adapter?: NbDatepickerAdapter<T>

    /** Whether the picker is open, for the input's `aria-expanded`. */
    readonly expanded = signal(false)

    /** The id of the picker's dialog, which the input controls while it's open. */
    readonly dialogId = `nb-datepicker-dialog-${nextDialogId++}`

    abstract get value(): T | undefined

    abstract set value(value: T | undefined)

    abstract get valueChange(): Observable<T>

    abstract get init(): Observable<void>

    /**
     * Attaches the picker to the input it opens from.
     */
    abstract attach(hostRef: ElementRef): void

    /**
     * The picker's `min`, `max` and `filter`, which the directive validates the input against.
     */
    abstract getValidatorConfig(): NbPickerValidatorConfig<D>

    abstract show(): void

    abstract hide(): void

    abstract shouldHide(): boolean

    abstract get isShown(): boolean

    /** Shows the picker and moves focus into it, for the keyboard. */
    focusCalendar(): void {}

    abstract get blur(): Observable<void>

    abstract get formatChanged$(): Observable<void>
}

/**
 * Options of the date service. The datepicker reads `format`; date service packages add their own options.
 */
export interface NbDateServiceOptions {
    format?: string
}

export const NB_DATE_SERVICE_OPTIONS = new InjectionToken<NbDateServiceOptions>('Date service options')
