import{t as b$1}from"./chunk-DIjV3IDw.js";import{t as b$2}from"./chunk-DsuNBDcK.js";import{t as u}from"./chunk-DyEcfNF1.js";import{t as b$3}from"./chunk-C4N_wgHU.js";import{t as b$4}from"./chunk-DSzw2IDP.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G$1}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-D0ogMWiU.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function P(e,r){e&1&&bv(0,`nb-reveal-card-accents`)}function T(e,r){e&1&&bv(0,`nb-reveal-card-colors`)}function q(e,r){e&1&&bv(0,`nb-reveal-card-full`)}function S(e,r){e&1&&bv(0,`nb-reveal-card-showcase`)}function O(e,r){e&1&&bv(0,`nb-reveal-card-sizes`)}function I(e,r){if(e&1&&(Fd(0),hS(1,P,1,0,`nb-reveal-card-accents`)(2,T,1,0,`nb-reveal-card-colors`)(3,q,1,0,`nb-reveal-card-full`)(4,S,1,0,`nb-reveal-card-showcase`)(5,O,1,0,`nb-reveal-card-sizes`),Ia()),e&2){let n,a=SS();iC(),mS((n=a.id())===`reveal-card/reveal-card-accents.component`?1:n===`reveal-card/reveal-card-colors.component`?2:n===`reveal-card/reveal-card-full.component`?3:n===`reveal-card/reveal-card-showcase.component`?4:n===`reveal-card/reveal-card-sizes.component`?5:-1)}}var b=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-reveal-card-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,a){n&1&&av(0,I,6,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,a.providers)(`ngdExampleEnvironmentHost`,a.host())},dependencies:[Be,b$1,b$2,u,b$3,b$4],encapsulation:2})}};var H={type:`tabs`,name:`Reveal Card`,slag:`global_reveal-card`,description:`## NbRevealCardComponent

A card with a back that slides up over its front.`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var j=[{kind:`component`,name:`NbRevealCardComponent`,selector:`nb-reveal-card`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-reveal-card>
  <nb-card-front>
    <nb-card><nb-card-body>The card's front.</nb-card-body></nb-card>
  </nb-card-front>
  <nb-card-back>
    <nb-card><nb-card-body>What it reveals.</nb-card-body></nb-card>
  </nb-card-back>
</nb-reveal-card>`}],projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`My example`,id:`reveal-card/reveal-card-showcase.component`,files:[`reveal-card/reveal-card-showcase.component.ts`,`reveal-card/reveal-card-showcase.component.html`]}},{type:`stacked-example`,content:{name:`With Header & Footer`,id:`reveal-card/reveal-card-full.component`,files:[`reveal-card/reveal-card-full.component.ts`,`reveal-card/reveal-card-full.component.html`]}},{type:`stacked-example`,content:{name:`Colored Card`,id:`reveal-card/reveal-card-colors.component`,files:[`reveal-card/reveal-card-colors.component.ts`,`reveal-card/reveal-card-colors.component.html`]}},{type:`stacked-example`,content:{name:`Accent Card`,id:`reveal-card/reveal-card-accents.component`,files:[`reveal-card/reveal-card-accents.component.ts`,`reveal-card/reveal-card-accents.component.html`]}},{type:`additional-example`,content:{name:`Multiple Sizes`,id:`reveal-card/reveal-card-sizes.component`,files:[`reveal-card/reveal-card-sizes.component.ts`,`reveal-card/reveal-card-sizes.component.html`]}}],props:[{name:`revealed`,shortDescription:`Whether the back is shown. Two-way bindable, so the card can be revealed from code.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`revealedChange`,shortDescription:"Emits when `revealed` changes.",kind:`output`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`showToggleButton`,shortDescription:"Shows the button that reveals the back (default). Without it, reveal it with `revealed`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`toggleButtonLabel`,shortDescription:`Accessible name of the toggle button; "Reveal card" by default.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[{name:`toggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbrevealcardcomponent`,overview:[{type:`text`,content:[{source:`## NbRevealCardComponent

A card with a back that slides up over its front.`,title:`NbRevealCardComponent`,fragment:`nbrevealcardcomponent`}]},{type:`text`,content:[{source:`Reveal card example:`,title:`Reveal card`,fragment:`reveal-card`}]},{type:`stacked-example`,content:{name:`My example`,id:`reveal-card/reveal-card-showcase.component`,files:[`reveal-card/reveal-card-showcase.component.ts`,`reveal-card/reveal-card-showcase.component.html`]}},{type:`text`,content:[{source:`Its content is two \`nb-card\`s, in \`nb-card-front\` and \`nb-card-back\`. A button in the corner reveals the back, by
a click, Enter or Space; \`revealed\` does it from code.

Basic reveal card configuration:

\`\`\`html
<nb-reveal-card>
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
</nb-reveal-card>
\`\`\`

### Installation

Import \`NbRevealCardComponent\`, \`NbCardFrontComponent\`, \`NbCardBackComponent\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbRevealCardComponent, NbCardFrontComponent, NbCardBackComponent],
})
export class PageComponent { }
\`\`\`

### Usage

Reveal Card with header and footer:`,title:`Its content`,fragment:`its-content`}]},{type:`stacked-example`,content:{name:`With Header & Footer`,id:`reveal-card/reveal-card-full.component`,files:[`reveal-card/reveal-card-full.component.ts`,`reveal-card/reveal-card-full.component.html`]}},{type:`text`,content:[{source:"Colored reveal-cards could be simply configured by providing a `status` property:",title:`Colored reveal-cards`,fragment:`colored-reveal-cards`}]},{type:`stacked-example`,content:{name:`Colored Card`,id:`reveal-card/reveal-card-colors.component`,files:[`reveal-card/reveal-card-colors.component.ts`,`reveal-card/reveal-card-colors.component.html`]}},{type:`text`,content:[{source:"It is also possible to assign an `accent` property for a slight card highlight\nas well as combine it with `status`:",title:`It is`,fragment:`it-is`}]},{type:`stacked-example`,content:{name:`Accent Card`,id:`reveal-card/reveal-card-accents.component`,files:[`reveal-card/reveal-card-accents.component.ts`,`reveal-card/reveal-card-accents.component.html`]}}]},{kind:`component`,name:`NbCardFrontComponent`,selector:`nb-card-front`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbcardfrontcomponent`,overview:[{type:`text`,content:[{source:"## NbCardFrontComponent\n\nHolds the front `nb-card` of an `nb-flip-card` or `nb-reveal-card`.",title:`NbCardFrontComponent`,fragment:`nbcardfrontcomponent`}]}]},{kind:`component`,name:`NbCardBackComponent`,selector:`nb-card-back`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbcardbackcomponent`,overview:[{type:`text`,content:[{source:"## NbCardBackComponent\n\nHolds the back `nb-card` of an `nb-flip-card` or `nb-reveal-card`.",title:`NbCardBackComponent`,fragment:`nbcardbackcomponent`}]}]}];var A={"reveal-card/reveal-card-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-showcase',
    templateUrl: './reveal-card-showcase.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardShowcaseComponent {
}
`,"reveal-card/reveal-card-showcase.component.html":`<nb-reveal-card>
    <nb-card-front>
        <nb-card accent="success">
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
        <nb-card accent="primary">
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
</nb-reveal-card>
`,"reveal-card/reveal-card-full.component.ts":`import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-full',
    templateUrl: './reveal-card-full.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbCardBackComponent
    ]
})
export class RevealCardFullComponent {
}
`,"reveal-card/reveal-card-full.component.html":`<nb-reveal-card>
    <nb-card-front>
        <nb-card>
            <nb-card-header>Nebula</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>

            <nb-card-footer>By Wikipedia</nb-card-footer>
        </nb-card>
    </nb-card-front>
    <nb-card-back>
        <nb-card>
            <nb-card-header>Nebula</nb-card-header>
            <nb-card-body>
                A nebula is an interstellar cloud of dust, hydrogen,
                helium and other ionized gases.
                Originally, nebula was a name for
                any diffuse astronomical object,
                including galaxies beyond the Milky Way.
            </nb-card-body>

            <nb-card-footer>By Wikipedia</nb-card-footer>
        </nb-card>
    </nb-card-back>
</nb-reveal-card>
`,"reveal-card/reveal-card-colors.component.ts":`import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-colors',
    templateUrl: './reveal-card-colors.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardColorsComponent {
}
`,"reveal-card/reveal-card-colors.component.html":`<nb-reveal-card>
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
</nb-reveal-card>
`,"reveal-card/reveal-card-accents.component.ts":`import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-accents',
    templateUrl: './reveal-card-accents.component.html',
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardAccentsComponent {
}
`,"reveal-card/reveal-card-accents.component.html":`<nb-reveal-card>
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
</nb-reveal-card>
`,"reveal-card/reveal-card-sizes.component.ts":`import { Component } from '@angular/core'
import {
    NbRevealCardComponent,
    NbCardFrontComponent,
    NbCardBackComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-reveal-card-sizes',
    templateUrl: './reveal-card-sizes.component.html',
    styles: \`
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  \`,
    imports: [
        NbRevealCardComponent,
        NbCardFrontComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardBackComponent
    ]
})
export class RevealCardSizesComponent {
}
`,"reveal-card/reveal-card-sizes.component.html":`<nb-reveal-card>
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
</nb-reveal-card>

<nb-reveal-card>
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
</nb-reveal-card>
`};function U(e,r){if(e&1&&bv(0,`ngd-reveal-card-examples`,3),e&2){let n=SS(),a=n.$implicit,M=n.host;wv(`id`,a)(`host`,M)}}function G(e,r){if(e&1&&hS(0,U,1,2,`ngd-reveal-card-examples`,3),e&2){let a=r.$implicit;mS(a.split(`/`)[0]===`reveal-card`?0:-1)}}var C=class e{constructor(){this.frame=H;this.components=j;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-global-reveal-card-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(A)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,a){n&1&&(av(0,G,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,a.frame)(`tab`,a.tab),iC(),wv(`source`,a.components)(`tabs`,a.frame.tabs)(`tab`,a.tab))},dependencies:[Q,_e,G$1,b],encapsulation:2})}};export{C as default};