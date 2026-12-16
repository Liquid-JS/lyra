import{t as E}from"./chunk-CgOSOhWY.js";import{t as n}from"./chunk-BgWRL-Px.js";import{t as N}from"./chunk-DK2uFMp2.js";import{t as h}from"./chunk-BOtWFVte.js";import{t as F}from"./chunk-lzZ4F7Iq.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G$1}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import"./chunk-Ck2cnHRM.js";import"./chunk-6qpDYdIK.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import"./chunk-BDTIWSkK.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function q(e,a){e&1&&bv(0,`nb-search-event`)}function O(e,a){e&1&&bv(0,`nb-search-showcase`)}function B(e,a){e&1&&bv(0,`nb-search-with-input-event`)}function z(e,a){if(e&1&&(Fd(0),hS(1,q,1,0,`nb-search-event`)(2,O,1,0,`nb-search-showcase`)(3,B,1,0,`nb-search-with-input-event`),Ia()),e&2){let t,n=SS();iC(),mS((t=n.id())===`search/search-event.component`?1:t===`search/search-showcase.component`?2:t===`search/search-with-input-event.component`?3:-1)}}var l=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[...F(),...n[0].providers??[]]}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-search-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,n){t&1&&av(0,z,4,1,`ng-container`,0),t&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,N,h,E],encapsulation:2})}};var I={type:`tabs`,name:`Global Search`,slag:`more_global-search`,description:`## NbSearchComponent

A search button that opens a search field over the whole page, with an animation of the chosen \`type\`.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var L=[{kind:`component`,name:`NbSearchComponent`,selector:`nb-search`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`search-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`search-divider-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`search-divider-style`,description:``,value:`solid`,parent:`divider-style`},{name:`search-divider-width`,description:``,value:`1px`,parent:`divider-width`},{name:`search-extra-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`search-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`search-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-heading-1-font-family`},{name:`search-text-font-size`,description:``,value:`2.25rem`,parent:`text-heading-1-font-size`},{name:`search-text-font-weight`,description:``,value:`700`,parent:`text-heading-1-font-weight`},{name:`search-text-line-height`,description:``,value:`3rem`,parent:`text-heading-1-line-height`},{name:`search-placeholder-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`search-info-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`search-info-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-subtitle-font-family`},{name:`search-info-text-font-size`,description:``,value:`0.9375rem`,parent:`text-subtitle-font-size`},{name:`search-info-text-font-weight`,description:``,value:`600`,parent:`text-subtitle-font-weight`},{name:`search-info-text-line-height`,description:``,value:`1.5rem`,parent:`text-subtitle-line-height`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`search/search-showcase.component`,files:[`search/search-showcase.component.ts`,`search/search-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Search Event`,id:`search/search-event.component`,files:[`search/search-event.component.ts`,`search/search-event.component.html`]}},{type:`stacked-example`,content:{name:`Search Input Event`,id:`search/search-with-input-event.component`,files:[`search/search-with-input-event.component.ts`,`search/search-with-input-event.component.html`]}}],props:[{name:`button`,shortDescription:"Its own button, which opens it; without one, something else opens it, with `NbSearchService.activateSearch()`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`hint`,shortDescription:`A hint under the field; "Hit enter to search" by default, from the app's texts.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`placeholder`,shortDescription:`The field's placeholder; "Search..." by default, from the app's texts.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`tag`,shortDescription:"Tells the searches apart in `NbSearchService` when a page has several: the service's events carry it, and a\ncall with a tag reaches only the search with that tag, or the searches without one.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`type`,isDocsPrivate:!1,shortDescription:`The animation the field opens with; without one, the field shows without an animation.`,kind:`input`,type:`NbSearchType`,isStatic:!1,required:null,control:{kind:`select`,options:[`modal-zoomin`,`rotate-layout`,`modal-move`,`curtain`,`column-curtain`,`modal-drop`,`modal-half`]},sample:`rotate-layout`}],methods:[{name:`emitActivate`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`emitDeactivate`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`emitInput`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`term`,type:`string`,shortDescription:``,description:``}]},{name:`hideSearch`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`openSearch`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`search`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`term`,type:`string`,shortDescription:``,description:``}]}],slag:`nbsearchcomponent`,overview:[{type:`text`,content:[{source:`## NbSearchComponent

A search button that opens a search field over the whole page, with an animation of the chosen \`type\`.`,title:`NbSearchComponent`,fragment:`nbsearchcomponent`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`search/search-showcase.component`,files:[`search/search-showcase.component.ts`,`search/search-showcase.component.html`]}},{type:`text`,content:[{source:'```html\n<nb-search type="rotate-layout" />\n```\n### Installation\n\nImport `NbSearchComponent` into your standalone component:\n```ts\n@Component({\n  imports: [NbSearchComponent],\n})\nexport class PageComponent { }\n```\n\n### Usage\n\nThe animations are `modal-zoomin`, `rotate-layout`, `modal-move`, `curtain`, `column-curtain`, `modal-drop` and\n`modal-half`. The field takes the focus while it\'s open; Escape or the close button closes it, and so does a\nnavigation. Enter submits the term through `NbSearchService`, which also opens and closes the search:',title:`html Installation`,fragment:`html-installation`}]},{type:`stacked-example`,content:{name:`Search Event`,id:`search/search-event.component`,files:[`search/search-event.component.ts`,`search/search-event.component.html`]}},{type:`text`,content:[{source:"`onSearchInput()` emits as the user types, e.g. to suggest results before they submit:",title:`onSearchInput emits`,fragment:`onsearchinput-emits`}]},{type:`stacked-example`,content:{name:`Search Input Event`,id:`search/search-with-input-event.component`,files:[`search/search-with-input-event.component.ts`,`search/search-with-input-event.component.html`]}},{type:`text`,content:[{source:'A search opened from elsewhere, e.g. an action in `nb-actions` that folds into its menu on a phone, draws no button of\nits own, `[button]="false"`, and opens with `NbSearchService.activateSearch(undefined, tag)`; closing it returns the\nfocus to what opened it.',title:`A search`,fragment:`a-search`}]}]},{kind:`service`,name:`NbSearchService`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`activateSearch`,isDocsPrivate:!1,shortDescription:"Opens the search; the search button calls it too. `searchType` is passed on with the event.",description:``,type:[`void`],isStatic:!1,params:[{name:`searchType`,type:`string`,shortDescription:``,description:``},{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`deactivateSearch`,isDocsPrivate:!1,shortDescription:"Closes the search; the close button calls it too. `searchType` is passed on with the event.",description:``,type:[`void`],isStatic:!1,params:[{name:`searchType`,type:`string`,shortDescription:``,description:``},{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`onSearchActivate`,isDocsPrivate:!1,shortDescription:"The searches opened: by the button, or `activateSearch`.",description:``,type:[`Observable<{searchType: string, tag: string}>`],isStatic:!1,params:[]},{name:`onSearchDeactivate`,isDocsPrivate:!1,shortDescription:"The searches closed by the user: Escape or the close button, or `deactivateSearch`.",description:``,type:[`Observable<{searchType: string, tag: string}>`],isStatic:!1,params:[]},{name:`onSearchInput`,isDocsPrivate:!1,shortDescription:`The term as the user types it, e.g. to suggest results before they submit.`,description:``,type:[`Observable<{term: string, tag: string}>`],isStatic:!1,params:[]},{name:`onSearchSubmit`,isDocsPrivate:!1,shortDescription:"The terms submitted with Enter, or `submitSearch`; the search closes on each.",description:``,type:[`Observable<{term: string, tag: string}>`],isStatic:!1,params:[]},{name:`searchInput`,isDocsPrivate:!1,shortDescription:`Reports the term as it's typed, as the field does.`,description:``,type:[`void`],isStatic:!1,params:[{name:`term`,type:`string`,shortDescription:``,description:``},{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`submitSearch`,isDocsPrivate:!1,shortDescription:`Submits a term, as Enter in the field does.`,description:``,type:[`void`],isStatic:!1,params:[{name:`term`,type:`string`,shortDescription:``,description:``},{name:`tag`,type:`string`,shortDescription:``,description:``}]}],slag:`nbsearchservice`,overview:[{type:`text`,content:[{source:`## NbSearchService

Connects the app to the page's \`nb-search\`: opens and closes it, and passes on what the user types and submits.`,title:`NbSearchService`,fragment:`nbsearchservice`}]},{type:`text`,content:[{source:"A `tag` tells the searches apart when a page has several: a call with a tag reaches the search with that tag, or\nthe searches without one, and the events carry the tag of the search they come from.",title:`A tag`,fragment:`a-tag`}]}]}];var H={"search/search-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbSearchComponent,
    NbSidebarComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-search-showcase',
    templateUrl: './search-showcase.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbSearchComponent,
        NbSidebarComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent
    ]
})
export class SearchShowcaseComponent {}
`,"search/search-showcase.component.html":`<nb-layout>
    <nb-layout-header fixed>
        <nb-search type="rotate-layout" />
    </nb-layout-header>
    <nb-sidebar responsive
        [compactedBreakpoints]="[]">Sidebar</nb-sidebar>

    <nb-layout-column class="colored-column-basic">
        <nb-card accent="info">
            <nb-card-header>Interstellar Cloud</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
                Originally, nebula was a name for any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-layout-column>
</nb-layout>
`,"search/search-event.component.ts":`import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import {
    NbSearchService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbSearchComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'
import { map } from 'rxjs/operators'

@Component({
    selector: 'nb-search-event',
    templateUrl: './search-event.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbSearchComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent
    ]
})
export class SearchEventComponent {
    private readonly searchService = inject(NbSearchService)

    readonly value = toSignal(
        this.searchService.onSearchSubmit().pipe(map((data: any) => data.term)),
        { initialValue: '' }
    )
}
`,"search/search-event.component.html":`<nb-layout>
    <nb-layout-header fixed>
        <nb-search type="rotate-layout" />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <nb-card accent="info">
            <nb-card-header>You searched for:</nb-card-header>
            <nb-card-body>
                <h3>{{ value() || '-' }}</h3>
            </nb-card-body>
        </nb-card>
    </nb-layout-column>
</nb-layout>
`,"search/search-with-input-event.component.ts":`import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import {
    NbSearchService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbSearchComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators'

@Component({
    selector: 'nb-search-with-input-event',
    templateUrl: './search-with-input-event.component.html',
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbSearchComponent,
        NbLayoutColumnComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent
    ]
})
export class SearchWithInputEventComponent {
    private readonly searchService = inject(NbSearchService)

    readonly value = toSignal(
        this.searchService.onSearchInput().pipe(
            debounceTime(300),
            distinctUntilChanged(),
            map((data: { term: string, tag?: string }) => data.term)
        )
    )
}
`,"search/search-with-input-event.component.html":`<nb-layout>
    <nb-layout-header fixed>
        <nb-search type="rotate-layout"
            tag="search-input-event" />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <nb-card accent="info">
            <nb-card-header>You searched for:</nb-card-header>
            <nb-card-body>
                <h3>{{ value() || '-' }}</h3>
            </nb-card-body>
        </nb-card>
    </nb-layout-column>
</nb-layout>
`};function U(e,a){if(e&1&&bv(0,`ngd-search-examples`,3),e&2){let t=SS(),n=t.$implicit,j=t.host;wv(`id`,n)(`host`,j)}}function G(e,a){if(e&1&&hS(0,U,1,2,`ngd-search-examples`,3),e&2){let n=a.$implicit;mS(n.split(`/`)[0]===`search`?0:-1)}}var u=class e{constructor(){this.frame=I;this.components=L;this.tab=kt()}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-more-global-search-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(H)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,n){t&1&&(av(0,G,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),t&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G$1,l],encapsulation:2})}};export{u as default};