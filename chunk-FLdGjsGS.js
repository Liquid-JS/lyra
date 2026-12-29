import{t as b$1}from"./chunk-CsWmGSB3.js";import{t as b$2}from"./chunk-DHY9QZcB.js";import{t as u}from"./chunk-Ba4MmB4C.js";import{t as b$3}from"./chunk-BjI2sm5J.js";import{t as b$4}from"./chunk-DjqaoY6f.js";import{a as _e,n as Be}from"./chunk-DYFIFGcM.js";import"./chunk-ENj5DqGY.js";import"./chunk-XZoOBwFT.js";import{a as ce,t as K}from"./chunk-CVY-nHRg.js";import"./chunk-bcUTmv68.js";import"./chunk-CEIHCeWb.js";import"./chunk-DCieT2k7.js";import"./chunk-QfSqs4vC.js";import"./chunk-B_-neZwf.js";import"./chunk-C_k_DqhE.js";import"./chunk-Bb_cr59a.js";import"./chunk-BVuTp-8N.js";import"./chunk-Cr9yl_r9.js";import{n as kt,t as Q}from"./chunk-3qkw5Z3l.js";import"./chunk-DCr8IEQj.js";import"./chunk-CB9iAwWT.js";import"./chunk-D6qyS8gh.js";import"./chunk-BGayqx7o.js";import"./chunk-BdGnys-J.js";import{Fr as Bs,Ga as gC,Gi as Rv,Ti as NS,_i as LN,do as jd,ji as Ov,jr as BS,po as kd,qr as Ea,so as iM,xi as MS,xo as mv,zo as u2}from"./main-E4ET6HKP.js";import"./chunk-CyETRFSX.js";import"./chunk-opf__dSM.js";import"./chunk-BnfDQ9ge.js";import"./chunk-0CX07utt.js";function P(e,r){e&1&&Ov(0,`nb-reveal-card-accents`)}function T(e,r){e&1&&Ov(0,`nb-reveal-card-colors`)}function q(e,r){e&1&&Ov(0,`nb-reveal-card-full`)}function S(e,r){e&1&&Ov(0,`nb-reveal-card-showcase`)}function O(e,r){e&1&&Ov(0,`nb-reveal-card-sizes`)}function I(e,r){if(e&1&&(jd(0),MS(1,P,1,0,`nb-reveal-card-accents`)(2,T,1,0,`nb-reveal-card-colors`)(3,q,1,0,`nb-reveal-card-full`)(4,S,1,0,`nb-reveal-card-showcase`)(5,O,1,0,`nb-reveal-card-sizes`),Ea()),e&2){let n,a=BS();gC(),NS((n=a.id())===`reveal-card/reveal-card-accents.component`?1:n===`reveal-card/reveal-card-colors.component`?2:n===`reveal-card/reveal-card-full.component`?3:n===`reveal-card/reveal-card-showcase.component`?4:n===`reveal-card/reveal-card-sizes.component`?5:-1)}}var b=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-reveal-card-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,a){n&1&&mv(0,I,6,1,`ng-container`,0),n&2&&Rv(`ngdExampleEnvironment`,a.providers)(`ngdExampleEnvironmentHost`,a.host())},dependencies:[Be,b$1,b$2,u,b$3,b$4],encapsulation:2})}};var H={type:`tabs`,name:`Reveal Card`,slag:`global_reveal-card`,description:`## NbRevealCardComponent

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
`};function U(e,r){if(e&1&&Ov(0,`ngd-reveal-card-examples`,3),e&2){let n=BS(),a=n.$implicit,M=n.host;Rv(`id`,a)(`host`,M)}}function G(e,r){if(e&1&&MS(0,U,1,2,`ngd-reveal-card-examples`,3),e&2){let a=r.$implicit;NS(a.split(`/`)[0]===`reveal-card`?0:-1)}}var C=class e{constructor(){this.frame=H;this.components=j;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-global-reveal-card-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(A)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,a){n&1&&(mv(0,G,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),n&2&&(gC(),Rv(`frame`,a.frame)(`tab`,a.tab),gC(),Rv(`source`,a.components)(`tabs`,a.frame.tabs)(`tab`,a.tab))},dependencies:[Q,_e,K,b],encapsulation:2})}};export{C as default};