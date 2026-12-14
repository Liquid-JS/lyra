import { inject, Service } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'
import { Observable } from 'rxjs'

import { filter, pairwise, startWith, map } from 'rxjs/operators'
import { ɵgetPathPartOfUrl as getPathPartOfUrl } from '@liquid-js/lyr-core/menu'

/**
 * Tells the layout when to scroll back to the top: when a navigation ends on another path than the previous one, so
 * not on a change of the query or the fragment alone, nor on a navigation that asks the router not to scroll
 * (`scroll: 'manual'`).
 *
 * Unlike the router's `withInMemoryScrolling`, which scrolls the window, the layout scrolls its own container in
 * `withScroll` and window mode.
 */
@Service()
export class NbRestoreScrollTopHelper {
    private readonly router = inject(Router)

    /**
     * Emits when a navigation ends on another path than the previous one: the app's first navigation included, and for
     * one that starts listening later, e.g. a layout on a page the router loads, the page it starts on. A navigation
     * with `scroll: 'manual'`, e.g. a `routerLink` with `scroll="manual"`, doesn't emit.
     */
    shouldRestore(): Observable<boolean> {
        return this.router.events
            .pipe(
                filter((event) => event instanceof NavigationEnd),
                // The navigation that ends is still the router's current one.
                map((event) => ({ url: event.url, manual: this.router.currentNavigation()?.extras.scroll === 'manual' })),
                startWith(this.router.navigated ? { url: this.router.url, manual: false } : undefined),
                pairwise(),
                map(([prev, current]) => !current?.manual && this.pageChanged(prev?.url, current?.url ?? '')),
                filter((res) => !!res)
            )
    }

    private pageChanged(prev: string | undefined, current: string) {
        return prev === undefined || getPathPartOfUrl(prev) !== getPathPartOfUrl(current)
    }
}
