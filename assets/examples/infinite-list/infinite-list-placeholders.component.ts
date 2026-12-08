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
