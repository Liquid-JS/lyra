import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core'
import { NB_BASE_COMPONENT_DEFAULTS } from '@liquid-js/lyr-core/base'
import { NB_BASE_CONFIRM_DIALOG_DEFAULTS, NB_BASE_DIALOG_CONFIG } from '@liquid-js/lyr-core/dialog'
import { ɵaddNbEssentialIcons as addNbEssentialIcons } from '@liquid-js/lyr-core/icon'
import { NB_BASE_MENU_CONFIG } from '@liquid-js/lyr-core/menu'
import { NB_BASE_TOASTR_CONFIG } from '@liquid-js/lyr-core/toastr'

import type { NbPlatformLook } from './look'
import { NB_PLATFORM_LOOKS, NbPlatformLookService } from './platform-look.service'

/**
 * Registers platform looks, e.g. `nbIosLook` of `@liquid-js/lyr-native/ios`, and applies the look of the theme shown:
 * `NbPlatformLookService` tells which it is, the components take its defaults, dialogs, confirm dialogs and toasts take
 * its options as each opens, context menus show submenus as it says, and a menu drilled into a submenu takes its
 * `back` icon. The app's own `provideNbComponentDefaults`, `provideNbDialog`, `provideNbConfirmDialog`,
 * `provideNbToastr` and `provideNbMenu` options win over the look's; with a theme that has no look, nothing changes.
 * The looks' `essentialIcons` go into the `essentials` pack. Provide it with the app's providers, where its own
 * defaults are provided, or above them.
 *
 * ```ts
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideNbTheme({ name: 'ios', themes: [...nbPlatformThemes('ios'), ...nbPlatformThemes('android')] }),
 *     provideNbPlatformLooks(nbIosLook, nbAndroidLook),
 *   ],
 * });
 * ```
 */
export function provideNbPlatformLooks(...looks: NbPlatformLook[]): EnvironmentProviders {
    return makeEnvironmentProviders([
        { provide: NB_PLATFORM_LOOKS, useValue: looks },
        NbPlatformLookService,
        { provide: NB_BASE_COMPONENT_DEFAULTS, useFactory: () => inject(NbPlatformLookService).componentDefaults },
        { provide: NB_BASE_CONFIRM_DIALOG_DEFAULTS, useFactory: () => inject(NbPlatformLookService).confirmDefaults },
        { provide: NB_BASE_DIALOG_CONFIG, useFactory: () => inject(NbPlatformLookService).dialogDefaults },
        { provide: NB_BASE_TOASTR_CONFIG, useFactory: () => inject(NbPlatformLookService).toastrDefaults },
        { provide: NB_BASE_MENU_CONFIG, useFactory: () => inject(NbPlatformLookService).menuDefaults },
        provideEnvironmentInitializer(() => {
            for (const { essentialIcons } of looks) {
                if (essentialIcons) {
                    addNbEssentialIcons(essentialIcons)
                }
            }
        })
    ])
}
