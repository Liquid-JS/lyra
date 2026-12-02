import { InjectionToken, Signal } from '@angular/core'

/**
 * The days a calendar marks, e.g. those with an event, as `nb-calendar` and `nb-calendar-range` give them to their
 * cells: a custom day cell injects `NB_CALENDAR_MARKS` to show them too.
 */
export interface NbCalendarMarks<D> {
    /** Whether a day is marked; unset, none is. */
    readonly marked: Signal<((date: D) => boolean) | undefined>
    /** What a mark means, which screen readers say with a marked day's date, e.g. `Event`. */
    readonly markedLabel: Signal<string | undefined>
}

/** The calendar's marked days, for its cells. */
export const NB_CALENDAR_MARKS = new InjectionToken<NbCalendarMarks<unknown>>('NB_CALENDAR_MARKS')
