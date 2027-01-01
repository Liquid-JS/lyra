import { InjectionToken, Signal } from '@angular/core'

import { NbComponentSize } from '../component-size'

/**
 * A control a spinner fits, e.g. a button or an action, with its size, which a spinner on it or in it takes unless it
 * sets its own.
 *
 * @internal
 */
export const NB_SPINNER_CONTAINER = new InjectionToken<{ readonly size: Signal<NbComponentSize> }>('NB_SPINNER_CONTAINER')
