import{t as B$1}from"./chunk-3YjUgrat.js";import{t as P$1}from"./chunk-B-YJdQ9P.js";import{a as _e,n as Be}from"./chunk-CDExF0cC.js";import"./chunk-xQgxO-l0.js";import"./chunk-9bwTEcSg.js";import{a as ce,t as K}from"./chunk-84zGygIn.js";import"./chunk-C0SwXe-z.js";import"./chunk-DrwvaCVj.js";import"./chunk-xWGDQ8ju.js";import"./chunk-uSSiN2Hv.js";import"./chunk-BhV1-_Vg.js";import"./chunk-qq4GVNlo.js";import"./chunk-CS8T_rWr.js";import"./chunk-Bh1un81U.js";import"./chunk-CR_J-9iN.js";import{n as kt,t as Q}from"./chunk-D2hNpKy8.js";import"./chunk-CVz15u4m.js";import"./chunk-Cewns_o6.js";import"./chunk-ccgdNqCx.js";import"./chunk-C-asW9HW.js";import"./chunk-Cx1gdCLx.js";import"./chunk-WZHKWSgW.js";import"./chunk-C0xgKFug.js";import"./chunk-CDr-T3_p.js";import"./chunk-DXxMa4FA.js";import"./chunk-CXshmvFv.js";import{Bi as _N,Dr as Fd,Hi as _v,Ii as X_,Mo as uv,Po as vS,Qr as Mv,Va as lC,Vr as IS,Ya as n2,ai as Od,fr as Bs,gi as RS,xr as Ea}from"./main-UIM7G65U.js";import"./chunk-CEsHHkF5.js";import"./chunk-Dam8M15N.js";import"./chunk-Dxa4TnMh.js";import"./chunk-sgBE09El.js";function B(e,t){e&1&&Mv(0,`nb-overlay-showcase`)}function F(e,t){e&1&&Mv(0,`nb-overlay-host`)}function A(e,t){if(e&1&&(Fd(0),vS(1,B,1,0,`nb-overlay-showcase`)(2,F,1,0,`nb-overlay-host`),Ea()),e&2){let n,o=RS();lC(),IS((n=o.id())===`overlay/overlay-showcase.component`?1:n===`overlay/overlay-host.component`?2:-1)}}var c=class e{constructor(){this.id=n2.required();this.host=n2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=X_({type:e,selectors:[[`ngd-overlay-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,o){n&1&&uv(0,A,3,1,`ng-container`,0),n&2&&_v(`ngdExampleEnvironment`,o.providers)(`ngdExampleEnvironmentHost`,o.host())},dependencies:[Be,B$1,P$1],encapsulation:2})}};var H={type:`tabs`,name:`Overlay Host`,slag:`modals-overlays_overlay-host`,description:`## NbOverlayHostDirective

Shows the overlays of the components inside it, such as select options, autocompletes, datepickers, popovers and
tooltips, in its own element instead of the layout or the document body.`,tabs:{overview:!0,api:!1,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var P=[{kind:`directive`,name:`NbOverlayHostDirective`,selector:`[nbOverlayHost]`,module:`@liquid-js/lyr-core`,playground:`none`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Select in a modal dialog element`,id:`overlay/overlay-host.component`,files:[`overlay/overlay-host.component.ts`,`overlay/overlay-host.component.html`,`overlay/overlay-host.component.scss`]}}],props:[],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbOverlayHostDirective`],isStatic:!1,params:[]}],slag:`nboverlayhostdirective`,overview:[{type:`text`,content:[{source:`## NbOverlayHostDirective

Shows the overlays of the components inside it, such as select options, autocompletes, datepickers, popovers and
tooltips, in its own element instead of the layout or the document body.`,title:`NbOverlayHostDirective`,fragment:`nboverlayhostdirective`}]},{type:`text`,content:[{source:"Overlays can't show over an element in the browser's top layer, such as a modal `<dialog>` or an element in\nfullscreen, so components in one need their overlays inside it:\n\n```html\n<dialog nbOverlayHost>\n  <nb-select>...</nb-select>\n</dialog>\n```",title:`Overlays can't`,fragment:`overlays-can-t`}]},{type:`stacked-example`,content:{name:`Select in a modal dialog element`,id:`overlay/overlay-host.component`,files:[`overlay/overlay-host.component.ts`,`overlay/overlay-host.component.html`,`overlay/overlay-host.component.scss`]}},{type:`text`,content:[{source:`Dialogs, windows and toasts opened from inside it still show in the layout.`,title:`Dialogs, windows`,fragment:`dialogs-windows`}]}]}];var M={"overlay/overlay-host.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbOptionComponent,
    NbOverlayHostDirective,
    NbSelectComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbCardActionsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-overlay-host',
    templateUrl: './overlay-host.component.html',
    styleUrls: ['./overlay-host.component.scss'],
    imports: [NbButtonComponent, NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardHeaderComponent, NbCardActionsComponent, NbOptionComponent, NbOverlayHostDirective, NbSelectComponent]
})
export class OverlayHostComponent {
    readonly fruits = ['Apple', 'Banana', 'Cherry', 'Mango', 'Orange']
    readonly fruit = signal<string | undefined>(undefined)
}
`,"overlay/overlay-host.component.html":`<nb-card>
    <nb-card-body>
        <button nbButton
            status="primary"
            (click)="dialog.showModal()">Choose a fruit</button>
        @if (fruit(); as fruit) {
        <span class="choice">{{ fruit }}</span>
        }
    </nb-card-body>
</nb-card>

<dialog #dialog
    nbOverlayHost
    aria-labelledby="fruit-dialog-title">
    <nb-card>
        <nb-card-header id="fruit-dialog-title">Choose a fruit</nb-card-header>
        <nb-card-body>
            <nb-select placeholder="Fruit"
                [(selected)]="fruit">
                @for (option of fruits; track option) {
                <nb-option [value]="option">{{ option }}</nb-option>
                }
            </nb-select>
        </nb-card-body>
        <nb-card-footer>
            <nb-card-actions>
                <button nbButton
                    size="small"
                    (click)="dialog.close()">Done</button>
            </nb-card-actions>
        </nb-card-footer>
    </nb-card>
</dialog>
`,"overlay/overlay-host.component.scss":`.choice {
    margin-inline-start: 1rem;
}

dialog {
    padding: 0;
    border: none;
    background: transparent;
}

// Room for the select's options in the docs example.
nb-card-body {
    min-height: 12rem;
}
`};function q(e,t){if(e&1&&Mv(0,`ngd-overlay-examples`,3),e&2){let n=RS(),o=n.$implicit,k=n.host;_v(`id`,o)(`host`,k)}}function R(e,t){if(e&1&&vS(0,q,1,2,`ngd-overlay-examples`,3),e&2){let o=t.$implicit;IS(o.split(`/`)[0]===`overlay`?0:-1)}}var v=class e{constructor(){this.frame=H;this.components=P;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=X_({type:e,selectors:[[`ngd-components-modals-overlays-overlay-host-page`]],hostAttrs:[2,`display`,`contents`],features:[_N([ce(M)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,o){n&1&&(uv(0,R,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Mv(2,`ngd-tabbed-block`,2),Od()),n&2&&(lC(),_v(`frame`,o.frame)(`tab`,o.tab),lC(),_v(`source`,o.components)(`tabs`,o.frame.tabs)(`tab`,o.tab))},dependencies:[Q,_e,K,c],encapsulation:2})}};export{v as default};