import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core'

import { NbIconLibraries } from './icon-libraries'
import { NbIconPackParams, NbIcons } from './icon-pack'

/**
 * Adds icons to an SVG pack when the app starts, as `NbIconLibraries.registerSvgIcons` does: to a registered pack (e.g.
 * `provideNbIcons()`'s), or to a new one of that name. A pack registered later with `registerSvgPack` keeps them.
 * `params` go over the pack's, e.g. a `styledName` for a pack that names its styles otherwise, so `iconStyle` and
 * `selectedIconStyle` find its icons in the other style.
 *
 * ```ts
 * import vegan from './icons/vegan.svg' with { loader: 'text' };
 *
 * providers: [provideNbIcons(), provideNbSvgIcons('icons', { vegan })];
 * ```
 */
export function provideNbSvgIcons(pack: string, icons: NbIcons, params?: NbIconPackParams): EnvironmentProviders {
    return makeEnvironmentProviders([
        provideEnvironmentInitializer(() => inject(NbIconLibraries).registerSvgIcons(pack, icons, params))
    ])
}
