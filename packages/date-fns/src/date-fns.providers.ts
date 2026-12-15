import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbDateService } from '@liquid-js/lyr-core/calendar-kit'
import { NB_DATE_SERVICE_OPTIONS } from '@liquid-js/lyr-core/datepicker'
import { NbDateFnsOptions, NbDateFnsDateService } from './services/date-fns-date.service'

const dateFnsServiceProvider = { provide: NbDateService, useClass: NbDateFnsDateService }

/**
 * Replaces the native date service with the date-fns one, for the app or, in a lazy route's providers, for that
 * route.
 */
export function provideNbDateFnsDate(options: Partial<NbDateFnsOptions> = {}): EnvironmentProviders {
    return makeEnvironmentProviders([
        dateFnsServiceProvider,
        { provide: NB_DATE_SERVICE_OPTIONS, useValue: options }
    ])
}
