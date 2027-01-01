import{t as B$1}from"./chunk-CVjK4Fvp.js";import{t as P$1}from"./chunk-CqPZHmXX.js";import{a as _e,n as Be}from"./chunk-BY7pfAXp.js";import"./chunk-DBgoAeUm.js";import"./chunk-CGF25znS.js";import{a as ce,t as K}from"./chunk-Crrl4z6c.js";import"./chunk-CMW-r7Gq.js";import"./chunk-BG7Yues7.js";import"./chunk-gK_E7W90.js";import"./chunk-Kbzpo6q8.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{n as kt,t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import"./chunk-Dogn62xp.js";import"./chunk-BfvahGl6.js";import"./chunk-DW9nlRuh.js";import"./chunk-CCl9gNau.js";import"./chunk-R9YjYTkG.js";import"./chunk-_5oJ7a7Y.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";import"./chunk-DSLycOeb.js";import"./chunk-BTpqtd04.js";import"./chunk-3EKFpS0w.js";import"./chunk-C1taJ54X.js";import"./chunk-D5CxVmFj.js";function B(e,t){e&1&&Ov(0,`nb-overlay-showcase`)}function F(e,t){e&1&&Ov(0,`nb-overlay-host`)}function A(e,t){if(e&1&&(jd(0),MS(1,B,1,0,`nb-overlay-showcase`)(2,F,1,0,`nb-overlay-host`),Ea()),e&2){let n,o=BS();gC(),NS((n=o.id())===`overlay/overlay-showcase.component`?1:n===`overlay/overlay-host.component`?2:-1)}}var c=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-overlay-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,o){n&1&&mv(0,A,3,1,`ng-container`,0),n&2&&Rv(`ngdExampleEnvironment`,o.providers)(`ngdExampleEnvironmentHost`,o.host())},dependencies:[Be,B$1,P$1],encapsulation:2})}};var H={type:`tabs`,name:`Overlay Host`,slag:`modals-overlays_overlay-host`,description:`## NbOverlayHostDirective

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
`};function q(e,t){if(e&1&&Ov(0,`ngd-overlay-examples`,3),e&2){let n=BS(),o=n.$implicit,k=n.host;Rv(`id`,o)(`host`,k)}}function R(e,t){if(e&1&&MS(0,q,1,2,`ngd-overlay-examples`,3),e&2){let o=t.$implicit;NS(o.split(`/`)[0]===`overlay`?0:-1)}}var v=class e{constructor(){this.frame=H;this.components=P;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-modals-overlays-overlay-host-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(M)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,o){n&1&&(mv(0,R,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),n&2&&(gC(),Rv(`frame`,o.frame)(`tab`,o.tab),gC(),Rv(`source`,o.components)(`tabs`,o.frame.tabs)(`tab`,o.tab))},dependencies:[Q,_e,K,c],encapsulation:2})}};export{v as default};