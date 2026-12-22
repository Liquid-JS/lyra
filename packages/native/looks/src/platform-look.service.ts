import { isPlatformBrowser } from '@angular/common'
import { computed, inject, InjectionToken, PLATFORM_ID, Service, signal, Signal } from '@angular/core'
import { NB_DOCUMENT, NbComponentDefaults, NbMediaBreakpointsService, NbThemeService } from '@liquid-js/lyr-core/base'
import type { NbConfirmDialogDefaults } from '@liquid-js/lyr-core/dialog'
import type { NbBaseMenuConfig } from '@liquid-js/lyr-core/menu'

import type {
    NbPlatformLook,
    NbPlatformLookDefaults,
    NbPlatformLookDialogConfig,
    NbPlatformLookToastrConfig
} from './look'

/** The looks the app registered with `provideNbPlatformLooks`. */
export const NB_PLATFORM_LOOKS = new InjectionToken<ReadonlyArray<NbPlatformLook>>('Lyra Platform Looks')

/** The width the `md` breakpoint starts at by default, below which a window is a phone's. */
const PHONE_BELOW = 768

/**
 * The look of the theme shown, from the looks `provideNbPlatformLooks` registered: the one its theme's `look` variable
 * names, e.g. `ios` for a theme from `nb-ios-theme()`. A theme without one, e.g. Lyra's own, shows no look. Switching
 * themes switches looks, and the defaults the look gives follow; on a phone, a window narrower than the `md`
 * breakpoint, the look's `phone` defaults apply over its others.
 */
@Service({ autoProvided: false })
export class NbPlatformLookService {
    protected readonly looks = inject(NB_PLATFORM_LOOKS)
    protected readonly themeService = inject(NbThemeService)
    protected readonly document = inject(NB_DOCUMENT)
    protected readonly browser = isPlatformBrowser(inject(PLATFORM_ID))
    protected readonly phoneBelow = inject(NbMediaBreakpointsService).getBreakpointsMap()['md'] ?? PHONE_BELOW
    protected readonly refreshes = signal(0)

    /** The name the theme shown gives its look, e.g. `ios`; `undefined` for a theme without one, or on the server. */
    readonly lookName = computed(() => {
        this.refreshes()
        return this.readLook(this.themeService.theme())
    })

    /** The look of the theme shown, if the app registered it. */
    readonly look: Signal<NbPlatformLook | undefined> = computed(() => {
        const name = this.lookName()
        return name ? this.looks.find((look) => look.name === name) : undefined
    })

    /** Whether the window is a phone's, narrower than the `md` breakpoint, as `nb-layout` measures it. */
    readonly phone = computed(() => (this.themeService.breakpoint()?.width ?? Infinity) < this.phoneBelow)

    /** The look's defaults now: its `phone` ones over its others on a phone. */
    readonly defaults: Signal<NbPlatformLookDefaults> = computed(() => {
        const look = this.look()
        if (!look) {
            return {}
        }
        const phone = this.phone() ? look.phone : undefined
        return {
            defaults: mergeComponentDefaults(look.defaults, phone?.defaults),
            confirm: { ...look.confirm, ...phone?.confirm },
            dialog: { ...look.dialog, ...phone?.dialog },
            toastr: { ...look.toastr, ...phone?.toastr },
            contextMenu: { ...look.contextMenu, ...phone?.contextMenu }
        }
    })

    /** The component defaults of the look now, with its close icon for alerts' and toasts' close buttons. */
    readonly componentDefaults: Signal<NbComponentDefaults> = computed(() => {
        const close = this.look()?.icons?.close
        return { ...(close ? { closeIcon: close } : {}), ...this.defaults().defaults }
    }, { equal: sameJson })
    /** The confirm dialog defaults of the look now. */
    readonly confirmDefaults: Signal<NbConfirmDialogDefaults> = computed(() => this.defaults().confirm ?? {}, { equal: sameJson })
    /** The dialog defaults of the look now. */
    readonly dialogDefaults: Signal<NbPlatformLookDialogConfig> = computed(() => this.defaults().dialog ?? {}, { equal: sameJson })
    /** The toast defaults of the look now. */
    readonly toastrDefaults: Signal<NbPlatformLookToastrConfig> = computed(() => this.defaults().toastr ?? {}, { equal: sameJson })
    /** The menu defaults of the look now: its context menus' and the icon of a drilled-in menu's row back. */
    readonly menuDefaults: Signal<NbBaseMenuConfig> = computed(() => {
        const back = this.look()?.icons?.back
        return { contextMenu: this.defaults().contextMenu ?? {}, ...(back ? { backIcon: back } : {}) }
    }, { equal: sameJson })

    /**
     * Reads the theme's look again, for an app that loads its theme's styles after it shows the theme, e.g. a
     * stylesheet it links later: the look is read as the theme changes, from the styles there are then.
     */
    refresh() {
        this.refreshes.update((count) => count + 1)
    }

    /**
     * The `--look` a theme's class gives, read from an element of its own outside the body, so the body's theme, which
     * may still be the one before, doesn't pass its own down.
     */
    protected readLook(theme: string): string | undefined {
        const root = this.document.documentElement as HTMLElement | null
        const view = this.document.defaultView
        if (!this.browser || !root || !view) {
            return undefined
        }
        const probe = this.document.createElement('div')
        probe.className = `nb-theme-${theme}`
        probe.setAttribute('aria-hidden', 'true')
        probe.style.cssText = 'position: absolute; visibility: hidden; pointer-events: none; inset: 0 auto auto 0;'
        root.appendChild(probe)
        const look = view.getComputedStyle(probe).getPropertyValue('--look').trim().replace(/^["']|["']$/g, '')
        probe.remove()
        return look || undefined
    }
}

/** Component defaults with the phone's over the look's, type by type, as `provideNbComponentDefaults` merges them. */
function mergeComponentDefaults(base?: NbComponentDefaults, over?: NbComponentDefaults): NbComponentDefaults {
    const merged: Record<string, unknown> = { ...base, ...over }
    for (const [key, value] of Object.entries(over ?? {})) {
        const inherited: unknown = base?.[key as keyof NbComponentDefaults]
        if (typeof value === 'object' && value !== null && typeof inherited === 'object' && inherited !== null) {
            merged[key] = { ...inherited, ...value }
        }
    }
    return merged as NbComponentDefaults
}

/** Whether two plain option objects say the same, so a computed doesn't change when only the look's object did. */
function sameJson(a: object, b: object): boolean {
    return a === b || JSON.stringify(a) === JSON.stringify(b)
}
