import { AfterViewInit, DestroyRef, Directive, ElementRef, inject, input, output } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { Observable, asapScheduler, forkJoin, of as observableOf, interval, Subject, merge } from 'rxjs'
import { filter, switchMap, map, observeOn, take, tap, throttle } from 'rxjs/operators'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbLayoutScrollService } from '../../services/scroll.service'
import { NbLayoutRulerService } from '../../services/ruler.service'

export interface NbScrollableContainerDimensions {
    scrollTop: number
    scrollHeight: number
    clientHeight: number
}

/**
 * Tells when a list is scrolled near its top or bottom, e.g. to load more items.
 *
 * ```html
 *  <nb-list nbInfiniteList [threshold]="500" (bottomThreshold)="loadNext()">
 *    @for (item of items; track item) {
 *      <nb-list-item></nb-list-item>
 *    }
 *  </nb-list>
 * ```
 *
 * @stacked-example(Simple infinite list, infinite-list/infinite-list-showcase.component)
 *
 * `bottomThreshold` emits when the list is scrolled down to within `threshold` pixels of its end, and `topThreshold`
 * when it's scrolled up to within `threshold` of its start; both are checked at the start and when its content's
 * height changes, e.g. items are added or removed, so a list that doesn't fill its container asks for more. By default
 * the list itself scrolls; with `listenWindowScroll`, the page does, as the layout reports it.
 * @stacked-example(Scroll modes, infinite-list/infinite-list-scroll-modes.component)
 *
 * `nbInfiniteItems()` keeps the items: it loads the first page, and the next one with `loadMore()`, which does nothing
 * while a page loads or after the last one, so it can go straight to `bottomThreshold`. The list's `loading` shows a
 * spinner as its last item while a page loads:
 *
 * ```ts
 * readonly orders = nbInfiniteItems({ load: ({ page, pageSize }) => this.api.orders(page, pageSize) });
 * ```
 *
 * ```html
 * <nb-list nbInfiniteList [threshold]="100" [loading]="orders.loading()" (bottomThreshold)="orders.loadMore()">
 * ```
 * @stacked-example(Loading more, infinite-list/infinite-list-loading.component)
 *
 * It works around any content that scrolls, e.g. a table's rows: an `infinite` table data source shows more rows with
 * its own `loadMore()` (see the [table](components/data/table)), and a tree grid's `loading` shows a spinner row.
 *
 * As content is added or removed above what's in view, e.g. earlier items loaded, what's in view stays in place, in
 * every browser. `nbInfiniteItems({ startPage })` starts from a later page, e.g. the one the user left, and
 * `loadPrevious()` loads the ones before it, with the list's `loadingPrevious` showing a spinner as its first item:
 *
 * ```html
 * <nb-list nbInfiniteList [threshold]="300"
 *   [loading]="posts.loading()" (bottomThreshold)="posts.loadMore()"
 *   [loadingPrevious]="posts.loadingPrevious()" (topThreshold)="posts.loadPrevious()">
 * ```
 *
 * Keeping the page in the URL lets the user return to it, or share it. `nbListPageTracker` on the list, with the
 * page size, tells which page is in view, counting from its `startPage`, from 1: with `nbInfiniteItems`, that's
 * `[startPage]="posts.firstPage() + 1"`, and the page it tells is the `startPage` to come back to, less one.
 * [Open the example on its own](example/infinite-list/infinite-news-list.component) to see the page in the address
 * bar follow the scrolling, and a reload return to it.
 * @stacked-example(Infinite list with pager, infinite-list/infinite-news-list.component)
 * @stacked-example(Infinite list with placeholders at the top, infinite-list/infinite-list-placeholders.component)
 * @playground
 * ```ts
 * import { delay, of } from 'rxjs'
 * import { nbInfiniteItems } from '@liquid-js/lyr-core'
 *
 * readonly items = nbInfiniteItems({
 *   load: ({ page, pageSize }) =>
 *     of(page < 5 ? Array.from({ length: pageSize }, (_, index) => page * pageSize + index + 1) : []).pipe(delay(800))
 * })
 * ```
 * ```html
 * <nb-list nbInfiniteList threshold="100" [loading]="items.loading()" (bottomThreshold)="items.loadMore()" style="block-size: 15rem">
 *   @for (item of items.items(); track item) {
 *     <nb-list-item>Item {{ item }}</nb-list-item>
 *   }
 * </nb-list>
 * ```
 */
@Directive({
    selector: '[nbInfiniteList]',
    host: {
        '(scroll)': 'onElementScroll()',
        // It keeps what's in view in place itself, in every browser, so the browser's own scroll anchoring, which
        // only some have, doesn't move it too.
        '[style.overflow-anchor]': '"none"'
    }
})
export class NbInfiniteListDirective implements AfterViewInit {
    private readonly elementRef = inject(ElementRef)
    private readonly scrollService = inject(NbLayoutScrollService)
    private readonly dimensionsService = inject(NbLayoutRulerService)
    private readonly destroyRef = inject(DestroyRef)

    private lastScrollPosition?: number
    private lastContentHeight?: number
    // The items in view, and where they were in the content; the first still there stays in place as content above
    // it is added or removed. Placeholders in view may go as items take their place, so it isn't always the first.
    private anchors = new Array<{ element: Element, offset: number }>()
    private readonly browser = typeof MutationObserver !== 'undefined'

    /** How close to the list's end or start, in pixels, the scroll position is when the thresholds emit. */
    readonly threshold = input.required<number>()

    /** For how long after an emission, in milliseconds, a threshold doesn't emit again. */
    readonly throttleTime = input<number>(0)

    /** Watches the page's scroll position, as the layout reports it, instead of the list's own. */
    readonly listenWindowScroll = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Emits when the scroll position comes within `threshold` of the list's end: scrolling down, at the start, and
     * after the content's height changes, e.g. items are added or removed, while the position stays.
     */
    readonly bottomThreshold = output()

    /**
     * Emits when the scroll position comes within `threshold` of the list's start: scrolling up, at the start, and
     * after the content's height changes while the position stays.
     */
    readonly topThreshold = output()

    private readonly elementScroll$ = new Subject<void>()
    private readonly windowScroll$ = this.scrollService.onScroll().pipe(filter(() => this.listenWindowScroll()))
    private readonly bottomThreshold$ = new Subject<void>()
    private readonly topThreshold$ = new Subject<void>()
    // Emits after the content changes, e.g. items are added or removed, once the DOM has the change.
    private readonly contentChange$ = new Subject<void>()

    onElementScroll() {
        if (!this.listenWindowScroll()) {
            this.elementScroll$.next()
        }
    }

    ngAfterViewInit() {
        merge(this.windowScroll$, this.elementScroll$)
            .pipe(
                switchMap(() => this.getContainerDimensions()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((dimensions) => {
                this.checkPosition(dimensions)
                this.recordAnchor()
            })

        // The throttle window starts from the current throttleTime each time. Thresholds are often reached during
        // change detection (the first check runs after the view init), and listeners usually load more items, so they
        // are emitted after it.
        this.topThreshold$
            .pipe(
                throttle(() => interval(this.throttleTime())),
                observeOn(asapScheduler),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.topThreshold.emit())

        this.bottomThreshold$
            .pipe(
                throttle(() => interval(this.throttleTime())),
                observeOn(asapScheduler),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.bottomThreshold.emit())

        // Content whose height changed, e.g. list items or a table's rows added or removed, or a loading item shown,
        // is checked again: a list that doesn't fill its container, or no longer does, asks for more.
        this.contentChange$
            .pipe(
                map(() => this.contentHeight()),
                filter((height) => height !== this.lastContentHeight),
                tap((height) => (this.lastContentHeight = height)),
                switchMap(() => this.keepAnchor()),
                switchMap(() => this.getContainerDimensions()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((dimensions) => {
                this.checkPosition(dimensions)
                this.recordAnchor()
            })
        if (this.browser) {
            this.lastContentHeight = this.contentHeight()
            const observer = new MutationObserver(() => this.contentChange$.next())
            observer.observe(this.elementRef.nativeElement, { childList: true, subtree: true })
            this.destroyRef.onDestroy(() => observer.disconnect())
        }

        this.getContainerDimensions().subscribe((dimensions) => {
            this.checkPosition(dimensions)
            this.recordAnchor()
        })
    }

    checkPosition({ scrollHeight, scrollTop, clientHeight }: NbScrollableContainerDimensions) {
        const lastScrollPosition = this.lastScrollPosition
        const initialCheck = lastScrollPosition == null
        const manualCheck = lastScrollPosition === scrollTop
        const scrollUp = !initialCheck && scrollTop < lastScrollPosition
        const scrollDown = !initialCheck && scrollTop > lastScrollPosition
        const distanceToBottom = scrollHeight - scrollTop - clientHeight

        if ((initialCheck || manualCheck || scrollDown) && distanceToBottom <= this.threshold()) {
            this.bottomThreshold$.next()
        }

        if ((initialCheck || manualCheck || scrollUp) && scrollTop <= this.threshold()) {
            this.topThreshold$.next()
        }

        this.lastScrollPosition = scrollTop
    }

    // The items in view, by where they are now; a loading item, which comes and goes, isn't one.
    private recordAnchor() {
        if (!this.browser) {
            return
        }
        const host: HTMLElement = this.elementRef.nativeElement
        const { top, bottom } = this.listenWindowScroll()
            ? { top: 0, bottom: host.ownerDocument.documentElement.clientHeight }
            : host.getBoundingClientRect()
        this.anchors = Array.from(host.children)
            .filter((child) => !child.classList.contains('nb-list-loading'))
            .map((element) => ({ element, rect: element.getBoundingClientRect() }))
            .filter(({ rect }) => rect.bottom > top + 1 && rect.top < bottom)
            .map(({ element }) => ({ element, offset: this.offsetOf(element) }))
    }

    // Where an element is in the content, which scrolling doesn't change, so a scroll since the anchors were recorded
    // isn't taken for content that moved.
    private offsetOf(element: Element): number {
        const host: HTMLElement = this.elementRef.nativeElement
        const offset = element.getBoundingClientRect().top - host.getBoundingClientRect().top
        return this.listenWindowScroll() ? offset : offset + host.scrollTop
    }

    // Scrolls by as much as the first item in view that's still there moved, e.g. as earlier items were added above it.
    private keepAnchor(): Observable<unknown> {
        const anchor = this.anchors.find(({ element }) => element.isConnected)
        const moved = anchor ? this.offsetOf(anchor.element) - anchor.offset : 0
        if (Math.abs(moved) < 1) {
            return observableOf(undefined)
        }
        if (!this.listenWindowScroll()) {
            this.elementRef.nativeElement.scrollTop += moved
            return observableOf(undefined)
        }
        return this.scrollService.getPosition().pipe(
            take(1),
            tap(({ x, y }) => this.scrollService.scrollTo(x, y + moved))
        )
    }

    // The height of what's in it, which, unlike its scroll height, changes while it doesn't fill its container.
    private contentHeight(): number {
        const children: HTMLCollection = this.elementRef.nativeElement.children
        return Array.from(children).reduce((height, child) => height + child.getBoundingClientRect().height, 0)
    }

    private getContainerDimensions(): Observable<NbScrollableContainerDimensions> {
        if (!this.listenWindowScroll()) {
            const { scrollTop, scrollHeight, clientHeight } = this.elementRef.nativeElement
            return observableOf({ scrollTop, scrollHeight, clientHeight })
        }

        return forkJoin([this.scrollService.getPosition(), this.dimensionsService.getDimensions()]).pipe(
            map(([scrollPosition, dimensions]) => ({
                scrollTop: scrollPosition.y,
                scrollHeight: dimensions.scrollHeight,
                clientHeight: dimensions.clientHeight
            }))
        )
    }
}
