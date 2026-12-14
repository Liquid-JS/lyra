import { inject, Injectable, LOCALE_ID, Service } from '@angular/core'
import { FormatWidth, getLocaleTimeFormat, DatePipe, FormStyle, getLocaleDayNames, getLocaleFirstDayOfWeek, getLocaleMonthNames, TranslationWidth } from '@angular/common'
import { nbParseDateFormat } from './native-date-parse'

export enum NbDayPeriod {
    AM = 'AM', // before midday, 0 - 11 in 24-hour format.
    PM = 'PM' // after midday, 12 - 23 in 24-hour format.
}

/**
 * How long a month or weekday name is: `narrow` ("J", "S"), `abbreviated` ("Jan", "Sun"), `short` ("Su", for weekdays)
 * or `wide` ("January", "Sunday").
 */
export type NbDateNameWidth = 'narrow' | 'abbreviated' | 'short' | 'wide'

// NbNativeDateService is in this file, below: the default this class creates extends it, which across two files would
// be a circular import.
/**
 * How the calendars, the datepicker and the timepicker read, compare, format and parse dates. Unless an app provides
 * another, it's `NbNativeDateService`, for JavaScript `Date`s, which is only bundled where something injects this
 * service; `provideNbDateFnsDate()` (`@liquid-js/lyr-date-fns`) and `provideNbMomentDate()` (`@liquid-js/lyr-moment`)
 * replace it. For dates of your own, e.g. a fixed today for a demo, extend one and provide it:
 *
 * ```ts
 * @Injectable()
 * export class DemoDateService extends NbNativeDateService {
 *   override today(): Date {
 *     return new Date(2026, 11, 3);
 *   }
 * }
 *
 * providers: [provideNbTheme(), { provide: NbDateService, useClass: DemoDateService }]
 * ```
 */
@Injectable({ providedIn: 'root', useFactory: () => new NbNativeDateService() })
export abstract class NbDateService<D> {
    readonly DAYS_IN_WEEK: number = 7

    /**
     * Number of hours in an AM or PM day period.
     */
    readonly HOURS_IN_DAY_PERIOD = 12

    protected locale = inject(LOCALE_ID)

    setLocale(locale: string) {
        this.locale = locale
    }

    /**
     * Whether the date is after `start` and before `end`, neither included.
     */
    isBetween(date: D, start: D, end: D): boolean {
        return this.compareDates(date, start) > 0 && this.compareDates(date, end) < 0
    };

    /**
     * Whether two dates are on the same day; `false` when either is missing.
     */
    isSameDaySafe(date1?: D, date2?: D): boolean {
        return !!date1 && !!date2 && this.isSameDay(date1, date2)
    };

    /**
     * Whether two dates are in the same month; `false` when either is missing.
     */
    isSameMonthSafe(date1?: D, date2?: D): boolean {
        return !!date1 && !!date2 && this.isSameMonth(date1, date2)
    }

    /**
     * Whether two dates are in the same year; `false` when either is missing.
     */
    isSameYearSafe(date1?: D, date2?: D): boolean {
        return !!date1 && !!date2 && this.isSameYear(date1, date2)
    }

    /**
     * A copy of the date with the hour set.
     */
    abstract setHours(date: D, hour: number): D

    /**
     * A copy of the date with the minute set.
     */
    abstract setMinutes(date: D, minute: number): D

    /**
     * A copy of the date with the second set.
     */
    abstract setSeconds(date: D, second: number): D

    /**
     * A copy of the date with the milliseconds set.
     */
    abstract setMilliseconds(date: D, second: number): D
    /**
     * Whether the text is a date `parse` reads in the format given.
     */
    abstract isValidDateString(date: string, format?: string): boolean

    /**
     * Whether the text is a time `parse` reads in the format given.
     */
    abstract isValidTimeString(date: string, format: string): boolean

    abstract today(): D

    /**
     * The locale's short time format, e.g. `h:mm a`.
     */
    abstract getLocaleTimeFormat(): string

    /**
     * The day of the month, from 1.
     */
    abstract getDate(date: D): number

    abstract getHours(date: D): number

    abstract getMinutes(date: D): number

    abstract getSeconds(date: D): number

    abstract getMilliseconds(date: D): number

    /**
     * The month, 0 for January.
     */
    abstract getMonth(date: D): number

    abstract getYear(date: D): number

    /**
     * The day of the week, 0 for Sunday.
     */
    abstract getDayOfWeek(date: D): number

    /**
     * The locale's first day of the week: 0 for Sunday, 1 for Monday and so on.
     */
    abstract getFirstDayOfWeek(): number

    /**
     * The weekend days of the current locale, 0 being Sunday; Saturday and Sunday where the browser doesn't provide
     * the locale's week info.
     */
    getWeekendDays(): number[] {
        try {
            const locale = new Intl.Locale(this.locale) as Intl.Locale & {
                getWeekInfo?: () => { weekend: number[] }
                weekInfo?: { weekend: number[] }
            }
            const weekend = (locale.getWeekInfo?.() ?? locale.weekInfo)?.weekend
            if (weekend) {
                // Intl numbers the days from 1 (Monday) to 7 (Sunday).
                return weekend.map((day) => day % 7)
            }
        } catch {
            // An unknown locale, fall back to the default weekend.
        }
        return [6, 0]
    }

    /**
     * The locale's name of the date's month, abbreviated by default.
     */
    abstract getMonthName(date: D, style?: NbDateNameWidth): string

    /**
     * The locale's name of a month, 0 for January, abbreviated by default.
     */
    abstract getMonthNameByIndex(month: number, style?: NbDateNameWidth): string

    /**
     * The locale's weekday names, Sunday first, short by default.
     */
    abstract getDayOfWeekNames(style?: NbDateNameWidth): string[]

    /**
     * Reads a date from text in the format given.
     */
    abstract parse(date: string, format?: string): D

    /**
     * Writes the date in the format given.
     */
    abstract format(date: D, format?: string): string

    /**
     * A date from a year, a month (0 for January) and a day of the month.
     */
    abstract createDate(year: number, month: number, date: number): D

    abstract isSameYear(date1: D, date2: D): boolean

    abstract isSameMonth(date1: D, date2: D): boolean

    abstract isSameDay(date1: D, date2: D): boolean

    /**
     * Negative when the first date is earlier than the second, positive when later, and 0 when they are the same.
     */
    abstract compareDates(date1: D, date2: D): number

    abstract clone(date: D): D

    /**
     * The first day of the date's month.
     */
    abstract getMonthStart(date: D): D

    /**
     * The last day of the date's month.
     */
    abstract getMonthEnd(date: D): D

    /**
     * The first day of the date's year.
     */
    abstract getYearStart(date: D): D

    /**
     * The last day of the date's year.
     */
    abstract getYearEnd(date: D): D

    /**
     * The number of days in the date's month.
     */
    abstract getNumberOfDaysInMonth(date: D): number

    /**
     * A copy of the date, `days` days later, or earlier when negative.
     */
    abstract addDay(date: D, days: number): D

    /**
     * A copy of the date, `months` months later, or earlier when negative.
     */
    abstract addMonth(date: D, months: number): D

    /**
     * A copy of the date, `hour` hours later, or earlier when negative.
     */
    abstract addHours(date: D, hour: number): D

    /**
     * A copy of the date, `minute` minutes later, or earlier when negative.
     */
    abstract addMinutes(date: D, minute: number): D

    /**
     * A copy of the date, `years` years later, or earlier when negative.
     */
    abstract addYear(date: D, years: number): D

    /**
     * Names the service, e.g. `native`.
     */
    abstract getId(): string

    abstract getWeekNumber(date: D): number

    /**
     * The format of a date, e.g. in a datepicker's input.
     */
    abstract getDateFormat(): string

    /** The format of a month and its year, e.g. for a month picker; in ISO form, `yyyy-MM`, unless overridden. */
    getMonthFormat(): string {
        return 'yyyy-MM'
    }

    /** The format of a year, e.g. for a year picker; `yyyy`, unless overridden. */
    getYearFormat(): string {
        return 'yyyy'
    }

    abstract getTwelveHoursFormat(): string

    /**
     * The date as a number, e.g. its milliseconds since the epoch.
     */
    abstract valueOf(date: D): number

    isSameHourAndMinute(date1: D, date2: D): boolean {
        return this.isSameHour(date1, date2) && this.isSameMinute(date1, date2)
    }

    isSameHour(date1: D, date2: D): boolean {
        return this.getHours(date1) === this.getHours(date2)
    }

    isSameMinute(date1: D, date2: D): boolean {
        return this.getMinutes(date1) === this.getMinutes(date2)
    }

    getTwentyFourHoursFormat(): string {
        return 'HH:mm'
    }

    getTwentyFourHoursFormatWithSeconds(): string {
        return 'HH:mm:ss'
    }

    getTwelveHoursFormatWithSeconds(): string {
        return 'hh:mm:ss a'
    }

    getDayPeriod(date: D): NbDayPeriod {
        const isFirstDayPeriod = this.getHours(date) < this.HOURS_IN_DAY_PERIOD
        if (isFirstDayPeriod) {
            return NbDayPeriod.AM
        } else {
            return NbDayPeriod.PM
        }
    }
}

/* eslint-disable @typescript-eslint/no-deprecated -- Angular's bundled locale data, see getLocaleTimeFormat() */
const TRANSLATION_WIDTHS: Record<NbDateNameWidth, TranslationWidth> = {
    narrow: TranslationWidth.Narrow,
    abbreviated: TranslationWidth.Abbreviated,
    short: TranslationWidth.Short,
    wide: TranslationWidth.Wide
}
/* eslint-enable @typescript-eslint/no-deprecated */

/**
 * The `NbDateService` for JavaScript `Date` objects, with names and formats from Angular's bundled locale data.
 */
@Service({ autoProvided: false })
export class NbNativeDateService extends NbDateService<Date> {
    protected datePipe = new DatePipe(this.locale)

    constructor() {
        const locale = inject(LOCALE_ID)

        super()
        this.setLocale(locale)
    }

    override setLocale(locale: string) {
        super.setLocale(locale)
        this.datePipe = new DatePipe(locale)
    }

    setHours(date: Date, hour: number): Date {
        const result: Date = this.clone(date)
        result.setHours(hour)

        return result
    }

    setMinutes(date: Date, minute: number): Date {
        const result: Date = this.clone(date)
        result.setMinutes(minute)

        return result
    }

    setSeconds(date: Date, second: number): Date {
        const result: Date = this.clone(date)
        result.setSeconds(second)

        return result
    }

    setMilliseconds(date: Date, second: number): Date {
        const result: Date = this.clone(date)
        result.setMilliseconds(second)

        return result
    }

    isValidDateString(date: string, format?: string): boolean {
        return !isNaN(this.parse(date, format).getTime())
    }

    isValidTimeString(date: string, format: string): boolean {
        return this.isValidDateString(date, format)
    }

    today(): Date {
        return new Date()
    }

    // Angular's locale data getters are deprecated in favour of Intl, but they read the CLDR data compiled into the app,
    // so names, the first weekday and the time pattern are the same in every browser; Intl follows each browser's own
    // CLDR version (in Safari, the OS's).
    /* eslint-disable @typescript-eslint/no-deprecated */
    getLocaleTimeFormat(): string {
        return getLocaleTimeFormat(this.locale, FormatWidth.Short)
    }
    /* eslint-enable @typescript-eslint/no-deprecated */

    getDate(date: Date): number {
        return date.getDate()
    }

    getMonth(date: Date): number {
        return date.getMonth()
    }

    getYear(date: Date): number {
        return date.getFullYear()
    }

    getDayOfWeek(date: Date): number {
        return date.getDay()
    }

    /* eslint-disable @typescript-eslint/no-deprecated -- Angular's bundled locale data, as in getLocaleTimeFormat() */
    getFirstDayOfWeek(): number {
        return getLocaleFirstDayOfWeek(this.locale)
    }

    getMonthName(date: Date, style: NbDateNameWidth = 'abbreviated'): string {
        return this.getMonthNameByIndex(date.getMonth(), style)
    }

    getMonthNameByIndex(index: number, style: NbDateNameWidth = 'abbreviated'): string {
        return getLocaleMonthNames(this.locale, FormStyle.Format, TRANSLATION_WIDTHS[style])[index]
    }

    getDayOfWeekNames(style: NbDateNameWidth = 'short'): string[] {
        return [...getLocaleDayNames(this.locale, FormStyle.Format, TRANSLATION_WIDTHS[style])]
    }
    /* eslint-enable @typescript-eslint/no-deprecated */

    format(date: Date, format?: string): string {
    // `DatePipe` returns null only for an empty value, never for a date.
        return this.datePipe.transform(date, format) ?? ''
    }

    /**
     * Reads a date in the format given, as `format` writes it: its years, months, days, weekdays, times and text, with
     * the locale's names, or a named date format such as `mediumDate`. Text that doesn't follow it, and any text without
     * a format or with one that has other parts, it reads as `Date.parse` does.
     *
     * A date in ISO form without a time, e.g. `2026-03-15`, `2026-03` or `2026`, is that local day; `Date.parse` takes
     * it as midnight UTC, which is the day before west of UTC.
     */
    parse(date: string, format?: string): Date {
        const create = (year: number, month: number, day: number) => this.createDate(year, month, day)
        const formatted = format ? nbParseDateFormat(date, format, this.locale, create) : undefined
        // In the format first, a day that doesn't exist included; text that doesn't follow it, e.g. another way of
        // writing the date, as `Date.parse` reads it.
        if (formatted) {
            return formatted
        }
        const iso = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(date.trim())
        if (iso) {
            const [year, month, day] = [Number(iso[1]), Number(iso[2] ?? 1) - 1, Number(iso[3] ?? 1)]
            const local = this.createDate(year, month, day)
            // Not a day that exists, e.g. 2026-02-30.
            return local.getMonth() === month && local.getDate() === day ? local : new Date(NaN)
        }
        return new Date(Date.parse(date))
    }

    addDay(date: Date, num: number): Date {
        return this.createDate(date.getFullYear(), date.getMonth(), date.getDate() + num)
    }

    addMonth(date: Date, num: number): Date {
        const month = this.createDate(date.getFullYear(), date.getMonth() + num, 1)
        // The day is clamped to the month's length; `Date` would overflow into the next month instead.
        month.setDate(Math.min(date.getDate(), this.getMonthEnd(month).getDate()))
        return month
    }

    addMinutes(date: Date, minute: number): Date {
        const result: Date = new Date(date)
        result.setMinutes(date.getMinutes() + minute)

        return result
    }

    addHours(date: Date, hour: number): Date {
        const result: Date = new Date(date)
        result.setHours(date.getHours() + hour)

        return result
    }

    getHours(date: Date): number {
        return date.getHours()
    }

    getMinutes(date: Date): number {
        return date.getMinutes()
    }

    getSeconds(date: Date): number {
        return date.getSeconds()
    }

    getMilliseconds(date: Date): number {
        return date.getMilliseconds()
    }

    addYear(date: Date, num: number): Date {
        return this.createDate(date.getFullYear() + num, date.getMonth(), date.getDate())
    }

    clone(date: Date): Date {
        return new Date(date.getTime())
    }

    compareDates(date1: Date, date2: Date): number {
        return date1.getTime() - date2.getTime()
    }

    createDate(year: number, month: number, date: number): Date {
        const result = new Date(year, month, date)

        // `Date` takes the years 0 to 99 as 1900 to 1999.
        if (year >= 0 && year < 100) {
            result.setFullYear(result.getFullYear() - 1900)
        }
        return result
    }

    getMonthEnd(date: Date): Date {
        return this.createDate(date.getFullYear(), date.getMonth() + 1, 0)
    }

    getMonthStart(date: Date): Date {
        return this.createDate(date.getFullYear(), date.getMonth(), 1)
    }

    getNumberOfDaysInMonth(date: Date): number {
        return this.getMonthEnd(date).getDate()
    }

    getYearEnd(date: Date): Date {
        return this.createDate(date.getFullYear(), 11, 31)
    }

    getYearStart(date: Date): Date {
        return this.createDate(date.getFullYear(), 0, 1)
    }

    valueOf(date: Date): number {
        return date.valueOf()
    }

    isSameDay(date1: Date, date2: Date): boolean {
        return this.isSameMonth(date1, date2) &&
            date1.getDate() === date2.getDate()
    }

    isSameMonth(date1: Date, date2: Date): boolean {
        return this.isSameYear(date1, date2) &&
            date1.getMonth() === date2.getMonth()
    }

    isSameYear(date1: Date, date2: Date): boolean {
        return date1.getFullYear() === date2.getFullYear()
    }

    getId(): string {
        return 'native'
    }

    getWeekNumber(date: Date): number {
    // `DatePipe` returns null only for an empty value, never for a date.
        return parseInt(this.datePipe.transform(date, 'w') ?? '', 10)
    }

    getDateFormat(): string {
        return 'yyyy-MM-dd'
    }

    getTwelveHoursFormat(): string {
        return 'hh:mm a'
    }
}
