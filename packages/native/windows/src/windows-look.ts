import type { NbIconStyle } from '@liquid-js/lyr-core/base'
import type { NbIconConfig } from '@liquid-js/lyr-core/icon'

import type { NbLookIconRole, NbPlatformLook } from '../../looks/src/look'
import { NB_ESSENTIAL_ICONS } from './essential-icons'

// An InfoBar's severity icons, filled discs, though the look's other icons are outlined; from the essentials pack, so
// they show whatever the app's default pack is, e.g. Fluent's.
const INFOBAR_ICONS = {
    primary: { icon: 'info', pack: 'essentials', iconStyle: 'filled' },
    info: { icon: 'info', pack: 'essentials', iconStyle: 'filled' },
    success: { icon: 'checkmark-circle-2', pack: 'essentials', iconStyle: 'filled' },
    warning: { icon: 'alert-circle', pack: 'essentials', iconStyle: 'filled' },
    danger: { icon: 'close-circle', pack: 'essentials', iconStyle: 'filled' }
} satisfies Record<string, NbIconConfig>

/**
 * The Windows look: what its themes can't say. Register it with `provideNbPlatformLooks`; its themes come from
 * `@liquid-js/lyr-native/styles/windows`.
 *
 * - Controls are `small` unless the app sets their size: WinUI's standard controls, 32px tall. The sizes are Lyra's
 *   own steps, so `medium` is as tall as Lyra's medium.
 * - Components: rectangular controls with a small radius, cards drawn with a hairline rather than a shadow, round
 *   avatars, alerts as InfoBars (the outline appearance) with their severity's icon, a filled disc (an informational
 *   one on a plain alert), and line icons, as Segoe Fluent Icons draws them.
 * - Confirm dialogs: as a ContentDialog, the confirm button first and the two sharing the footer's width, in the
 *   accent even when destructive, with the focus on it, or on Cancel when it's destructive, so Enter doesn't destroy
 *   anything by mistake. By its button (an anchor), a confirmation is a Flyout: no arrow, and a click beside it
 *   cancels, so its Cancel is for screen readers and keyboards only.
 * - Spin buttons: a NumberBox's inline up and down buttons.
 * - Breadcrumbs: BreadcrumbBar's chevron between them.
 * - Progress bars: thin lines, as a ProgressBar, the value after the line; they take the controls' size too, its line
 *   3px thick at `small`, WinUI's.
 * - Dialogs: modal, as a ContentDialog is: a click beside one doesn't close it; Escape does.
 * - Toasts: app notifications at the bottom end, where Windows shows them, for 5 seconds, with a close button and an
 *   InfoBar's status icons, each a filled disc; a plain toast has none.
 * - Icons: Lyra's own closest to Segoe Fluent Icons, e.g. a bin for delete; `nbWindowsFluentIcons` names Fluent UI's
 *   own instead. A selected tab's or menu item's icon is filled, as Fluent 2 shows a selected state.
 * - Menus: submenus open under their items; on a phone a context menu's drill in, in place of their menu with a row to go
 *   back.
 */
export const nbWindowsLook: NbPlatformLook = {
    name: 'windows',
    essentialIcons: NB_ESSENTIAL_ICONS,
    defaults: {
        shape: 'rectangle',
        size: 'small',
        iconStyle: 'outline',
        card: { appearance: 'outline' },
        // An InfoBar always shows its severity, Informational for a plain one.
        alert: { appearance: 'outline', statusIcons: { ...INFOBAR_ICONS, basic: INFOBAR_ICONS.info, control: INFOBAR_ICONS.info } },
        user: { shape: 'round' },
        // BreadcrumbBar's ChevronRightMed between the items.
        breadcrumbs: { separatorIcon: { icon: 'chevron-right-outline', pack: 'essentials' } },
        spinButtons: { layout: 'inline' },
        progressBar: { shape: 'line' },
        // Fluent 2 fills an icon to show it's selected, e.g. the selected item of a navigation pane.
        selectedIconStyle: 'filled'
    },
    confirm: {
        buttonOrder: 'confirm-first',
        buttonLayout: 'fill',
        focusedButton: 'auto',
        confirmAppearance: 'filled',
        cancelStatus: 'basic',
        cancelAppearance: 'outline',
        // Windows draws even a destructive confirmation in the accent.
        destructiveStatus: 'primary'
    },
    dialog: {
        closeOnBackdropClick: false,
        // A confirmation by its button is a Flyout, without an arrow, whose Cancel only screen readers and keyboards
        // reach: a click beside it cancels.
        anchored: true
    },
    toastr: {
        position: 'bottom-end',
        duration: 5000,
        destroyByClick: false,
        closeButton: true,
        // An InfoBar's icons; a plain toast has none.
        statusIcons: { ...INFOBAR_ICONS, basic: '', control: '' }
    },
    icons: {
        back: 'arrow-back-outline',
        forward: 'arrow-forward-outline',
        close: 'close-outline',
        more: 'more-horizontal-outline',
        menu: 'menu-outline',
        add: 'plus-outline',
        edit: 'edit-outline',
        delete: 'trash-outline',
        share: 'external-link-outline',
        search: 'search-outline',
        settings: 'settings-outline',
        disclosure: 'chevron-right-outline',
        check: 'checkmark-outline',
        expand: 'chevron-down-outline',
        collapse: 'chevron-up-outline',
        info: 'info-outline',
        warning: 'alert-triangle-outline',
        error: 'close-circle-outline',
        calendar: 'calendar-outline',
        person: 'person-outline',
        filter: 'funnel-outline'
    },
    // On a phone, where there's no room for a submenu beside or under its item, a context menu's submenus drill in.
    phone: {
        contextMenu: {
            submenus: 'drill'
        }
    }
}

// Fluent UI System Icons' 20px regular icon for each role, as `@fluentui/svg-icons` names its files.
const FLUENT_ICONS: Readonly<Record<NbLookIconRole, string>> = {
    back: 'arrow_left_20_regular',
    forward: 'arrow_right_20_regular',
    close: 'dismiss_20_regular',
    more: 'more_horizontal_20_regular',
    menu: 'navigation_20_regular',
    add: 'add_20_regular',
    edit: 'edit_20_regular',
    delete: 'delete_20_regular',
    share: 'share_20_regular',
    search: 'search_20_regular',
    settings: 'settings_20_regular',
    disclosure: 'chevron_right_20_regular',
    check: 'checkmark_20_regular',
    expand: 'chevron_down_20_regular',
    collapse: 'chevron_up_20_regular',
    info: 'info_20_regular',
    warning: 'warning_20_regular',
    error: 'error_circle_20_regular',
    calendar: 'calendar_ltr_20_regular',
    person: 'person_20_regular',
    filter: 'filter_20_regular',
    sort: 'arrow_sort_20_regular'
}

/**
 * The Windows look's icons from Fluent UI System Icons (MIT), the open counterpart of Windows' Segoe Fluent Icons, for
 * a look's `icons`: each role's 20px regular icon in `pack`, by the name `@fluentui/svg-icons` gives its file, e.g.
 * `arrow_left_20_regular`. The app registers the pack with those icons, e.g. with `provideNbSvgIcons`.
 */
export function nbWindowsFluentIcons(pack = 'fluent'): Record<NbLookIconRole, NbIconConfig> {
    const entries = Object.entries(FLUENT_ICONS).map(([role, icon]) => [role, { icon, pack }])
    return Object.fromEntries(entries) as Record<NbLookIconRole, NbIconConfig>
}

/**
 * The name of a Fluent UI System Icon in a style, for a Fluent pack's `styledName`, so `iconStyle` and
 * `selectedIconStyle` find its other style: `home_20_filled` for `home_20_regular` filled, and back for outline.
 *
 * ```ts
 * provideNbSvgIcons('fluent', { home_20_regular: home, home_20_filled: homeFilled }, { styledName: nbFluentStyledName })
 * ```
 */
export function nbFluentStyledName(name: string, style: NbIconStyle): string {
    return style === 'filled' ? name.replace(/_regular$/, '_filled') : name.replace(/_filled$/, '_regular')
}
