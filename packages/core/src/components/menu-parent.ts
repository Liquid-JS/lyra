import { InjectionToken } from '@angular/core'

/** A component around a menu that has a say in its submenus opening and closing, e.g. the sidebar. */
export interface NbMenuParent {
    /** Called as a submenu is about to open or close, by click or key; `false` keeps it as it is. */
    submenuToggle(item: { expanded?: boolean }): boolean
    /** Called as Tab leaves a menu in `menu` mode, which closes it, e.g. a context menu. */
    closeMenu?(): void
}

export const NB_MENU_PARENT = new InjectionToken<NbMenuParent>('NB_MENU_PARENT')
