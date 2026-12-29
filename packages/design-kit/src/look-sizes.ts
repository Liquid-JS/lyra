/**
 * The size each platform look gives the controls when the app sets none, by the type of `provideNbComponentDefaults`
 * that sets it, e.g. macOS's `tiny` buttons: a theme on a look's base draws the starters in it, as the app does.
 */
import { nbAndroidLook } from '../../native/android/src/android-look.ts'
import { nbGnomeLook } from '../../native/gnome/src/gnome-look.ts'
import { nbIosLook } from '../../native/ios/src/ios-look.ts'
import { nbKdeLook } from '../../native/kde/src/kde-look.ts'
import { nbMacosLook } from '../../native/macos/src/macos-look.ts'
import { nbWindowsLook } from '../../native/windows/src/windows-look.ts'
import type { LookName } from './look-code.ts'

const LOOK_DEFAULTS: Record<LookName, typeof nbMacosLook> = {
    android: nbAndroidLook,
    gnome: nbGnomeLook,
    ios: nbIosLook,
    kde: nbKdeLook,
    macos: nbMacosLook,
    windows: nbWindowsLook
}

/**
 * The defaults type whose size a component's starters take, by the component's key: a field's, a phone input's and a
 * colour picker's are `input`'s, as their code reads them. Components that take no control size, e.g. a spinner, have none.
 */
export const SIZE_DEFAULTS: Record<string, string> = {
    'button': 'button',
    'icon-button': 'button',
    'button-group': 'buttonGroup',
    'button-group-toggle': 'buttonGroup',
    'input': 'input',
    'textarea': 'input',
    'form-field': 'input',
    'field': 'input',
    'phone-input': 'input',
    'color-picker': 'input',
    'select': 'select',
    'checkbox': 'checkbox',
    'radio': 'radio',
    'toggle': 'toggle',
    'tag': 'tag',
    'slider': 'slider',
    'swatch': 'swatch',
    'file-drop': 'fileDrop'
}

/**
 * Each look's size for each defaults type where it isn't medium: the type's own, else the controls' size, which reaches
 * every type here.
 */
export function lookSizes(): Record<string, Record<string, string>> {
    return Object.fromEntries(
        Object.entries(LOOK_DEFAULTS).map(([look, { defaults = {} }]) => {
            const own = defaults as Record<string, { size?: string } | undefined> & { size?: string }
            const sizes = [...new Set(Object.values(SIZE_DEFAULTS))].flatMap((type) => {
                const size = own[type]?.size ?? defaults.size
                return size && size !== 'medium' ? [[type, size]] : []
            })
            return [look, Object.fromEntries(sizes)]
        })
    )
}
