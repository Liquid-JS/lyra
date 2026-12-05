import { inject, Service } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'
import { Observable } from 'rxjs'

import { filter, pairwise, startWith, map } from 'rxjs/operators'
import { ɵgetPathPartOfUrl as getPathPartOfUrl } from '@liquid-js/lyr-core/menu'

/**
 * Tells the layout when to scroll back to the top: when a navigation ends on another path than the previous one, so
 * not on a change of the query or the fragment alone.
 *
 * Angular's ViewportScroller scrolls the window on every URL change; the layout scrolls its own container in
 * `withScroll` and window mode.
 */
@Service()
export class NbRestoreScrollTopHelper {
    private readonly router = inject(Router)

    /**
     * Emits when a navigation ends on another path than the previous one: the app's first navigation included, and for
     * one that starts listening later, e.g. a layout on a page the router loads, the page it starts on.
     */
    shouldRestore(): Observable<boolean> {
        return this.router.events
            .pipe(
                filter((event) => event instanceof NavigationEnd),
                map((event) => event.url),
                startWith(this.router.navigated ? this.router.url : undefined),
                pairwise(),
                map(([prev, current]) => this.pageChanged(prev, current ?? '')),
                filter((res) => !!res)
            )
    }

    private pageChanged(prev: string | undefined, current: string) {
        return prev === undefined || getPathPartOfUrl(prev) !== getPathPartOfUrl(current)
    }
}
