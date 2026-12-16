import{t as c$1}from"./chunk-ELpjxcby.js";import{t as f}from"./chunk-DRTx387L.js";import"./chunk-Bw587ZW4.js";import"./chunk-TxcEOMBx.js";import"./chunk-DrRFYNyY.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-D0ogMWiU.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function q(e,o){e&1&&bv(0,`nb-badge-showcase`)}function H(e,o){e&1&&bv(0,`nb-badge-inline`)}function F(e,o){if(e&1&&(Fd(0),hS(1,q,1,0,`nb-badge-showcase`)(2,H,1,0,`nb-badge-inline`),Ia()),e&2){let n,t=SS();iC(),mS((n=t.id())===`badge/badge-showcase.component`?1:n===`badge/badge-inline.component`?2:-1)}}var c=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-badge-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,F,3,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,c$1,f],encapsulation:2})}};var P={type:`tabs`,name:`Badge`,slag:`more_badge`,description:`## NbBadgeComponent

Badge is a simple labeling component.
It can be used to add additional information to any content or highlight unread items.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var D=[{kind:`component`,name:`NbBadgeComponent`,selector:`nb-badge`,module:`@liquid-js/lyr-core`,playground:[{markup:`<button nbButton>Inbox <nb-badge /></button>`}],projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`badge-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`badge-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-button-font-family`},{name:`badge-dot-mode-padding`,description:``,value:`0.3rem`},{name:`badge-text-font-size`,description:``,value:`0.625rem`,parent:`text-button-tiny-font-size`},{name:`badge-text-font-weight`,description:``,value:`700`,parent:`text-button-font-weight`},{name:`badge-text-line-height`,description:``,value:`0.75rem`,parent:`text-button-tiny-line-height`},{name:`badge-padding`,description:``,value:`0.25rem,0.4rem`},{name:`badge-basic-background-color`,description:``,value:`#f7f9fc`,parent:`background-basic-color-2`},{name:`badge-dot-mode-border-radius`,description:``,value:`0.5rem`},{name:`badge-basic-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`badge-primary-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`badge-primary-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`badge-success-background-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`badge-success-text-color`,description:``,value:`#ffffff`,parent:`text-control-success-color`},{name:`badge-info-background-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`badge-info-text-color`,description:``,value:`#ffffff`,parent:`text-control-info-color`},{name:`badge-warning-background-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`badge-warning-text-color`,description:``,value:`#ffffff`,parent:`text-control-warning-color`},{name:`badge-danger-background-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`badge-danger-text-color`,description:``,value:`#ffffff`,parent:`text-control-danger-color`},{name:`badge-control-background-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`badge-control-text-color`,description:``,value:`#222b45`,parent:`color-basic-800`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`badge/badge-showcase.component`,files:[`badge/badge-showcase.component.ts`,`badge/badge-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Inline`,id:`badge/badge-inline.component`,files:[`badge/badge-inline.component.ts`,`badge/badge-inline.component.html`,`badge/badge-inline.component.scss`]}}],props:[{name:`dotMode`,shortDescription:`Shows the badge as a dot, without text.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`position`,shortDescription:"Badge position, `top end` by default (also for an empty value), the top right corner in a left to right page\nand the top left in a right to left one: a logical corner or side such as `bottom start`, a physical one such as\n`center right`, or `inline` to show it in the flow of text.",kind:`input`,type:`NbBadgePosition | NbBadgeInlinePosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top left`,`top right`,`bottom left`,`bottom right`,`center right`,`center left`,`top start`,`top end`,`bottom start`,`bottom end`,`center start`,`center end`,`inline`]},default:`top end`},{name:`status`,shortDescription:"Badge status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom one.",kind:`input`,type:`NbComponentOrCustomStatus | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`},{name:`text`,isDocsPrivate:!1,shortDescription:"Text to show; hidden in `dotMode`.",kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},default:``,sample:`3`}],methods:[],slag:`nbbadgecomponent`,overview:[{type:`text`,content:[{source:`## NbBadgeComponent

Badge is a simple labeling component.
It can be used to add additional information to any content or highlight unread items.`,title:`NbBadgeComponent`,fragment:`nbbadgecomponent`}]},{type:`text`,content:[{source:'Element is absolute positioned, so parent should be\n[positioned element](https://developer.mozilla.org/en-US/docs/Web/CSS/position).\nIt means parent `position` should be set to anything except `static`, e.g. `relative`,\n`absolute`, `fixed`, or `sticky`.\n\n### Installation\n\nImport `NbBadgeComponent` into your standalone component:\n```ts\n@Component({\n  imports: [NbBadgeComponent],\n})\nexport class PageComponent { }\n```\n\n### Usage\n\nBadge with default position and status(color):\n\n```html\n<nb-badge text="badgeText"></nb-badge>\n```\n\nFor example, badge can be placed into nb-card header:',title:`Element is`,fragment:`element-is`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`badge/badge-showcase.component`,files:[`badge/badge-showcase.component.ts`,`badge/badge-showcase.component.html`]}},{type:`text`,content:[{source:`Badge located on the bottom right with warning status:

\`\`\`html
<nb-badge text="badgeText" status="warning" position="bottom right">
</nb-badge>
\`\`\`

With \`position="inline"\` the badge is part of the text instead, so its parent doesn't need to be positioned.
In dot mode it's centred on the text, e.g. to show a status before a label:

\`\`\`html
<nb-badge dotMode status="success" position="inline" /> Paid
\`\`\``,title:`Badge located`,fragment:`badge-located`}]},{type:`stacked-example`,content:{name:`Inline`,id:`badge/badge-inline.component`,files:[`badge/badge-inline.component.ts`,`badge/badge-inline.component.html`,`badge/badge-inline.component.scss`]}}]}];var I={"badge/badge-showcase.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbBadgeComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-badge-showcase',
    templateUrl: './badge-showcase.component.html',
    imports: [NbCardComponent, NbCardHeaderComponent, NbBadgeComponent, NbCardBodyComponent]
})
export class BadgeShowcaseComponent {
}
`,"badge/badge-showcase.component.html":`<nb-card>
    <nb-card-header style="position: relative;">
        <nb-badge text="new"
            status="success"
            position="top right" />
        <nb-badge text="99+"
            status="danger"
            position="top left" />
    </nb-card-header>
    <nb-card-body>
        Card body.
    </nb-card-body>
</nb-card>
`,"badge/badge-inline.component.ts":`import { Component } from '@angular/core'
import {
    NbBadgeComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbComponentStatus,
    NbListComponent,
    NbListItemComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-badge-inline',
    templateUrl: './badge-inline.component.html',
    styleUrls: ['./badge-inline.component.scss'],
    imports: [NbBadgeComponent, NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent]
})
export class BadgeInlineComponent {
    readonly orders: Array<{ id: number, status: NbComponentStatus, label: string }> = [
        { id: 1042, status: 'info', label: 'Processing' },
        { id: 1041, status: 'warning', label: 'Awaiting payment' },
        { id: 1040, status: 'success', label: 'Paid' },
        { id: 1039, status: 'danger', label: 'Cancelled' }
    ]
}
`,"badge/badge-inline.component.html":`<nb-card>
    <nb-card-header>
        Orders
        <nb-badge text="3 new"
            status="primary"
            position="inline" />
    </nb-card-header>
    <nb-list>
        @for (order of orders; track order.id) {
        <nb-list-item>
            <span class="order">#{{ order.id }}</span>
            <span>
                <nb-badge dotMode
                    [status]="order.status"
                    position="inline" />
                {{ order.label }}
            </span>
        </nb-list-item>
        }
    </nb-list>
</nb-card>
`,"badge/badge-inline.component.scss":`nb-card-header nb-badge {
    margin-inline-start: 0.5rem;
}

nb-list-item {
    justify-content: space-between;
}

.order {
    font-weight: bold;
}
`};function j(e,o){if(e&1&&bv(0,`ngd-badge-examples`,3),e&2){let n=SS(),t=n.$implicit,S=n.host;wv(`id`,t)(`host`,S)}}function L(e,o){if(e&1&&hS(0,j,1,2,`ngd-badge-examples`,3),e&2){let t=o.$implicit;mS(t.split(`/`)[0]===`badge`?0:-1)}}var b=class e{constructor(){this.frame=P;this.components=D;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-more-badge-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(I)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,L,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,c],encapsulation:2})}};export{b as default};