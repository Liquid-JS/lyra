import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'
import { DatePipe } from '@angular/common'

import { NB_DATE_ADAPTER, NbDateAdapterService, NbRangeAdapterService } from './datepicker-adapter'
import { NbDateTimeAdapterService } from './date-timepicker.component'

/**
 * Provides the date, range and date-time pickers' adapters. Pickers don't need
 * it, as each brings its own; an app adds an adapter of its own with `NB_DATE_ADAPTER` alone.
 */
export function provideNbDatepicker(): EnvironmentProviders {
    return makeEnvironmentProviders([
        DatePipe,
        { provide: NB_DATE_ADAPTER, multi: true, useClass: NbDateAdapterService },
        { provide: NB_DATE_ADAPTER, multi: true, useClass: NbRangeAdapterService },
        { provide: NB_DATE_ADAPTER, multi: true, useClass: NbDateTimeAdapterService }
    ])
}
