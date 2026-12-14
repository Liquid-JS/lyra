import { InjectionToken, Signal } from '@angular/core'

import type { NbButtonProperties } from './base-button'

/**
 * What the buttons in an `nb-button-group` read from it. An interface rather than the group's class, so a button
 * doesn't load the group, nor the forms it works with.
 */
export interface NbButtonGroupContext {
    /** The properties the group's buttons render with. */
    readonly buttonProperties: Signal<NbButtonProperties>
    /** Whether any number of the group's toggles may be pressed at once. */
    readonly multiple: Signal<boolean>
}

/** The button group a button or a button toggle is in. */
export const NB_BUTTON_GROUP = new InjectionToken<NbButtonGroupContext>('NB_BUTTON_GROUP')
