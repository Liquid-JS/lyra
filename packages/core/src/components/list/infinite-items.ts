import { computed, DestroyRef, inject, signal, Signal, WritableSignal } from '@angular/core'
import { defaultIfEmpty, defer, Observable, Subscription, take } from 'rxjs'

/** What `nbInfiniteItems` asks its loader for: a page of items. */
export interface NbInfiniteItemsQuery {
    /** The page, from 0. */
    page: number
    pageSize: number
}

/** How `nbInfiniteItems` loads its items. */
export interface NbInfiniteItemsOptions<T> {
    /** Loads a page of items; a page with fewer than `pageSize` items is the last. */
    load: (query: NbInfiniteItemsQuery) => Observable<ReadonlyArray<T>>
    /** Items on a page; 10 by default. */
    pageSize?: number
    /**
     * The page it starts from, from 0, e.g. the one in the URL the user left; `loadPrevious()` loads the ones before
     * it. 0 by default.
     */
    startPage?: number
}

/**
 * The items of an infinite list, a page at a time: `loadMore()` loads the next page and appends it, e.g. as
 * `nbInfiniteList` reaches the list's end, and `loadPrevious()` the page before the first one and prepends it, e.g. as
 * it reaches the list's start. `loading()` and `loadingPrevious()` say when a page is on its way, e.g. for the list's
 * `loading` and `loadingPrevious`. Create it with `nbInfiniteItems()`.
 */
export class NbInfiniteItems<T> {
    /** The items loaded so far, in order. */
    readonly items: Signal<ReadonlyArray<T>>
    /** Whether the next page is loading. */
    readonly loading: Signal<boolean>
    /** Whether the page before the first one is loading. */
    readonly loadingPrevious: Signal<boolean>
    /** Whether the last page has loaded, a page with fewer than `pageSize` items. */
    readonly done: Signal<boolean>
    /** The first page loaded, from 0. */
    readonly firstPage: Signal<number>
    /** Whether the first page loaded is page 0, so `loadPrevious()` has nothing to load. */
    readonly atStart: Signal<boolean>
    /** What the last load failed with, until the next one succeeds; loading again tries the page again. */
    readonly error: Signal<unknown>
    readonly pageSize: number

    protected readonly loaded = signal<ReadonlyArray<T>>([])
    protected readonly busy = signal(false)
    protected readonly busyPrevious = signal(false)
    protected readonly finished = signal(false)
    protected readonly first = signal(0)
    protected readonly failure = signal<unknown>(undefined)
    protected nextPage = 0
    protected subscription?: Subscription
    protected previousSubscription?: Subscription

    constructor(protected readonly options: NbInfiniteItemsOptions<T>, destroyRef: DestroyRef) {
        this.pageSize = options.pageSize ?? 10
        this.items = this.loaded.asReadonly()
        this.loading = this.busy.asReadonly()
        this.loadingPrevious = this.busyPrevious.asReadonly()
        this.done = this.finished.asReadonly()
        this.firstPage = this.first.asReadonly()
        this.atStart = computed(() => this.first() === 0)
        this.error = this.failure.asReadonly()
        destroyRef.onDestroy(() => {
            this.subscription?.unsubscribe()
            this.previousSubscription?.unsubscribe()
        })
        this.start()
    }

    /** Loads the next page and appends it; does nothing while it loads or after the last page. */
    loadMore() {
        if (this.busy() || this.finished()) {
            return
        }
        const page = this.nextPage
        this.busy.set(true)
        this.subscription = this.loadPage(page, this.busy, (items) => {
            this.loaded.update((loaded) => [...loaded, ...items])
            this.nextPage = page + 1
            this.finished.set(items.length < this.pageSize)
        })
    }

    /** Loads the page before the first one and prepends it; does nothing while it loads or from page 0. */
    loadPrevious() {
        if (this.busyPrevious() || this.first() === 0 || this.nextPage === this.first()) {
            return
        }
        const page = this.first() - 1
        this.busyPrevious.set(true)
        this.previousSubscription = this.loadPage(page, this.busyPrevious, (items) => {
            this.loaded.update((loaded) => [...items, ...loaded])
            this.first.set(page)
        })
    }

    /** Appends items the app has, e.g. one the user just added; the next page loads as it would have. */
    append(...items: T[]) {
        this.loaded.update((loaded) => [...loaded, ...items])
    }

    /** Drops the items and loads them again from the page it started from, e.g. after the server's data changed. */
    reload() {
        this.subscription?.unsubscribe()
        this.previousSubscription?.unsubscribe()
        this.loaded.set([])
        this.busy.set(false)
        this.busyPrevious.set(false)
        this.finished.set(false)
        this.failure.set(undefined)
        this.start()
    }

    protected start() {
        const page = Math.max(0, Math.floor(this.options.startPage ?? 0))
        this.first.set(page)
        this.nextPage = page
        this.loadMore()
    }

    protected loadPage(page: number, busy: WritableSignal<boolean>, done: (items: ReadonlyArray<T>) => void) {
        // Deferred, so a loader that throws fails the load as one whose observable errors does.
        return defer(() => this.options.load({ page, pageSize: this.pageSize }))
            .pipe(take(1), defaultIfEmpty([] as ReadonlyArray<T>))
            .subscribe({
                next: (items) => {
                    done(items)
                    this.failure.set(undefined)
                    busy.set(false)
                },
                error: (failure: unknown) => {
                    this.failure.set(failure)
                    busy.set(false)
                }
            })
    }
}

/**
 * Creates an infinite list's items, in an injection context, e.g. a component's field: it loads its first page at
 * once, the next one with `loadMore()` and the one before with `loadPrevious()`.
 *
 * ```ts
 * readonly posts = nbInfiniteItems({
 *   load: ({ page, pageSize }) => this.api.posts(page, pageSize),
 *   pageSize: 20,
 * });
 * ```
 *
 * ```html
 * <nb-list nbInfiniteList [threshold]="300" [loading]="posts.loading()" (bottomThreshold)="posts.loadMore()">
 *   @for (post of posts.items(); track post.id) {
 *     <nb-list-item>{{ post.title }}</nb-list-item>
 *   }
 * </nb-list>
 * ```
 */
export function nbInfiniteItems<T>(options: NbInfiniteItemsOptions<T>): NbInfiniteItems<T> {
    return new NbInfiniteItems(options, inject(DestroyRef))
}
