import{t as h}from"./chunk-imWBP6qP.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-D0ogMWiU.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function M(e,o){e&1&&bv(0,`nb-toc-showcase`)}function q(e,o){if(e&1&&(Fd(0),hS(1,M,1,0,`nb-toc-showcase`),Ia()),e&2){let n=SS();iC(),mS(n.id()===`toc/toc-showcase.component`?1:-1)}}var d=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-toc-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,n){t&1&&av(0,q,2,1,`ng-container`,0),t&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,h],encapsulation:2})}};var E={type:`tabs`,name:`Table of Contents`,slag:`navigation_table-of-contents`,description:`## NbTocComponent

Lists the headings of a page and shows which section is in view (scroll-spy).`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var D=[{kind:`component`,name:`NbTocComponent`,selector:`nb-toc`,module:`@liquid-js/lyr-core`,playground:[{markup:`<article #article>
  <h2>Installation</h2>
  <p>Add the packages with your package manager.</p>
  <h2>Configuration</h2>
  <h3>Themes</h3>
  <p>Pick one of the built-in themes, or register your own.</p>
  <h3>Icons</h3>
  <p>Register an icon pack.</p>
  <h2>Usage</h2>
  <p>Import the components you need.</p>
</article>
<nb-toc [container]="article" />`}],projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`toc-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-2-font-family`},{name:`toc-text-font-size`,description:``,value:`0.8125rem`,parent:`text-paragraph-2-font-size`},{name:`toc-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-2-font-weight`},{name:`toc-text-line-height`,description:``,value:`1.125rem`,parent:`text-paragraph-2-line-height`},{name:`toc-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`toc-item-padding`,description:``,value:`0.25rem,0.75rem`},{name:`toc-item-indent`,description:``,value:`0.75rem`},{name:`toc-border-width`,description:``,value:`0.125rem`},{name:`toc-border-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`toc-hover-text-color`,description:``,value:`#5c89e4`,parent:`link-text-hover-color`},{name:`toc-focus-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`toc-active-text-color`,description:``,value:`#3469d1`,parent:`text-primary-color`},{name:`toc-active-border-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`toc-outline-width`,description:``,value:`0.375rem`,parent:`outline-width`},{name:`toc-outline-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`outline-color`},{name:`toc-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`toc/toc-showcase.component`,files:[`toc/toc-showcase.component.ts`,`toc/toc-showcase.component.html`,`toc/toc-showcase.component.scss`]}}],props:[{name:`aria-label`,shortDescription:`Names the navigation landmark; "Table of contents" by default.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`container`,shortDescription:`The element with the headings.`,kind:`input`,type:`HTMLElement`,isStatic:!1,required:!0},{name:`nested`,shortDescription:`Nests the headings by level, which it does by default; without it, they're one flat list.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`selector`,shortDescription:`A selector for the headings to list; empty headings are skipped.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:`h2, h3`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbTocComponent`],isStatic:!1,params:[]},{name:`onLinkClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`MouseEvent`,shortDescription:``,description:``},{name:`entry`,type:`NbTocEntry`,shortDescription:``,description:``}]}],slag:`nbtoccomponent`,overview:[{type:`text`,content:[{source:`## NbTocComponent

Lists the headings of a page and shows which section is in view (scroll-spy).`,title:`NbTocComponent`,fragment:`nbtoccomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<article #article>
  <h2>Installation</h2>
  ...
</article>
<nb-toc [container]="article" />
\`\`\``,title:`html Installation`,fragment:`html-installation`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`toc/toc-showcase.component`,files:[`toc/toc-showcase.component.ts`,`toc/toc-showcase.component.html`,`toc/toc-showcase.component.scss`]}},{type:`text`,content:[{source:"It lists the `h2` and `h3` headings in `container`, nested by level, and follows them as the content changes;\n`selector` picks other headings. Headings without an `id` get one from their text, so the links work.\n\nA link scrolls to its heading and focuses it, and the URL gets the heading's `id` as its fragment. A heading in a\nscrolling element, e.g. an article beside the list, scrolls in it alone; the page stays where it is. The links are\nto the router's current URL, its query kept, so the list can sit in a parent route's component, e.g. a docs shell\naround its pages. Their navigation tells the router not to scroll (`scroll: 'manual'`), so the anchor scrolling of\n`withInMemoryScrolling` doesn't jump over the list's smooth scroll. A page opened with a fragment, e.g. from a\nshared link, is still the router's to scroll: it scrolls the window alone, by its `scrollOffset` rather than the\nheading's `scroll-margin-top`.\n\nThe current section follows how far the area that scrolls, the window or a scrolling element such as\n`nb-layout`'s, has scrolled: each heading's place in the content, mapped onto the scroll range in proportion, so\nevery section gets a turn on a short page and the last is current at the end, while on a long page a section's turn\ncomes about as its heading reaches the top. A heading's `scroll-margin-top`, e.g. for a fixed header, counts as\nabove it. Before any heading's turn the first section is current. Its link has `aria-current=\"location\"`.",title:`It lists`,fragment:`it-lists`}]}]}];var P={"toc/toc-showcase.component.ts":`import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbTocComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toc-showcase',
    templateUrl: './toc-showcase.component.html',
    styleUrls: ['./toc-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbTocComponent]
})
export class TocShowcaseComponent {}
`,"toc/toc-showcase.component.html":`<nb-card>
    <nb-card-body class="page">
        <article #article>
            <h2>Installation</h2>
            <p>Add the packages with your package manager, then import the theme styles once in your global stylesheet.</p>
            <p>The schematic sets up the styles, the theme module and the icons for you.</p>
            <h2>Configuration</h2>
            <p>Lyra is configured with providers in the application config.</p>
            <h3>Themes</h3>
            <p>Pick one of the built-in themes, or register your own with its own colours and fonts.</p>
            <p>Themes switch at runtime, so users can choose a dark theme.</p>
            <h3>Icons</h3>
            <p>Register an icon pack, or use the essential icons that the components need.</p>
            <h2>Usage</h2>
            <p>Import the components you need into your standalone components.</p>
            <p>Every component works by keyboard, and its styles come from the theme.</p>
            <h2>Accessibility</h2>
            <p>Controls are labelled, landmarks are named, and focus is visible in every theme.</p>
            <h2>Questions</h2>
            <p>Ask in the discussions, or open an issue with a reproduction.</p>
        </article>
        <nb-toc [container]="article" />
    </nb-card-body>
</nb-card>
`,"toc/toc-showcase.component.scss":`.page {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: flex-start;
}

// The article scrolls in the example, so the current section changes as it does; where there's no room for the
// contents beside it, e.g. on a phone, they go below it.
article {
    flex: 1 1 16rem;
    min-width: 0;
    height: 16rem;
    overflow-y: auto;
}

h2,
h3 {
    margin-top: 1.5rem;

    &:first-child {
        margin-top: 0;
    }
}

nb-toc {
    flex: 0 0 12rem;
}
`};function L(e,o){if(e&1&&bv(0,`ngd-toc-examples`,3),e&2){let t=SS(),n=t.$implicit,I=t.host;wv(`id`,n)(`host`,I)}}function O(e,o){if(e&1&&hS(0,L,1,2,`ngd-toc-examples`,3),e&2){let n=o.$implicit;mS(n.split(`/`)[0]===`toc`?0:-1)}}var g=class e{constructor(){this.frame=E;this.components=D;this.tab=kt()}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-navigation-table-of-contents-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(P)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,n){t&1&&(av(0,O,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),t&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G,d],encapsulation:2})}};export{g as default};