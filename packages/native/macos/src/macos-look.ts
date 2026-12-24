import type { NbPlatformLook } from '../../looks/src/look'

/**
 * The macOS look: what its themes can't say. Register it with `provideNbPlatformLooks`; its themes come from
 * `@liquid-js/lyr-native/styles/macos`.
 *
 * - Controls are `tiny` unless the app sets their size: AppKit's regular controls, 24 points tall. The sizes are
 *   Lyra's own steps, so `medium` is as tall as Lyra's medium.
 * - Selects are pop-up buttons, in a push button's fill rather than a field's.
 * - The confirm dialog is an alert: two buttons side by side, sharing its width, Cancel on the leading side; three or
 *   more one above the other at its full width, the one that confirms on top, then any others, Cancel at the bottom;
 *   push buttons, the default one (with the focus, so Return presses it) in the accent: the action's, or Cancel's when
 *   the action is destructive, whose label is then red.
 * - Dialogs hang under the toolbar as sheets do, and a click beside them doesn't close them; Escape does.
 * - Spin buttons are a stepper beside the field, its arrows stacked.
 * - Progress bars are thin lines, as a progress indicator's bar, the value after the line; they take the controls'
 *   size too, its line 6px thick at `tiny`.
 * - Toasts show at the top end of the window, as macOS's notifications do, for five seconds.
 * - Icons: chevrons for back and forward, a pencil, a gear; Lyra's own icons otherwise.
 * - Menus: submenus open under their items; on a phone a context menu's drill in, in place of their menu with a row to go
 *   back.
 */
export const nbMacosLook: NbPlatformLook = {
    name: 'macos',
    defaults: {
        size: 'tiny',
        select: { appearance: 'filled' },
        spinButtons: { layout: 'stacked' },
        progressBar: { shape: 'line' }
    },
    confirm: {
        // Two buttons side by side, Cancel leading; three or more stacked, the default on top and Cancel at the bottom,
        // as NSAlert lays them out since macOS 11.
        buttonLayout: 'fill',
        buttonOrder: 'cancel-first',
        stackFrom: 3,
        confirmAppearance: 'filled',
        cancelAppearance: 'filled',
        focusedButton: 'auto',
        // Push buttons, the default one (with the focus) in the accent; a destructive one's label red.
        status: 'basic',
        destructiveStatus: 'danger'
    },
    dialog: {
        position: 'top',
        positionOffset: '3.75rem',
        closeOnBackdropClick: false,
        // An alert all the same: an anchor is where it grows from and returns the focus to.
        anchored: false
    },
    toastr: {
        position: 'top-end',
        duration: 5000
    },
    icons: {
        back: 'chevron-left-outline',
        forward: 'chevron-right-outline',
        edit: 'edit-outline',
        settings: 'settings-outline'
    },
    // On a phone, where there's no room for a submenu beside or under its item, a context menu's submenus drill in.
    phone: {
        contextMenu: {
            submenus: 'drill'
        }
    }
}
