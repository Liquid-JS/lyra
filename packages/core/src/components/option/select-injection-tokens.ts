import { InjectionToken, Signal } from '@angular/core'

import type { NbOptionComponent } from './option.component'
import type { NbOptionNestedComponent } from './option-nested.component'
import { NbComponentSize } from '@liquid-js/lyr-core/base'

/** What options ask the select they're in; `nb-select` is one. */
export interface NbOptionParent {
    readonly size: Signal<NbComponentSize>
    readonly multiple: Signal<boolean>
    readonly selectAllState: Signal<'all' | 'some' | 'none'>
    isLimited(option: Pick<NbOptionComponent, 'selected' | 'selectAll'>): boolean
    isEmptyValue(value: unknown): boolean
    toggleNested(nested: NbOptionNestedComponent): void
    revealNested(item: Pick<NbOptionComponent | NbOptionNestedComponent, 'depth' | 'parentNested'>): void
}

/**
 * The select an option belongs to; `nb-select` provides it.
 */
export const NB_SELECT_INJECTION_TOKEN = new InjectionToken<NbOptionParent>('NB_SELECT_INJECTION_TOKEN')
