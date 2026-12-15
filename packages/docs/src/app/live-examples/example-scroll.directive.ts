import { Directive, ElementRef, inject } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { NbLayoutRulerService, NbLayoutScrollService } from '@liquid-js/lyr-core'

/**
 * A box that scrolls in place of the window, for examples that follow the window's scroll, e.g. an infinite list
 * with `listenWindowScroll`. They get scroll and ruler services of their own, which the box answers as `nb-layout`
 * answers the app's, so the page around them stays where it is.
 *
 * ```html
 * <div ngdExampleScroll><nb-infinite-list-showcase /></div>
 * ```
 */
@Directive({
    selector: '[ngdExampleScroll]',
    providers: [NbLayoutScrollService, NbLayoutRulerService],
    host: {
        'style': 'display: block; height: 30rem; overflow: auto',
        '(scroll)': 'scrollService.fireScrollChange($event)'
    }
})
export class NgdExampleScrollDirective {
    protected readonly scrollService = inject(NbLayoutScrollService, { self: true })

    constructor() {
        const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
        inject(NbLayoutRulerService, { self: true })
            .onGetDimensions()
            .pipe(takeUntilDestroyed())
            .subscribe(({ listener }) => {
                const { clientWidth, clientHeight, scrollWidth, scrollHeight } = element
                listener.next({ clientWidth, clientHeight, scrollWidth, scrollHeight })
                listener.complete()
            })
        this.scrollService
            .onGetPosition()
            .pipe(takeUntilDestroyed())
            .subscribe(({ listener }) => {
                listener.next({ x: element.scrollLeft, y: element.scrollTop })
                listener.complete()
            })
        this.scrollService
            .onManualScroll()
            .pipe(takeUntilDestroyed())
            .subscribe(({ x, y }) => element.scrollTo({ left: x ?? element.scrollLeft, top: y ?? element.scrollTop }))
    }
}
