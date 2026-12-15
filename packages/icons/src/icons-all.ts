import { EnvironmentProviders, NgModule } from '@angular/core'

import { NB_ICON_LOADERS } from './generated/loaders'
import { NbIconsConfig, provideNbIconSet } from '@liquid-js/lyr-icons'

/**
 * Registers the icons as the default icon pack, named `icons`, in place of importing `NbIconsModule`, with `extra`
 * icons of the app's own. `provideNbSvgIcons('icons', icons)` adds more later on, e.g. from a lazy route.
 *
 * Each icon loads the first time it's shown, from a file of its own that the app's build makes, so the app's bundle
 * holds none of them. A server-rendered page has its icons, and the browser doesn't load them again. Icons an app
 * shows from the start can come with the bundle instead, in `extra`:
 *
 * ```ts
 * import { nbIconMenuOutline } from '@liquid-js/lyr-icons';
 * import { provideNbIcons } from '@liquid-js/lyr-icons/all';
 *
 * provideNbIcons({ extra: { 'menu-outline': nbIconMenuOutline } });
 * ```
 */
export function provideNbIcons(config: NbIconsConfig = {}): EnvironmentProviders {
    return provideNbIconSet(NB_ICON_LOADERS, config)
}

/** Registers every icon as the default icon pack, each loaded the first time it's shown, as `provideNbIcons()` does. */
@NgModule({
    providers: [provideNbIcons()]
})
export class NbIconsModule {}
