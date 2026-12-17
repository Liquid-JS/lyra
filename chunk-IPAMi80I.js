import{t as b}from"./chunk-DjAb-tAO.js";import{t as b$1}from"./chunk-CZwR2uPk.js";import{t as p}from"./chunk-DXFspUsK.js";import{t as m$1}from"./chunk-V9YB7IoM.js";import{t as b$2}from"./chunk-DmSnqdJ8.js";import{a as _e,n as Be}from"./chunk-D5BvWf9c.js";import"./chunk-CwLH2iBy.js";import"./chunk-DwOtwGxa.js";import{o as re,t as G$1}from"./chunk-COni-YO7.js";import"./chunk-CslRUlqU.js";import"./chunk-B8T2IkI5.js";import"./chunk-BAXYPYqB.js";import"./chunk-Bia1Cae4.js";import"./chunk-BJ7KO42W.js";import"./chunk-DrTIKumB.js";import"./chunk-xUePFqfz.js";import"./chunk-fkhFJZ_u.js";import"./chunk-DndkYVEh.js";import{n as kt,t as Q}from"./chunk-DkV5r893.js";import"./chunk-C9DCzdao.js";import"./chunk-CQrA-75c.js";import"./chunk-BcYpQVZu.js";import"./chunk-CAM-P5NV.js";import"./chunk-B7dYomNb.js";import{Bi as _N,Dr as Fd,Hi as _v,Ii as X_,Mo as uv,Po as vS,Qr as Mv,Va as lC,Vr as IS,Ya as n2,ai as Od,fr as Bs,gi as RS,xr as Ea}from"./main-MKR5PAIQ.js";import"./chunk-BvpjxYsE.js";import"./chunk-C5OUoZXG.js";import"./chunk-Ba38iIqV.js";function S(n,o){n&1&&Mv(0,`nb-flip-card-accents`)}function q(n,o){n&1&&Mv(0,`nb-flip-card-colors`)}function W(n,o){n&1&&Mv(0,`nb-flip-card-full`)}function O(n,o){n&1&&Mv(0,`nb-flip-card-showcase`)}function I(n,o){n&1&&Mv(0,`nb-flip-card-sizes`)}function U(n,o){if(n&1&&(Fd(0),vS(1,S,1,0,`nb-flip-card-accents`)(2,q,1,0,`nb-flip-card-colors`)(3,W,1,0,`nb-flip-card-full`)(4,O,1,0,`nb-flip-card-showcase`)(5,I,1,0,`nb-flip-card-sizes`),Ea()),n&2){let e,a=RS();lC(),IS((e=a.id())===`flip-card/flip-card-accents.component`?1:e===`flip-card/flip-card-colors.component`?2:e===`flip-card/flip-card-full.component`?3:e===`flip-card/flip-card-showcase.component`?4:e===`flip-card/flip-card-sizes.component`?5:-1)}}var m=class n{constructor(){this.id=n2.required();this.host=n2.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=X_({type:n,selectors:[[`ngd-flip-card-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,a){e&1&&uv(0,U,6,1,`ng-container`,0),e&2&&_v(`ngdExampleEnvironment`,a.providers)(`ngdExampleEnvironmentHost`,a.host())},dependencies:[Be,b,b$1,p,m$1,b$2],encapsulation:2})}};var j={type:`tabs`,name:`Flip Card`,slag:`global_flip-card`,description:`## NbFlipCardComponent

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
`};function G(n,o){if(n&1&&Mv(0,`ngd-flip-card-examples`,3),n&2){let e=RS(),a=e.$implicit,M=e.host;_v(`id`,a)(`host`,M)}}function L(n,o){if(n&1&&vS(0,G,1,2,`ngd-flip-card-examples`,3),n&2){let a=o.$implicit;IS(a.split(`/`)[0]===`flip-card`?0:-1)}}var f=class n{constructor(){this.frame=j;this.components=A;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=X_({type:n,selectors:[[`ngd-components-global-flip-card-page`]],hostAttrs:[2,`display`,`contents`],features:[_N([re(D)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,a){e&1&&(uv(0,L,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Mv(2,`ngd-tabbed-block`,2),Od()),e&2&&(lC(),_v(`frame`,a.frame)(`tab`,a.tab),lC(),_v(`source`,a.components)(`tabs`,a.frame.tabs)(`tab`,a.tab))},dependencies:[Q,_e,G$1,m],encapsulation:2})}};export{f as default};