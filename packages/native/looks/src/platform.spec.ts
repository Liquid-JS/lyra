import { detectNbPlatform, nbPlatformThemes } from '@liquid-js/lyr-native/looks'

const AGENTS = {
    iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1',
    ipad: 'Mozilla/5.0 (iPad; CPU OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1',
    mac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15',
    android: 'Mozilla/5.0 (Linux; Android 16; Pixel 9a) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',
    windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
    linux: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
    chromeos: 'Mozilla/5.0 (X11; CrOS x86_64 16000.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
    electron: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) app/1.0.0 Chrome/142.0.0.0 Electron/39.0.0 Safari/537.36'
}

function browser(userAgent: string, extra: { maxTouchPoints?: number, platform?: string } = {}) {
    vi.stubGlobal('navigator', {
        userAgent,
        maxTouchPoints: extra.maxTouchPoints ?? 0,
        ...extra.platform ? { userAgentData: { platform: extra.platform } } : {}
    })
}

describe('detectNbPlatform', () => {
    afterEach(() => vi.unstubAllGlobals())

    it('should tell the platform by the user agent', () => {
        const found = Object.fromEntries(
            Object.entries(AGENTS).map(([name, agent]) => {
                browser(agent)
                return [name, detectNbPlatform()]
            })
        )
        expect(found).toEqual({
            iphone: 'ios',
            ipad: 'ios',
            mac: 'macos',
            android: 'android',
            windows: 'windows',
            linux: undefined,
            chromeos: undefined,
            electron: undefined
        })
    })

    it('should take an iPad that asks for desktop sites for iOS', () => {
        browser(AGENTS.mac, { maxTouchPoints: 5 })
        expect(detectNbPlatform()).toBe('ios')
    })

    it('should prefer the client hints\' platform', () => {
        browser(AGENTS.linux, { platform: 'Windows' })
        expect(detectNbPlatform()).toBe('windows')
        browser(AGENTS.windows, { platform: 'macOS' })
        expect(detectNbPlatform()).toBe('macos')
    })

    it('should tell GNOME from KDE only by the desktop the app is told', () => {
        browser(AGENTS.linux)
        expect(detectNbPlatform({ linuxDesktop: 'ubuntu:GNOME' })).toBe('gnome')
        expect(detectNbPlatform({ linuxDesktop: 'KDE' })).toBe('kde')
        expect(detectNbPlatform({ linuxDesktop: 'XFCE' })).toBeUndefined()
        browser(AGENTS.mac)
        expect(detectNbPlatform({ linuxDesktop: 'GNOME' })).toBe('macos')
    })

    it('should take Capacitor\'s platform over the user agent', () => {
        browser(AGENTS.mac)
        vi.stubGlobal('Capacitor', { getPlatform: () => 'android' })
        expect(detectNbPlatform()).toBe('android')
        vi.stubGlobal('Capacitor', { getPlatform: () => 'ios' })
        expect(detectNbPlatform()).toBe('ios')
        // Capacitor on the web leaves it to the browser.
        vi.stubGlobal('Capacitor', { getPlatform: () => 'web' })
        expect(detectNbPlatform()).toBe('macos')
    })

    it('should take Electron\'s platform over the user agent', () => {
        browser(AGENTS.electron)
        vi.stubGlobal('process', { platform: 'darwin', versions: { electron: '39.0.0' } })
        expect(detectNbPlatform()).toBe('macos')
        vi.stubGlobal('process', { platform: 'win32', versions: { electron: '39.0.0' } })
        expect(detectNbPlatform()).toBe('windows')
        vi.stubGlobal('process', { platform: 'linux', versions: { electron: '39.0.0' } })
        expect(detectNbPlatform({ linuxDesktop: 'KDE' })).toBe('kde')
        expect(detectNbPlatform()).toBeUndefined()
    })

    it('should tell nothing without a browser', () => {
        vi.stubGlobal('navigator', undefined)
        expect(detectNbPlatform()).toBeUndefined()
    })
})

describe('nbPlatformThemes', () => {
    it('should describe a look\'s light and dark themes', () => {
        expect(nbPlatformThemes('macos')).toEqual([
            { name: 'macos', scheme: 'light', label: 'macOS light' },
            { name: 'macos-dark', scheme: 'dark', label: 'macOS dark' }
        ])
    })

    it('should take the names the app registered them as', () => {
        expect(nbPlatformThemes('gnome', { light: 'acme-gnome', dark: 'acme-gnome-night' }).map(({ name }) => name)).toEqual([
            'acme-gnome',
            'acme-gnome-night'
        ])
    })
})
