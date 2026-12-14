import { inject } from '@angular/core'

import { NB_ESSENTIAL_ICONS_PACK } from './essential-icons'
import { NbIconLibraries } from './icon-libraries'
import { NbIcons } from './icon-pack'

/**
 * Adds the icons a library entry's components show and core's essentials pack doesn't have to that pack, keeping any
 * an app gave it: called in a component's constructor, with the entry's generated `NB_ESSENTIAL_ICONS`.
 */
export function addNbEssentialIcons(icons: NbIcons): void {
    inject(NbIconLibraries).registerSvgIconDefaults(NB_ESSENTIAL_ICONS_PACK, icons)
}
