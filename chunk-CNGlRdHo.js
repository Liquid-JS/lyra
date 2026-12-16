import{t as b}from"./chunk-COy40klT.js";import{t as b$1}from"./chunk-DGAKwP6w.js";import{t as b$2}from"./chunk-CXoY3XJO.js";import{t as p}from"./chunk-5trze-gw.js";import{t as m$1}from"./chunk-7ZF3HMiE.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G$1}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function S(n,o){n&1&&bv(0,`nb-flip-card-accents`)}function q(n,o){n&1&&bv(0,`nb-flip-card-colors`)}function W(n,o){n&1&&bv(0,`nb-flip-card-full`)}function O(n,o){n&1&&bv(0,`nb-flip-card-showcase`)}function I(n,o){n&1&&bv(0,`nb-flip-card-sizes`)}function U(n,o){if(n&1&&(Fd(0),hS(1,S,1,0,`nb-flip-card-accents`)(2,q,1,0,`nb-flip-card-colors`)(3,W,1,0,`nb-flip-card-full`)(4,O,1,0,`nb-flip-card-showcase`)(5,I,1,0,`nb-flip-card-sizes`),Ia()),n&2){let e,a=SS();iC(),mS((e=a.id())===`flip-card/flip-card-accents.component`?1:e===`flip-card/flip-card-colors.component`?2:e===`flip-card/flip-card-full.component`?3:e===`flip-card/flip-card-showcase.component`?4:e===`flip-card/flip-card-sizes.component`?5:-1)}}var m=class n{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-flip-card-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,a){e&1&&av(0,U,6,1,`ng-container`,0),e&2&&wv(`ngdExampleEnvironment`,a.providers)(`ngdExampleEnvironmentHost`,a.host())},dependencies:[Be,b$1,b$2,p,m$1,b],encapsulation:2})}};var j={type:`tabs`,name:`Flip Card`,slag:`global_flip-card`,description:`## NbFlipCardComponent

A card with two sides, which flips over to show its back.`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var A=[{kind:`component`,name:`NbFlipCardComponent`,selector:`nb-flip-card`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-flip-card>
  <nb-card-front>
    <nb-card><nb-card-body>The card's front.</nb-card-body></nb-card>
  </nb-card-front>
  <nb-card-back>
    <nb-card><nb-card-body>The card's back.</nb-card-body></nb-card>
  </nb-card-back>
</nb-flip-card>`}],projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`flip-card/flip-card-showcase.component`,files:[`flip-card/flip-card-showcase.component.ts`,`flip-card/flip-card-showcase.component.html`]}},{type:`stacked-example`,content:{name:`With Header & Footer`,id:`flip-card/flip-card-full.component`,files:[`flip-card/flip-card-full.component.ts`]}},{type:`stacked-example`,content:{name:`Colored Card`,id:`flip-card/flip-card-colors.component`,files:[`flip-card/flip-card-colors.component.ts`,`flip-card/flip-card-colors.component.html`]}},{type:`stacked-example`,content:{name:`Accent Card`,id:`flip-card/flip-card-accents.component`,files:[`flip-card/flip-card-accents.component.ts`,`flip-card/flip-card-accents.component.html`]}},{type:`additional-example`,content:{name:`Multiple Sizes`,id:`flip-card/flip-card-sizes.component`,files:[`flip-card/flip-card-sizes.component.ts`,`flip-card/flip-card-sizes.component.html`]}}],props:[{name:`flipped`,shortDescription:`Whether the back is shown. Two-way bindable, so the card can be flipped from code.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`flippedChange`,shortDescription:"Emits when `flipped` changes.",kind:`output`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`showToggleButton`,shortDescription:"Shows the button that flips the card (default). Without it, flip the card with `flipped`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`toggleButtonLabel`,shortDescription:`Accessible name of the toggle button; "Flip card" by default.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[{name:`toggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbflipcardcomponent`,overview:[{type:`text`,content:[{source:`## NbFlipCardComponent

A card with two sides, which flips over to show its back.`,title:`NbFlipCardComponent`,fragment:`nbflipcardcomponent`}]},{type:`text`,content:[{source:`Flip card example:`,title:`Flip card`,fragment:`flip-card`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`flip-card/flip-card-showcase.component`,files:[`flip-card/flip-card-showcase.component.ts`,`flip-card/flip-card-showcase.component.html`]}},{type:`text`,content:[{source:`Its content is two \`nb-card\`s, in \`nb-card-front\` and \`nb-card-back\`. A button in the corner flips it, by a click,
Enter or Space; \`flipped\` flips it from code.

Basic flip card configuration:

\`\`\`html
<nb-flip-card>
  <nb-card-front>
    <nb-card>
      <nb-card-body>
        Front
      </nb-card-body>
    </nb-card>
  </nb-card-front>
  <nb-card-back>
    <nb-card>
      <nb-card-body>
        Back
      </nb-card-body>
    </nb-card>
  </nb-card-back>
</nb-flip-card>
\`\`\`

### Installation

Import \`NbFlipCardComponent\`, \`NbCardFrontComponent\`, \`NbCardBackComponent\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbFlipCardComponent, NbCardFrontComponent, NbCardBackComponent],
})
export class PageComponent { }
\`\`\`

### Usage

Flip Card with header and footer:`,title:`Its content`,fragment:`its-content`}]},{type:`stacked-example`,content:{name:`With Header & Footer`,id:`flip-card/flip-card-full.component`,files:[`flip-card/flip-card-full.component.ts`]}},{type:`text`,content:[{source:"Colored flip-cards could be simply configured by providing a `status` property:",title:`Colored flip-cards`,fragment:`colored-flip-cards`}]},{type:`stacked-example`,content:{name:`Colored Card`,id:`flip-card/flip-card-colors.component`,files:[`flip-card/flip-card-colors.component.ts`,`flip-card/flip-card-colors.component.html`]}},{type:`text`,content:[{source:"It is also possible to assign an `accent` property for a slight card highlight\nas well as combine it with `status`:",title:`It is`,fragment:`it-is`}]},{type:`stacked-example`,content:{name:`Accent Card`,id:`flip-card/flip-card-accents.component`,files:[`flip-card/flip-card-accents.component.ts`,`flip-card/flip-card-accents.component.html`]}}]},{kind:`component`,name:`NbCardFrontComponent`,selector:`nb-card-front`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbcardfrontcomponent`,overview:[{type:`text`,content:[{source:"## NbCardFrontComponent\n\nHolds the front `nb-card` of an `nb-flip-card` or `nb-reveal-card`.",title:`NbCardFrontComponent`,fragment:`nbcardfrontcomponent`}]}]},{kind:`component`,name:`NbCardBackComponent`,selector:`nb-card-back`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbcardbackcomponent`,overview:[{type:`text`,content:[{source:"## NbCardBackComponent\n\nHolds the back `nb-card` of an `nb-flip-card` or `nb-reveal-card`.",title:`NbCardBackComponent`,fragment:`nbcardbackcomponent`}]}]}];var D={"flip-card/flip-card-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-showcase',
    templateUrl: './flip-card-showcase.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardShowcaseComponent {
}
`,"flip-card/flip-card-showcase.component.html":`<nb-flip-card>
    <nb-card-front>
        <nb-card accent="danger">
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
`,"flip-card/flip-card-full.component.ts":`import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-full',
    templateUrl: './flip-card-full.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbCardBackComponent
    ]
})
export class FlipCardFullComponent {
}
`,"flip-card/flip-card-colors.component.ts":`import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-colors',
    templateUrl: './flip-card-colors.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardColorsComponent {
}
`,"flip-card/flip-card-colors.component.html":`<nb-flip-card>
    <nb-card-front>
        <nb-card status="success">
            <nb-card-header>Front Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card status="danger">
            <nb-card-header>Back Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
`,"flip-card/flip-card-accents.component.ts":`import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-accents',
    templateUrl: './flip-card-accents.component.html',
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardAccentsComponent {
}
`,"flip-card/flip-card-accents.component.html":`<nb-flip-card>
    <nb-card-front>
        <nb-card accent="info"
            status="warning">
            <nb-card-header>Front Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card accent="primary"
            status="info">
            <nb-card-header>Back Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
`,"flip-card/flip-card-sizes.component.ts":`import { Component } from '@angular/core'
import {
    NbFlipCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-flip-card-sizes',
    templateUrl: './flip-card-sizes.component.html',
    styles: \`
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  \`,
    imports: [
        NbFlipCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class FlipCardSizesComponent {
}
`,"flip-card/flip-card-sizes.component.html":`<nb-flip-card>
    <nb-card-front>
        <nb-card size="tiny">
            <nb-card-header>Front Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card size="tiny">
            <nb-card-header>Back Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>

<nb-flip-card>
    <nb-card-front>
        <nb-card size="large">
            <nb-card-header>Front Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card size="large">
            <nb-card-header>Back Card Header</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>
        </nb-card>
    </nb-card-back>
</nb-flip-card>
`};function G(n,o){if(n&1&&bv(0,`ngd-flip-card-examples`,3),n&2){let e=SS(),a=e.$implicit,M=e.host;wv(`id`,a)(`host`,M)}}function L(n,o){if(n&1&&hS(0,G,1,2,`ngd-flip-card-examples`,3),n&2){let a=o.$implicit;mS(a.split(`/`)[0]===`flip-card`?0:-1)}}var f=class n{constructor(){this.frame=j;this.components=A;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-components-global-flip-card-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(D)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,a){e&1&&(av(0,L,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,a.frame)(`tab`,a.tab),iC(),wv(`source`,a.components)(`tabs`,a.frame.tabs)(`tab`,a.tab))},dependencies:[Q,_e,G$1,m],encapsulation:2})}};export{f as default};