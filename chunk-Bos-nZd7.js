import{t as b}from"./chunk-6GBVDVb9.js";import{t as m}from"./chunk-CZq44IiI.js";import{t as d$1}from"./chunk-BbUdLd2e.js";import{t as v}from"./chunk-BGAuQrD1.js";import{t as K}from"./chunk-Wf8mtG24.js";import{t as m$1}from"./chunk-DCJTu3pz.js";import"./chunk-C3RGLo7t.js";import{a as _e,n as Be}from"./chunk-BY7pfAXp.js";import"./chunk-DBgoAeUm.js";import"./chunk-CGF25znS.js";import{a as ce,t as K$1}from"./chunk-Crrl4z6c.js";import"./chunk-CMW-r7Gq.js";import"./chunk-BG7Yues7.js";import"./chunk-gK_E7W90.js";import"./chunk-Kbzpo6q8.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{n as kt,t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import"./chunk-CeYZTHgP.js";import"./chunk-CCl9gNau.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";import"./chunk-BTpqtd04.js";import"./chunk-3EKFpS0w.js";import"./chunk-C1taJ54X.js";import"./chunk-D5CxVmFj.js";function z(t,n){t&1&&Ov(0,`nb-tooltip-colors`)}function O(t,n){t&1&&Ov(0,`nb-tooltip-placements`)}function j(t,n){t&1&&Ov(0,`nb-tooltip-showcase`)}function W(t,n){t&1&&Ov(0,`nb-tooltip-with-icon`)}function L(t,n){t&1&&Ov(0,`nb-tooltip-keys`)}function F(t,n){t&1&&Ov(0,`nb-tooltip-template`)}function R(t,n){if(t&1&&(jd(0),MS(1,z,1,0,`nb-tooltip-colors`)(2,O,1,0,`nb-tooltip-placements`)(3,j,1,0,`nb-tooltip-showcase`)(4,W,1,0,`nb-tooltip-with-icon`)(5,L,1,0,`nb-tooltip-keys`)(6,F,1,0,`nb-tooltip-template`),Ea()),t&2){let o,e=BS();gC(),NS((o=e.id())===`tooltip/tooltip-colors.component`?1:o===`tooltip/tooltip-placements.component`?2:o===`tooltip/tooltip-showcase.component`?3:o===`tooltip/tooltip-with-icon.component`?4:o===`tooltip/tooltip-keys.component`?5:o===`tooltip/tooltip-template.component`?6:-1)}}var d=class t{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-tooltip-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,e){o&1&&mv(0,R,7,1,`ng-container`,0),o&2&&Rv(`ngdExampleEnvironment`,e.providers)(`ngdExampleEnvironmentHost`,e.host())},dependencies:[Be,m$1,b,m,d$1,v,K],encapsulation:2})}};var E={type:`tabs`,name:`Tooltip`,slag:`modals-overlays_tooltip`,description:`## NbTooltipDirective

Shows a short hint, text and/or an icon, beside its host element.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var I=[{kind:`directive`,name:`NbTooltipDirective`,selector:`[nbTooltip]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`tooltip/tooltip-showcase.component`,files:[`tooltip/tooltip-showcase.component.ts`,`tooltip/tooltip-showcase.component.html`]}},{type:`stacked-example`,content:{name:`With Icon`,id:`tooltip/tooltip-with-icon.component`,files:[`tooltip/tooltip-with-icon.component.ts`,`tooltip/tooltip-with-icon.component.html`]}},{type:`stacked-example`,content:{name:`Placements`,id:`tooltip/tooltip-placements.component`,files:[`tooltip/tooltip-placements.component.ts`,`tooltip/tooltip-placements.component.html`]}},{type:`stacked-example`,content:{name:`Keyboard shortcuts`,id:`tooltip/tooltip-keys.component`,files:[`tooltip/tooltip-keys.component.ts`,`tooltip/tooltip-keys.component.html`,`tooltip/tooltip-keys.component.scss`]}},{type:`stacked-example`,content:{name:`Template content`,id:`tooltip/tooltip-template.component`,files:[`tooltip/tooltip-template.component.ts`,`tooltip/tooltip-template.component.html`]}},{type:`stacked-example`,content:{name:`Colored Tooltips`,id:`tooltip/tooltip-colors.component`,files:[`tooltip/tooltip-colors.component.ts`,`tooltip/tooltip-colors.component.html`]}}],props:[{name:`nbTooltipAdjustment`,shortDescription:"The order in which other sides are tried when the tooltip doesn't fit the viewport: `clockwise` (default),\n`counterclockwise`, `vertical`, `horizontal`, or `noop` to keep the placement. `vertical` and `horizontal` move a\ncorner to its mirror image, e.g. `top-start` to `bottom-start` or `top-end`; `vertical` then tries the other edge,\nand from a side's middle its corners first, so it stays above or below the host.",kind:`input`,type:`NbAdjustment`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`clockwise`,`counterclockwise`,`vertical`,`horizontal`]},default:`clockwise`,property:`adjustment`},{name:`nbTooltipArrow`,shortDescription:"Shows the arrow that points at the host (`true` by default), as a popover's `nbPopoverArrow`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0,property:`arrow`},{name:`nbTooltip`,shortDescription:`The hint: text, or a template. Without text or an icon the tooltip doesn't show.`,kind:`input`,type:`string | TemplateRef<unknown>`,isStatic:!1,required:null,control:{kind:`text`},property:`content`},{name:`context`,shortDescription:`The context the tooltip renders its icon, status and template with.`,kind:`property`,type:`Signal<{ keys?: string | undefined; templateContext?: {} | null | undefined; status?: string | undefined; icon?: string | NbIconConfig | undefined; id: string; }>`,isStatic:!1,required:null},{name:`nbTooltipDisabled`,shortDescription:`Keeps the tooltip closed.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1,property:`disabled`},{name:`nbTooltipIcon`,shortDescription:"An icon before the text: its name, or an `NbIconConfig` with its pack, status or options.",kind:`input`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`},property:`icon`},{name:`nbTooltipShowStateChange`,shortDescription:`Emits when the tooltip opens or closes, after the view initialises.`,kind:`output`,type:`{isShown: boolean}`,isStatic:!1,required:null},{name:`nbTooltipOffset`,shortDescription:`The distance from the host, in pixels; read once, when the directive initialises.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:8,property:`offset`},{name:`nbTooltipPlacement`,shortDescription:"The side of the host the tooltip opens on: `top` (default), `bottom`, `left`, `right`, `start` or `end`, or a\ncorner such as `top-start`, above the host and lined up with its start, or `end-bottom`.",kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]},default:`top`,property:`position`},{name:`nbTooltipStatus`,shortDescription:"Colours the tooltip: `basic`, `primary`, `success`, `info`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},property:`status`},{name:`nbTooltipContext`,shortDescription:"The `$implicit` context of a template in `nbTooltip`.",kind:`input`,type:`unknown`,isStatic:!1,required:null,property:`templateContext`},{name:`nbTooltipClass`,shortDescription:`A class for the overlay pane.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``,property:`tooltipClass`},{name:`nbTooltipTrigger`,shortDescription:"What shows and hides the tooltip: `hint` (default), `hover`, `click`, `focus` or `noop`.",kind:`input`,type:`NbTrigger`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`click`,`hover`,`hint`,`focus`,`contextmenu`]},default:`hint`,property:`trigger`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbTooltipDirective`],isStatic:!1,params:[]},{name:`hide`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnChanges`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`rebuild`,isDocsPrivate:!1,shortDescription:`Applies settings changed in code; bindings apply on their own.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`show`,isDocsPrivate:!1,shortDescription:`Opens the tooltip. Called before the view initialises, e.g. from an effect as the page starts, it opens once the
tooltip is built.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`toggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbtooltipdirective`,overview:[{type:`text`,content:[{source:`## NbTooltipDirective

Shows a short hint, text and/or an icon, beside its host element.`,title:`NbTooltipDirective`,fragment:`nbtooltipdirective`}]},{type:`text`,content:[{source:`### Installation

Import \`NbTooltipDirective\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbTooltipDirective],
})
export class PageComponent { }
\`\`\`

### Usage`,title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`tooltip/tooltip-showcase.component`,files:[`tooltip/tooltip-showcase.component.ts`,`tooltip/tooltip-showcase.component.html`]}},{type:`text`,content:[{source:"`nbTooltipIcon` adds an icon before the text, or stands alone:",title:`nbTooltipIcon adds`,fragment:`nbtooltipicon-adds`}]},{type:`stacked-example`,content:{name:`With Icon`,id:`tooltip/tooltip-with-icon.component`,files:[`tooltip/tooltip-with-icon.component.ts`,`tooltip/tooltip-with-icon.component.html`]}},{type:`text`,content:[{source:"`nbTooltipPlacement` places it on a side of the host, as a popover's does:",title:`nbTooltipPlacement places`,fragment:`nbtooltipplacement-places`}]},{type:`stacked-example`,content:{name:`Placements`,id:`tooltip/tooltip-placements.component`,files:[`tooltip/tooltip-placements.component.ts`,`tooltip/tooltip-placements.component.html`]}},{type:`text`,content:[{source:'A text tooltip on an element with a keyboard shortcut (`nbKeys`) ends with its keys in parentheses, as Windows and\nKDE write them, where shortcuts show (`NbComponentDefaults.keys.show`): `Bold (⌘B)` on a Mac, `Bold (Ctrl+B)`\nelsewhere. Assistive tech reads the description without them, as it reads the host\'s `aria-keyshortcuts`.\n`nbTooltipKeys` names the keys of a shortcut bound elsewhere, e.g. by `bindNbKeys`; both come with `NbKeysDirective`:\n\n```html\n<button nbButton ghost size="small" aria-label="Bold" nbTooltip="Bold" nbKeys="Mod+B">\n  <nb-icon icon="bold-outline" />\n</button>\n```',title:`A text`,fragment:`a-text`}]},{type:`stacked-example`,content:{name:`Keyboard shortcuts`,id:`tooltip/tooltip-keys.component`,files:[`tooltip/tooltip-keys.component.ts`,`tooltip/tooltip-keys.component.html`,`tooltip/tooltip-keys.component.scss`]}},{type:`text`,content:[{source:"A template shows richer content, such as a few lines, with a shortcut where it says, e.g. in a `kbd` with\n`nbKeysLabel`. `nbTooltipContext` is the template's `$implicit` context. Keep it to text and icons: a tooltip can't\nbe reached with the keyboard, so it must not hold links or buttons (use a popover for those).\n\n```html\n<button nbButton [nbTooltip]=\"draft\" [nbKeys]=\"{ action: 'save' }\">Save</button>\n<ng-template #draft>Save the draft <kbd [nbKeysLabel]=\"{ action: 'save' }\"></kbd></ng-template>\n```",title:`A template`,fragment:`a-template`}]},{type:`stacked-example`,content:{name:`Template content`,id:`tooltip/tooltip-template.component`,files:[`tooltip/tooltip-template.component.ts`,`tooltip/tooltip-template.component.html`]}},{type:`text`,content:[{source:"`nbTooltipArrow` set to `false` leaves out its arrow, as desktops' tooltips have none; a theme leaves it out of\nevery tooltip with `tooltip-arrow-size: 0`.\n\n`nbTooltipStatus` colours it:",title:`nbTooltipArrow set`,fragment:`nbtooltiparrow-set`}]},{type:`stacked-example`,content:{name:`Colored Tooltips`,id:`tooltip/tooltip-colors.component`,files:[`tooltip/tooltip-colors.component.ts`,`tooltip/tooltip-colors.component.html`]}},{type:`text`,content:[{source:"While it shows, the tooltip describes its host element (`aria-describedby`), so assistive technologies read it.\n\n`nbTooltipTrigger` sets what shows and hides it:\n\n- `hint` (default) shows it while the mouse is over the host or the keyboard focus is in it, and hides it on\nEscape.\n- `hover` is `hint` for the mouse only, and keeps the tooltip open while the mouse moves into it.\n- `click` shows it on a click on the host and hides it on a click anywhere else, and on Escape.\n- `focus` shows it while the focus is in the host, and hides it on a click outside.\n- `noop` leaves it to `show()`, `hide()` and `toggle()`.",title:`While it`,fragment:`while-it`}]}]},{kind:`component`,name:`NbTooltipComponent`,selector:`nb-tooltip`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`tooltip-background-color`,description:``,value:`#151a30`,parent:`background-alternative-color-3`},{name:`tooltip-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-border-style`,description:``,value:`solid`},{name:`tooltip-border-width`,description:``,value:`0`},{name:`tooltip-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`tooltip-padding`,description:``,value:`0.5rem 1rem`},{name:`tooltip-text-color`,description:``,value:`#ffffff`,parent:`text-alternate-color`},{name:`tooltip-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-caption-font-family`},{name:`tooltip-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`tooltip-text-font-weight`,description:``,value:`400`,parent:`text-caption-font-weight`},{name:`tooltip-text-line-height`,description:``,value:`1rem`,parent:`text-caption-line-height`},{name:`tooltip-shortcut-text-color`,description:``,value:`inherit`},{name:`tooltip-shortcut-text-font-size`,description:``,value:`inherit`},{name:`tooltip-shortcut-text-font-weight`,description:``,value:`inherit`},{name:`tooltip-shortcut-text-font-style`,description:``,value:`inherit`},{name:`tooltip-icon-height`,description:``,value:`1rem`},{name:`tooltip-icon-width`,description:``,value:`1rem`},{name:`tooltip-max-width`,description:``,value:`16rem`},{name:`tooltip-arrow-size`,description:``,value:`6px`},{name:`tooltip-basic-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`tooltip-basic-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-basic-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`tooltip-primary-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`tooltip-primary-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-primary-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`tooltip-info-background-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`tooltip-info-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-info-text-color`,description:``,value:`#ffffff`,parent:`text-control-info-color`},{name:`tooltip-success-background-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`tooltip-success-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-success-text-color`,description:``,value:`#ffffff`,parent:`text-control-success-color`},{name:`tooltip-warning-background-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`tooltip-warning-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-warning-text-color`,description:``,value:`#ffffff`,parent:`text-control-warning-color`},{name:`tooltip-danger-background-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`tooltip-danger-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-danger-text-color`,description:``,value:`#ffffff`,parent:`text-control-danger-color`},{name:`tooltip-control-background-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`tooltip-control-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`tooltip-control-text-color`,description:``,value:`#222b45`,parent:`color-basic-800`},{name:`tooltip-shadow`,description:``,value:`0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`,parent:`shadow`},{name:`tooltip-enter-animation-duration`,description:``,value:`100ms`},{name:`tooltip-enter-animation-timing-function`,description:``,value:`linear`},{name:`tooltip-leave-animation-duration`,description:``,value:`100ms`},{name:`tooltip-leave-animation-timing-function`,description:``,value:`linear`},{name:`tooltip-hidden-transform`,description:``,value:`none`}]}],liveExamples:[],props:[{name:`content`,isDocsPrivate:!0,shortDescription:`What the tooltip shows: a text or a template.`,kind:`input`,type:`string | TemplateRef<unknown>`,isStatic:!1,required:null,control:{kind:`text`}},{name:`context`,shortDescription:`The directive's icon, status and template context, its host's shortcut as the platform writes it, and the id its
host is described by.`,kind:`input`,type:`{icon: string | NbIconConfig, status: NbComponentOrCustomStatus, templateContext: unknown, keys: string, id: string}`,isStatic:!1,required:null},{name:`position`,shortDescription:`The side of the host the tooltip is on, which places its arrow.`,kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]},default:`top`}],methods:[{name:`renderContent`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbtooltipcomponent`,overview:[{type:`text`,content:[{source:"## NbTooltipComponent\n\nThe bubble `nbTooltip` opens, with the directive's text or template and an optional icon. A text ends with its host's\nkeyboard shortcut in parentheses, hidden from assistive tech, which reads the host's `aria-keyshortcuts`. The\nshortcut has the text's type and colour, in every status, unless the `tooltip-shortcut-text-*` variables set others.",title:`NbTooltipComponent`,fragment:`nbtooltipcomponent`}]}]}];var q={"tooltip/tooltip-showcase.component.ts":`import { Component } from '@angular/core'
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
`,"tooltip/tooltip-keys.component.ts":`import { Component, signal } from '@angular/core'
import {
    bindNbKeys,
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbKeysDirective,
    NbKeysScopeDirective,
    NbTooltipDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-keys',
    templateUrl: './tooltip-keys.component.html',
    styleUrls: ['./tooltip-examples.scss', './tooltip-keys.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbIconComponent, NbTooltipDirective, NbKeysDirective],
    hostDirectives: [NbKeysScopeDirective]
})
export class TooltipKeysComponent {
    readonly last = signal('Nothing yet')

    constructor() {
        // Bound in code, in the example's scope, so the Undo button names its keys with \`nbTooltipKeys\`.
        bindNbKeys({ action: 'undo' }, () => this.undo())
    }

    undo() {
        this.last.set('Undo')
    }
}
`,"tooltip/tooltip-keys.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <div class="toolbar"
            role="toolbar"
            aria-label="Format">
            <button nbButton
                ghost
                size="small"
                aria-label="Bold"
                nbTooltip="Bold"
                nbKeys="Mod+B"
                (click)="last.set('Bold')">
                <nb-icon icon="bold-outline" />
            </button>
            <button nbButton
                ghost
                size="small"
                aria-label="Italic"
                nbTooltip="Italic"
                nbKeys="Mod+I"
                (click)="last.set('Italic')">
                <nb-icon icon="italic-outline" />
            </button>
            <button nbButton
                ghost
                size="small"
                aria-label="Strikethrough"
                nbTooltip="Strikethrough"
                nbKeys="Mod+Shift+X"
                (click)="last.set('Strikethrough')">
                <nb-icon icon="strikethrough-outline" />
            </button>
            <button nbButton
                ghost
                size="small"
                aria-label="Undo"
                nbTooltip="Undo"
                [nbTooltipKeys]="{ action: 'undo' }"
                (click)="undo()">
                <nb-icon icon="undo-outline" />
            </button>
        </div>
        <p aria-live="polite">Last: {{ last() }}</p>
    </nb-card-body>
</nb-card>
`,"tooltip/tooltip-keys.component.scss":`.toolbar {
    display: flex;
    gap: 0.25rem;
}
`,"tooltip/tooltip-template.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent, NbCardBodyComponent, NbCardComponent, NbKeysDirective, NbKeysLabelDirective, NbKeysScopeDirective,
    NbTooltipDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tooltip-template',
    templateUrl: './tooltip-template.component.html',
    styleUrls: ['./tooltip-examples.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbTooltipDirective, NbKeysDirective, NbKeysLabelDirective,
        NbKeysScopeDirective]
})
export class TooltipTemplateComponent {
    readonly storage = { used: '3.2 GB', total: '5 GB' }
}
`,"tooltip/tooltip-template.component.html":`<nb-card nbKeysScope>
    <nb-card-body class="example-items-rows">
        <button nbButton
            [nbTooltip]="draft"
            [nbKeys]="{ action: 'save' }">Save</button>

        <button nbButton
            [nbTooltip]="usage"
            [nbTooltipContext]="storage"
            nbTooltipIcon="info-outline">Storage</button>
    </nb-card-body>
</nb-card>

<ng-template #draft>Save the draft <kbd [nbKeysLabel]="{ action: 'save' }"></kbd></ng-template>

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
`};function $(t,n){if(t&1&&Ov(0,`ngd-tooltip-examples`,3),t&2){let o=BS(),e=o.$implicit,A=o.host;Rv(`id`,e)(`host`,A)}}function H(t,n){if(t&1&&MS(0,$,1,2,`ngd-tooltip-examples`,3),t&2){let e=n.$implicit;NS(e.split(`/`)[0]===`tooltip`?0:-1)}}var u=class t{constructor(){this.frame=E;this.components=I;this.tab=kt()}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-components-modals-overlays-tooltip-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(q)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,e){o&1&&(mv(0,H,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),o&2&&(gC(),Rv(`frame`,e.frame)(`tab`,e.tab),gC(),Rv(`source`,e.components)(`tabs`,e.frame.tabs)(`tab`,e.tab))},dependencies:[Q,_e,K$1,d],encapsulation:2})}};export{u as default};