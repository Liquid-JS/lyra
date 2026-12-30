import{t as c$1}from"./chunk-CWxSytoT.js";import{t as y}from"./chunk-BJJkZtRh.js";import"./chunk-BE4KFREc.js";import"./chunk-DcuoyohL.js";import{a as _e,n as Be}from"./chunk-DA9Daa6J.js";import"./chunk-Bt_1zWZ9.js";import"./chunk-BHUhJAsq.js";import{a as ce,t as K}from"./chunk-Bqv3LCKy.js";import"./chunk-BAGtoxgE.js";import"./chunk-CyEGVtDt.js";import"./chunk-D8A_f3_H.js";import"./chunk-TlIWJHhc.js";import"./chunk-BpXZE8K8.js";import"./chunk-BR5w6lC_.js";import"./chunk-tMtokVdH.js";import"./chunk-v8-LCRz9.js";import"./chunk-n3_qUoy8.js";import{n as kt,t as Q}from"./chunk-DeTl81Sy.js";import"./chunk-DiKhICZZ.js";import"./chunk-BDIFB-Vr.js";import"./chunk-C7vUft8h.js";import"./chunk-VYdym0Dj.js";import"./chunk-Bg-WQYd9.js";import"./chunk-Ccjhy5-a.js";import"./chunk-DNoHXjJH.js";import"./chunk-CLc546Y6.js";import"./chunk-B6k0i7XS.js";import"./chunk-DDvOzcnd.js";import"./chunk-DJ2LayMj.js";import{Fr as Bs,Ga as gC,Gi as Rv,Ti as NS,_i as LN,do as jd,ji as Ov,jr as BS,po as kd,qr as Ea,so as iM,xi as MS,xo as mv,zo as u2}from"./main-JXIVM3XD.js";import"./chunk-CeD0ySP6.js";import"./chunk-DU6wpHsO.js";import"./chunk-DxAzHmQ8.js";import"./chunk-cwM09S5G.js";import"./chunk-Ddppr0Zb.js";function T(n,o){n&1&&Ov(0,`nb-input-group-showcase`)}function M(n,o){n&1&&Ov(0,`nb-input-group-full-width`)}function W(n,o){if(n&1&&(jd(0),MS(1,T,1,0,`nb-input-group-showcase`)(2,M,1,0,`nb-input-group-full-width`),Ea()),n&2){let t,e=BS();gC(),NS((t=e.id())===`input-group/input-group-showcase.component`?1:t===`input-group/input-group-full-width.component`?2:-1)}}var c=class n{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-input-group-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,e){t&1&&mv(0,W,3,1,`ng-container`,0),t&2&&Rv(`ngdExampleEnvironment`,e.providers)(`ngdExampleEnvironmentHost`,e.host())},dependencies:[Be,y,c$1],encapsulation:2})}};var P={type:`tabs`,name:`Input Group`,slag:`forms_input-group`,description:`## NbInputGroupComponent

Joins adjacent controls into one, as \`nb-button-group\` does for buttons. Inputs, selects, tag lists, form fields
and buttons can be in a group, or elements that hold them.`,tabs:{overview:!0,api:!1,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var F=[{kind:`component`,name:`NbInputGroupComponent`,selector:`nb-input-group`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-input-group>
  <input nbInput />
  <button nbButton>Search</button>
</nb-input-group>`}],projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`input-group/input-group-showcase.component`,files:[`input-group/input-group-showcase.component.ts`,`input-group/input-group-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Full width`,id:`input-group/input-group-full-width.component`,files:[`input-group/input-group-full-width.component.ts`,`input-group/input-group-full-width.component.html`]}}],props:[],methods:[],slag:`nbinputgroupcomponent`,overview:[{type:`text`,content:[{source:`## NbInputGroupComponent

Joins adjacent controls into one, as \`nb-button-group\` does for buttons. Inputs, selects, tag lists, form fields
and buttons can be in a group, or elements that hold them.`,title:`NbInputGroupComponent`,fragment:`nbinputgroupcomponent`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`input-group/input-group-showcase.component`,files:[`input-group/input-group-showcase.component.ts`,`input-group/input-group-showcase.component.html`]}},{type:`text`,content:[{source:"Controls keep their size, status and shape; give the controls in a group the same size. The group is as wide as\nits controls, unless one of them is `fullWidth`: then the group fills its container, and the `fullWidth` controls\nshare the space the others leave.",title:`Controls keep`,fragment:`controls-keep`}]},{type:`stacked-example`,content:{name:`Full width`,id:`input-group/input-group-full-width.component`,files:[`input-group/input-group-full-width.component.ts`,`input-group/input-group-full-width.component.html`]}},{type:`text`,content:[{source:"The group has the `group` role; label it with `aria-label` or `aria-labelledby`.",title:`The group`,fragment:`the-group`}]}]}];var D={"input-group/input-group-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbInputDirective,
    NbInputGroupComponent,
    NbOptionComponent,
    NbPrefixDirective,
    NbSelectComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-group-showcase',
    templateUrl: './input-group-showcase.component.html',
    imports: [
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbInputDirective,
        NbInputGroupComponent,
        NbOptionComponent,
        NbPrefixDirective,
        NbSelectComponent
    ]
})
export class InputGroupShowcaseComponent {}
`,"input-group/input-group-showcase.component.html":`<nb-card>
    <nb-card-body class="example-items-col">
        <nb-input-group aria-label="Price">
            <input type="number"
                nbInput
                placeholder="Amount"
                aria-label="Amount" />
            <nb-select selected="eur"
                aria-label="Currency">
                <nb-option value="eur">EUR</nb-option>
                <nb-option value="usd">USD</nb-option>
                <nb-option value="gbp">GBP</nb-option>
            </nb-select>
        </nb-input-group>

        <nb-input-group aria-label="Search">
            <input type="search"
                nbInput
                placeholder="Search"
                aria-label="Search" />
            <button nbButton
                status="primary">Search</button>
        </nb-input-group>

        <nb-input-group aria-label="Share link">
            <nb-form-field>
                <nb-icon nbPrefix
                    icon="link-2-outline"
                    pack="icons" />
                <input nbInput
                    readonly
                    value="https://example.com/share/f3a9"
                    aria-label="Link" />
            </nb-form-field>
            <button nbButton
                outline
                aria-label="Copy link">
                <nb-icon icon="copy-outline"
                    pack="icons" />
            </button>
        </nb-input-group>
    </nb-card-body>
</nb-card>
`,"input-group/input-group-full-width.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbInputGroupComponent,
    NbOptionComponent,
    NbSelectComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-group-full-width',
    templateUrl: './input-group-full-width.component.html',
    imports: [
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbInputDirective,
        NbInputGroupComponent,
        NbOptionComponent,
        NbSelectComponent
    ]
})
export class InputGroupFullWidthComponent {}
`,"input-group/input-group-full-width.component.html":`<nb-card>
    <nb-card-body class="example-items-col">
        <nb-input-group aria-label="Phone number">
            <nb-select selected="+1"
                aria-label="Country code">
                <nb-option value="+1">+1</nb-option>
                <nb-option value="+44">+44</nb-option>
                <nb-option value="+61">+61</nb-option>
            </nb-select>
            <input type="tel"
                nbInput
                fullWidth
                placeholder="Phone number"
                aria-label="Phone number" />
            <button nbButton
                status="primary">Verify</button>
        </nb-input-group>

        <nb-input-group aria-label="Name">
            <input nbInput
                fullWidth
                placeholder="First name"
                aria-label="First name" />
            <input nbInput
                fullWidth
                placeholder="Last name"
                aria-label="Last name" />
        </nb-input-group>
    </nb-card-body>
</nb-card>
`};function j(n,o){if(n&1&&Ov(0,`ngd-input-group-examples`,3),n&2){let t=BS(),e=t.$implicit,k=t.host;Rv(`id`,e)(`host`,k)}}function q(n,o){if(n&1&&MS(0,j,1,2,`ngd-input-group-examples`,3),n&2){let e=o.$implicit;NS(e.split(`/`)[0]===`input-group`?0:-1)}}var b=class n{constructor(){this.frame=P;this.components=F;this.tab=kt()}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-components-forms-input-group-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(D)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,e){t&1&&(mv(0,q,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),t&2&&(gC(),Rv(`frame`,e.frame)(`tab`,e.tab),gC(),Rv(`source`,e.components)(`tabs`,e.frame.tabs)(`tab`,e.tab))},dependencies:[Q,_e,K,c],encapsulation:2})}};export{b as default};