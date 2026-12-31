import type { NbKeysAction, NbKeysPlatform, NbPlatformKeys } from '../component-defaults'

/**
 * A keyboard shortcut, written once for every platform, or a standard action's established keys on each.
 *
 * A string is one or more shortcuts, separated by spaces: the first one shows, and all of them work. Each is modifiers
 * and a key joined by `+`: `Mod` is ⌘ on Apple's platforms and Ctrl on the others; `Ctrl`, `Alt` (⌥ on Apple's) and
 * `Shift` are those keys everywhere, and `Meta` is ⌘, or the Windows or Super key, which their systems keep. The key is
 * a character (`K`, `1`, `,`, `Plus` for `+`), `Space`, `F1`…`F24`, or a `KeyboardEvent.key` name: `Enter`, `Escape`,
 * `Backspace`, `Delete`, `Tab`, `Insert`, `Home`, `End`, `PageUp`, `PageDown` and the `Arrow` keys, or `Esc`, `Del`,
 * `Return`, `Ins`, `PgUp` and `PgDn`. A shortcut with a modifier it doesn't know is left out.
 *
 * ```ts
 * 'Mod+K'                                 // ⌘K on a Mac, Ctrl+K on a PC
 * { action: 'redo' }                      // ⇧⌘Z on a Mac, Ctrl+Y on Windows, Ctrl+Shift+Z on Linux
 * { action: 'find', windows: 'Mod+F F3' } // the action's keys, but these on Windows
 * { keys: 'Mod+K', apple: 'Mod+Shift+O' } // Mod+K, but ⇧⌘O on Apple's platforms
 * ```
 *
 * The keys on a platform are the first of these the shortcut has: the platform's own here (`null` for none); for a
 * standard action, the app's keys for it (`NbComponentDefaults.keys.actions`), then its keys in `NB_STANDARD_KEYS`; for
 * any other, `keys`, or the string itself.
 */
export type NbKeys = string | NbKeysBinding

/**
 * A shortcut with a standard action's keys, or keys of its own on some platforms, see `NbKeys`.
 *
 * The standard actions' keys (`NB_STANDARD_KEYS`), as each platform writes them; where a platform has several, all of
 * them work and the first shows:
 *
 * | Action         | Apple  | Windows              | Linux                  |
 * | -------------- | ------ | -------------------- | ---------------------- |
 * | `new`          | ⌘N     | Ctrl+N               | Ctrl+N                 |
 * | `open`         | ⌘O     | Ctrl+O               | Ctrl+O                 |
 * | `save`         | ⌘S     | Ctrl+S               | Ctrl+S                 |
 * | `saveAs`       | ⇧⌘S    | Ctrl+Shift+S         | Ctrl+Shift+S           |
 * | `print`        | ⌘P     | Ctrl+P               | Ctrl+P                 |
 * | `close`        | ⌘W     | Ctrl+W, Ctrl+F4      | Ctrl+W                 |
 * | `undo`         | ⌘Z     | Ctrl+Z               | Ctrl+Z                 |
 * | `redo`         | ⇧⌘Z    | Ctrl+Y, Ctrl+Shift+Z | Ctrl+Shift+Z           |
 * | `cut`          | ⌘X     | Ctrl+X               | Ctrl+X                 |
 * | `copy`         | ⌘C     | Ctrl+C               | Ctrl+C                 |
 * | `paste`        | ⌘V     | Ctrl+V               | Ctrl+V                 |
 * | `selectAll`    | ⌘A     | Ctrl+A               | Ctrl+A                 |
 * | `delete`       | ⌘⌫     | Del                  | Del                    |
 * | `rename`       | ↩︎ (Return) | F2              | F2                     |
 * | `find`         | ⌘F     | Ctrl+F               | Ctrl+F                 |
 * | `findNext`     | ⌘G     | F3                   | Ctrl+G, F3             |
 * | `findPrevious` | ⇧⌘G    | Shift+F3             | Ctrl+Shift+G, Shift+F3 |
 * | `refresh`      | ⌘R     | F5, Ctrl+R           | F5, Ctrl+R             |
 * | `back`         | ⌘[     | Alt+←                | Alt+←                  |
 * | `forward`      | ⌘]     | Alt+→                | Alt+→                  |
 * | `preferences`  | ⌘,     | none                 | Ctrl+,                 |
 * | `help`         | ⌘?     | F1                   | F1                     |
 *
 * `apple`, `windows` and `linux` give the platform keys of the shortcut's own, over the action's and the app's, as
 * `NbKeys` writes them, or `null` for none there.
 */
export interface NbKeysBinding extends Partial<NbPlatformKeys> {
    /**
     * A standard action, whose keys apply on the platforms the binding gives none for: the app's
     * (`NbComponentDefaults.keys.actions`), or else those in `NB_STANDARD_KEYS`.
     */
    action?: NbKeysAction
    /** Without an `action`, the keys on the platforms the binding gives none for; none there without it. */
    keys?: string
}

/**
 * Each standard action's keys on each platform, from Apple's Human Interface Guidelines (Keyboards), Microsoft's
 * keyboard shortcuts and accelerators, GNOME's HIG (Keyboard) and KDE's `KStandardShortcut`, as Qt's
 * `QKeySequence::StandardKey` does. Some keys differ: Redo is ⇧⌘Z on a Mac and Ctrl+Y on Windows, Find Next is ⌘G and
 * F3, Delete is ⌘⌫ and Del, and Windows has no Preferences key (`null`). `NbKeysBinding` lists them as each platform
 * writes them.
 */
export const NB_STANDARD_KEYS: Readonly<Record<NbKeysAction, Readonly<NbPlatformKeys>>> = {
    new: { apple: 'Mod+N', windows: 'Mod+N', linux: 'Mod+N' },
    open: { apple: 'Mod+O', windows: 'Mod+O', linux: 'Mod+O' },
    save: { apple: 'Mod+S', windows: 'Mod+S', linux: 'Mod+S' },
    saveAs: { apple: 'Mod+Shift+S', windows: 'Mod+Shift+S', linux: 'Mod+Shift+S' },
    print: { apple: 'Mod+P', windows: 'Mod+P', linux: 'Mod+P' },
    close: { apple: 'Mod+W', windows: 'Mod+W Mod+F4', linux: 'Mod+W' },
    undo: { apple: 'Mod+Z', windows: 'Mod+Z', linux: 'Mod+Z' },
    redo: { apple: 'Mod+Shift+Z', windows: 'Mod+Y Mod+Shift+Z', linux: 'Mod+Shift+Z' },
    cut: { apple: 'Mod+X', windows: 'Mod+X', linux: 'Mod+X' },
    copy: { apple: 'Mod+C', windows: 'Mod+C', linux: 'Mod+C' },
    paste: { apple: 'Mod+V', windows: 'Mod+V', linux: 'Mod+V' },
    selectAll: { apple: 'Mod+A', windows: 'Mod+A', linux: 'Mod+A' },
    delete: { apple: 'Mod+Backspace', windows: 'Delete', linux: 'Delete' },
    rename: { apple: 'Enter', windows: 'F2', linux: 'F2' },
    find: { apple: 'Mod+F', windows: 'Mod+F', linux: 'Mod+F' },
    findNext: { apple: 'Mod+G', windows: 'F3', linux: 'Mod+G F3' },
    findPrevious: { apple: 'Mod+Shift+G', windows: 'Shift+F3', linux: 'Mod+Shift+G Shift+F3' },
    refresh: { apple: 'Mod+R', windows: 'F5 Mod+R', linux: 'F5 Mod+R' },
    back: { apple: 'Mod+[', windows: 'Alt+ArrowLeft', linux: 'Alt+ArrowLeft' },
    forward: { apple: 'Mod+]', windows: 'Alt+ArrowRight', linux: 'Alt+ArrowRight' },
    preferences: { apple: 'Mod+,', windows: null, linux: 'Mod+,' },
    help: { apple: 'Mod+?', windows: 'F1', linux: 'F1' }
}

/** @internal One shortcut: its modifiers and its key, as `NbKeys` names it, e.g. `K`, `Enter` or `,`. */
export interface NbKeyCombo {
    ctrl: boolean
    alt: boolean
    shift: boolean
    meta: boolean
    key: string
}

/** A shortcut's keys on a platform, as people read them and as assistive tech does. */
export interface NbKeysLabel {
    /** The first shortcut, written as the platform writes it, e.g. `⇧⌘Z` or `Ctrl+Shift+Z`. */
    label: string
    /** All of them, in `aria-keyshortcuts` syntax, e.g. `Control+Y Control+Shift+Z`. */
    aria: string
    /** @internal */
    combos: NbKeyCombo[]
}

const MODIFIERS = new Set(['mod', 'ctrl', 'control', 'alt', 'shift', 'meta'])

/**
 * The keys a shortcut has on a platform, with the app's keys for standard actions: a string as written, `null` for
 * none.
 */
export function resolveNbKeys(
    keys: NbKeys | null | undefined,
    platform: NbKeysPlatform,
    actions?: Partial<Record<NbKeysAction, Partial<NbPlatformKeys>>>
): string | null {
    if (keys === null || keys === undefined) {
        return null
    }
    if (typeof keys === 'string') {
        return keys
    }
    const own = keys[platform]
    if (own !== undefined) {
        return own
    }
    if (keys.action) {
        const app = actions?.[keys.action]?.[platform]
        return app !== undefined ? app : NB_STANDARD_KEYS[keys.action][platform]
    }
    return keys.keys ?? null
}

/** @internal The shortcuts of a string as `NbKeys` writes them, for a platform; unknown tokens make it none. */
export function parseNbKeys(keys: string, platform: NbKeysPlatform): NbKeyCombo[] {
    return keys
        .split(/\s+/)
        .filter(Boolean)
        .map((shortcut) => parseCombo(shortcut, platform))
        .filter((combo): combo is NbKeyCombo => !!combo)
}

function parseCombo(shortcut: string, platform: NbKeysPlatform): NbKeyCombo | undefined {
    // `+` joins the tokens; a `+` key is written `Plus`, so a trailing `+` is the key itself too.
    const tokens = shortcut.endsWith('++') ? [...shortcut.slice(0, -2).split('+'), '+'] : shortcut.split('+')
    const key = tokens.pop()
    if (!key) {
        return undefined
    }
    const combo: NbKeyCombo = { ctrl: false, alt: false, shift: false, meta: false, key: normalizeKey(key) }
    for (const token of tokens) {
        const name = token.toLowerCase()
        if (!MODIFIERS.has(name)) {
            return undefined
        }
        if (name === 'mod') {
            combo[platform === 'apple' ? 'meta' : 'ctrl'] = true
        } else if (name === 'control') {
            combo.ctrl = true
        } else {
            combo[name as 'ctrl' | 'alt' | 'shift' | 'meta'] = true
        }
    }
    return combo
}

function normalizeKey(key: string): string {
    if (key.length === 1) {
        return key.toUpperCase()
    }
    const lower = key.toLowerCase()
    const names: Record<string, string> = {
        plus: '+', space: 'Space', esc: 'Escape', del: 'Delete', return: 'Enter', ins: 'Insert',
        pgup: 'PageUp', pgdn: 'PageDown', left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown'
    }
    if (names[lower]) {
        return names[lower]
    }
    if (/^f\d{1,2}$/.test(lower)) {
        return lower.toUpperCase()
    }
    return key[0].toUpperCase() + key.slice(1)
}

// Apple's symbols for keys, as its menus show them.
const APPLE_KEYS: Record<string, string> = {
    'Enter': '↩', 'Backspace': '⌫', 'Delete': '⌦', 'Escape': '⎋', 'Tab': '⇥', 'Space': 'Space', 'ArrowLeft': '←', 'ArrowRight': '→',
    'ArrowUp': '↑', 'ArrowDown': '↓', 'Home': '↖', 'End': '↘', 'PageUp': '⇞', 'PageDown': '⇟', '+': '+'
}

// Windows' and Linux desktops' names for keys, as Microsoft's style guide and Qt write them.
const PC_KEYS: Record<string, string> = {
    'Enter': 'Enter', 'Backspace': 'Backspace', 'Delete': 'Del', 'Escape': 'Esc', 'Tab': 'Tab', 'Space': 'Space', 'Insert': 'Ins',
    'ArrowLeft': '←', 'ArrowRight': '→', 'ArrowUp': '↑', 'ArrowDown': '↓', 'Home': 'Home', 'End': 'End', 'PageUp': 'Page Up',
    'PageDown': 'Page Down', '+': 'Plus'
}

/** @internal A shortcut as a platform writes it: Apple's symbols in its order, ⌃⌥⇧⌘; Ctrl+Alt+Shift+ elsewhere. */
export function nbKeyComboLabel(combo: NbKeyCombo, platform: NbKeysPlatform): string {
    if (platform === 'apple') {
        return (combo.ctrl ? '⌃' : '') + (combo.alt ? '⌥' : '') + (combo.shift ? '⇧' : '') + (combo.meta ? '⌘' : '') +
            (APPLE_KEYS[combo.key] ?? combo.key)
    }
    const parts = new Array<string>()
    if (combo.meta) {
        parts.push(platform === 'windows' ? 'Win' : 'Super')
    }
    if (combo.ctrl) {
        parts.push('Ctrl')
    }
    if (combo.alt) {
        parts.push('Alt')
    }
    if (combo.shift) {
        parts.push('Shift')
    }
    parts.push(PC_KEYS[combo.key] ?? combo.key)
    return parts.join('+')
}

/** @internal A shortcut in `aria-keyshortcuts` syntax. */
export function nbKeyComboAria(combo: NbKeyCombo): string {
    const parts = new Array<string>()
    if (combo.ctrl) {
        parts.push('Control')
    }
    if (combo.alt) {
        parts.push('Alt')
    }
    if (combo.shift) {
        parts.push('Shift')
    }
    if (combo.meta) {
        parts.push('Meta')
    }
    parts.push(combo.key === '+' ? 'Plus' : combo.key)
    return parts.join('+')
}

/**
 * A shortcut's keys on a platform, as people read them and as assistive tech does; `undefined` where it has none.
 *
 * ```ts
 * describeNbKeys({ action: 'redo' }, 'apple')?.label // ⇧⌘Z
 * describeNbKeys({ action: 'redo' }, 'windows')?.aria // Control+Y Control+Shift+Z
 * ```
 */
export function describeNbKeys(
    keys: NbKeys | null | undefined,
    platform: NbKeysPlatform,
    actions?: Partial<Record<NbKeysAction, Partial<NbPlatformKeys>>>
): NbKeysLabel | undefined {
    const resolved = resolveNbKeys(keys, platform, actions)
    const combos = resolved ? parseNbKeys(resolved, platform) : []
    if (!combos.length) {
        return undefined
    }
    return { label: nbKeyComboLabel(combos[0], platform), aria: combos.map(nbKeyComboAria).join(' '), combos }
}

/** @internal Whether a key press is a shortcut: its modifiers and its key. */
export function nbKeyComboMatches(combo: NbKeyCombo, event: KeyboardEvent): boolean {
    if (event.ctrlKey !== combo.ctrl || event.metaKey !== combo.meta || event.altKey !== combo.alt) {
        return false
    }
    const key = combo.key
    if (/^[A-Z]$/.test(key)) {
        // By the character, or by the key's place where it types no Latin letter, e.g. ⌥K's ˚ or a Cyrillic layout's;
        // not by the place alone, as Dvorak's X is where QWERTY's B is.
        const typed = event.key.toUpperCase()
        return event.shiftKey === combo.shift && (/^[A-Z]$/.test(typed) ? typed === key : event.code === `Key${key}`)
    }
    if (/^\d$/.test(key)) {
        // AZERTY's digits need Shift, so the key's place says them where it types another character.
        return event.shiftKey === combo.shift && (/^\d$/.test(event.key) ? event.key === key : event.code === `Digit${key}`)
    }
    if (key.length === 1) {
        // A character says Shift itself, e.g. `?`, on whichever key the layout has it.
        return event.key === key
    }
    return event.shiftKey === combo.shift && (key === 'Space' ? event.key === ' ' : event.key === key)
}

// Keys the system takes before a page sees them, or that pages mustn't take.
const SYSTEM_RESERVED: Record<NbKeysPlatform, string[]> = {
    apple: ['Meta+Q', 'Meta+H', 'Alt+Meta+H', 'Meta+M', 'Meta+Tab', 'Shift+Meta+Tab', 'Meta+Space', 'Control+Space',
        'Control+Meta+Space', 'Alt+Meta+Escape', 'Control+Meta+Q', 'Shift+Meta+3', 'Shift+Meta+4', 'Shift+Meta+5'],
    windows: ['Alt+F4', 'Alt+Tab', 'Alt+Space', 'Control+Alt+Delete', 'Control+Shift+Escape', 'Control+Escape'],
    linux: ['Alt+F4', 'Alt+Tab', 'Alt+Space', 'Control+Alt+Tab', 'Control+Alt+Delete']
}

// Keys a browser tab keeps for itself, as Chromium does (an installed app's window gets them).
const BROWSER_RESERVED: Record<NbKeysPlatform, string[]> = {
    apple: ['Meta+N', 'Meta+T', 'Meta+W', 'Shift+Meta+N', 'Shift+Meta+T', 'Shift+Meta+W', 'Control+Tab', 'Control+Shift+Tab'],
    windows: ['Control+N', 'Control+T', 'Control+W', 'Control+Shift+N', 'Control+Shift+T', 'Control+Shift+W', 'Control+F4',
        'Control+Tab', 'Control+Shift+Tab', 'Control+PageUp', 'Control+PageDown'],
    linux: ['Control+N', 'Control+T', 'Control+W', 'Control+Shift+N', 'Control+Shift+T', 'Control+Shift+W', 'Control+F4',
        'Control+Tab', 'Control+Shift+Tab', 'Control+PageUp', 'Control+PageDown']
}

/**
 * @internal Why a shortcut can't work on a platform, if it can't: the system's own (or, outside Apple's, any with the
 * Windows or Super key), or, in a browser's tab, the browser's.
 */
export function nbReservedKeys(combo: NbKeyCombo, platform: NbKeysPlatform, inBrowserTab: boolean): 'system' | 'browser' | undefined {
    const aria = nbKeyComboAria(combo)
    if (SYSTEM_RESERVED[platform].includes(aria) || (platform !== 'apple' && combo.meta)) {
        return 'system'
    }
    return inBrowserTab && BROWSER_RESERVED[platform].includes(aria) ? 'browser' : undefined
}
