import { Signal } from '@angular/core'

import type { NbIconConfig } from './icon.component'

/**
 * What gives an `nb-icon` its icon from a directive on the same element, e.g. `nbLookIcon` of
 * `@liquid-js/lyr-native/looks`, which picks the icon a platform look gives a role. A directive provides it on its own
 * element. The icon it gives is used where the `nb-icon` has neither `icon` nor `config` set; the pack it names wins
 * over the `nb-icon`'s `pack`, and the `nb-icon`'s `status`, `options` and `iconStyle` win over its own.
 */
export abstract class NbIconSource {
    /** The icon, by name or config; `undefined` leaves the `nb-icon`'s inputs to say. */
    abstract readonly icon: Signal<string | NbIconConfig | undefined>
}
