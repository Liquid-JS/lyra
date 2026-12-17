import{t as M}from"./chunk-DNNaMlnY.js";import{a as _e,n as Be}from"./chunk-BScmOJ_8.js";import"./chunk-BROAzID0.js";import"./chunk-DVoYd9I5.js";import{a as ce,t as K}from"./chunk-Cupdpcaf.js";import"./chunk-B_z6BQsV.js";import"./chunk-Ci0HcFI-.js";import"./chunk-BisbBm3l.js";import"./chunk-DvD5YIfm.js";import"./chunk-BsyDEE_A.js";import"./chunk-mVOY3t4H.js";import"./chunk-CaenU3de.js";import"./chunk-BauGXuFP.js";import"./chunk-BHrGKhR7.js";import{n as kt,t as Q}from"./chunk-BZ6M6WIN.js";import"./chunk-BGv-c9SK.js";import"./chunk-CqMDnWuA.js";import"./chunk-DUNmIWlr.js";import"./chunk-DsceC0cn.js";import"./chunk-QX0upALk.js";import"./chunk-C6ieDuq7.js";import{Bi as _N,Dr as Fd,Hi as _v,Ii as X_,Mo as uv,Po as vS,Qr as Mv,Va as lC,Vr as IS,Ya as n2,ai as Od,fr as Bs,gi as RS,xr as Ea}from"./main-KEHKS4RA.js";import"./chunk-KBiq7URn.js";import"./chunk-CF8rdFcS.js";import"./chunk-CA2bMgvo.js";function q(e,o){e&1&&Mv(0,`nb-page-indicator-showcase`)}function B(e,o){if(e&1&&(Fd(0),vS(1,q,1,0,`nb-page-indicator-showcase`),Ea()),e&2){let t=RS();lC(),IS(t.id()===`page-indicator/page-indicator-showcase.component`?1:-1)}}var m=class e{constructor(){this.id=n2.required();this.host=n2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=X_({type:e,selectors:[[`ngd-page-indicator-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&uv(0,B,2,1,`ng-container`,0),n&2&&_v(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,M],encapsulation:2})}};var D={type:`tabs`,name:`Page Indicator`,slag:`more_page-indicator`,description:`## NbPageIndicatorComponent

A row of dots for the pages of a pager, such as slides, onboarding screens or the steps of a form, with the current
page's dot drawn long. The app shows the pages; the dots show and change which one:`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var I=[{kind:`component`,name:`NbPageIndicatorComponent`,selector:`nb-page-indicator`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`page-indicator-gap`,description:``,value:`0`},{name:`page-indicator-dot-size`,description:``,value:`0.5rem`},{name:`page-indicator-dot-padding`,description:``,value:`0,0.5rem`},{name:`page-indicator-active-dot-width`,description:``,value:`1.5rem`},{name:`page-indicator-dot-color`,description:``,value:`rgba(143, 155, 179, 0.4)`,parent:`color-basic-transparent-500`},{name:`page-indicator-dot-hover-color`,description:``,value:`rgba(143, 155, 179, 0.48)`,parent:`color-basic-transparent-600`},{name:`page-indicator-basic-active-color`,description:``,value:`#edf1f7`,parent:`color-basic-default`},{name:`page-indicator-primary-active-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`page-indicator-success-active-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`page-indicator-info-active-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`page-indicator-warning-active-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`page-indicator-danger-active-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`page-indicator-control-active-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`page-indicator-outline-width`,description:``,value:`0.375rem`,parent:`outline-width`},{name:`page-indicator-outline-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`outline-color`},{name:`page-indicator-animation-duration`,description:``,value:`0.2s`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`page-indicator/page-indicator-showcase.component`,files:[`page-indicator/page-indicator-showcase.component.ts`,`page-indicator/page-indicator-showcase.component.html`]}}],props:[{name:`aria-label`,shortDescription:`Names the group of dots; "Pages" without it.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`count`,isDocsPrivate:!1,shortDescription:`How many pages there are.`,kind:`input`,type:`string | number`,isStatic:!1,required:null,control:{kind:`number`},default:0,sample:5},{name:`page`,shortDescription:`The current page, from 0.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`pageChange`,shortDescription:"Emits when `page` changes.",kind:`output`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`status`,shortDescription:"The current dot's colour: `basic`, `primary` (default), `success`, `info`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`primary`}],methods:[{name:`onKeydown`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`KeyboardEvent`,shortDescription:``,description:``},{name:`index`,type:`number`,shortDescription:``,description:``}]},{name:`select`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`index`,type:`number`,shortDescription:``,description:``}]}],slag:`nbpageindicatorcomponent`,overview:[{type:`text`,content:[{source:`## NbPageIndicatorComponent

A row of dots for the pages of a pager, such as slides, onboarding screens or the steps of a form, with the current
page's dot drawn long. The app shows the pages; the dots show and change which one:`,title:`NbPageIndicatorComponent`,fragment:`nbpageindicatorcomponent`}]},{type:`text`,content:[{source:'```html\n<nb-page-indicator [count]="slides.length" [(page)]="page" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`page-indicator/page-indicator-showcase.component`,files:[`page-indicator/page-indicator-showcase.component.ts`,`page-indicator/page-indicator-showcase.component.html`]}},{type:`text`,content:[{source:'`page` counts from 0. Each dot is a button, named e.g. "Page 2 of 5", and the current one is `aria-current`; the\ngroup is named "Pages", or by `aria-label`. One dot is in the tab order: arrow keys, Home and End move to another\npage, and the focus with it.',title:`page counts`,fragment:`page-counts`}]}]}];var k={"page-indicator/page-indicator-showcase.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent,
    NbPageIndicatorComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-page-indicator-showcase',
    templateUrl: './page-indicator-showcase.component.html',
    styles: \`
    nb-card {
      max-width: 24rem;
    }

    .slide {
      min-height: 5rem;
    }

    nb-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  \`,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbButtonComponent, NbPageIndicatorComponent]
})
export class PageIndicatorShowcaseComponent {
    readonly slides = [
        { title: 'Welcome', text: 'Set up your workspace in a few steps.' },
        { title: 'Invite your team', text: 'Add the people you work with, by email.' },
        { title: 'Connect your tools', text: 'Bring in your calendar and files.' },
        { title: 'All set', text: 'You can change all of this later in Settings.' }
    ]

    readonly page = signal(0)

    move(by: number) {
        this.page.update((page) => Math.min(this.slides.length - 1, Math.max(0, page + by)))
    }
}
`,"page-indicator/page-indicator-showcase.component.html":`<nb-card>
    @let slide = slides[page()];
    <nb-card-body class="slide"
        aria-live="polite">
        <h3 class="subtitle">{{ slide.title }}</h3>
        <p class="paragraph">{{ slide.text }}</p>
    </nb-card-body>
    <nb-card-footer>
        <button nbButton
            edge="start"
            ghost
            inline
            size="small"
            [disabled]="page() === 0"
            (click)="move(-1)">Back</button>
        <nb-page-indicator [count]="slides.length"
            [(page)]="page" />
        <button nbButton
            edge="end"
            ghost
            inline
            size="small"
            status="primary"
            [disabled]="page() === slides.length - 1"
            (click)="move(1)">Next</button>
    </nb-card-footer>
</nb-card>
`};function F(e,o){if(e&1&&Mv(0,`ngd-page-indicator-examples`,3),e&2){let n=RS(),t=n.$implicit,S=n.host;_v(`id`,t)(`host`,S)}}function A(e,o){if(e&1&&vS(0,F,1,2,`ngd-page-indicator-examples`,3),e&2){let t=o.$implicit;IS(t.split(`/`)[0]===`page-indicator`?0:-1)}}var u=class e{constructor(){this.frame=D;this.components=I;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=X_({type:e,selectors:[[`ngd-components-more-page-indicator-page`]],hostAttrs:[2,`display`,`contents`],features:[_N([ce(k)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(uv(0,A,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Mv(2,`ngd-tabbed-block`,2),Od()),n&2&&(lC(),_v(`frame`,t.frame)(`tab`,t.tab),lC(),_v(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,m],encapsulation:2})}};export{u as default};