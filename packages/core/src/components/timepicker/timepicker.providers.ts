import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NB_TIME_PICKER_CONFIG, NbTimePickerConfig } from './model'

/**
 * Provides the timepicker config, for the app or, in a lazy route's providers, for that route.
 */
export function provideNbTimepicker(config: NbTimePickerConfig = {}): EnvironmentProviders {
    return makeEnvironmentProviders([{ provide: NB_TIME_PICKER_CONFIG, useValue: config }])
}
