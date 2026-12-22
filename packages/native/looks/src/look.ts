import type { NbComponentDefaults } from '@liquid-js/lyr-core/base'
import type { NbConfirmDialogDefaults, NbDialogConfig } from '@liquid-js/lyr-core/dialog'
import type { NbIconConfig, NbIcons } from '@liquid-js/lyr-core/icon'
import type { NbMenuConfig } from '@liquid-js/lyr-core/menu'
import type { NbToastrConfig } from '@liquid-js/lyr-core/toastr'

import type { NbPlatform } from './platform'

/**
 * What an icon is for, so a look can give it the icon its platform's users know, e.g. `back` is a chevron on iOS and
 * an arrow on Android. `disclosure` is a row's chevron that opens what the row stands for; `expand` and `collapse` open
 * and close something in place.
 */
export type NbLookIconRole =
    | 'back'
    | 'forward'
    | 'close'
    | 'more'
    | 'menu'
    | 'add'
    | 'edit'
    | 'delete'
    | 'share'
    | 'search'
    | 'settings'
    | 'disclosure'
    | 'check'
    | 'expand'
    | 'collapse'
    | 'info'
    | 'warning'
    | 'error'
    | 'calendar'
    | 'person'
    | 'filter'
    | 'sort'

/** The dialog options a look may set as defaults: where and how dialogs show, not what they hold or how they're named. */
export type NbPlatformLookDialogConfig = Partial<
    Pick<
        NbDialogConfig,
        | 'position'
        | 'positionOffset'
        | 'sheet'
        | 'sheetOffset'
        | 'sheetHandle'
        | 'fullScreen'
        | 'fullScreenSafeArea'
        | 'backdropClass'
        | 'dialogClass'
        | 'closeOnBackdropClick'
        | 'anchored'
        | 'anchorPlacement'
    >
>

/** The toast options a look may set as defaults: where toasts show, for how long and how they look, not what they say. */
export type NbPlatformLookToastrConfig = Partial<
    Pick<
        NbToastrConfig,
        | 'position'
        | 'duration'
        | 'destroyByClick'
        | 'closeButton'
        | 'pauseOnHover'
        | 'hasIcon'
        | 'icon'
        | 'statusIcons'
        | 'toastClass'
        | 'limit'
    >
>

/**
 * The menu options a look may set as context menus' defaults (`nbContextMenu`'s, the split button's included): how
 * submenus show. Other menus, e.g. a sidebar's, keep opening them under their items unless the app says otherwise.
 */
export type NbPlatformLookContextMenuConfig = Partial<Pick<NbMenuConfig, 'submenus'>>

/** The defaults a look gives the components, the confirm dialog, dialogs, toasts and context menus, under the app's own. */
export interface NbPlatformLookDefaults {
    /** The components' defaults, as `provideNbComponentDefaults` takes them. */
    defaults?: NbComponentDefaults
    /** The confirm dialog's defaults, as `provideNbConfirmDialog` takes them, e.g. its button order and layout. */
    confirm?: NbConfirmDialogDefaults
    /** Dialogs' defaults, as `provideNbDialog` takes them, e.g. sheets. */
    dialog?: NbPlatformLookDialogConfig
    /** Toasts' defaults, as `provideNbToastr` takes them, e.g. where they show. */
    toastr?: NbPlatformLookToastrConfig
    /**
     * Context menus' defaults, as `provideNbMenu` takes them, e.g. submenus that drill in, as a platform's popup menus
     * do; the app's `provideNbMenu` options win, and other menus don't take them.
     */
    contextMenu?: NbPlatformLookContextMenuConfig
}

/**
 * A platform's look: what the theme can't say. Its themes, which say the rest, come from its Sass module, e.g.
 * `@liquid-js/lyr-native/styles/ios`; a theme whose `look` is the look's `name` shows it. `provideNbPlatformLooks`
 * applies the look of the theme shown.
 */
export interface NbPlatformLook extends NbPlatformLookDefaults {
    /** The platform, as its themes' `look` names it. */
    name: NbPlatform
    /**
     * The icon for each role, by name or config; Lyra's own icon for a role it leaves out. `back` is also the icon of a
     * menu's row that goes back from a submenu it drilled into.
     */
    icons?: Partial<Record<NbLookIconRole, string | NbIconConfig>>
    /**
     * Icons the look's own settings take from the `essentials` pack, e.g. its alerts' status icons, so they show
     * whatever the app's default pack is: `provideNbPlatformLooks` adds them to the pack, keeping any of the same name
     * the app gave it.
     */
    essentialIcons?: NbIcons
    /**
     * Defaults on a phone, a window narrower than the `md` breakpoint, over the look's others, e.g. sheets for dialogs:
     * the component defaults type by type, the others option by option.
     */
    phone?: NbPlatformLookDefaults
}

/**
 * Lyra's icon for each role, from `@liquid-js/lyr-icons` (or the app's default pack with icons of the same names), for
 * a role the look gives no icon, or with no look.
 */
export const NB_LOOK_ICON_FALLBACKS: Readonly<Record<NbLookIconRole, string>> = {
    back: 'arrow-back-outline',
    forward: 'arrow-forward-outline',
    close: 'close-outline',
    more: 'more-horizontal-outline',
    menu: 'menu-outline',
    add: 'plus-outline',
    edit: 'edit-outline',
    delete: 'trash-2-outline',
    share: 'share-outline',
    search: 'search-outline',
    settings: 'settings-2-outline',
    disclosure: 'chevron-right-outline',
    check: 'checkmark-outline',
    expand: 'chevron-down-outline',
    collapse: 'chevron-up-outline',
    info: 'info-outline',
    warning: 'alert-triangle-outline',
    error: 'alert-circle-outline',
    calendar: 'calendar-outline',
    person: 'person-outline',
    filter: 'funnel-outline',
    sort: 'sort'
}
