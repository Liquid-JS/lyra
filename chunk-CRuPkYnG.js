import{t as c}from"./chunk-CVdW73vc.js";import"./chunk-Cfcq7Zpz.js";import{a as _e,n as Be}from"./chunk-D5BvWf9c.js";import"./chunk-CwLH2iBy.js";import"./chunk-DwOtwGxa.js";import{o as re,t as G}from"./chunk-COni-YO7.js";import"./chunk-CslRUlqU.js";import"./chunk-B8T2IkI5.js";import"./chunk-BAXYPYqB.js";import"./chunk-Bia1Cae4.js";import"./chunk-BJ7KO42W.js";import"./chunk-DrTIKumB.js";import"./chunk-xUePFqfz.js";import"./chunk-fkhFJZ_u.js";import"./chunk-DndkYVEh.js";import{n as kt,t as Q}from"./chunk-DkV5r893.js";import"./chunk-C9DCzdao.js";import"./chunk-CQrA-75c.js";import"./chunk-BcYpQVZu.js";import"./chunk-CAM-P5NV.js";import"./chunk-B7dYomNb.js";import{Bi as _N,Dr as Fd,Hi as _v,Ii as X_,Mo as uv,Po as vS,Qr as Mv,Va as lC,Vr as IS,Ya as n2,ai as Od,fr as Bs,gi as RS,xr as Ea}from"./main-MKR5PAIQ.js";import"./chunk-BvpjxYsE.js";import"./chunk-C5OUoZXG.js";import"./chunk-Ba38iIqV.js";function H(e,i){e&1&&Mv(0,`nb-divider-showcase`)}function I(e,i){if(e&1&&(Fd(0),vS(1,H,1,0,`nb-divider-showcase`),Ea()),e&2){let t=RS();lC(),IS(t.id()===`divider/divider-showcase.component`?1:-1)}}var l=class e{constructor(){this.id=n2.required();this.host=n2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=X_({type:e,selectors:[[`ngd-divider-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&uv(0,I,2,1,`ng-container`,0),n&2&&_v(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,c],encapsulation:2})}};var P={type:`tabs`,name:`Divider`,slag:`more_divider`,description:`## NbDividerComponent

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
`};function A(e,i){if(e&1&&Mv(0,`ngd-divider-examples`,3),e&2){let n=RS(),t=n.$implicit,S=n.host;_v(`id`,t)(`host`,S)}}function q(e,i){if(e&1&&vS(0,A,1,2,`ngd-divider-examples`,3),e&2){let t=i.$implicit;IS(t.split(`/`)[0]===`divider`?0:-1)}}var g=class e{constructor(){this.frame=P;this.components=k;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=X_({type:e,selectors:[[`ngd-components-more-divider-page`]],hostAttrs:[2,`display`,`contents`],features:[_N([re(M)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(uv(0,q,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Mv(2,`ngd-tabbed-block`,2),Od()),n&2&&(lC(),_v(`frame`,t.frame)(`tab`,t.tab),lC(),_v(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,l],encapsulation:2})}};export{g as default};