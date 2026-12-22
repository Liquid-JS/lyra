import { computed, Directive, inject, input } from '@angular/core'
import { NbIconSource } from '@liquid-js/lyr-core/icon'

import { NB_LOOK_ICON_FALLBACKS, NbLookIconRole } from './look'
import { NbPlatformLookService } from './platform-look.service'

/**
 * Shows the icon the current platform look gives a role, e.g. a chevron for `back` on iOS and an arrow on Android, and
 * Lyra's own icon for the role without a look or where the look gives none (from `@liquid-js/lyr-icons`, or the app's
 * default pack with icons of the same names). The `nb-icon`'s `status` and `options` still apply; its `icon` or
 * `config`, if set, win.
 *
 * ```html
 * <button nbButton ghost aria-label="Back"><nb-icon nbLookIcon="back" /></button>
 * ```
 */
@Directive({
    selector: 'nb-icon[nbLookIcon]',
    providers: [{ provide: NbIconSource, useExisting: NbLookIconDirective }]
})
export class NbLookIconDirective implements NbIconSource {
    protected readonly looks = inject(NbPlatformLookService, { optional: true })

    /** What the icon is for. */
    readonly nbLookIcon = input.required<NbLookIconRole>()

    /** The icon the look gives the role, or Lyra's own. */
    readonly icon = computed(() => this.looks?.look()?.icons?.[this.nbLookIcon()] ?? NB_LOOK_ICON_FALLBACKS[this.nbLookIcon()])
}
