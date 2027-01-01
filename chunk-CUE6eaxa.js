import{t as d}from"./chunk-Da9EvmMO.js";import{t as c}from"./chunk-DVfSGUx4.js";import{t as l}from"./chunk-saiJ3Csz.js";import"./chunk-CsTkNvt4.js";import{a as _e,n as Be}from"./chunk-ZrYJMKdR.js";import"./chunk-KS-nXC4r.js";import"./chunk-BwARwfYn.js";import{a as ce,t as K}from"./chunk-C8SDqRt-.js";import"./chunk-DGu7X8l8.js";import"./chunk-BWi7_7_t.js";import"./chunk-CgRHj74O.js";import"./chunk-Decqfp1R.js";import"./chunk-Bxv8DYAf.js";import"./chunk-08KWvCs0.js";import"./chunk-2cEp527k.js";import"./chunk-B719syoS.js";import"./chunk-Ce80mnc6.js";import{n as kt,t as Q}from"./chunk-Ds2d1v0A.js";import"./chunk-Gannlx1g.js";import"./chunk-D5MI1JuB.js";import"./chunk-Bp_mX1al.js";import"./chunk-DudlWmzb.js";import"./chunk-B0CvoBEg.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-XFVKVA54.js";import"./chunk-DylDBtUf.js";import"./chunk-CUa1i6Lc.js";import"./chunk-CtkrcXcD.js";import"./chunk-D2N1oWE4.js";function j(t,o){t&1&&Ov(0,`nb-empty-state-showcase`)}function q(t,o){t&1&&Ov(0,`nb-empty-state-folder`)}function F(t,o){t&1&&Ov(0,`nb-empty-state-card`)}function z(t,o){if(t&1&&(jd(0),MS(1,j,1,0,`nb-empty-state-showcase`)(2,q,1,0,`nb-empty-state-folder`)(3,F,1,0,`nb-empty-state-card`),Ea()),t&2){let e,n=BS();gC(),NS((e=n.id())===`empty-state/empty-state-showcase.component`?1:e===`empty-state/empty-state-folder.component`?2:e===`empty-state/empty-state-card.component`?3:-1)}}var y=class t{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-empty-state-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,n){e&1&&mv(0,z,4,1,`ng-container`,0),e&2&&Rv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,d,c,l],encapsulation:2})}};var k={type:`tabs`,name:`Empty State`,slag:`more_empty-state`,description:`## NbEmptyStateComponent

Stands in for content there's none of, e.g. a search with no results, an empty folder, or a list with nothing in it
yet: an icon, a title, a description and actions, centred in the space it's given. Platforms have the same, e.g.
GNOME's status page, KDE's placeholder message and Apple's content-unavailable view.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var B=[{kind:`component`,name:`NbEmptyStateComponent`,selector:`nb-empty-state`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-empty-state icon="folder-outline">
  <nb-empty-state-title>This folder is empty</nb-empty-state-title>
  <nb-empty-state-description>Files you add to it show here.</nb-empty-state-description>
  <nb-empty-state-actions>
    <button nbButton status="primary">Upload files</button>
  </nb-empty-state-actions>
</nb-empty-state>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`empty-state-padding`,description:``,value:`2.5rem 1.5rem`},{name:`empty-state-text-max-width`,description:``,value:`22rem`},{name:`empty-state-icon-size`,description:``,value:`4rem`},{name:`empty-state-icon-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`empty-state-icon-gap`,description:``,value:`1rem`},{name:`empty-state-title-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`empty-state-title-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-heading-5-font-family`},{name:`empty-state-title-font-size`,description:``,value:`1.375rem`,parent:`text-heading-5-font-size`},{name:`empty-state-title-font-weight`,description:``,value:`700`,parent:`text-heading-5-font-weight`},{name:`empty-state-title-line-height`,description:``,value:`2rem`,parent:`text-heading-5-line-height`},{name:`empty-state-text-gap`,description:``,value:`0.5rem`},{name:`empty-state-description-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`empty-state-description-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`empty-state-description-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`empty-state-description-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`empty-state-description-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`empty-state-actions-margin`,description:``,value:`1.25rem`},{name:`empty-state-actions-gap`,description:``,value:`0.5rem`}]}],liveExamples:[{type:`stacked-example`,content:{name:`No results`,id:`empty-state/empty-state-showcase.component`,files:[`empty-state/empty-state-showcase.component.ts`,`empty-state/empty-state-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Empty folder`,id:`empty-state/empty-state-folder.component`,files:[`empty-state/empty-state-folder.component.ts`,`empty-state/empty-state-folder.component.html`]}},{type:`stacked-example`,content:{name:`In a card`,id:`empty-state/empty-state-card.component`,files:[`empty-state/empty-state-card.component.ts`,`empty-state/empty-state-card.component.html`]}}],props:[{name:`icon`,shortDescription:"The icon over the title, e.g. `search-outline`: its name in the default pack, or an `NbIconConfig`.",kind:`input`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[],slag:`nbemptystatecomponent`,overview:[{type:`text`,content:[{source:`## NbEmptyStateComponent

Stands in for content there's none of, e.g. a search with no results, an empty folder, or a list with nothing in it
yet: an icon, a title, a description and actions, centred in the space it's given. Platforms have the same, e.g.
GNOME's status page, KDE's placeholder message and Apple's content-unavailable view.`,title:`NbEmptyStateComponent`,fragment:`nbemptystatecomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-empty-state icon="search-outline">
  <nb-empty-state-title><h2>No results</h2></nb-empty-state-title>
  <nb-empty-state-description>Nothing matches \u201Cquarterly report\u201D.</nb-empty-state-description>
  <nb-empty-state-actions>
    <button nbButton status="primary">Search all folders</button>
  </nb-empty-state-actions>
</nb-empty-state>
\`\`\``,title:`html No`,fragment:`html-no`}]},{type:`stacked-example`,content:{name:`No results`,id:`empty-state/empty-state-showcase.component`,files:[`empty-state/empty-state-showcase.component.ts`,`empty-state/empty-state-showcase.component.html`]}},{type:`text`,content:[{source:`Each part is optional, and the parts show in the markup's order. It fills its container, also as a flex item, and
centres its parts both ways, with its text at most \`empty-state-text-max-width\` wide. In place of the icon, a
picture before the title, e.g. an illustration, takes the icon's place and gap.`,title:`Each part`,fragment:`each-part`}]},{type:`stacked-example`,content:{name:`Empty folder`,id:`empty-state/empty-state-folder.component`,files:[`empty-state/empty-state-folder.component.ts`,`empty-state/empty-state-folder.component.html`]}},{type:`text`,content:[{source:`In a card or a pane, it fills the space the content would have:`,title:`In a`,fragment:`in-a`}]},{type:`stacked-example`,content:{name:`In a card`,id:`empty-state/empty-state-card.component`,files:[`empty-state/empty-state-card.component.ts`,`empty-state/empty-state-card.component.html`]}},{type:`text`,content:[{source:`The icon is decoration, hidden from screen readers. The title is a heading only with one in it, so that headings
follow the page's outline. Where an empty state replaces results as the user types, e.g. in a search, put it in the
element the results are in and give that element \`role="status"\`, so screen readers read it when it shows.`,title:`The icon`,fragment:`the-icon`}]}]},{kind:`component`,name:`NbEmptyStateTitleComponent`,selector:`nb-empty-state-title`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbemptystatetitlecomponent`,overview:[{type:`text`,content:[{source:`## NbEmptyStateTitleComponent

The title of an \`nb-empty-state\`, e.g. "No results". It's text, not a heading: put a heading in it, at the level
the page's outline needs, when the empty state stands for a page's or a pane's content; the heading takes the
title's type whatever its level.`,title:`NbEmptyStateTitleComponent`,fragment:`nbemptystatetitlecomponent`}]}]},{kind:`component`,name:`NbEmptyStateDescriptionComponent`,selector:`nb-empty-state-description`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbemptystatedescriptioncomponent`,overview:[{type:`text`,content:[{source:`## NbEmptyStateDescriptionComponent

What an \`nb-empty-state\` means and what to do about it, under its title, e.g. "Try other words".`,title:`NbEmptyStateDescriptionComponent`,fragment:`nbemptystatedescriptioncomponent`}]}]},{kind:`component`,name:`NbEmptyStateActionsComponent`,selector:`nb-empty-state-actions`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbemptystateactionscomponent`,overview:[{type:`text`,content:[{source:`## NbEmptyStateActionsComponent

The buttons of an \`nb-empty-state\`, under its text, e.g. "Create a folder", centred and wrapping as they need.`,title:`NbEmptyStateActionsComponent`,fragment:`nbemptystateactionscomponent`}]}]}];var P={"empty-state/empty-state-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-showcase',
    templateUrl: './empty-state-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateShowcaseComponent {}
`,"empty-state/empty-state-showcase.component.html":`<nb-card>
    <nb-card-body role="status">
        <nb-empty-state icon="search-outline">
            <nb-empty-state-title>No results</nb-empty-state-title>
            <nb-empty-state-description>Nothing matches \u201Cquarterly report\u201D. Try other words, or search all
                folders.</nb-empty-state-description>
            <nb-empty-state-actions>
                <button nbButton
                    type="button"
                    status="primary">Search all folders</button>
            </nb-empty-state-actions>
        </nb-empty-state>
    </nb-card-body>
</nb-card>
`,"empty-state/empty-state-folder.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-folder',
    templateUrl: './empty-state-folder.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateFolderComponent {}
`,"empty-state/empty-state-folder.component.html":`<nb-card>
    <nb-card-body>
        <nb-empty-state icon="folder-outline">
            <nb-empty-state-title>
                <h2>This folder is empty</h2>
            </nb-empty-state-title>
            <nb-empty-state-description>
                <p>Files you add to \u201CProjects\u201D show here.</p>
                <p>Drop files on this page, or upload them from your device.</p>
            </nb-empty-state-description>
            <nb-empty-state-actions>
                <button nbButton
                    type="button"
                    status="primary">Upload files</button>
                <button nbButton
                    type="button"
                    status="basic">New folder</button>
            </nb-empty-state-actions>
        </nb-empty-state>
    </nb-card-body>
</nb-card>
`,"empty-state/empty-state-card.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-card',
    templateUrl: './empty-state-card.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateCardComponent {}
`,"empty-state/empty-state-card.component.html":`<nb-card size="medium">
    <nb-card-header>Invoices</nb-card-header>
    <nb-card-body>
        <nb-empty-state icon="file-text-outline">
            <nb-empty-state-title>No invoices yet</nb-empty-state-title>
            <nb-empty-state-description>Invoices you send to your customers show here.</nb-empty-state-description>
            <nb-empty-state-actions>
                <button nbButton
                    type="button"
                    size="small"
                    status="primary">Create invoice</button>
            </nb-empty-state-actions>
        </nb-empty-state>
    </nb-card-body>
</nb-card>
`};function H(t,o){if(t&1&&Ov(0,`ngd-empty-state-examples`,3),t&2){let e=BS(),n=e.$implicit,I=e.host;Rv(`id`,n)(`host`,I)}}function U(t,o){if(t&1&&MS(0,H,1,2,`ngd-empty-state-examples`,3),t&2){let n=o.$implicit;NS(n.split(`/`)[0]===`empty-state`?0:-1)}}var b=class t{constructor(){this.frame=k;this.components=B;this.tab=kt()}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-components-more-empty-state-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(P)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,n){e&1&&(mv(0,U,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),e&2&&(gC(),Rv(`frame`,n.frame)(`tab`,n.tab),gC(),Rv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,K,y],encapsulation:2})}};export{b as default};