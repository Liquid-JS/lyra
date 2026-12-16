import{t as c}from"./chunk-BtBL5WvH.js";import"./chunk-PDeiy6e7.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function H(e,i){e&1&&bv(0,`nb-divider-showcase`)}function I(e,i){if(e&1&&(Fd(0),hS(1,H,1,0,`nb-divider-showcase`),Ia()),e&2){let t=SS();iC(),mS(t.id()===`divider/divider-showcase.component`?1:-1)}}var l=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-divider-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,I,2,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,c],encapsulation:2})}};var P={type:`tabs`,name:`Divider`,slag:`more_divider`,description:`## NbDividerComponent

A line that separates content: sections of a page or a card, or items in a row.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var k=[{kind:`component`,name:`NbDividerComponent`,selector:`nb-divider`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-divider>{{content: or}}</nb-divider>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`divider-margin`,description:``,value:`1rem,0`},{name:`divider-vertical-margin`,description:``,value:`0,0.75rem`},{name:`divider-content-gap`,description:``,value:`1rem`},{name:`divider-content-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`divider-content-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-caption-font-family`},{name:`divider-content-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`divider-content-text-font-weight`,description:``,value:`400`,parent:`text-caption-font-weight`},{name:`divider-content-text-line-height`,description:``,value:`1rem`,parent:`text-caption-line-height`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`divider/divider-showcase.component`,files:[`divider/divider-showcase.component.ts`,`divider/divider-showcase.component.html`]}}],props:[{name:`vertical`,shortDescription:`Whether the line is vertical, between items in a row.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[],slag:`nbdividercomponent`,overview:[{type:`text`,content:[{source:`## NbDividerComponent

A line that separates content: sections of a page or a card, or items in a row.`,title:`NbDividerComponent`,fragment:`nbdividercomponent`}]},{type:`text`,content:[{source:"```html\n<nb-divider />\n```",title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`divider/divider-showcase.component`,files:[`divider/divider-showcase.component.ts`,`divider/divider-showcase.component.html`]}},{type:`text`,content:[{source:'Its content sits in the middle of the line, e.g. "or" between two ways to sign in:\n\n```html\n<nb-divider>or</nb-divider>\n```\n\nA `vertical` divider separates items in a row: in a flex row it is as tall as the row, and in a line of text as\ntall as the text.\n\n```html\n<nav class="links">Home <nb-divider vertical /> Pricing <nb-divider vertical /> Help</nav>\n```\n\nIt\'s a `separator` for assistive technologies, which skip its content. A plain `<hr>` gets the same line.',title:`Its content`,fragment:`its-content`}]}]}];var M={"divider/divider-showcase.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbDividerComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-divider-showcase',
    templateUrl: './divider-showcase.component.html',
    styles: \`
    .sign-in {
      display: flex;
      flex-direction: column;
      max-width: 20rem;
      margin-block: 1.5rem;
    }

    .links {
      display: flex;
      align-items: center;
    }
  \`,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbDividerComponent]
})
export class DividerShowcaseComponent {}
`,"divider/divider-showcase.component.html":`<nb-card>
    <nb-card-body>
        <p>Your plan renews on 1 March.</p>
        <nb-divider />
        <p>Invoices are sent to jane.doe&#64;example.com.</p>

        <div class="sign-in">
            <button nbButton
                status="primary">Sign in with email</button>
            <nb-divider>or</nb-divider>
            <button nbButton
                status="primary"
                outline>Sign in with a passkey</button>
        </div>

        <nav class="links">
            <a href="#">Home</a>
            <nb-divider vertical />
            <a href="#">Pricing</a>
            <nb-divider vertical />
            <a href="#">Help</a>
        </nav>
    </nb-card-body>
</nb-card>
`};function A(e,i){if(e&1&&bv(0,`ngd-divider-examples`,3),e&2){let n=SS(),t=n.$implicit,S=n.host;wv(`id`,t)(`host`,S)}}function q(e,i){if(e&1&&hS(0,A,1,2,`ngd-divider-examples`,3),e&2){let t=i.$implicit;mS(t.split(`/`)[0]===`divider`?0:-1)}}var g=class e{constructor(){this.frame=P;this.components=k;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-more-divider-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(M)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,q,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,l],encapsulation:2})}};export{g as default};