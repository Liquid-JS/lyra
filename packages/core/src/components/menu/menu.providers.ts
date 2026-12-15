import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbMenuService, NbMenuInternalService } from './menu.service'

/**
 * Provides the menu services.
 */
export function provideNbMenu(): EnvironmentProviders {
    return makeEnvironmentProviders([NbMenuService, NbMenuInternalService])
}
