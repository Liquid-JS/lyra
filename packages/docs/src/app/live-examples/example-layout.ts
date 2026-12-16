import { DestroyRef, inject, Injectable, Provider } from '@angular/core'
import {
    NbLayoutRulerService, NbLayoutScrollService, NbRestoreScrollTopHelper, NbSearchService, NbThemeService
} from '@liquid-js/lyr-core'
import { NEVER, Observable } from 'rxjs'
import { NGD_EXAMPLE_HOST } from './example-theme'

/**
 * The page's theme, which an example's layout puts on the body as the page's layout does, with layout classes of the
 * example's own: a search in the example turns its layout, not the page's. Its breakpoints are the example's width,
 * as a frame's would be, rather than the window's, which its layout reports: an example in a narrow column shows the
 * phone's layout. While its layout has classes, e.g. a search's that fix it to the screen, out of the example's flow,
 * the example keeps its height, as a window would.
 */
@Injectable()
class NgdExampleLayoutThemeService extends NbThemeService {
    private readonly page = inject(NbThemeService, { skipSelf: true })
    private readonly host = inject(NGD_EXAMPLE_HOST)
    private readonly destroyRef = inject(DestroyRef)
    private observer?: ResizeObserver
    private readonly layoutClasses = new Set<string>()

    override onThemeChange() {
        return this.page.onThemeChange()
    }

    override appendLayoutClass(className: string) {
        const box = this.host.querySelector<HTMLElement>('.ngd-examples')
        if (box && !this.layoutClasses.size) {
            box.style.height = `${box.offsetHeight}px`
        }
        this.layoutClasses.add(className)
        super.appendLayoutClass(className)
    }

    override removeLayoutClass(className: string) {
        super.removeLayoutClass(className)
        this.layoutClasses.delete(className)
        if (!this.layoutClasses.size) {
            this.host.querySelector<HTMLElement>('.ngd-examples')?.style.removeProperty('height')
        }
    }

    override changeWindowWidth(_width: number) {
        if (this.observer) {
            return
        }
        // The first width now, so the layout starts in its breakpoint; the observer's follow the example's.
        const style = getComputedStyle(this.host)
        super.changeWindowWidth(
            this.host.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd)
        )
        const observer = new ResizeObserver(([entry]) => super.changeWindowWidth(entry.contentRect.width))
        observer.observe(this.host)
        this.observer = observer
        this.destroyRef.onDestroy(() => observer.disconnect())
    }
}

/** Never scrolls back to the top: an example's layout is in a page that scrolls by its own rules. */
@Injectable()
class NgdExampleScrollTopHelper extends NbRestoreScrollTopHelper {
    override shouldRestore(): Observable<boolean> {
        return NEVER
    }
}

/**
 * Gives an example with a layout of its own the services a layout answers or relays, so it answers its example's,
 * and the page's layout the page's: the layout's scroll and size, its classes, when to scroll to the top, and its
 * search's events, so a search opens in its example alone.
 */
export function provideExampleLayout(): Provider[] {
    return [
        NbLayoutScrollService,
        NbLayoutRulerService,
        NbSearchService,
        { provide: NbThemeService, useClass: NgdExampleLayoutThemeService },
        { provide: NbRestoreScrollTopHelper, useClass: NgdExampleScrollTopHelper }
    ]
}
