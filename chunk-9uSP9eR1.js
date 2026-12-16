import{t as M}from"./chunk-Bd-gI6vQ.js";import{t as v}from"./chunk-BJA6y8XR.js";import{t as L}from"./chunk-ChpKvmkf.js";import{t as O}from"./chunk-D-PQwpik.js";import"./chunk-DXh6EJPf.js";import{t as T}from"./chunk-XTvt0Byh.js";import"./chunk-SnJa_zQs.js";import"./chunk-BPHyGwdl.js";import"./chunk-DVl06PIh.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q$1}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Bt as b,Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Ti as Rv,Vo as wv,Vt as h,Wi as Y_,Xa as mS,ga as eM,ji as Us,ka as hS,ki as TN,mi as Od,mt as j,na as av,oa as bv,vr as E,yi as Po}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";var u=class n{constructor(){this.scrollService=E(b,{self:!0});let t=E(Po).nativeElement;E(h,{self:!0}).onGetDimensions().pipe(j()).subscribe(({listener:e})=>{let{clientWidth:i,clientHeight:p,scrollWidth:v,scrollHeight:F}=t;e.next({clientWidth:i,clientHeight:p,scrollWidth:v,scrollHeight:F}),e.complete()}),this.scrollService.onGetPosition().pipe(j()).subscribe(({listener:e})=>{e.next({x:t.scrollLeft,y:t.scrollTop}),e.complete()}),this.scrollService.onManualScroll().pipe(j()).subscribe(({x:e,y:i})=>t.scrollTo({left:e??t.scrollLeft,top:i??t.scrollTop}))}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵdir=eM({type:n,selectors:[[``,`ngdExampleScroll`,``]],hostAttrs:[2,`display`,`block`,`height`,`30rem`,`overflow`,`auto`],hostBindings:function(e,i){e&1&&Rv(`scroll`,function(v){return i.scrollService.fireScrollChange(v)})},features:[TN([b,h])]})}};function J(n,t){n&1&&bv(0,`nb-infinite-list-loading`)}function Q(n,t){n&1&&(Us(0,`div`,1),bv(1,`nb-infinite-list-placeholders`),Od())}function K(n,t){n&1&&(Us(0,`div`,1),bv(1,`nb-infinite-list-scroll-modes`),Od())}function V(n,t){n&1&&(Us(0,`div`,1),bv(1,`nb-infinite-list-showcase`),Od())}function X(n,t){n&1&&(Us(0,`div`,1),bv(1,`nb-infinite-news-list`),Od())}function Y(n,t){if(n&1&&(Fd(0),hS(1,J,1,0,`nb-infinite-list-loading`)(2,Q,2,0,`div`,1)(3,K,2,0,`div`,1)(4,V,2,0,`div`,1)(5,X,2,0,`div`,1),Ia()),n&2){let e,i=SS();iC(),mS((e=i.id())===`infinite-list/infinite-list-loading.component`?1:e===`infinite-list/infinite-list-placeholders.component`?2:e===`infinite-list/infinite-list-scroll-modes.component`?3:e===`infinite-list/infinite-list-showcase.component`?4:e===`infinite-list/infinite-news-list.component`?5:-1)}}var y=class n{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-infinite-list-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`],[`ngdExampleScroll`,``]],template:function(e,i){e&1&&av(0,Y,6,1,`ng-container`,0),e&2&&wv(`ngdExampleEnvironment`,i.providers)(`ngdExampleEnvironmentHost`,i.host())},dependencies:[Be,u,T,M,v,L,O],encapsulation:2})}};var H={type:`tabs`,name:`Infinite List`,slag:`global_infinite-list`,description:`## NbInfiniteListDirective

Tells when a list is scrolled near its top or bottom, e.g. to load more items.`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var $=[{kind:`directive`,name:`NbInfiniteListDirective`,selector:`[nbInfiniteList]`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-list nbInfiniteList threshold="100" [loading]="items.loading()" (bottomThreshold)="items.loadMore()" style="block-size: 15rem">
  @for (item of items.items(); track item) {
    <nb-list-item>Item {{ item }}</nb-list-item>
  }
</nb-list>`,setup:`import { delay, of } from 'rxjs'
import { nbInfiniteItems } from '@liquid-js/lyr-core'

readonly items = nbInfiniteItems({
  load: ({ page, pageSize }) =>
    of(page < 5 ? Array.from({ length: pageSize }, (_, index) => page * pageSize + index + 1) : []).pipe(delay(800))
})`}],description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Simple infinite list`,id:`infinite-list/infinite-list-showcase.component`,files:[`infinite-list/infinite-list-showcase.component.ts`,`infinite-list/infinite-list-showcase.component.html`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}},{type:`stacked-example`,content:{name:`Scroll modes`,id:`infinite-list/infinite-list-scroll-modes.component`,files:[`infinite-list/infinite-list-scroll-modes.component.ts`,`infinite-list/infinite-list-scroll-modes.component.html`,`infinite-list/infinite-list-scroll-modes.component.scss`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}},{type:`stacked-example`,content:{name:`Loading more`,id:`infinite-list/infinite-list-loading.component`,files:[`infinite-list/infinite-list-loading.component.ts`]}},{type:`stacked-example`,content:{name:`Infinite list with pager`,id:`infinite-list/infinite-news-list.component`,files:[`infinite-list/infinite-news-list.component.ts`,`infinite-list/infinite-news-list.component.html`,`infinite-list/infinite-news-list.component.scss`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}},{type:`stacked-example`,content:{name:`Infinite list with placeholders at the top`,id:`infinite-list/infinite-list-placeholders.component`,files:[`infinite-list/infinite-list-placeholders.component.ts`,`infinite-list/infinite-list-placeholders.component.html`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}}],props:[{name:`bottomThreshold`,shortDescription:"Emits when the scroll position comes within `threshold` of the list's end: scrolling down, at the start, and\nafter the content's height changes, e.g. items are added or removed, while the position stays.",kind:`output`,type:`void`,isStatic:!1,required:null},{name:`listenWindowScroll`,shortDescription:`Watches the page's scroll position, as the layout reports it, instead of the list's own.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`threshold`,shortDescription:`How close to the list's end or start, in pixels, the scroll position is when the thresholds emit.`,kind:`input`,type:`number`,isStatic:!1,required:!0,control:{kind:`number`}},{name:`throttleTime`,shortDescription:`For how long after an emission, in milliseconds, a threshold doesn't emit again.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`topThreshold`,shortDescription:"Emits when the scroll position comes within `threshold` of the list's start: scrolling up, at the start, and\nafter the content's height changes while the position stays.",kind:`output`,type:`void`,isStatic:!1,required:null}],methods:[{name:`checkPosition`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`{ scrollHeight, scrollTop, clientHeight }`,type:`NbScrollableContainerDimensions`,shortDescription:``,description:``}]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onElementScroll`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbinfinitelistdirective`,overview:[{type:`text`,content:[{source:`## NbInfiniteListDirective

Tells when a list is scrolled near its top or bottom, e.g. to load more items.`,title:`NbInfiniteListDirective`,fragment:`nbinfinitelistdirective`}]},{type:`text`,content:[{source:`\`\`\`html
 <nb-list nbInfiniteList [threshold]="500" (bottomThreshold)="loadNext()">
   @for (item of items; track item) {
     <nb-list-item></nb-list-item>
   }
 </nb-list>
\`\`\``,title:`html @for`,fragment:`html-for`}]},{type:`stacked-example`,content:{name:`Simple infinite list`,id:`infinite-list/infinite-list-showcase.component`,files:[`infinite-list/infinite-list-showcase.component.ts`,`infinite-list/infinite-list-showcase.component.html`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}},{type:`text`,content:[{source:"`bottomThreshold` emits when the list is scrolled down to within `threshold` pixels of its end, and `topThreshold`\nwhen it's scrolled up to within `threshold` of its start; both are checked at the start and when its content's\nheight changes, e.g. items are added or removed, so a list that doesn't fill its container asks for more. By default\nthe list itself scrolls; with `listenWindowScroll`, the page does, as the layout reports it.",title:`bottomThreshold emits`,fragment:`bottomthreshold-emits`}]},{type:`stacked-example`,content:{name:`Scroll modes`,id:`infinite-list/infinite-list-scroll-modes.component`,files:[`infinite-list/infinite-list-scroll-modes.component.ts`,`infinite-list/infinite-list-scroll-modes.component.html`,`infinite-list/infinite-list-scroll-modes.component.scss`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}},{type:`text`,content:[{source:'`nbInfiniteItems()` keeps the items: it loads the first page, and the next one with `loadMore()`, which does nothing\nwhile a page loads or after the last one, so it can go straight to `bottomThreshold`. The list\'s `loading` shows a\nspinner as its last item while a page loads:\n\n```ts\nreadonly orders = nbInfiniteItems({ load: ({ page, pageSize }) => this.api.orders(page, pageSize) });\n```\n\n```html\n<nb-list nbInfiniteList [threshold]="100" [loading]="orders.loading()" (bottomThreshold)="orders.loadMore()">\n```',title:`nbInfiniteItems keeps`,fragment:`nbinfiniteitems-keeps`}]},{type:`stacked-example`,content:{name:`Loading more`,id:`infinite-list/infinite-list-loading.component`,files:[`infinite-list/infinite-list-loading.component.ts`]}},{type:`text`,content:[{source:'It works around any content that scrolls, e.g. a table\'s rows: an `infinite` table data source shows more rows with\nits own `loadMore()` (see the [table](components/data/table)), and a tree grid\'s `loading` shows a spinner row.\n\nAs content is added or removed above what\'s in view, e.g. earlier items loaded, what\'s in view stays in place, in\nevery browser. `nbInfiniteItems({ startPage })` starts from a later page, e.g. the one the user left, and\n`loadPrevious()` loads the ones before it, with the list\'s `loadingPrevious` showing a spinner as its first item:\n\n```html\n<nb-list nbInfiniteList [threshold]="300"\n  [loading]="posts.loading()" (bottomThreshold)="posts.loadMore()"\n  [loadingPrevious]="posts.loadingPrevious()" (topThreshold)="posts.loadPrevious()">\n```\n\nKeeping the page in the URL lets the user return to it, or share it. `nbListPageTracker` on the list, with the\npage size, tells which page is in view, counting from its `startPage`, from 1: with `nbInfiniteItems`, that\'s\n`[startPage]="posts.firstPage() + 1"`, and the page it tells is the `startPage` to come back to, less one.\n[Open the example on its own](example/infinite-list/infinite-news-list.component) to see the page in the address\nbar follow the scrolling, and a reload return to it.',title:`It works`,fragment:`it-works`}]},{type:`stacked-example`,content:{name:`Infinite list with pager`,id:`infinite-list/infinite-news-list.component`,files:[`infinite-list/infinite-news-list.component.ts`,`infinite-list/infinite-news-list.component.html`,`infinite-list/infinite-news-list.component.scss`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}},{type:`stacked-example`,content:{name:`Infinite list with placeholders at the top`,id:`infinite-list/infinite-list-placeholders.component`,files:[`infinite-list/infinite-list-placeholders.component.ts`,`infinite-list/infinite-list-placeholders.component.html`,`infinite-list/news.service.ts`,`infinite-list/components/news-post.component.ts`,`infinite-list/components/news-post.component.html`,`infinite-list/components/news-post-placeholder.component.ts`,`infinite-list/components/news-post-placeholder.component.html`]}}]},{kind:`class`,name:`NbInfiniteItems`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`atStart`,shortDescription:"Whether the first page loaded is page 0, so `loadPrevious()` has nothing to load.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`done`,shortDescription:"Whether the last page has loaded, a page with fewer than `pageSize` items.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`error`,shortDescription:`What the last load failed with, until the next one succeeds; loading again tries the page again.`,kind:`property`,type:`Signal<unknown>`,isStatic:!1,required:null},{name:`firstPage`,shortDescription:`The first page loaded, from 0.`,kind:`property`,type:`Signal<number>`,isStatic:!1,required:null},{name:`items`,shortDescription:`The items loaded so far, in order.`,kind:`property`,type:`Signal<ReadonlyArray<T>>`,isStatic:!1,required:null},{name:`loading`,shortDescription:`Whether the next page is loading.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`loadingPrevious`,shortDescription:`Whether the page before the first one is loading.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbInfiniteItems`],isStatic:!1,params:[{name:`options`,type:`NbInfiniteItemsOptions<T>`,shortDescription:``,description:``},{name:`destroyRef`,type:`DestroyRef`,shortDescription:``,description:``}]},{name:`append`,isDocsPrivate:!1,shortDescription:`Appends items the app has, e.g. one the user just added; the next page loads as it would have.`,description:``,type:[`void`],isStatic:!1,params:[{name:`items`,type:`T[]`,shortDescription:``,description:``}]},{name:`loadMore`,isDocsPrivate:!1,shortDescription:`Loads the next page and appends it; does nothing while it loads or after the last page.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`loadPrevious`,isDocsPrivate:!1,shortDescription:`Loads the page before the first one and prepends it; does nothing while it loads or from page 0.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`reload`,isDocsPrivate:!1,shortDescription:`Drops the items and loads them again from the page it started from, e.g. after the server's data changed.`,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbinfiniteitems`,overview:[{type:`text`,content:[{source:"## NbInfiniteItems\n\nThe items of an infinite list, a page at a time: `loadMore()` loads the next page and appends it, e.g. as\n`nbInfiniteList` reaches the list's end, and `loadPrevious()` the page before the first one and prepends it, e.g. as\nit reaches the list's start. `loading()` and `loadingPrevious()` say when a page is on its way, e.g. for the list's\n`loading` and `loadingPrevious`. Create it with `nbInfiniteItems()`.",title:`NbInfiniteItems`,fragment:`nbinfiniteitems`}]}]},{kind:`directive`,name:`NbListPageTrackerDirective`,selector:`[nbListPageTracker]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`pageChange`,shortDescription:`Emits the page in view when it changes.`,kind:`output`,type:`number`,isStatic:!1,required:null},{name:`pageSize`,shortDescription:`How many items a page has.`,kind:`input`,type:`number`,isStatic:!1,required:!0,control:{kind:`number`}},{name:`startPage`,shortDescription:`The page the first items are on; 1 by default.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:1}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbListPageTrackerDirective`],isStatic:!1,params:[]}],slag:`nblistpagetrackerdirective`,overview:[{type:`text`,content:[{source:`## NbListPageTrackerDirective

Tells which page of a list's items is in view, given the page size: the page whose items are the most visible,
counting the items that are at least half in view. Items are pages of \`pageSize\` in the order they're in the
list, from \`startPage\`; the list's loading items aren't counted.`,title:`NbListPageTrackerDirective`,fragment:`nblistpagetrackerdirective`}]}]}];var B={"infinite-list/infinite-list-showcase.component.ts":`import { Component, inject, signal } from '@angular/core'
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
`,"infinite-list/infinite-list-showcase.component.html":`<nb-card>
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
`,"infinite-list/news.service.ts":`import { inject, Service } from '@angular/core'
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
`,"infinite-list/components/news-post.component.ts":`import { Component, input } from '@angular/core'
import { NewsPost } from '../news.service'

@Component({
    selector: 'nb-news-post',
    templateUrl: './news-post.component.html'
})
export class NewsPostComponent {
    readonly post = input.required<NewsPost>()
}
`,"infinite-list/components/news-post.component.html":`<article>
    <h2 class="h5">{{ post().title }}</h2>
    <p>{{ post().text }}</p>
    <a [attr.href]="post().link">Read full article</a>
</article>
`,"infinite-list/components/news-post-placeholder.component.ts":`import { Component } from '@angular/core'

@Component({
    selector: 'nb-news-post-placeholder',
    templateUrl: './news-post-placeholder.component.html',
    styleUrls: ['../news-post-placeholder.component.scss'],
    host: { 'aria-label': 'Loading' }
})
export class NewsPostPlaceholderComponent {}
`,"infinite-list/components/news-post-placeholder.component.html":`<div class="title-placeholder"></div>
<div class="text-placeholder"></div>
<div class="link-placeholder"></div>
`,"infinite-list/infinite-list-scroll-modes.component.ts":`import { Component, inject, signal } from '@angular/core'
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
`,"infinite-list/infinite-list-scroll-modes.component.html":`<nb-card class="own-scroll">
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
`,"infinite-list/infinite-list-scroll-modes.component.scss":`// Side by side, or one below the other where they don't fit, e.g. on a phone.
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
`,"infinite-list/infinite-list-loading.component.ts":`import { Component } from '@angular/core'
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
    total: \`$\${(18 + ((index * 37) % 240)).toFixed(2)}\`
}))

/** A server's orders endpoint, here answered in the browser after a moment. */
function fetchOrders({ page, pageSize }: NbInfiniteItemsQuery): Observable<Order[]> {
    return of(ORDERS.slice(page * pageSize, (page + 1) * pageSize)).pipe(delay(800))
}

@Component({
    selector: 'nb-infinite-list-loading',
    template: \`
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
  \`,
    imports: [NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemDescriptionComponent, NbListItemActionsComponent, NbInfiniteListDirective]
})
export class InfiniteListLoadingComponent {
    readonly orders = nbInfiniteItems({ load: fetchOrders, pageSize: 10 })
}
`,"infinite-list/infinite-news-list.component.ts":`import { Component, OnDestroy, inject } from '@angular/core'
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
`,"infinite-list/infinite-news-list.component.html":`<nb-card>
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
`,"infinite-list/infinite-news-list.component.scss":`:host {
    display: block;
    margin: 0 auto;
    max-width: 50rem;
}

.nb-spinner-container {
    flex: 1 0 4rem;
}
`,"infinite-list/infinite-list-placeholders.component.ts":`import { Component, OnDestroy, computed, inject } from '@angular/core'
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
`,"infinite-list/infinite-list-placeholders.component.html":`<nb-card>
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
`};function Z(n,t){if(n&1&&bv(0,`ngd-infinite-list-examples`,3),n&2){let e=SS(),i=e.$implicit,p=e.host;wv(`id`,i)(`host`,p)}}function ee(n,t){if(n&1&&hS(0,Z,1,2,`ngd-infinite-list-examples`,3),n&2){let i=t.$implicit;mS(i.split(`/`)[0]===`infinite-list`?0:-1)}}var P=class n{constructor(){this.frame=H;this.components=$;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-components-global-infinite-list-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(B)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,i){e&1&&(av(0,ee,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,i.frame)(`tab`,i.tab),iC(),wv(`source`,i.components)(`tabs`,i.frame.tabs)(`tab`,i.tab))},dependencies:[Q$1,_e,G,y],encapsulation:2})}};export{P as default};