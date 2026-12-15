import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbToastrContainerRegistry, NbToastrService } from './toastr.service'
import { NB_TOASTR_CONFIG, NbToastrConfig } from './toastr-config'

/**
 * Provides the toastr service with default config.
 */
export function provideNbToastr(toastrConfig: Partial<NbToastrConfig> = {}): EnvironmentProviders {
    return makeEnvironmentProviders([
        NbToastrService,
        NbToastrContainerRegistry,
        { provide: NB_TOASTR_CONFIG, useValue: toastrConfig }
    ])
}
