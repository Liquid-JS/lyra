import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core'

import { NbIconLibraries } from './icon-libraries'
import { NbIcons } from './icon-pack'

/**
 * Adds icons to an SVG pack when the app starts, as `NbIconLibraries.registerSvgIcons` does: to a registered pack (e.g.
 * `provideNbIcons()`'s), or to a new one of that name. A pack registered later with `registerSvgPack` keeps them.
 *
 * ```ts
 * import vegan from './icons/vegan.svg' with { loader: 'text' };
 *
 * providers: [provideNbIcons(), provideNbSvgIcons('icons', { vegan })];
 * ```
 */
export function provideNbSvgIcons(pack: string, icons: NbIcons): EnvironmentProviders {
    return makeEnvironmentProviders([
        provideEnvironmentInitializer(() => inject(NbIconLibraries).registerSvgIcons(pack, icons))
    ])
}
