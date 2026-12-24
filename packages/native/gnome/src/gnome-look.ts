import type { NbPlatformLook } from '../../looks/src/look'

/**
 * The GNOME look: what its themes can't say, as libadwaita apps do it. Controls are `small` unless the app sets their
 * size: libadwaita's 34px buttons and entries; the sizes are Lyra's own steps, so `medium` is about as tall as Lyra's
 * medium. Tags are tinted labels (`outline`, which the
 * themes draw as a tint of their status). The confirm dialog is an alert: Cancel first, the action last, the
 * responses sharing its width, the action focused unless it's destructive (red on a red tint), so Enter never confirms
 * one; on a phone the responses stack, the action on top, in a sheet from the bottom, as dialogs come up there. Dialogs
 * don't close on a click outside them. Spin buttons are − and + side by side, as GtkSpinButton's. Progress bars are thin
 * lines, as GtkProgressBar's, at the controls' size too, 8px thick at `small`. Toasts show one at a time at the bottom
 * centre, without an icon, with a close button, for five seconds, as AdwToast does. Back, forward, more, edit, delete and settings take the icons GNOME's symbolic
 * icons look like. A context menu's submenu drills in, in place of its menu with a row to go back, its title centred,
 * as GtkPopoverMenu's do; a sidebar's opens under its item.
 * Register it with `provideNbPlatformLooks`; its themes come from `@liquid-js/lyr-native/styles/gnome`.
 */
export const nbGnomeLook: NbPlatformLook = {
    name: 'gnome',
    defaults: {
        size: 'small',
        tag: { appearance: 'outline' },
        spinButtons: { layout: 'inline' },
        progressBar: { shape: 'line' },
        // Search is GtkSearchBar's strip under the header bar, opened by its toggle, Ctrl+F or typing.
        search: { type: 'bar', findShortcut: true, typeToSearch: true }
    },
    confirm: {
        buttonOrder: 'cancel-first',
        buttonLayout: 'fill',
        focusedButton: 'auto',
        cancelAppearance: 'filled',
        cancelStatus: 'basic',
        confirmAppearance: 'filled',
        destructiveStatus: 'danger'
    },
    dialog: {
        closeOnBackdropClick: false,
        // An anchor is where a dialog grows from and returns the focus to; AdwDialog shows in the middle.
        anchored: false
    },
    // A context menu's submenus slide in in place of their menu, as GtkPopoverMenu's.
    contextMenu: {
        submenus: 'drill'
    },
    toastr: {
        position: 'bottom-center',
        duration: 5000,
        hasIcon: false,
        closeButton: true,
        icon: '',
        destroyByClick: false,
        limit: 1
    },
    icons: {
        back: 'chevron-left-outline',
        forward: 'chevron-right-outline',
        more: 'more-vertical-outline',
        edit: 'edit-2-outline',
        delete: 'trash-outline',
        settings: 'settings-outline'
    },
    phone: {
        confirm: {
            buttonOrder: 'confirm-first',
            buttonLayout: 'stack'
        },
        dialog: {
            sheet: true,
            sheetHandle: true
        }
    }
}
