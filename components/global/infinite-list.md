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
    selector: 'nb-infinite-list-showcase',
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
when it's scrolled up to within `threshold` of its start; both are checked at the start and when its content's
height changes, e.g. items are added or removed, so a list that doesn't fill its container asks for more. By default
the list itself scrolls; with `listenWindowScroll`, the page does, as the layout reports it.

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
    selector: 'nb-infinite-list-scroll-modes',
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
// Side by side, or one below the other where they don't fit, e.g. on a phone.
:host {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem 5%;
}

nb-card {
    flex: 1 1 20rem;
    min-width: 0;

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

`nbInfiniteItems()` keeps the items: it loads the first page, and the next one with `loadMore()`, which does nothing
while a page loads or after the last one, so it can go straight to `bottomThreshold`. The list's `loading` shows a
spinner as its last item while a page loads:

```ts
readonly orders = nbInfiniteItems({ load: ({ page, pageSize }) => this.api.orders(page, pageSize) });
```

```html
<nb-list nbInfiniteList [threshold]="100" [loading]="orders.loading()" (bottomThreshold)="orders.loadMore()">
```

### Example: Loading more

`infinite-list/infinite-list-loading.component.ts`:

```ts
import { Component } from '@angular/core'
import { delay, Observable, of } from 'rxjs'
import {
    nbInfiniteItems,
    NbInfiniteItemsQuery,
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbListItemDescriptionComponent,
    NbListItemActionsComponent,
    NbInfiniteListDirective
} from '@liquid-js/lyr-core'

interface Order {
    id: number
    customer: string
    total: string
}

const CUSTOMERS = ['Alex Smith', 'Sam Taylor', 'Jordan Lee', 'Casey Brown', 'Morgan Davis', 'Jamie Wilson']

/** Example orders, the same every time. */
const ORDERS: Order[] = Array.from({ length: 36 }, (_, index) => ({
    id: 1042 + index,
    customer: CUSTOMERS[(index * 5) % CUSTOMERS.length],
    total: `$${(18 + ((index * 37) % 240)).toFixed(2)}`
}))

/** A server's orders endpoint, here answered in the browser after a moment. */
function fetchOrders({ page, pageSize }: NbInfiniteItemsQuery): Observable<Order[]> {
    return of(ORDERS.slice(page * pageSize, (page + 1) * pageSize)).pipe(delay(800))
}

@Component({
    selector: 'nb-infinite-list-loading',
    template: `
    <nb-card size="small">
      <nb-card-header>Orders</nb-card-header>
      <nb-list nbInfiniteList [threshold]="100" [loading]="orders.loading()" (bottomThreshold)="orders.loadMore()">
        @for (order of orders.items(); track order.id) {
          <nb-list-item>
            <nb-list-item-title>
              Order {{ order.id }}
              <nb-list-item-description>{{ order.customer }}</nb-list-item-description>
            </nb-list-item-title>
            <nb-list-item-actions>{{ order.total }}</nb-list-item-actions>
          </nb-list-item>
        }
      </nb-list>
    </nb-card>
  `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemDescriptionComponent, NbListItemActionsComponent, NbInfiniteListDirective]
})
export class InfiniteListLoadingComponent {
    readonly orders = nbInfiniteItems({ load: fetchOrders, pageSize: 10 })
}
```

It works around any content that scrolls, e.g. a table's rows: an `infinite` table data source shows more rows with
its own `loadMore()` (see the [table](https://liquid-js.github.io/lyra/components/data/table.md)), and a tree grid's `loading` shows a spinner row.

As content is added or removed above what's in view, e.g. earlier items loaded, what's in view stays in place, in
every browser. `nbInfiniteItems({ startPage })` starts from a later page, e.g. the one the user left, and
`loadPrevious()` loads the ones before it, with the list's `loadingPrevious` showing a spinner as its first item:

```html
<nb-list nbInfiniteList [threshold]="300"
  [loading]="posts.loading()" (bottomThreshold)="posts.loadMore()"
  [loadingPrevious]="posts.loadingPrevious()" (topThreshold)="posts.loadPrevious()">
```

Keeping the page in the URL lets the user return to it, or share it. `nbListPageTracker` on the list, with the
page size, tells which page is in view, counting from its `startPage`, from 1: with `nbInfiniteItems`, that's
`[startPage]="posts.firstPage() + 1"`, and the page it tells is the `startPage` to come back to, less one.
[Open the example on its own](example/infinite-list/infinite-news-list.component) to see the page in the address
bar follow the scrolling, and a reload return to it.

### Example: Infinite list with pager

`infinite-list/infinite-news-list.component.ts`:

```ts
import { Component, OnDestroy, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import {
    NB_WINDOW,
    NbCardComponent,
    NbListComponent,
    NbListItemComponent,
    NbInfiniteListDirective,
    NbListPageTrackerDirective,
    nbInfiniteItems
} from '@liquid-js/lyr-core'
import { NewsService } from './news.service'
import { NewsPostComponent } from './components/news-post.component'
import { NewsPostPlaceholderComponent } from './components/news-post-placeholder.component'

@Component({
    selector: 'nb-infinite-news-list',
    templateUrl: './infinite-news-list.component.html',
    styleUrls: ['infinite-news-list.component.scss'],
    providers: [NewsService],
    imports: [
        NbCardComponent,
        NbListComponent,
        NbInfiniteListDirective,
        NbListPageTrackerDirective,
        NbListItemComponent,
        NewsPostComponent,
        NewsPostPlaceholderComponent
    ]
})
export class InfiniteNewsListComponent implements OnDestroy {
    private readonly newsService = inject(NewsService)
    private readonly router = inject(Router)
    private readonly route = inject(ActivatedRoute)
    private readonly window = inject(NB_WINDOW)

    readonly pageSize = 10
    readonly placeholders = new Array<undefined>(this.pageSize)
    // The news service's pages count from 1, as the URL's do.
    readonly news = nbInfiniteItems({
        load: ({ page, pageSize }) => this.newsService.load(page + 1, pageSize),
        pageSize: this.pageSize,
        startPage: Math.max(1, Number.parseInt(this.route.snapshot.queryParams['page'] ?? '1', 10) || 1) - 1
    })

    private readonly initialScrollRestoration?: ScrollRestoration

    constructor() {
        const window = this.window

        if (window?.history.scrollRestoration) {
            // The page in the URL brings the user back to where they were, so the browser shouldn't scroll there
            // too. The setting lasts for the session, so it's set back as the page goes.
            this.initialScrollRestoration = window.history.scrollRestoration
            window.history.scrollRestoration = 'manual'
        }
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
}
```

`infinite-list/infinite-news-list.component.html`:

```html
<nb-card>
    <nb-list nbInfiniteList
        listenWindowScroll
        [threshold]="500"
        [loadingPrevious]="news.loadingPrevious()"
        (topThreshold)="news.loadPrevious()"
        (bottomThreshold)="news.loadMore()"
        nbListPageTracker
        [pageSize]="pageSize"
        [startPage]="news.firstPage() + 1"
        (pageChange)="updateUrl($event)">
        @for (newsPost of news.items(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @if (news.loading()) {
        @for (_ of placeholders; track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
        }
    </nb-list>
</nb-card>
```

`infinite-list/infinite-news-list.component.scss`:

```scss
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
import { Component, OnDestroy, computed, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import {
    NB_WINDOW,
    NbCardComponent,
    NbListComponent,
    NbListItemComponent,
    NbInfiniteListDirective,
    NbListPageTrackerDirective,
    nbInfiniteItems
} from '@liquid-js/lyr-core'
import { NewsService } from './news.service'
import { NewsPostComponent } from './components/news-post.component'
import { NewsPostPlaceholderComponent } from './components/news-post-placeholder.component'

@Component({
    selector: 'nb-infinite-list-placeholders',
    templateUrl: './infinite-list-placeholders.component.html',
    styleUrls: ['infinite-news-list.component.scss'],
    providers: [NewsService],
    imports: [
        NbCardComponent,
        NbListComponent,
        NbInfiniteListDirective,
        NbListPageTrackerDirective,
        NbListItemComponent,
        NewsPostPlaceholderComponent,
        NewsPostComponent
    ]
})
export class InfiniteListPlaceholdersComponent implements OnDestroy {
    private readonly newsService = inject(NewsService)
    private readonly router = inject(Router)
    private readonly route = inject(ActivatedRoute)
    private readonly window = inject(NB_WINDOW)

    readonly pageSize = 10
    readonly placeholders = new Array<undefined>(this.pageSize)
    // Starts from page 100 without one in the URL, so there are earlier pages to load. The news service's pages count
    // from 1, as the URL's do.
    readonly news = nbInfiniteItems({
        load: ({ page, pageSize }) => this.newsService.load(page + 1, pageSize),
        pageSize: this.pageSize,
        startPage: Math.max(1, Number.parseInt(this.route.snapshot.queryParams['page'] ?? '100', 10) || 100) - 1
    })
    // The placeholders above the items stand in for the page before them while it loads, so the page tracker counts
    // from that page.
    readonly trackerStartPage = computed(() => this.news.firstPage() + (this.news.loadingPrevious() ? 0 : 1))

    private readonly initialScrollRestoration?: ScrollRestoration

    constructor() {
        const window = this.window

        if (window?.history.scrollRestoration) {
            // The page in the URL brings the user back to where they were, so the browser shouldn't scroll there
            // too. The setting lasts for the session, so it's set back as the page goes.
            this.initialScrollRestoration = window.history.scrollRestoration
            window.history.scrollRestoration = 'manual'
        }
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
}
```

`infinite-list/infinite-list-placeholders.component.html`:

```html
<nb-card>
    <nb-list nbInfiniteList
        listenWindowScroll
        [threshold]="500"
        (topThreshold)="news.loadPrevious()"
        (bottomThreshold)="news.loadMore()"
        nbListPageTracker
        [pageSize]="pageSize"
        [startPage]="trackerStartPage()"
        (pageChange)="updateUrl($event)">
        @if (news.loadingPrevious()) {
        @for (_ of placeholders; track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
        }
        @for (newsPost of news.items(); track newsPost) {
        <nb-list-item>
            <nb-news-post [post]="newsPost" />
        </nb-list-item>
        }
        @if (news.loading()) {
        @for (_ of placeholders; track $index) {
        <nb-list-item>
            <nb-news-post-placeholder />
        </nb-list-item>
        }
        }
    </nb-list>
</nb-card>
```

`infinite-list/news.service.ts`, as above.

`infinite-list/components/news-post.component.ts`, as above.

`infinite-list/components/news-post.component.html`, as above.

`infinite-list/components/news-post-placeholder.component.ts`, as above.

`infinite-list/components/news-post-placeholder.component.html`, as above.

### Inputs

- `listenWindowScroll`: `boolean` — Watches the page's scroll position, as the layout reports it, instead of the list's own.
- `threshold`: `number` — How close to the list's end or start, in pixels, the scroll position is when the thresholds emit.
- `throttleTime`: `number` — For how long after an emission, in milliseconds, a threshold doesn't emit again.

### Outputs

- `bottomThreshold`: `void` — Emits when the scroll position comes within `threshold` of the list's end: scrolling down, at the start, and after the content's height changes, e.g. items are added or removed, while the position stays.
- `topThreshold`: `void` — Emits when the scroll position comes within `threshold` of the list's start: scrolling up, at the start, and after the content's height changes while the position stays.

### Methods

- `checkPosition({ scrollHeight, scrollTop, clientHeight }: NbScrollableContainerDimensions): void`
- `ngAfterViewInit(): void`
- `onElementScroll(): void`

## NbInfiniteItems

The items of an infinite list, a page at a time: `loadMore()` loads the next page and appends it, e.g. as
`nbInfiniteList` reaches the list's end, and `loadPrevious()` the page before the first one and prepends it, e.g. as
it reaches the list's start. `loading()` and `loadingPrevious()` say when a page is on its way, e.g. for the list's
`loading` and `loadingPrevious`. Create it with `nbInfiniteItems()`.

### Properties

- `atStart`: `Signal<boolean>` — Whether the first page loaded is page 0, so `loadPrevious()` has nothing to load.
- `done`: `Signal<boolean>` — Whether the last page has loaded, a page with fewer than `pageSize` items.
- `error`: `Signal<unknown>` — What the last load failed with, until the next one succeeds; loading again tries the page again.
- `firstPage`: `Signal<number>` — The first page loaded, from 0.
- `items`: `Signal<ReadonlyArray<T>>` — The items loaded so far, in order.
- `loading`: `Signal<boolean>` — Whether the next page is loading.
- `loadingPrevious`: `Signal<boolean>` — Whether the page before the first one is loading.

### Methods

- `append(items: T[]): void` — Appends items the app has, e.g. one the user just added; the next page loads as it would have.
- `loadMore(): void` — Loads the next page and appends it; does nothing while it loads or after the last page.
- `loadPrevious(): void` — Loads the page before the first one and prepends it; does nothing while it loads or from page 0.
- `reload(): void` — Drops the items and loads them again from the page it started from, e.g. after the server's data changed.

## NbListPageTrackerDirective

Tells which page of a list's items is in view, given the page size: the page whose items are the most visible,
counting the items that are at least half in view. Items are pages of `pageSize` in the order they're in the
list, from `startPage`; the list's loading items aren't counted.

### Inputs

- `pageSize`: `number` — How many items a page has.
- `startPage`: `number` — The page the first items are on; 1 by default.

### Outputs

- `pageChange`: `number` — Emits the page in view when it changes.

This page on the web: https://liquid-js.github.io/lyra/components/global/infinite-list/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
