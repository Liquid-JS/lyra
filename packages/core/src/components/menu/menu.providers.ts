import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NB_MENU_CONFIG, NbMenuConfig } from './menu-config'
import { NbMenuService, NbMenuInternalService } from './menu.service'

/**
 * Provides the menu services, and the menus' defaults, e.g. submenus that drill in, with an arrow to go back:
 *
 * ```ts
 * providers: [provideNbMenu({ submenus: 'drill', backIcon: 'arrow-back-outline' })]
 * ```
 */
export function provideNbMenu(config: NbMenuConfig = {}): EnvironmentProviders {
    return makeEnvironmentProviders([NbMenuService, NbMenuInternalService, { provide: NB_MENU_CONFIG, useValue: config }])
}
