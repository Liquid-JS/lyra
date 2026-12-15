import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbDateService } from '@liquid-js/lyr-core/calendar-kit'
import { NbMomentDateService } from './services/moment-date.service'

/**
 * Replaces the native date service with the moment one.
 */
export function provideNbMomentDate(): EnvironmentProviders {
    return makeEnvironmentProviders([{ provide: NbDateService, useClass: NbMomentDateService }])
}
