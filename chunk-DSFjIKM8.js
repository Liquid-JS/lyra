import{t as C}from"./chunk-bd2sPjnL.js";import{t as m}from"./chunk-BJok8w-J.js";import{t as b}from"./chunk-Cz7VoWEY.js";import{t as m$1}from"./chunk-DLIo2lkQ.js";import{t as d$1}from"./chunk-CFO2IT06.js";import{a as _e,n as Be}from"./chunk-QJaaUgne.js";import"./chunk-r1raC0UU.js";import"./chunk-CfsDYP1G.js";import{o as re,t as G}from"./chunk-B2iAfbEn.js";import"./chunk-C5kZ43AA.js";import"./chunk-nLjI9ei9.js";import"./chunk-BACtSvo8.js";import"./chunk-C588jLVt.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import"./chunk-VPPYkUKZ.js";import"./chunk-BQN215Ns.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-KN54QSWY.js";import"./chunk-BwDOA3gI.js";import"./chunk-Bn-f-Fho.js";import"./chunk-Cl26Ktk2.js";function U(t,n){t&1&&bv(0,`nb-tooltip-colors`)}function A(t,n){t&1&&bv(0,`nb-tooltip-placements`)}function W(t,n){t&1&&bv(0,`nb-tooltip-showcase`)}function z(t,n){t&1&&bv(0,`nb-tooltip-with-icon`)}function F(t,n){t&1&&bv(0,`nb-tooltip-template`)}function R(t,n){if(t&1&&(Fd(0),hS(1,U,1,0,`nb-tooltip-colors`)(2,A,1,0,`nb-tooltip-placements`)(3,W,1,0,`nb-tooltip-showcase`)(4,z,1,0,`nb-tooltip-with-icon`)(5,F,1,0,`nb-tooltip-template`),Ia()),t&2){let o,e=SS();iC(),mS((o=e.id())===`tooltip/tooltip-colors.component`?1:o===`tooltip/tooltip-placements.component`?2:o===`tooltip/tooltip-showcase.component`?3:o===`tooltip/tooltip-with-icon.component`?4:o===`tooltip/tooltip-template.component`?5:-1)}}var d=class t{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-tooltip-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,e){o&1&&av(0,R,6,1,`ng-container`,0),o&2&&wv(`ngdExampleEnvironment`,e.providers)(`ngdExampleEnvironmentHost`,e.host())},dependencies:[Be,m,b,m$1,d$1,C],encapsulation:2})}};var E={type:`tabs`,name:`Tooltip`,slag:`modals-overlays_tooltip`,description:`## NbTooltipDirective

Shows a short hint, text and/or an icon, beside its host element.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var q=[{kind:`directive`,name:`NbTooltipDirective`,selector:`[nbTooltip]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`tooltip/tooltip-showcase.component`,files:[`tooltip/tooltip-showcase.component.ts`,`tooltip/tooltip-showcase.component.html`]}},{type:`stacked-example`,content:{name:`With Icon`,id:`tooltip/tooltip-with-icon.component`,files:[`tooltip/tooltip-with-icon.component.ts`,`tooltip/tooltip-with-icon.component.html`]}},{type:`stacked-example`,content:{name:`Placements`,id:`tooltip/tooltip-placements.component`,files:[`tooltip/tooltip-placements.component.ts`,`tooltip/tooltip-placements.component.html`]}},{type:`stacked-example`,content:{name:`Template content`,id:`tooltip/tooltip-template.component`,files:[`tooltip/tooltip-template.component.ts`,`tooltip/tooltip-template.component.html`]}},{type:`stacked-example`,content:{name:`Colored Tooltips`,id:`tooltip/tooltip-colors.component`,files:[`tooltip/tooltip-colors.component.ts`,`tooltip/tooltip-colors.component.html`]}}],props:[{name:`nbTooltipAdjustment`,shortDescription:"The order in which other sides are tried when the tooltip doesn't fit the viewport: `clockwise` (default),\n`counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a\ncorner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`.",kind:`input`,type:`NbAdjustment`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`clockwise`,`counterclockwise`,`vertical`,`horizontal`]},default:`clockwise`,property:`adjustment`},{name:`nbTooltip`,shortDescription:`The hint: text, or a template. Without text or an icon the tooltip doesn't show.`,kind:`input`,type:`string | TemplateRef<unknown>`,isStatic:!1,required:null,control:{kind:`text`},property:`content`},{name:`context`,shortDescription:`The context the tooltip renders its icon, status and template with.`,kind:`property`,type:`Signal<{ templateContext?: {} | null | undefined; status?: string | undefined; icon?: string | NbIconConfig | undefined; id: string; }>`,isStatic:!1,required:null},{name:`nbTooltipDisabled`,shortDescription:`Keeps the tooltip closed.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1,property:`disabled`},{name:`nbTooltipIcon`,shortDescription:"An icon before the text: its name, or an `NbIconConfig` with its pack, status or options.",kind:`input`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`},property:`icon`},{name:`nbTooltipShowStateChange`,shortDescription:`Emits when the tooltip opens or closes, after the view initialises.`,kind:`output`,type:`{isShown: boolean}`,isStatic:!1,required:null},{name:`nbTooltipOffset`,shortDescription:`The distance from the host, in pixels; read once, when the directive initialises.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:8,property:`offset`},{name:`nbTooltipPlacement`,shortDescription:"The side of the host the tooltip opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a\ncorner such as `top-start`, above the host and reaching from its end toward its start, or `end-bottom`.",kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]},default:`top`,property:`position`},{name:`nbTooltipStatus`,shortDescription:"Colours the tooltip: `basic`, `primary`, `success`, `info`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},property:`status`},{name:`nbTooltipContext`,shortDescription:"The `$implicit` context of a template in `nbTooltip`.",kind:`input`,type:`unknown`,isStatic:!1,required:null,property:`templateContext`},{name:`nbTooltipClass`,shortDescription:`A class for the overlay pane.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``,property:`tooltipClass`},{name:`nbTooltipTrigger`,shortDescription:"What shows and hides the tooltip: `hint` (default), `hover`, `click`, `focus` or `noop`.",kind:`input`,type:`NbTrigger`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`click`,`hover`,`hint`,`focus`]},default:`hint`,property:`trigger`}],methods:[{name:`hide`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnChanges`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`rebuild`,isDocsPrivate:!1,shortDescription:`Applies settings changed in code; bindings apply on their own.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`show`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`toggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbtooltipdirective`,overview:[{type:`text`,content:[{source:`## NbTooltipDirective

Shows a short hint, text and/or an icon, beside its host element.`,title:`NbTooltipDirective`,fragment:`nbtooltipdirective`}]},{type:`text`,content:[{source:`### Installation

Import \`NbTooltipDirective\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbTooltipDirective],
})
export class PageComponent { }
\`\`\`

### Usage`,title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`tooltip/tooltip-showcase.component`,files:[`tooltip/tooltip-showcase.component.ts`,`tooltip/tooltip-showcase.component.html`]}},{type:`text`,content:[{source:"`nbTooltipIcon` adds an icon before the text, or stands alone:",title:`nbTooltipIcon adds`,fragment:`nbtooltipicon-adds`}]},{type:`stacked-example`,content:{name:`With Icon`,id:`tooltip/tooltip-with-icon.component`,files:[`tooltip/tooltip-with-icon.component.ts`,`tooltip/tooltip-with-icon.component.html`]}},{type:`text`,content:[{source:"`nbTooltipPlacement` places it on a side of the host, as a popover's does:",title:`nbTooltipPlacement places`,fragment:`nbtooltipplacement-places`}]},{type:`stacked-example`,content:{name:`Placements`,id:`tooltip/tooltip-placements.component`,files:[`tooltip/tooltip-placements.component.ts`,`tooltip/tooltip-placements.component.html`]}},{type:`text`,content:[{source:`A template shows richer content, such as a few lines or a keyboard shortcut. \`nbTooltipContext\` is the template's
\`$implicit\` context. Keep it to text and icons: a tooltip can't be reached with the keyboard, so it must not hold
links or buttons (use a popover for those).

\`\`\`html
<button nbButton [nbTooltip]="shortcut" [nbTooltipContext]="'S'">Save</button>
<ng-template #shortcut let-key>Save the draft <kbd>Ctrl+{{ key }}</kbd></ng-template>
\`\`\``,title:`A template`,fragment:`a-template`}]},{type:`stacked-example`,content:{name:`Template content`,id:`tooltip/tooltip-template.component`,files:[`tooltip/tooltip-template.component.ts`,`tooltip/tooltip-template.component.html`]}},{type:`text`,content:[{source:"`nbTooltipStatus` colours it:",title:`nbTooltipStatus colours`,fragment:`nbtooltipstatus-colours`}]},{type:`stacked-example`,content:{name:`Colored Tooltips`,id:`tooltip/tooltip-colors.component`,files:[`tooltip/tooltip-colors.component.ts`,`tooltip/tooltip-colors.component.html`]}},{type:`text`,content:[{source:"While it shows, the tooltip describes its host element (`aria-describedby`), so assistive technologies read it.\n\n`nbTooltipTrigger` sets what shows and hides it:\n\n- `hint` (default) shows it while the mouse is over the host or the keyboard focus is in it, and hides it on\nEscape.\n- `hover` is `hint` for the mouse only, and keeps the tooltip open while the mouse moves into it.\n- `click` shows it on a click on the host and hides it on a click anywhere else, and on Escape.\n- `focus` shows it while the focus is in the host, and hides it on a click outside.\n- `noop` leaves it to `show()`, `hide()` and `toggle()`.",title:`While it`,fragment:`while-it`}]}]},{kind:`component`,name:`NbTooltipComponent`,selector:`nb-tooltip`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`tooltip-background-color`,description:``,value:`#151a30`,parent:`background-alternative-color-3`},{name:`tooltip-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-border-style`,description:``,value:`solid`},{name:`tooltip-border-width`,description:``,value:`0`},{name:`tooltip-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`tooltip-padding`,description:``,value:`0.5rem,1rem`},{name:`tooltip-text-color`,description:``,value:`#ffffff`,parent:`text-alternate-color`},{name:`tooltip-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-caption-font-family`},{name:`tooltip-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`tooltip-text-font-weight`,description:``,value:`400`,parent:`text-caption-font-weight`},{name:`tooltip-text-line-height`,description:``,value:`1rem`,parent:`text-caption-line-height`},{name:`tooltip-icon-height`,description:``,value:`1rem`},{name:`tooltip-icon-width`,description:``,value:`1rem`},{name:`tooltip-max-width`,description:``,value:`16rem`},{name:`tooltip-basic-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`tooltip-basic-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-basic-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`tooltip-primary-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`tooltip-primary-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-primary-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`tooltip-info-background-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`tooltip-info-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-info-text-color`,description:``,value:`#ffffff`,parent:`text-control-info-color`},{name:`tooltip-success-background-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`tooltip-success-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-success-text-color`,description:``,value:`#ffffff`,parent:`text-control-success-color`},{name:`tooltip-warning-background-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`tooltip-warning-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-warning-text-color`,description:``,value:`#ffffff`,parent:`text-control-warning-color`},{name:`tooltip-danger-background-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`tooltip-danger-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-danger-text-color`,description:``,value:`#ffffff`,parent:`text-control-danger-color`},{name:`tooltip-control-background-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`tooltip-control-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-control-text-color`,description:``,value:`#222b45`,parent:`color-basic-800`},{name:`tooltip-shadow`,description:``,value:`0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`,parent:`shadow`}]}],liveExamples:[],props:[{name:`content`,isDocsPrivate:!0,shortDescription:`What the tooltip shows: a text or a template.`,kind:`input`,type:`string | TemplateRef<unknown>`,isStatic:!1,required:null,control:{kind:`text`}},{name:`context`,shortDescription:`The directive's icon, status and template context, and the id its host is described by.`,kind:`input`,type:`{icon: string | NbIconConfig, status: NbComponentOrCustomStatus, templateContext: unknown, id: string}`,isStatic:!1,required:null},{name:`position`,shortDescription:`The side of the host the tooltip is on, which places its arrow.`,kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]},default:`top`}],methods:[{name:`renderContent`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbtooltipcomponent`,overview:[{type:`text`,content:[{source:`## NbTooltipComponent

The bubble \`nbTooltip\` opens, with the directive's text or template and an optional icon.`,title:`NbTooltipComponent`,fragment:`nbtooltipcomponent`}]}]}];var I={"tooltip/tooltip-showcase.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-showcase',
    templateUrl: './tooltip-showcase.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipShowcaseComponent {}
`,"tooltip/tooltip-showcase.component.html":`<nb-card>
    <nb-card-body>
        <button nbTooltip="This is a tooltip"
            nbTooltipStatus="primary"
            nbButton
            status="primary">Show Tooltip</button>
    </nb-card-body>
</nb-card>
`,"tooltip/tooltip-with-icon.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-with-icon',
    templateUrl: './tooltip-with-icon.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipWithIconComponent {}
`,"tooltip/tooltip-with-icon.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbTooltip="This is a tooltip"
            nbTooltipIcon="home-outline"
            nbButton>Show Tooltip</button>

        <button nbTooltip
            nbTooltipIcon="alert-triangle-outline"
            nbTooltipStatus="danger"
            nbButton>Show Tooltip</button>

        <button nbTooltip
            [nbTooltipIcon]="{icon: 'alert-triangle-outline', pack: 'icons'}"
            nbTooltipStatus="danger"
            nbButton>
            Show Tooltip
        </button>
    </nb-card-body>
</nb-card>
`,"tooltip/tooltip-placements.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-placements',
    templateUrl: './tooltip-placements.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipPlacementsComponent {}
`,"tooltip/tooltip-placements.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbButton>Top</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="right"
            nbButton>Right</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="end"
            nbButton>End</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="bottom"
            nbButton>Bottom</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="left"
            nbButton>Left</button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="start"
            nbButton>Start</button>
    </nb-card-body>
</nb-card>
`,"tooltip/tooltip-template.component.ts":`import { Component } from '@angular/core'
import { NbButtonComponent, NbCardBodyComponent, NbCardComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-template',
    templateUrl: './tooltip-template.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipTemplateComponent {
    readonly storage = { used: '3.2 GB', total: '5 GB' }
}
`,"tooltip/tooltip-template.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbButton
            [nbTooltip]="shortcut"
            nbTooltipContext="S">Save</button>

        <button nbButton
            [nbTooltip]="usage"
            [nbTooltipContext]="storage"
            nbTooltipIcon="info-outline">Storage</button>
    </nb-card-body>
</nb-card>

<ng-template #shortcut
    let-key>Save the draft <kbd>Ctrl+{{ key }}</kbd></ng-template>

<ng-template #usage
    let-storage>
    <strong>{{ storage.used }}</strong> of {{ storage.total }} used
</ng-template>
`,"tooltip/tooltip-colors.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-colors',
    templateUrl: './tooltip-colors.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective]
})
export class TooltipColorsComponent {}
`,"tooltip/tooltip-colors.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbButton
            status="basic">
            Default
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="basic"
            nbButton
            status="basic">
            Basic
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="primary"
            nbButton
            status="primary">
            Primary
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="success"
            nbButton
            status="success">
            Success
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="danger"
            nbButton
            status="danger">
            Danger
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="info"
            nbButton
            status="info">
            Info
        </button>
        <button nbTooltip="This is a tooltip"
            nbTooltipPlacement="top"
            nbTooltipStatus="warning"
            nbButton
            status="warning">
            Warning
        </button>
        <div class="control-status-example">
            <button nbTooltip="This is a tooltip"
                nbTooltipPlacement="top"
                nbTooltipStatus="control"
                nbButton
                status="control">
                Control
            </button>
        </div>
    </nb-card-body>
</nb-card>
`};function $(t,n){if(t&1&&bv(0,`ngd-tooltip-examples`,3),t&2){let o=SS(),e=o.$implicit,M=o.host;wv(`id`,e)(`host`,M)}}function H(t,n){if(t&1&&hS(0,$,1,2,`ngd-tooltip-examples`,3),t&2){let e=n.$implicit;mS(e.split(`/`)[0]===`tooltip`?0:-1)}}var u=class t{constructor(){this.frame=E;this.components=q;this.tab=kt()}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-components-modals-overlays-tooltip-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(I)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,e){o&1&&(av(0,H,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),o&2&&(iC(),wv(`frame`,e.frame)(`tab`,e.tab),iC(),wv(`source`,e.components)(`tabs`,e.frame.tabs)(`tab`,e.tab))},dependencies:[Q,_e,G,d],encapsulation:2})}};export{u as default};