import type { NbIconConfig } from '@liquid-js/lyr-core/icon'

import type { NbLookIconRole, NbPlatformLook } from '../../looks/src/look'

/**
 * The Android look: what its themes can't say, after Material 3 Expressive as Android 16 and 17 draw it. Register it
 * with `provideNbPlatformLooks`; its themes come from `@liquid-js/lyr-native/styles/android`.
 *
 * - Components: pill buttons; 56dp outlined fields and selects (`large`), with 40dp buttons beside them.
 * - Confirm dialogs: Material's basic dialog, its text buttons at the end, Cancel first and the action last, a
 *   destructive one in the same colour; on a phone too, as Material's confirmations are dialogs.
 * - Dialogs: on a phone, bottom sheets with a drag handle.
 * - Spin buttons: round − and + buttons side by side.
 * - Progress bars: thin lines, as Material's linear progress indicator, the value after the line.
 * - Split buttons: Material 3 Expressive's, two segments with a gap, the arrow's round while its menu is open.
 * - Toasts: snackbars without an icon, at the bottom start on a tablet or desktop and centred at the bottom on a phone.
 * - Menus: a context menu's submenu cascades beside it, at its item's row, as Material's menus open theirs on a tablet
 *   or desktop; on a phone it drills in, in place of its menu, headed by the back arrow and its title in title small
 *   over a divider, as Material's navigation heads a page. A sidebar's opens under its item, as a navigation drawer
 *   expands it. Keyboard shortcuts don't show in them on a phone.
 * - Icons: Lyra's own icons that match Material's, e.g. the vertical more icon and the arrow back; the selected tab's
 *   or menu item's filled, as Material's navigation draws the selected destination.
 */
export const nbAndroidLook: NbPlatformLook = {
    name: 'android',
    defaults: {
        button: { shape: 'round' },
        buttonGroup: { shape: 'round' },
        input: { size: 'large' },
        select: { size: 'large', appearance: 'outline' },
        spinButtons: { layout: 'inline' },
        progressBar: { shape: 'line' },
        // Search is Material's search bar in place, which opens its search view while it's in use.
        search: { type: 'field' },
        // The selected destination's icon filled, as Material 3's navigation bar and drawer draw it.
        selectedIconStyle: 'filled'
    },
    confirm: {
        buttonOrder: 'cancel-first',
        buttonLayout: 'end',
        confirmAppearance: 'ghost',
        cancelAppearance: 'ghost',
        cancelStatus: 'primary',
        // Material has no colour of its own for a destructive action.
        destructiveStatus: 'primary',
        focusedButton: 'auto',
        // A dialog on a phone too, where other dialogs are sheets: Material's basic dialog is for confirmations.
        sheet: false
    },
    // An anchor is where a dialog grows from and returns the focus to; Material's dialogs show in the middle.
    dialog: {
        anchored: false
    },
    toastr: {
        // Centred at the bottom at every width, as Material's snackbars are on phones and from 600dp up.
        position: 'bottom-center',
        duration: 4000,
        destroyByClick: false,
        icon: ''
    },
    // A context menu's submenus cascade beside it, at their item's row, as Material's menus open theirs on a large
    // screen; on a phone (below), where there's no room beside it, they drill in.
    contextMenu: {
        submenus: 'flyout'
    },
    icons: {
        back: 'arrow-back-outline',
        forward: 'arrow-forward-outline',
        close: 'close-outline',
        more: 'more-vertical-outline',
        menu: 'menu-outline',
        add: 'plus-outline',
        edit: 'edit-2-outline',
        delete: 'trash-2-outline',
        share: 'share-outline',
        search: 'search-outline',
        settings: 'settings-outline',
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
    },
    phone: {
        // A phone's menus show no keyboard shortcuts.
        defaults: { keys: { show: false } },
        dialog: {
            sheet: true,
            sheetHandle: true,
            closeOnBackdropClick: true
        },
        // A phone's popup menus have no room for a submenu beside them: it drills in, in place of its menu.
        contextMenu: {
            submenus: 'drill'
        }
    }
}

// Material Symbols' name for each role.
const MATERIAL_SYMBOLS: Readonly<Record<NbLookIconRole, string>> = {
    back: 'arrow_back',
    forward: 'arrow_forward',
    close: 'close',
    more: 'more_vert',
    menu: 'menu',
    add: 'add',
    edit: 'edit',
    delete: 'delete',
    share: 'share',
    search: 'search',
    settings: 'settings',
    disclosure: 'chevron_right',
    check: 'check',
    expand: 'expand_more',
    collapse: 'expand_less',
    info: 'info',
    warning: 'warning',
    error: 'error',
    calendar: 'calendar_today',
    person: 'person',
    filter: 'filter_list',
    sort: 'sort'
}

/**
 * The icon for each role from Material Symbols (Apache-2.0), Android's own icons, for an app that registers them as an
 * icon pack, `pack`, under Material's names, e.g. `arrow_back`:
 *
 * ```ts
 * provideNbPlatformLooks({ ...nbAndroidLook, icons: nbAndroidMaterialSymbols() })
 * ```
 */
export function nbAndroidMaterialSymbols(pack = 'material-symbols'): Record<NbLookIconRole, NbIconConfig> {
    const icons: Partial<Record<NbLookIconRole, NbIconConfig>> = {}
    for (const [role, icon] of Object.entries(MATERIAL_SYMBOLS) as Array<[NbLookIconRole, string]>) {
        icons[role] = { icon, pack }
    }
    return icons as Record<NbLookIconRole, NbIconConfig>
}
