import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbSidebarService } from './sidebar.service'

/**
 * Provides the sidebar service.
 */
export function provideNbSidebar(): EnvironmentProviders {
    return makeEnvironmentProviders([NbSidebarService])
}
