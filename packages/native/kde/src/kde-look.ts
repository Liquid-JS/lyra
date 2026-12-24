import type { NbComponentStatus } from '@liquid-js/lyr-core/base'
import type { NbIconConfig } from '@liquid-js/lyr-core/icon'

import type { NbPlatformLook } from '../../looks/src/look'
import { NB_ESSENTIAL_ICONS } from './essential-icons'

// The icon of each message type, as Breeze's dialog-information, dialog-positive, dialog-warning and dialog-error, from
// Lyra's own in the essentials pack, so they show whatever the app's default pack is; a plain message has none.
const MESSAGE_ICONS: Partial<Record<NbComponentStatus, string | NbIconConfig>> = {
    success: { icon: 'checkmark-circle-2-outline', pack: 'essentials' },
    info: { icon: 'info-outline', pack: 'essentials' },
    warning: { icon: 'alert-triangle-outline', pack: 'essentials' },
    danger: { icon: 'alert-circle-outline', pack: 'essentials' }
}

// KStandardGuiItem's del, edit-delete: a bin, red in Breeze.
const DELETE_ICON: NbIconConfig = { icon: 'trash-2-outline', pack: 'essentials' }

/**
 * The KDE look: what its themes can't say. Register it with `provideNbPlatformLooks`; its themes come from
 * `@liquid-js/lyr-native/styles/kde`.
 *
 * - Controls are `small` unless the app sets their size: Breeze's regular controls, 32 px tall. The sizes are Lyra's
 *   own steps, so `medium` is as tall as Lyra's medium.
 * - Alerts are outlined, a tint in their status's frame, as Kirigami's inline messages, with their type's icon.
 * - Confirm dialogs ask as KDE's do: the confirming button first, then any others, then Cancel, at the end of the
 *   dialog; push buttons, the one with the focus tinted as Breeze's default button: the action's, or Cancel's when the
 *   action is dangerous, as KMessageBox's `Dangerous` makes it, so Enter doesn't confirm it by accident. Breeze marks
 *   a destructive action by its icon, not red text, so a destructive response's button is a plain push button with a
 *   red bin; a confirming one has a check and Cancel a cross, as KDE's standard buttons do.
 * - Spin buttons are stacked arrows, as Breeze's spin boxes.
 * - Progress bars are thin lines, as Breeze's, the percentage at the end; they take the controls' size too, its line
 *   6 px thick at `small`, Breeze's.
 * - Toasts are Kirigami's passive notifications: centred at the bottom of the window, four at most, for 7 seconds,
 *   paused under the pointer, gone on a click, with no close button; plain ones without an icon.
 * - Icons by role are Lyra's closest to Breeze's: ⋮ for more, a gear for settings, a red bin for delete.
 * - Menus: submenus open under their items; on a phone a context menu's drill in, in place of their menu with a row to go
 *   back.
 */
export const nbKdeLook: NbPlatformLook = {
    name: 'kde',
    essentialIcons: NB_ESSENTIAL_ICONS,
    defaults: {
        size: 'small',
        alert: { appearance: 'outline', statusIcons: MESSAGE_ICONS },
        spinButtons: { layout: 'stacked' },
        progressBar: { shape: 'line' },
        // Search is a field in place, as Kirigami's SearchField, which Ctrl+F focuses.
        search: { type: 'field', findShortcut: true }
    },
    confirm: {
        buttonOrder: 'confirm-first',
        buttonLayout: 'end',
        focusedButton: 'auto',
        // Push buttons, the one with the focus tinted as Breeze's default button; a dangerous action's plain, as
        // KMessageBox's `Dangerous` only moves the default to Cancel.
        status: 'basic',
        confirmAppearance: 'filled',
        cancelAppearance: 'filled',
        destructiveStatus: 'basic',
        // KStandardGuiItem's icons, which Breeze shows on dialog buttons: ok's dialog-ok, del's edit-delete, cancel's
        // dialog-cancel; Lyra's closest, from the essentials pack, so they show whatever the app's default pack.
        responseIcons: {
            confirm: { icon: 'checkmark-outline', pack: 'essentials' },
            destructive: { ...DELETE_ICON, status: 'danger' },
            cancel: { icon: 'close-outline', pack: 'essentials' }
        }
    },
    // An anchor is where a dialog grows from and returns the focus to; Kirigami's dialogs show in the middle.
    dialog: {
        anchored: false
    },
    toastr: {
        position: 'bottom-center',
        limit: 4,
        duration: 7000,
        pauseOnHover: true,
        destroyByClick: true,
        // Plain messages without an icon, as Kirigami's; a status's icon from Lyra's own.
        statusIcons: { basic: '', primary: '', ...MESSAGE_ICONS }
    },
    icons: {
        more: 'more-vertical-outline',
        delete: { icon: 'trash-2-outline', status: 'danger' },
        settings: 'settings-outline',
        info: { icon: 'info-outline', status: 'info' },
        warning: { icon: 'alert-triangle-outline', status: 'warning' },
        error: { icon: 'alert-circle-outline', status: 'danger' }
    },
    // On a phone, where there's no room for a submenu beside or under its item, a context menu's submenus drill in.
    phone: {
        contextMenu: {
            submenus: 'drill'
        }
    }
}
