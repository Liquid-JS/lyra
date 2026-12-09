import { InjectionToken } from '@angular/core'
import type { NbTimepickerLocalizationConfig } from '@liquid-js/lyr-core/base'

export const NB_TIME_PICKER_CONFIG = new InjectionToken<NbTimePickerConfig>('NB_TIME_PICKER_CONFIG')

export const NB_DEFAULT_TIMEPICKER_LOCALIZATION_CONFIG: NbTimepickerLocalizationConfig = {
    hoursText: 'Hr',
    minutesText: 'Min',
    secondsText: 'Sec',
    ampmText: 'Am/Pm',
    timeText: 'Time'
}

export interface NbTimePickerConfig {
    twelveHoursFormat?: boolean
    format?: string
    localization?: Partial<NbTimepickerLocalizationConfig>
}

export interface NbSelectedTimeModel {
    value: string
}

/** A time picked in a time picker, as its `onSelectTime` emits it. */
export interface NbSelectedTimePayload<D> {
    /** The time picked. */
    time: D
    /** Set when the apply or current-time button applies it, which closes the picker. */
    save?: boolean
}
