# Infinite List

## NbInfiniteListDirective

Tells when a list is scrolled near its top or bottom, e.g. to load more items.

```html
 <nb-list nbInfiniteList [threshold]="500" (bottomThreshold)="loadNext()">
   @for (item of items; track item) {
     <nb-list-item></nb-list-item>
   }
 </nb-list>
```

### Example: Simple infinite list

`infinite-list/infinite-list-showcase.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbCardComponent, NbListComponent, NbListItemComponent, NbInfiniteListDirective } from '@liquid-js/lyr-core'
import { NewsPost, NewsService } from './news.service'
import { NewsPostComponent } from './components/news-post.component'
import { NewsPostPlaceholderComponent } from './components/news-post-placeholder.component'

@Component({
    templateUrl: './infinite-list-showcase.component.html',
    styleUrls: ['infinite-news-list.component.scss'],
    providers: [NewsService],
    imports: [
        NbCardComponent,
        NbListComponent,
        NbInfiniteListDirective,
        NbListItemComponent,
        NewsPostComponent,
        NewsPostPlaceholderComponent
    ]
})
export class InfiniteListShowcaseComponent {
    private readonly newsService = inject(NewsService)

    readonly news = signal<NewsPost[]>([])
    readonly placeholders = signal<unknown[]>([])
    pageSize = 10
    pageToLoadNext = 1
    loading = false

    loadNext() {
        if (this.loading) {
            return
        }

        this.loading = true
        this.placeholders.set(new Array(this.pageSize))
        this.newsService.load(this.pageToLoadNext, this.pageSize).subscribe((news) => {
            this.placeholders.set([])
            this.news.update((loaded) => [...loaded, ...news])
            this.loading = false
            this.pageToLoadNext++
        })
    }
}
```

`infinite-list/infinite-list-showcase.component.html`:

```html
<nb-card>
    <nb-list nbInfiniteList
        listenWindowScroll
        [threshold]="500"
        (bottomThreshold)="loadNext()">
        @for (newsPost of news(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @for (_ of placeholders(); track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`infinite-list/news.service.ts`:

```ts
import { inject, Service } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { delay, map } from 'rxjs/operators'

const TOTAL_PAGES = 7

export interface NewsPost {
    title: string
    link: string
    creator: string
    text: string
}

@Service({ autoProvided: false })
export class NewsService {
    private readonly http = inject(HttpClient)

    load(page: number, pageSize: number): Observable<NewsPost[]> {
        const startIndex = ((page - 1) % TOTAL_PAGES) * pageSize

        return this.http
            .get<NewsPost[]>('assets/data/news.json')
            .pipe(
                map((news) => news.splice(startIndex, pageSize)),
                delay(1500)
            )
    }
}
```

`infinite-list/components/news-post.component.ts`:

```ts
import { Component, input } from '@angular/core'
import { NewsPost } from '../news.service'

@Component({
    selector: 'nb-news-post',
    templateUrl: './news-post.component.html'
})
export class NewsPostComponent {
    readonly post = input.required<NewsPost>()
}
```

`infinite-list/components/news-post.component.html`:

```html
<article>
    <h2 class="h5">{{ post().title }}</h2>
    <p>{{ post().text }}</p>
    <a [attr.href]="post().link">Read full article</a>
</article>
```

`infinite-list/components/news-post-placeholder.component.ts`:

```ts
import { Component } from '@angular/core'

@Component({
    selector: 'nb-news-post-placeholder',
    templateUrl: './news-post-placeholder.component.html',
    styleUrls: ['../news-post-placeholder.component.scss'],
    host: { 'aria-label': 'Loading' }
})
export class NewsPostPlaceholderComponent {}
```

`infinite-list/components/news-post-placeholder.component.html`:

```html
<div class="title-placeholder"></div>
<div class="text-placeholder"></div>
<div class="link-placeholder"></div>
```

`bottomThreshold` emits when the list is scrolled down to within `threshold` pixels of its end, and `topThreshold`
when it's scrolled up to within `threshold` of its start; both are checked at the start and when items are added
or removed, so a list that doesn't fill its container asks for more. By default the list itself scrolls; with
`listenWindowScroll`, the page does, as the layout reports it.

### Example: Scroll modes

`infinite-list/infinite-list-scroll-modes.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbInfiniteListDirective
} from '@liquid-js/lyr-core'
import { NewsPost, NewsService } from './news.service'
import { NewsPostComponent } from './components/news-post.component'
import { NewsPostPlaceholderComponent } from './components/news-post-placeholder.component'

@Component({
    templateUrl: './infinite-list-scroll-modes.component.html',
    styleUrls: ['infinite-news-list.component.scss', 'infinite-list-scroll-modes.component.scss'],
    providers: [NewsService],
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbInfiniteListDirective,
        NbListItemComponent,
        NewsPostComponent,
        NewsPostPlaceholderComponent
    ]
})
export class InfiniteListScrollModesComponent {
    private readonly newsService = inject(NewsService)

    readonly firstCard = {
        news: signal<NewsPost[]>([]),
        placeholders: signal<unknown[]>([]),
        loading: false,
        pageToLoadNext: 1
    }
    readonly secondCard = {
        news: signal<NewsPost[]>([]),
        placeholders: signal<unknown[]>([]),
        loading: false,
        pageToLoadNext: 1
    }
    pageSize = 10

    loadNext(cardData: typeof this.firstCard) {
        if (cardData.loading) {
            return
        }

        cardData.loading = true
        cardData.placeholders.set(new Array(this.pageSize))
        this.newsService.load(cardData.pageToLoadNext, this.pageSize).subscribe((nextNews) => {
            cardData.placeholders.set([])
            cardData.news.update((loaded) => [...loaded, ...nextNews])
            cardData.loading = false
            cardData.pageToLoadNext++
        })
    }
}
```

`infinite-list/infinite-list-scroll-modes.component.html`:

```html
<nb-card class="own-scroll">
    <nb-card-header> Own scroll </nb-card-header>
    <nb-list nbInfiniteList
        [threshold]="500"
        (bottomThreshold)="loadNext(firstCard)">
        @for (newsPost of firstCard.news(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @for (_ of firstCard.placeholders(); track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
    </nb-list>
</nb-card>

<nb-card>
    <nb-card-header> Window scroll </nb-card-header>
    <nb-list nbInfiniteList
        listenWindowScroll
        [threshold]="500"
        (bottomThreshold)="loadNext(secondCard)">
        @for (newsPost of secondCard.news(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @for (_ of secondCard.placeholders(); track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`infinite-list/infinite-list-scroll-modes.component.scss`:

```scss
:host {
    display: flex;
}

nb-card {
    flex: 1 1 45%;
    margin: 0 2.5%;

    &.own-scroll {
        height: 30rem;
    }
}
```

`infinite-list/news.service.ts`, as above.

`infinite-list/components/news-post.component.ts`, as above.

`infinite-list/components/news-post.component.html`, as above.

`infinite-list/components/news-post-placeholder.component.ts`, as above.

`infinite-list/components/news-post-placeholder.component.html`, as above.

Keeping the page in the URL lets the user return to it, or share it. `nbListPageTracker` on the list, with the
page size, tells which page is in view. You can
[open the example](example/infinite-list/infinite-news-list.component) in a new tab to see it work.

### Example: Infinite list with pager

`infinite-list/infinite-news-list.component.ts`:

```ts
import { Observable } from 'rxjs'
import {
    Component,
    ElementRef,
    OnInit,
    PLATFORM_ID,
    OnDestroy,
    inject,
    signal,
    viewChildren,
    afterNextRender,
    Injector
} from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import {
    NbListItemComponent,
    NbLayoutScrollService,
    NB_WINDOW,
    NbCardComponent,
    NbSpinnerDirective,
    NbListComponent,
    NbListItemComponent as NbListItemComponent_1,
    NbInfiniteListDirective,
    NbListPageTrackerDirective
} from '@liquid-js/lyr-core'
import { NewsPost, NewsService } from './news.service'
import { NewsPostComponent } from './components/news-post.component'
import { NewsPostPlaceholderComponent } from './components/news-post-placeholder.component'

@Component({
    templateUrl: './infinite-news-list.component.html',
    styleUrls: ['infinite-news-list.component.scss'],
    providers: [NewsService],
    imports: [
        NbCardComponent,
        NbSpinnerDirective,
        NbListComponent,
        NbInfiniteListDirective,
        NbListPageTrackerDirective,
        NbListItemComponent_1,
        NewsPostComponent,
        NewsPostPlaceholderComponent
    ]
})
export class InfiniteNewsListComponent implements OnInit, OnDestroy {
    private readonly newsService = inject(NewsService)
    private readonly router = inject(Router)
    private readonly route = inject(ActivatedRoute)
    private readonly scrollService = inject(NbLayoutScrollService)
    private readonly platformId = inject(PLATFORM_ID)
    private readonly window = inject(NB_WINDOW)

    readonly news = signal<NewsPost[]>([])
    readonly placeholders = signal<unknown[]>([])
    pageSize = 10
    readonly startPage = signal(1)
    pageToLoadNext = 1
    loadingNext = false
    readonly loadingPrevious = signal(false)
    initialScrollRestoration?: ScrollRestoration

    private readonly listItems = viewChildren(NbListItemComponent, { read: ElementRef<HTMLElement> })
    private readonly injector = inject(Injector)

    constructor() {
        const window = this.window

        if (window?.history.scrollRestoration) {
            // Prevent browsers from scrolling down to last scroll position, when navigating back to this page.
            // It doesn't make sense here, since list is dynamic and we handle last user position ourselves,
            // by storing page number in URL. So for this component, we disable scroll restoration.
            // Don't forget to re-enable it in 'OnDestroy', since this configuration preserved for the whole session
            // and it will not be reset after page reload.
            this.initialScrollRestoration = window.history.scrollRestoration
            window.history.scrollRestoration = 'manual'
        }
    }

    ngOnInit() {
        const { page } = this.route.snapshot.queryParams
        this.startPage.set(page ? Number.parseInt(page, 10) : 1)
        this.pageToLoadNext = this.startPage()
    }

    ngOnDestroy() {
        if (this.initialScrollRestoration && this.window) {
            this.window.history.scrollRestoration = this.initialScrollRestoration
        }
    }

    updateUrl(page: number) {
        void this.router.navigate(['.'], {
            queryParams: { page },
            replaceUrl: true,
            relativeTo: this.route,
            queryParamsHandling: 'merge'
        })
    }

    loadPrevious() {
        if (this.loadingPrevious() || this.startPage() === 1) {
            return
        }

        this.loadingPrevious.set(true)
        this.newsService.load(this.startPage() - 1, this.pageSize).subscribe((news) => {
            this.news.update((loaded) => [...news, ...loaded])
            this.loadingPrevious.set(false)
            this.restoreScrollPosition()
            this.startPage.update((page) => page - 1)
        })
    }

    loadNext() {
        if (this.loadingNext) {
            return
        }

        this.loadingNext = true
        this.placeholders.set(new Array(this.pageSize))
        this.newsService.load(this.pageToLoadNext, this.pageSize).subscribe((news) => {
            this.placeholders.set([])
            this.news.update((loaded) => [...loaded, ...news])
            this.loadingNext = false
            this.pageToLoadNext++
        })
    }

    private restoreScrollPosition() {
        const previousFirstItem = this.listItems()[0]?.nativeElement

        nextRender(this.injector).subscribe(() => {
            const window = this.window
            if (!window) {
                return
            }
            let heightOfAddedItems = 0
            for (const { nativeElement } of this.listItems()) {
                if (nativeElement === previousFirstItem) {
                    break
                }
                heightOfAddedItems += getElementHeight(window, nativeElement)
            }
            this.scrollService.scrollTo(undefined, heightOfAddedItems)
        })
    }
}

export function getElementHeight(window: Window, el: HTMLElement) {
    const style = window.getComputedStyle(el)
    const marginTop = parseInt(style.getPropertyValue('margin-top'), 10)
    const marginBottom = parseInt(style.getPropertyValue('margin-bottom'), 10)
    return el.offsetHeight + marginTop + marginBottom
}

/**
 * Emits once after the next render.
 */
function nextRender(injector: Injector): Observable<void> {
    return new Observable<void>((subscriber) => {
        const render = afterNextRender(() => {
            subscriber.next()
            subscriber.complete()
        }, { injector })
        return () => render.destroy()
    })
}
```

`infinite-list/infinite-news-list.component.html`:

```html
<nb-card>
    <div [nbSpinner]="loadingPrevious()"></div>
    <nb-list nbInfiniteList
        listenWindowScroll
        [threshold]="500"
        (topThreshold)="loadPrevious()"
        (bottomThreshold)="loadNext()"
        nbListPageTracker
        [pageSize]="pageSize"
        [startPage]="startPage()"
        (pageChange)="updateUrl($event)">
        @for (newsPost of news(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @for (_ of placeholders(); track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`infinite-list/infinite-news-list.component.scss`:

```scss
::ng-deep body {
    height: 30rem;
}

:host {
    display: block;
    margin: 0 auto;
    max-width: 50rem;
}

.nb-spinner-container {
    flex: 1 0 4rem;
}
```

`infinite-list/news.service.ts`, as above.

`infinite-list/components/news-post.component.ts`, as above.

`infinite-list/components/news-post.component.html`, as above.

`infinite-list/components/news-post-placeholder.component.ts`, as above.

`infinite-list/components/news-post-placeholder.component.html`, as above.

### Example: Infinite list with placeholders at the top

`infinite-list/infinite-list-placeholders.component.ts`:

```ts
import {
    Component,
    ElementRef,
    OnInit,
    PLATFORM_ID,
    OnDestroy,
    inject,
    signal,
    viewChildren,
    afterNextRender,
    Injector
} from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { forkJoin, Observable } from 'rxjs'
import { map, switchMap } from 'rxjs/operators'
import {
    NbListItemComponent,
    NbLayoutScrollService,
    NB_WINDOW,
    NbLayoutRulerService,
    NbCardComponent,
    NbListComponent,
    NbListItemComponent as NbListItemComponent_1,
    NbInfiniteListDirective,
    NbListPageTrackerDirective
} from '@liquid-js/lyr-core'
import { NewsPost, NewsService } from './news.service'
import { NewsPostPlaceholderComponent } from './components/news-post-placeholder.component'
import { NewsPostComponent } from './components/news-post.component'

@Component({
    templateUrl: './infinite-list-placeholders.component.html',
    styleUrls: ['infinite-news-list.component.scss'],
    providers: [NewsService],
    imports: [
        NbCardComponent,
        NbListComponent,
        NbInfiniteListDirective,
        NbListPageTrackerDirective,
        NbListItemComponent_1,
        NewsPostPlaceholderComponent,
        NewsPostComponent
    ]
})
export class InfiniteListPlaceholdersComponent implements OnInit, OnDestroy {
    private readonly newsService = inject(NewsService)
    private readonly router = inject(Router)
    private readonly route = inject(ActivatedRoute)
    private readonly scrollService = inject(NbLayoutScrollService)
    private readonly layoutService = inject(NbLayoutRulerService)
    private readonly platformId = inject(PLATFORM_ID)
    private readonly window = inject(NB_WINDOW)

    readonly news = signal<NewsPost[]>([])
    readonly topPlaceholders = signal<unknown[]>([])
    readonly bottomPlaceholders = signal<unknown[]>([])
    pageSize = 10
    readonly startPage = signal(1)
    pageToLoadNext = 1
    loadingNext = false
    loadingPrevious = false
    initialScrollRestoration?: ScrollRestoration

    private readonly listItems = viewChildren(NbListItemComponent, { read: ElementRef<HTMLElement> })
    private readonly injector = inject(Injector)

    constructor() {
        const window = this.window

        if (window?.history.scrollRestoration) {
            // Prevent browsers from scrolling down to last scroll position, when navigating back to this page.
            // It doesn't make sense here, since list is dynamic and we handle last user position ourselves,
            // by storing page number in URL. So for this component, we disable scroll restoration.
            // Don't forget to re-enable it in 'OnDestroy', since this configuration preserved for the whole session
            // and it will not be reset after page reload.
            this.initialScrollRestoration = window.history.scrollRestoration
            window.history.scrollRestoration = 'manual'
        }
    }

    ngOnInit() {
        const { page } = this.route.snapshot.queryParams
        this.startPage.set(page ? Number.parseInt(page, 10) : 100)
        this.pageToLoadNext = this.startPage()
    }

    ngOnDestroy() {
        if (this.initialScrollRestoration && this.window) {
            this.window.history.scrollRestoration = this.initialScrollRestoration
        }
    }

    updateUrl(page: number) {
        void this.router.navigate(['.'], {
            queryParams: { page },
            replaceUrl: true,
            relativeTo: this.route,
            queryParamsHandling: 'merge'
        })
    }

    loadPrevious() {
        if (this.loadingPrevious || this.startPage() === 1) {
            return
        }

        this.loadingPrevious = true
        this.topPlaceholders.set(new Array(this.pageSize))
        this.restoreScrollPosition()
        this.startPage.update((page) => page - 1)
        this.newsService.load(this.startPage(), this.pageSize).subscribe({
            next: (news) => {
                this.topPlaceholders.set([])
                this.news.update((loaded) => [...news, ...loaded])
                this.loadingPrevious = false
            },
            error: () => this.startPage.update((page) => page + 1)
        })
    }

    loadNext() {
        if (this.loadingNext) {
            return
        }

        this.loadingNext = true
        this.bottomPlaceholders.set(new Array(this.pageSize))
        this.newsService.load(this.pageToLoadNext, this.pageSize).subscribe((news) => {
            this.bottomPlaceholders.set([])
            this.news.update((loaded) => [...loaded, ...news])
            this.loadingNext = false
            this.pageToLoadNext++
        })
    }

    private restoreScrollPosition() {
    // Measure before the placeholders render and again after, then keep the visible items in place.
        const measure = () => forkJoin([this.layoutService.getDimensions(), this.scrollService.getPosition()])
        measure()
            .pipe(
                switchMap((before) => nextRender(this.injector).pipe(
                    switchMap(() => measure()),
                    map((after) => [before, after] as const)
                ))
            )
            .subscribe(([[oldDimensions, oldScrollPosition], [dimensions, scrollPosition]]) => {
                const oldHeight = oldDimensions.scrollHeight
                const oldScrollTop = oldScrollPosition.y
                const currentHeight = dimensions.scrollHeight
                const currentScrollTop = scrollPosition.y
                const heightDiff = currentHeight - oldHeight

                // chrome automatically changes scrollTop
                if (oldScrollTop + heightDiff === currentScrollTop) {
                    return
                }

                const newScrollTop = currentScrollTop + heightDiff
                this.scrollService.scrollTo(undefined, newScrollTop)
            })
    }

}

/**
 * Emits once after the next render.
 */
function nextRender(injector: Injector): Observable<void> {
    return new Observable<void>((subscriber) => {
        const render = afterNextRender(() => {
            subscriber.next()
            subscriber.complete()
        }, { injector })
        return () => render.destroy()
    })
}
```

`infinite-list/infinite-list-placeholders.component.html`:

```html
<nb-card>
    <nb-list nbInfiniteList
        listenWindowScroll
        [threshold]="500"
        (topThreshold)="loadPrevious()"
        (bottomThreshold)="loadNext()"
        nbListPageTracker
        [pageSize]="pageSize"
        [startPage]="startPage()"
        (pageChange)="updateUrl($event)">
        @for (_ of topPlaceholders(); track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
        @for (newsPost of news(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @for (_ of bottomPlaceholders(); track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
    </nb-list>
</nb-card>
```

`infinite-list/news.service.ts`, as above.

`infinite-list/components/news-post-placeholder.component.ts`, as above.

`infinite-list/components/news-post-placeholder.component.html`, as above.

`infinite-list/components/news-post.component.ts`, as above.

`infinite-list/components/news-post.component.html`, as above.

### Inputs

- `listenWindowScroll`: `boolean` — Watches the page's scroll position, as the layout reports it, instead of the list's own.
- `threshold`: `number` — How close to the list's end or start, in pixels, the scroll position is when the thresholds emit.
- `throttleTime`: `number` — For how long after an emission, in milliseconds, a threshold doesn't emit again.

### Outputs

- `bottomThreshold`: `void` — Emits when the scroll position comes within `threshold` of the list's end: scrolling down, at the start, and after items change while the position stays.
- `topThreshold`: `void` — Emits when the scroll position comes within `threshold` of the list's start: scrolling up, and at the start.

### Methods

- `checkPosition({ scrollHeight, scrollTop, clientHeight }: NbScrollableContainerDimensions): void`
- `ngAfterViewInit(): void`
- `onElementScroll(): void`

## NbListPageTrackerDirective

Tells which page of a list's items is in view, given the page size: the page whose items are the most visible,
counting the items that are at least half in view. Items are pages of `pageSize` in the order they're in the
list, from `startPage`.

### Inputs

- `startPage`: `number` — The page the first items are on; 1 by default.

### Outputs

- `pageChange`: `number` — Emits the page in view when it changes.

This page on the web: https://liquid-js.github.io/lyra/components/global/infinite-list/
