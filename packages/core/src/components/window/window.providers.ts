import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'
import { NbWindowService } from './window.service'
import { NB_WINDOW_CONFIG, NbPartialWindowConfig } from './window.options'

/**
 * Provides the window service with default config. In a lazy route's providers it gives that route its own service.
 */
export function provideNbWindow(defaultConfig?: NbPartialWindowConfig): EnvironmentProviders {
    return makeEnvironmentProviders([
        NbWindowService,
        { provide: NB_WINDOW_CONFIG, useValue: defaultConfig }
    ])
}
