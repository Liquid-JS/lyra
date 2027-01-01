import{t as O}from"./chunk-DrpgHPUj.js";import{t as S}from"./chunk-BprAO_0p.js";import{t as b}from"./chunk-B49veAYU.js";import{t as h}from"./chunk-DvHKi0xD.js";import"./chunk-DmtFq9hC.js";import{a as _e,n as Be}from"./chunk-DLfvQF5i.js";import"./chunk-CDPCZfIV.js";import"./chunk-DRjGygAz.js";import"./chunk-C2k87BXm.js";import{a as ce,t as K}from"./chunk-CieIT5Ir.js";import"./chunk-rKB0z0C-.js";import"./chunk-SnM-2doJ.js";import"./chunk-ceT4GYYU.js";import"./chunk-D3pr4j7e.js";import"./chunk-qVFqzC2M.js";import"./chunk-DFHKedV5.js";import"./chunk-yAfcVXIQ.js";import"./chunk-CvoDt6E0.js";import"./chunk-SLP0cl6F.js";import{n as kt,t as Q}from"./chunk-CSa9CR4l.js";import"./chunk-e1eaJch0.js";import"./chunk-CYssz88o.js";import"./chunk-Dz93MKQ9.js";import"./chunk-DGDZTngz.js";import"./chunk-Flg4k0hF.js";import"./chunk-BP1HJgwy.js";import"./chunk-BJzmc5Sh.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-K4ZLAPHU.js";import"./chunk-BzO_kSJU.js";import"./chunk-ThoTxCTu.js";import"./chunk-BPC_FyR-.js";import"./chunk-CEFqai3r.js";function U(n,r){n&1&&Ov(0,`nb-app-spinner-card`)}function A(n,r){n&1&&Ov(0,`nb-spinner-colors`)}function j(n,r){n&1&&Ov(0,`nb-spinner-sizes`)}function W(n,r){n&1&&Ov(0,`nb-app-spinner-tabs`)}function $(n,r){if(n&1&&(jd(0),MS(1,U,1,0,`nb-app-spinner-card`)(2,A,1,0,`nb-spinner-colors`)(3,j,1,0,`nb-spinner-sizes`)(4,W,1,0,`nb-app-spinner-tabs`),Ea()),n&2){let e,t=BS();gC(),NS((e=t.id())===`spinner/spinner-card.component`?1:e===`spinner/spinner-colors.component`?2:e===`spinner/spinner-sizes.component`?3:e===`spinner/spinner-tabs.component`?4:-1)}}var d=class n{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-spinner-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,t){e&1&&mv(0,$,5,1,`ng-container`,0),e&2&&Rv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,O,S,b,h],encapsulation:2})}};var T={type:`tabs`,name:`Spinner`,slag:`more_spinner`,description:`## NbSpinnerDirective

Covers its host with a spinner while something loads; the host is \`aria-busy\` meanwhile.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var P=[{kind:`directive`,name:`NbSpinnerDirective`,selector:`[nbSpinner]`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-card size="tiny" nbSpinner>
  <nb-card-body>Your orders show here once they've loaded.</nb-card-body>
</nb-card>`}],description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Spinner Showcase`,id:`spinner/spinner-card.component`,files:[`spinner/spinner-card.component.ts`,`spinner/spinner-card.component.html`]}},{type:`stacked-example`,content:{name:`Spinner Colors`,id:`spinner/spinner-colors.component`,files:[`spinner/spinner-colors.component.ts`,`spinner/spinner-colors.component.html`,`spinner/spinner-colors.component.scss`]}},{type:`stacked-example`,content:{name:`Spinner Sizes`,id:`spinner/spinner-sizes.component`,files:[`spinner/spinner-sizes.component.ts`,`spinner/spinner-sizes.component.html`]}},{type:`stacked-example`,content:{name:`Spinner in tabs`,id:`spinner/spinner-tabs.component`,files:[`spinner/spinner-tabs.component.ts`,`spinner/spinner-tabs.component.html`]}}],props:[{name:`nbSpinner`,shortDescription:`Whether the spinner shows.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`nbSpinnerMessage`,shortDescription:"A message beside the spinner; none by default, unlike `nb-spinner` on its own.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},property:`spinnerMessage`},{name:`nbSpinnerSize`,shortDescription:"`tiny`, `small`, `medium`, `large` or `giant`. Unset, the size of the control it's on, e.g. a button, or the\napp's default.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`spinnerSize`},{name:`nbSpinnerStatus`,shortDescription:"`basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`,property:`spinnerStatus`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbSpinnerDirective`],isStatic:!1,params:[]}],slag:`nbspinnerdirective`,overview:[{type:`text`,content:[{source:`## NbSpinnerDirective

Covers its host with a spinner while something loads; the host is \`aria-busy\` meanwhile.`,title:`NbSpinnerDirective`,fragment:`nbspinnerdirective`}]},{type:`stacked-example`,content:{name:`Spinner Showcase`,id:`spinner/spinner-card.component`,files:[`spinner/spinner-card.component.ts`,`spinner/spinner-card.component.html`]}},{type:`text`,content:[{source:`### When to use a spinner

A spinner says something is happening, but not what's coming or how long it takes, so other indicators usually say
more:
- a button's, a button toggle's, a split button's or an action's own \`loading\`, while the action it started runs;
- a [skeleton](components/more/skeleton) while content whose shape is known loads, e.g. a card's text, a table's
rows or a list's items;
- a [progress bar](components/more/progress-bar) for work that can say how far it is, and an \`indeterminate\` one
along content that refreshes in place, which keeps the content shown.

A spinner suits a short wait for content whose shape isn't known yet, e.g. search results, in the place they'll
show, and lists, tables and tree grids show one as their last row while more loads. Show nothing for a wait under a
second: a spinner that flashes is worse than none.

\`\`\`html
<nb-card [nbSpinner]="loading" nbSpinnerStatus="danger">
  <nb-card-body>Card Content</nb-card-body>
</nb-card>
\`\`\`

### Installation

Import \`NbSpinnerDirective\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbSpinnerDirective],
})
export class PageComponent { }
\`\`\`

### Usage

\`nbSpinnerStatus\` colours it:`,title:`When to use a spinner`,fragment:`when-to-use-a-spinner`}]},{type:`stacked-example`,content:{name:`Spinner Colors`,id:`spinner/spinner-colors.component`,files:[`spinner/spinner-colors.component.ts`,`spinner/spinner-colors.component.html`,`spinner/spinner-colors.component.scss`]}},{type:`text`,content:[{source:"`nbSpinnerSize` sizes it. Unset, a spinner on a button, a button toggle, a split button or an action takes that\ncontrol's size, so it fits it; elsewhere it takes the app's default size (`provideNbComponentDefaults`), as a\nplatform look sets it:",title:`nbSpinnerSize sizes`,fragment:`nbspinnersize-sizes`}]},{type:`stacked-example`,content:{name:`Spinner Sizes`,id:`spinner/spinner-sizes.component`,files:[`spinner/spinner-sizes.component.ts`,`spinner/spinner-sizes.component.html`]}},{type:`text`,content:[{source:`In a tab whose content loads when it's opened:`,title:`In a`,fragment:`in-a`}]},{type:`stacked-example`,content:{name:`Spinner in tabs`,id:`spinner/spinner-tabs.component`,files:[`spinner/spinner-tabs.component.ts`,`spinner/spinner-tabs.component.html`]}}]},{kind:`component`,name:`NbSpinnerComponent`,selector:`nb-spinner`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`spinner-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`spinner-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-button-font-family`},{name:`spinner-text-font-size`,description:``,value:`0.875rem`,parent:`text-button-medium-font-size`},{name:`spinner-text-font-weight`,description:``,value:`700`,parent:`text-button-font-weight`},{name:`spinner-text-line-height`,description:``,value:`1rem`,parent:`text-button-medium-line-height`},{name:`spinner-basic-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-basic-circle-filled-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`spinner-basic-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-primary-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-primary-circle-filled-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`spinner-primary-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-info-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-info-circle-filled-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`spinner-info-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-success-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-success-circle-filled-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`spinner-success-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-warning-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-warning-circle-filled-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`spinner-warning-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-danger-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-danger-circle-filled-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`spinner-danger-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-control-background-color`,description:``,value:`rgba(255, 255, 255, 0.16)`,parent:`color-basic-control-transparent-200`},{name:`spinner-control-circle-filled-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`spinner-control-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-height-tiny`,description:``,value:`1rem`},{name:`spinner-height-small`,description:``,value:`1.25rem`},{name:`spinner-height-medium`,description:``,value:`1.5rem`},{name:`spinner-height-large`,description:``,value:`1.75rem`},{name:`spinner-height-giant`,description:``,value:`2rem`}]}],liveExamples:[],props:[{name:`message`,shortDescription:`The message beside the spinner: "Loading..." when unset, none when empty.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`size`,shortDescription:`The size in use: the input's, the control's it's on, the app's default, or 'medium'.`,kind:`property`,type:`WritableSignal<NbComponentSize>`,isStatic:!1,required:null},{name:`size`,shortDescription:"`tiny`, `small`, `medium`, `large` or `giant`. Unset, the size of the control it's on, e.g. a button, or the\napp's default.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`sizeInput`},{name:`status`,shortDescription:"`basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`}],methods:[],slag:`nbspinnercomponent`,overview:[{type:`text`,content:[{source:'## NbSpinnerComponent\n\nA spinner with a message, "Loading..." by default; a `status` region, so assistive technologies announce it.\n`nbSpinner` places one over an element while it loads.',title:`NbSpinnerComponent`,fragment:`nbspinnercomponent`}]},{type:`text`,content:[{source:"Unset, its `size` fits the button, button toggle, split button or action it's on or in, at that control's size;\nelsewhere it's the app's default (`provideNbComponentDefaults`): `spinner.size`, then the controls' size, as a\nplatform look sets it, or `medium`.",title:`Unset, its`,fragment:`unset-its`}]}]}];var q={"spinner/spinner-card.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbInputDirective,
    NbSpinnerDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-card',
    templateUrl: './spinner-card.component.html',
    styles: \`
    .search {
      display: flex;
      gap: 0.5rem;
    }

    .results {
      min-height: 6rem;
      margin: 1rem 0 0;
      padding: 0;
      list-style: none;
    }

    .results li + li {
      margin-top: 0.5rem;
    }
  \`,
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbSpinnerDirective
    ]
})
export class SpinnerCardComponent {
    readonly searching = signal(false)
    readonly results = signal(this.find(''))

    search(term: string) {
        // The results' number and shape aren't known until they come: a spinner where they'll show.
        this.results.set([])
        this.searching.set(true)
        setTimeout(() => {
            this.results.set(this.find(term))
            this.searching.set(false)
        }, 1500)
    }

    private find(term: string) {
        const name = term || 'Invoice'
        return [\`\${name} 1042, March\`, \`\${name} 1043, April\`, \`\${name} 1051, June\`]
    }
}
`,"spinner/spinner-card.component.html":`<nb-card>
    <nb-card-header>Documents</nb-card-header>
    <nb-card-body>
        <form class="search"
            (submit)="$event.preventDefault(); search(term.value)">
            <input #term
                nbInput
                fullWidth
                type="search"
                placeholder="Search documents"
                aria-label="Search documents" />
            <button nbButton
                type="submit"
                status="primary">Search</button>
        </form>
        <ul class="results"
            aria-label="Results"
            [nbSpinner]="searching()">
            @for (result of results(); track result) {
            <li>{{ result }}</li>
            }
        </ul>
    </nb-card-body>
</nb-card>
`,"spinner/spinner-colors.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSpinnerDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-spinner-colors',
    templateUrl: './spinner-colors.component.html',
    styleUrls: ['./spinner-colors.component.scss'],
    imports: [NbCardComponent, NbSpinnerDirective, NbCardBodyComponent]
})
export class SpinnerColorsComponent {
}
`,"spinner/spinner-colors.component.html":`<nb-card [nbSpinner]="true"
    nbSpinnerStatus="basic">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="warning">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="danger">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="success">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="info">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="control">
    <nb-card-body class="control-status-example">
        Some card content.
    </nb-card-body>
</nb-card>
`,"spinner/spinner-colors.component.scss":`@use "@liquid-js/lyr-core/styles/theming" as *;

.control-status-example {
    color: nb-theme(color-basic-100);
}

// The example's cards, one under another.
:host {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}
`,"spinner/spinner-sizes.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSpinnerDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-spinner-sizes',
    templateUrl: './spinner-sizes.component.html',
    styles: \`
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  \`,
    imports: [NbCardComponent, NbSpinnerDirective, NbCardBodyComponent]
})
export class SpinnerSizesComponent {
}
`,"spinner/spinner-sizes.component.html":`<nb-card [nbSpinner]="true"
    nbSpinnerSize="tiny"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="small"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="medium"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="large"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="giant"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>
`,"spinner/spinner-tabs.component.ts":`import { Component, signal } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbSpinnerDirective, NbTabComponent, NbTabsetComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-tabs',
    templateUrl: './spinner-tabs.component.html',
    styles: \`
    :host nb-tab {
      min-height: 6rem;
      padding: 1.25rem;
    }
  \`,
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent, NbSpinnerDirective]
})
export class SpinnerTabsComponent {
    readonly loading = signal(false)

    // Each tab's content loads when it's opened.
    load() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 1500)
    }
}
`,"spinner/spinner-tabs.component.html":`<nb-card size="small">
    <nb-card-body>
        <nb-tabset fullWidth
            (tabChange)="load()">
            <nb-tab tabTitle="Activity"
                [nbSpinner]="loading()">
                @if (!loading()) {
                <p>Alex Smith shared the budget with the design team on Monday.</p>
                }
            </nb-tab>
            <nb-tab tabTitle="Comments"
                [nbSpinner]="loading()">
                @if (!loading()) {
                <p>Jane Doe: the March figures look right to me.</p>
                }
            </nb-tab>
        </nb-tabset>
    </nb-card-body>
</nb-card>
`};function F(n,r){if(n&1&&Ov(0,`ngd-spinner-examples`,3),n&2){let e=BS(),t=e.$implicit,M=e.host;Rv(`id`,t)(`host`,M)}}function H(n,r){if(n&1&&MS(0,F,1,2,`ngd-spinner-examples`,3),n&2){let t=r.$implicit;NS(t.split(`/`)[0]===`spinner`?0:-1)}}var u=class n{constructor(){this.frame=T;this.components=P;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-components-more-spinner-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(q)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(mv(0,H,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),e&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,d],encapsulation:2})}};export{u as default};