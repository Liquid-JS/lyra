import { isPlatformBrowser } from '@angular/common'
import { inject, Injectable, InjectionToken, PLATFORM_ID, Provider } from '@angular/core'
import { NB_THEME_OPTIONS, NbContentSize, NbThemeOptions, NbThemeService } from '@liquid-js/lyr-core'

/** The element an example in a docs page is in, which its overlays are attached to and its block's theme is on. */
export const NGD_EXAMPLE_HOST = new InjectionToken<HTMLElement>('docs example host')

/** The event an example's own theme service sends from its host with the theme it shows, which its block takes. */
export const NGD_EXAMPLE_THEME_EVENT = 'ngdexampletheme'

/** The themes the playground declares, which an example's theme select offers, as the block's picker does. */
const EXAMPLE_THEME_OPTIONS: NbThemeOptions = {
    name: 'default',
    themes: [
        { name: 'default', scheme: 'light' },
        { name: 'dark', scheme: 'dark' },
        { name: 'cosmic', scheme: 'dark' },
        { name: 'corporate', scheme: 'light' },
        { name: 'material-light', scheme: 'light', label: 'Material light' },
        { name: 'material-dark', scheme: 'dark', label: 'Material dark' }
    ]
}

/** How much each content size scales the example, as it scales the root font size in an app. */
const CONTENT_SCALES: Record<NbContentSize, number> = { small: 0.875, medium: 1, large: 1.125, larger: 1.25 }

/**
 * An example's own theme service, as an app of its own has: the theme it shows is its block's, and its content size
 * scales the example rather than the page's root font size. Without `preferences` in its options, it keeps neither.
 */
@Injectable()
class NgdExampleThemeService extends NbThemeService {
    private readonly host = inject(NGD_EXAMPLE_HOST)
    private readonly inBrowser = isPlatformBrowser(inject(PLATFORM_ID))

    constructor() {
        super()
        // The theme it starts in, e.g. the system's, which it took before it had its host.
        this.announce(this.theme())
    }

    override changeTheme(name: string) {
        super.changeTheme(name)
        this.announce(name)
    }

    /** Tells the block the theme, from the host it listens on; not while the base class starts, before there's one. */
    private announce(name: string) {
        if (this.inBrowser) {
            this.host.dispatchEvent(new CustomEvent(NGD_EXAMPLE_THEME_EVENT, { detail: name }))
        }
    }

    protected override applyContentSize(size: NbContentSize) {
        this.contentSize.set(size)
        this.host.style.zoom = size === 'medium' ? '' : String(CONTENT_SCALES[size])
    }
}

/**
 * Gives an example that changes the app's theme or content size, e.g. a theme select, a theme service of its own,
 * with the playground's themes, whose changes stay in the example.
 */
export function provideExampleTheme(): Provider[] {
    return [
        { provide: NB_THEME_OPTIONS, useValue: EXAMPLE_THEME_OPTIONS },
        { provide: NbThemeService, useClass: NgdExampleThemeService }
    ]
}
