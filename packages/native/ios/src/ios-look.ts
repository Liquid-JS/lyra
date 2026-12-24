import type { NbIconStyle } from '@liquid-js/lyr-core/base'

import type { NbPlatformLook } from '../../looks/src/look'

/**
 * The iOS look: what its themes can't say. Register it with `provideNbPlatformLooks`; its themes come from
 * `@liquid-js/lyr-native/styles/ios`.
 *
 * - Controls are capsules, as iOS 26+'s buttons, fields and segmented controls are; selects are filled, as its fields.
 * - The confirm dialog is iOS's alert: Cancel on the leading side and the action on the trailing side, sharing the
 *   width, the action focused unless it's destructive (red), Cancel then; three or more responses stack, the action
 *   on top and Cancel at the bottom. On a phone it's an action sheet along the bottom, the action on top and Cancel
 *   under it.
 * - A dialog with an anchor shows by it as a popover with an arrow, as iPadOS's do: a confirmation there has no Cancel
 *   button to see, as a tap beside it cancels, but screen readers and keyboards still reach one.
 * - Spin buttons are a stepper: − and + side by side in a grey capsule.
 * - Progress bars are thin lines, as a progress view, the value after the line.
 * - Dialogs on a phone are sheets, floating a little off the screen's edges, as iOS 26+'s.
 * - Toasts are glass capsules at the top centre, as wide as their text, one at a time, without an icon.
 * - A context menu's submenu opens on a card over its menu, from its item's row, headed by the item in semibold, the
 *   menu dimmed behind it, as iOS's context menus open theirs; a sidebar's opens under its item, as an iPad's sidebar
 *   expands it.
 * - Keyboard shortcuts don't show on a phone, as an iPhone's menus show none.
 * - Icons by role are Lyra's closest to SF Symbols: a chevron to go back, ⋯ for more, a tray with an arrow to share.
 *   The selected tab's or menu item's icon is filled, as a tab bar draws a symbol's fill variant.
 */
export const nbIosLook: NbPlatformLook = {
    name: 'ios',
    defaults: {
        shape: 'round',
        select: { appearance: 'filled' },
        spinButtons: { layout: 'inline' },
        progressBar: { shape: 'line' },
        // The selected tab's icon filled, as a tab bar draws a symbol's fill variant.
        selectedIconStyle: 'filled'
    },
    confirm: {
        buttonOrder: 'cancel-first',
        buttonLayout: 'fill',
        confirmAppearance: 'filled',
        cancelAppearance: 'outline',
        cancelStatus: 'basic',
        destructiveStatus: 'danger',
        focusedButton: 'auto',
        // Three or more responses stacked, the action on top and Cancel at the bottom, as UIAlertController does.
        stackFrom: 3
    },
    // By its button, as an iPad's popover; Cancel is for screen readers and keyboards, a tap beside it cancels.
    dialog: {
        anchored: true
    },
    toastr: {
        position: 'top-center',
        duration: 4000,
        icon: '',
        limit: 1
    },
    // A context menu's submenus open on a card over their menu, from their item's row, as iOS's context menus open theirs.
    contextMenu: {
        submenus: 'stack'
    },
    icons: {
        back: 'arrow-ios-back-outline',
        forward: 'arrow-ios-forward-outline',
        close: 'close-outline',
        more: 'more-horizontal-outline',
        menu: 'menu-outline',
        add: 'plus-outline',
        edit: 'edit-outline',
        delete: 'trash-outline',
        share: 'upload-outline',
        search: 'search-outline',
        settings: 'settings-outline',
        disclosure: 'arrow-ios-forward-outline',
        check: 'checkmark-outline',
        expand: 'arrow-ios-downward-outline',
        collapse: 'arrow-ios-upward-outline',
        info: 'info-outline',
        warning: 'alert-triangle-outline',
        error: 'alert-circle-outline',
        calendar: 'calendar-outline',
        person: 'person-outline',
        filter: 'funnel-outline',
        sort: 'swap-outline'
    },
    phone: {
        // An iPhone's menus show no keyboard shortcuts, with a keyboard too; an iPad's menu bar does, so they show
        // there where there's a pointer.
        defaults: { keys: { show: false } },
        confirm: {
            buttonOrder: 'confirm-first',
            buttonLayout: 'stack'
        },
        dialog: {
            sheet: true,
            sheetOffset: '0.5rem'
        }
    }
}

/**
 * The name of a Framework7 icon in a style, for a Framework7 pack's `styledName`, so `iconStyle` and
 * `selectedIconStyle` find its other style: `house_fill` for `house` filled, and back for outline.
 *
 * ```ts
 * provideNbSvgIcons('f7', { house, house_fill: houseFill }, { styledName: nbFramework7StyledName })
 * ```
 */
export function nbFramework7StyledName(name: string, style: NbIconStyle): string {
    const filled = name.endsWith('_fill')
    if (style === 'filled') {
        return filled ? name : `${name}_fill`
    }
    return filled ? name.slice(0, -'_fill'.length) : name
}
