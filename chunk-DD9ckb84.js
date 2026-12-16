import{t as b}from"./chunk-CBbqRbfR.js";import{t as u$1}from"./chunk-UdhxMrY-.js";import{t as S}from"./chunk-CwzMpBeN.js";import{t as u$2}from"./chunk-BaCDg_Ff.js";import{t as S$1}from"./chunk-KMXopgUa.js";import"./chunk-RuyAEy9d.js";import"./chunk-DrRFYNyY.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-D0ogMWiU.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function j(n,r){n&1&&bv(0,`nb-app-spinner-button`)}function O(n,r){n&1&&bv(0,`nb-app-spinner-card`)}function U(n,r){n&1&&bv(0,`nb-spinner-colors`)}function F(n,r){n&1&&bv(0,`nb-spinner-sizes`)}function H(n,r){n&1&&bv(0,`nb-app-spinner-tabs`)}function I(n,r){if(n&1&&(Fd(0),hS(1,j,1,0,`nb-app-spinner-button`)(2,O,1,0,`nb-app-spinner-card`)(3,U,1,0,`nb-spinner-colors`)(4,F,1,0,`nb-spinner-sizes`)(5,H,1,0,`nb-app-spinner-tabs`),Ia()),n&2){let e,t=SS();iC(),mS((e=t.id())===`spinner/spinner-button.component`?1:e===`spinner/spinner-card.component`?2:e===`spinner/spinner-colors.component`?3:e===`spinner/spinner-sizes.component`?4:e===`spinner/spinner-tabs.component`?5:-1)}}var d=class n{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-spinner-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,t){e&1&&av(0,I,6,1,`ng-container`,0),e&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,S,u$2,S$1,b,u$1],encapsulation:2})}};var B={type:`tabs`,name:`Spinner`,slag:`more_spinner`,description:`## NbSpinnerDirective

Covers its host with a spinner while something loads; the host is \`aria-busy\` meanwhile.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var P=[{kind:`directive`,name:`NbSpinnerDirective`,selector:`[nbSpinner]`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-card size="tiny" nbSpinner>
  <nb-card-body>Your orders show here once they've loaded.</nb-card-body>
</nb-card>`}],description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Spinner Showcase`,id:`spinner/spinner-card.component`,files:[`spinner/spinner-card.component.ts`,`spinner/spinner-card.component.html`]}},{type:`stacked-example`,content:{name:`Spinner Colors`,id:`spinner/spinner-colors.component`,files:[`spinner/spinner-colors.component.ts`,`spinner/spinner-colors.component.html`,`spinner/spinner-colors.component.scss`]}},{type:`stacked-example`,content:{name:`Spinner Sizes`,id:`spinner/spinner-sizes.component`,files:[`spinner/spinner-sizes.component.ts`,`spinner/spinner-sizes.component.html`]}},{type:`stacked-example`,content:{name:`Buttons with spinner`,id:`spinner/spinner-button.component`,files:[`spinner/spinner-button.component.ts`,`spinner/spinner-button.component.html`]}},{type:`stacked-example`,content:{name:`Spinner in tabs`,id:`spinner/spinner-tabs.component`,files:[`spinner/spinner-tabs.component.ts`,`spinner/spinner-tabs.component.html`]}}],props:[{name:`nbSpinner`,shortDescription:`Whether the spinner shows.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`nbSpinnerMessage`,shortDescription:"A message beside the spinner; none by default, unlike `nb-spinner` on its own.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},property:`spinnerMessage`},{name:`nbSpinnerSize`,shortDescription:"`tiny`, `small`, `medium` (default), `large` or `giant`.",kind:`input`,type:`NbComponentSize`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},default:`medium`,property:`spinnerSize`},{name:`nbSpinnerStatus`,shortDescription:"`basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`,property:`spinnerStatus`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbSpinnerDirective`],isStatic:!1,params:[]}],slag:`nbspinnerdirective`,overview:[{type:`text`,content:[{source:`## NbSpinnerDirective

Covers its host with a spinner while something loads; the host is \`aria-busy\` meanwhile.`,title:`NbSpinnerDirective`,fragment:`nbspinnerdirective`}]},{type:`stacked-example`,content:{name:`Spinner Showcase`,id:`spinner/spinner-card.component`,files:[`spinner/spinner-card.component.ts`,`spinner/spinner-card.component.html`]}},{type:`text`,content:[{source:`\`\`\`html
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

\`nbSpinnerStatus\` colours it:`,title:`html Card`,fragment:`html-card`}]},{type:`stacked-example`,content:{name:`Spinner Colors`,id:`spinner/spinner-colors.component`,files:[`spinner/spinner-colors.component.ts`,`spinner/spinner-colors.component.html`,`spinner/spinner-colors.component.scss`]}},{type:`text`,content:[{source:"`nbSpinnerSize` sizes it:",title:`nbSpinnerSize sizes`,fragment:`nbspinnersize-sizes`}]},{type:`stacked-example`,content:{name:`Spinner Sizes`,id:`spinner/spinner-sizes.component`,files:[`spinner/spinner-sizes.component.ts`,`spinner/spinner-sizes.component.html`]}},{type:`text`,content:[{source:`On a button:`,title:`On a`,fragment:`on-a`}]},{type:`stacked-example`,content:{name:`Buttons with spinner`,id:`spinner/spinner-button.component`,files:[`spinner/spinner-button.component.ts`,`spinner/spinner-button.component.html`]}},{type:`text`,content:[{source:`Or in tabs:`,title:`Or in`,fragment:`or-in`}]},{type:`stacked-example`,content:{name:`Spinner in tabs`,id:`spinner/spinner-tabs.component`,files:[`spinner/spinner-tabs.component.ts`,`spinner/spinner-tabs.component.html`]}}]},{kind:`component`,name:`NbSpinnerComponent`,selector:`nb-spinner`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`spinner-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`spinner-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-button-font-family`},{name:`spinner-text-font-size`,description:``,value:`0.875rem`,parent:`text-button-medium-font-size`},{name:`spinner-text-font-weight`,description:``,value:`700`,parent:`text-button-font-weight`},{name:`spinner-text-line-height`,description:``,value:`1rem`,parent:`text-button-medium-line-height`},{name:`spinner-basic-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-basic-circle-filled-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`spinner-basic-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-primary-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-primary-circle-filled-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`spinner-primary-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-info-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-info-circle-filled-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`spinner-info-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-success-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-success-circle-filled-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`spinner-success-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-warning-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-warning-circle-filled-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`spinner-warning-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-danger-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-200`},{name:`spinner-danger-circle-filled-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`spinner-danger-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-control-background-color`,description:``,value:`rgba(255, 255, 255, 0.16)`,parent:`color-basic-control-transparent-200`},{name:`spinner-control-circle-filled-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`spinner-control-circle-empty-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`spinner-height-tiny`,description:``,value:`1rem`},{name:`spinner-height-small`,description:``,value:`1.25rem`},{name:`spinner-height-medium`,description:``,value:`1.5rem`},{name:`spinner-height-large`,description:``,value:`1.75rem`},{name:`spinner-height-giant`,description:``,value:`2rem`}]}],liveExamples:[],props:[{name:`message`,shortDescription:`The message beside the spinner: "Loading..." when unset, none when empty.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`size`,shortDescription:"`tiny`, `small`, `medium` (default), `large` or `giant`.",kind:`input`,type:`NbComponentSize`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},default:`medium`},{name:`status`,shortDescription:"`basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`}],methods:[],slag:`nbspinnercomponent`,overview:[{type:`text`,content:[{source:'## NbSpinnerComponent\n\nA spinner with a message, "Loading..." by default; a `status` region, so assistive technologies announce it.\n`nbSpinner` places one over an element while it loads.',title:`NbSpinnerComponent`,fragment:`nbspinnercomponent`}]}]}];var q={"spinner/spinner-card.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbSpinnerDirective,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-card',
    templateUrl: './spinner-card.component.html',
    imports: [
        NbCardComponent,
        NbSpinnerDirective,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent
    ]
})
export class SpinnerCardComponent {
    readonly loading = signal(false)

    toggleLoadingAnimation() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 3000)
    }
}
`,"spinner/spinner-card.component.html":`<nb-card accent="danger"
    [nbSpinner]="loading()"
    nbSpinnerStatus="danger"
    nbSpinnerSize="large"
    nbSpinnerMessage="">
    <nb-card-header>Spinners</nb-card-header>
    <nb-card-body>
        <p>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases. Originally, nebula was a
            name for any diffuse astronomical object.
        </p>
        <button nbButton
            status="info"
            size="small"
            (click)="toggleLoadingAnimation()">Reload</button>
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
`,"spinner/spinner-button.component.ts":`import { Component, signal } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbSpinnerDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-button',
    templateUrl: './spinner-button.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbSpinnerDirective]
})
export class SpinnerButtonComponent {
    readonly loading = signal(false)

    toggleLoadingAnimation() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 3000)
    }
}
`,"spinner/spinner-button.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <button [nbSpinner]="loading()"
            nbSpinnerStatus="success"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>

        <button [nbSpinner]="loading()"
            nbSpinnerStatus="warning"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>

        <button [nbSpinner]="loading()"
            nbSpinnerStatus="danger"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>

        <button [nbSpinner]="loading()"
            nbSpinnerStatus="info"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>
    </nb-card-body>
</nb-card>
`,"spinner/spinner-tabs.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbTabsetComponent,
    NbTabComponent,
    NbSpinnerDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-tabs',
    templateUrl: './spinner-tabs.component.html',
    styles: [
        \`
      :host nb-tab {
        padding: 1.25rem;
      }
    \`
    ],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbSpinnerDirective
    ]
})
export class SpinnerTabsComponent {
    readonly loading = signal(false)

    toggleLoadingAnimation() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 20000)
    }
}
`,"spinner/spinner-tabs.component.html":`<nb-card size="small">
    <nb-card-body>
        <nb-tabset fullWidth
            (tabChange)="toggleLoadingAnimation()">
            <nb-tab tabTitle="Tab 1"
                [nbSpinner]="loading()"
                nbSpinnerStatus="success"
                nbSpinnerSize="giant">
                <p>
                    A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases. Originally, nebula
                    was a name for any diffuse astronomical object.
                </p>
            </nb-tab>

            <nb-tab tabTitle="Tab 2"
                [nbSpinner]="loading()"
                nbSpinnerStatus="info"
                nbSpinnerSize="giant">
                <p>
                    Lyra's primary goal is to assemble together and connect the most awesome features and libraries
                    creating an efficient ecosystem to speed up and simplify the development.
                </p>
            </nb-tab>
        </nb-tabset>
    </nb-card-body>
</nb-card>
`};function R(n,r){if(n&1&&bv(0,`ngd-spinner-examples`,3),n&2){let e=SS(),t=e.$implicit,A=e.host;wv(`id`,t)(`host`,A)}}function W(n,r){if(n&1&&hS(0,R,1,2,`ngd-spinner-examples`,3),n&2){let t=r.$implicit;mS(t.split(`/`)[0]===`spinner`?0:-1)}}var u=class n{constructor(){this.frame=B;this.components=P;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-components-more-spinner-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(q)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(av(0,W,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,d],encapsulation:2})}};export{u as default};