import type { NbThemeDescription } from '@liquid-js/lyr-core/base'

/** A platform with a look of its own. */
export type NbPlatform = 'ios' | 'android' | 'macos' | 'windows' | 'gnome' | 'kde'

/** The platforms with a look, in the order the docs list them. */
export const NB_PLATFORMS: ReadonlyArray<NbPlatform> = ['ios', 'android', 'macos', 'windows', 'gnome', 'kde']

/** Each platform's name as people write it, e.g. for a theme's label. */
export const NB_PLATFORM_LABELS: Readonly<Record<NbPlatform, string>> = {
    ios: 'iOS',
    android: 'Android',
    macos: 'macOS',
    windows: 'Windows',
    gnome: 'GNOME',
    kde: 'KDE'
}

/** What `detectNbPlatform` looks at besides the browser, for what the browser can't tell. */
export interface NbPlatformDetectOptions {
    /**
     * The Linux desktop the app runs on, as `XDG_CURRENT_DESKTOP` names it, e.g. `GNOME`, `ubuntu:GNOME` or `KDE`, for
     * a wrapper (Electron, Tauri) to pass in: a browser can't tell GNOME from KDE.
     */
    linuxDesktop?: string
}

/** The globals the wrappers set, as far as detection reads them. */
interface NbWrapperGlobals {
    Capacitor?: { getPlatform?: () => string }
    process?: { platform?: string, versions?: { electron?: string } }
    navigator?: Navigator & { userAgentData?: { platform?: string } }
}

/**
 * The platform the app runs on, for its look: Capacitor's platform in a Capacitor app, Electron's in an Electron app,
 * the browser's otherwise, from its user agent. An iPad that asks for desktop sites is `ios`. On Linux it's `gnome` or
 * `kde` only by `linuxDesktop`; without it, and on a platform with no look, e.g. ChromeOS, or on the server,
 * `undefined`.
 *
 * ```ts
 * const platform = detectNbPlatform() ?? 'android'
 * ```
 */
export function detectNbPlatform(options: NbPlatformDetectOptions = {}): NbPlatform | undefined {
    const globals = globalThis as NbWrapperGlobals

    const capacitor = globals.Capacitor?.getPlatform?.()
    if (capacitor === 'ios' || capacitor === 'android') {
        return capacitor
    }

    const electron = globals.process?.versions?.electron ? globals.process.platform : undefined
    if (electron === 'darwin') {
        return 'macos'
    }
    if (electron === 'win32') {
        return 'windows'
    }
    if (electron === 'linux') {
        return linuxLook(options.linuxDesktop)
    }

    const navigator = globals.navigator
    if (!navigator) {
        return undefined
    }
    const agent = navigator.userAgent
    const hinted = navigator.userAgentData?.platform?.toLowerCase()
    if (hinted === 'android' || /Android/i.test(agent)) {
        return 'android'
    }
    if (hinted === 'ios' || /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) {
        return 'ios'
    }
    if (hinted === 'macos' || /Macintosh|Mac OS X/.test(agent)) {
        return 'macos'
    }
    if (hinted === 'windows' || /Windows/.test(agent)) {
        return 'windows'
    }
    if (hinted === 'linux' || (/Linux|X11/.test(agent) && !/CrOS/.test(agent))) {
        return linuxLook(options.linuxDesktop)
    }
    return undefined
}

/** GNOME or KDE, by the desktop's name, e.g. `ubuntu:GNOME`. */
function linuxLook(desktop?: string): NbPlatform | undefined {
    const names = (desktop ?? '').toUpperCase().split(/[:;]/)
    if (names.includes('GNOME')) {
        return 'gnome'
    }
    if (names.includes('KDE')) {
        return 'kde'
    }
    return undefined
}

/**
 * The themes of a platform's look, light and dark, for `provideNbTheme`, so the `system` preference picks the one
 * that fits the system's colour scheme: `<platform>` and `<platform>-dark` unless `names` says what the app registered
 * them as.
 *
 * ```ts
 * provideNbTheme({ name: platform, themes: nbPlatformThemes(platform) })
 * // The look's themes, registered under the app's own names:
 * provideNbTheme({ name: 'harbor', themes: nbPlatformThemes('ios', { light: 'harbor', dark: 'harbor-dark' }) })
 * ```
 */
export function nbPlatformThemes(platform: NbPlatform, names: { light?: string, dark?: string } = {}): NbThemeDescription[] {
    const label = NB_PLATFORM_LABELS[platform]
    return [
        { name: names.light ?? platform, scheme: 'light', label: `${label} light` },
        { name: names.dark ?? `${platform}-dark`, scheme: 'dark', label: `${label} dark` }
    ]
}
