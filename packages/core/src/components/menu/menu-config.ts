import { computed, inject, InjectionToken, Signal } from '@angular/core'

import type { NbIconConfig } from '../icon/icon.component'

/**
 * How a menu shows a submenu: `inline`, its items opening under its item; `drill`, its items in place of the menu's,
 * with a row at the top to go back; `stack`, its items on a card over the menu, from its item's row, the menu dimmed
 * behind it, as iOS's menus open theirs; or `flyout`, its items on a card of their own beside the menu, at its item's
 * row, as a desktop's cascading menus open theirs.
 */
export type NbMenuSubmenus = 'inline' | 'drill' | 'stack' | 'flyout'

/** The menus' defaults, given to `provideNbMenu`, which a menu's own inputs override. */
export interface NbMenuConfig {
    /** How submenus show: `inline` by default (see `NbMenuComponent.submenus`). */
    submenus?: NbMenuSubmenus
    /**
     * The icon of the row that goes back from a submenu a menu drilled into, e.g. an arrow; a platform look's `back`
     * icon, or Lyra's chevron, unset. It's mirrored in RTL.
     */
    backIcon?: string | NbIconConfig
}

/** The app's menu defaults, from `provideNbMenu`. */
export const NB_MENU_CONFIG = new InjectionToken<NbMenuConfig>('Lyra Menu Config')

/** Menu defaults under the app's, e.g. a platform look's, for `NB_BASE_MENU_CONFIG`. */
export interface NbBaseMenuConfig extends NbMenuConfig {
    /**
     * Context menus' own defaults, over the others: those of the menus `nbContextMenu` opens, the split button's
     * included. A look drills into submenus there, as its platform's popup menus do, while a sidebar's menu keeps
     * opening them under their items.
     */
    contextMenu?: NbMenuConfig
}

/**
 * Menu defaults under the app's own `provideNbMenu()` ones, e.g. a platform look's from `@liquid-js/lyr-native`, as a
 * signal, so menus follow it as it changes: the app's defaults, then a menu's own inputs, win over them.
 */
export const NB_BASE_MENU_CONFIG = new InjectionToken<Signal<NbBaseMenuConfig>>('Lyra Base Menu Config')

/** The menus' defaults: the app's, over the base ones, as a signal. */
export function injectNbMenuConfig(): Signal<Omit<NbBaseMenuConfig, 'contextMenu'>> {
    const config = inject(NB_MENU_CONFIG, { optional: true }) ?? {}
    const base = inject(NB_BASE_MENU_CONFIG, { optional: true })
    return computed(() => {
        const { contextMenu: _contextMenu, ...defaults } = base?.() ?? {}
        return { ...defaults, ...withoutUndefined(config) }
    })
}

/**
 * @internal The base menu defaults inside a context menu: its own, from the base ones' `contextMenu`, over the others,
 * for a context menu to provide its menu.
 */
export function nbContextMenuBaseConfig(): Signal<NbBaseMenuConfig> {
    const base = inject(NB_BASE_MENU_CONFIG, { optional: true, skipSelf: true })
    return computed(() => {
        const { contextMenu, ...defaults } = base?.() ?? {}
        return { ...defaults, ...withoutUndefined(contextMenu ?? {}) }
    })
}

function withoutUndefined<T extends object>(value: T): Partial<T> {
    return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined)) as Partial<T>
}
