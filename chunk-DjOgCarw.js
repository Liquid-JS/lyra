import{t as R}from"./chunk-BY2TJSdJ.js";import"./chunk-BPW8eSFO.js";import{a as _e}from"./chunk-QJaaUgne.js";import"./chunk-r1raC0UU.js";import"./chunk-C6j2sQTI.js";import"./chunk-DYDMWHni.js";import"./chunk-CxtE2WUH.js";import"./chunk-DtnSsf4H.js";import"./chunk-CriE2zhp.js";import"./chunk-7crOzXdJ.js";import"./chunk-DCLsu39I.js";import"./chunk-BDBi0-uO.js";import"./chunk-DaujT0hF.js";import"./chunk-ghyzorfV.js";import"./chunk-CfsDYP1G.js";import{o as re,t as G}from"./chunk-B2iAfbEn.js";import"./chunk-C5kZ43AA.js";import"./chunk-nLjI9ei9.js";import"./chunk-BACtSvo8.js";import"./chunk-C588jLVt.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import"./chunk-B4AElM08.js";import"./chunk-2ExrkMG1.js";import{n as kt,t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import"./chunk-DOd0-1Jd.js";import"./chunk-BQN215Ns.js";import"./chunk-CgCxQHDW.js";import{Di as SS,Na as iC,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-KN54QSWY.js";import"./chunk-BwDOA3gI.js";import"./chunk-Bn-f-Fho.js";import"./chunk-Cl26Ktk2.js";var N={type:`tabs`,name:`Layout`,slag:`global_layout`,description:`## NbLayoutComponent

The page's frame: a header, sidebars, columns and a footer. The components go inside it; it also applies the theme
and holds the overlays.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var x=[{kind:`component`,name:`NbLayoutComponent`,selector:`nb-layout`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-layout>
  <nb-layout-header>Header</nb-layout-header>
  <nb-sidebar>Sidebar</nb-sidebar>
  <nb-layout-column>The page's content.</nb-layout-column>
  <nb-layout-footer>Footer</nb-layout-footer>
</nb-layout>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`layout-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`layout-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`layout-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`layout-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`layout-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`layout-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`layout-min-height`,description:``,value:`100dvh`},{name:`layout-content-width`,description:``,value:`900px`},{name:`layout-window-mode-min-width`,description:``,value:`300px`},{name:`layout-window-mode-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`layout-window-mode-padding-top`,description:``,value:`4.75rem`},{name:`layout-window-shadow`,description:``,value:`0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`,parent:`shadow`},{name:`layout-padding`,description:``,value:`2.25rem`},{name:`layout-medium-padding`,description:``,value:`1.5rem`},{name:`layout-small-padding`,description:``,value:`1rem`},{name:`layout-scrollbar-background-color`,description:``,value:`#f7f9fc`,parent:`scrollbar-background-color`},{name:`layout-scrollbar-color`,description:``,value:`#e4e9f2`,parent:`scrollbar-color`},{name:`layout-scrollbar-width`,description:``,value:`0.3125rem`,parent:`scrollbar-width`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`layout/layout-showcase.component`,files:[`layout/layout-showcase.component.ts`,`layout/layout-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Layout With Footer`,id:`layout/layout-w-footer.component`,files:[`layout/layout-w-footer.component.ts`,`layout/layout-w-footer.component.html`]}},{type:`stacked-example`,content:{name:`Adaptive`,id:`layout/layout-adaptive.component`,files:[`layout/layout-adaptive.component.ts`]}}],props:[{name:`center`,shortDescription:"The columns take the theme's `layout-content-width` and sit in the middle of wider screens.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`restoreScrollTop`,shortDescription:"Scrolls to the top when the router navigates to another path; on by default. A navigation with\n`scroll: 'manual'`, e.g. from a `routerLink` with `scroll=\"manual\"`, keeps its place, as the router's own\nscrolling does. Where the window scrolls rather than the layout, the router's `withInMemoryScrolling` with a\n`scrollPositionRestoration` already scrolls to the top or back to where a page was, and this can be off.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`windowMode`,shortDescription:"The layout, with its sidebars and fixed header, floats like a window: centred, with a margin above it, on\nscreens wider than the theme's `$layout-window-mode-max-width`. The layout scrolls inside, as with `withScroll`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`withScroll`,shortDescription:"The layout's own container scrolls, rather than the page; `windowMode` implies it.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`withScrollValue`,shortDescription:"Whether the scrollbars are on the layout: with `withScroll`, or in window mode.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`withSubheader`,shortDescription:"Whether the layout has a subheader, which `nb-layout-header` sets.",kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLayoutComponent`],isStatic:!1,params:[]},{name:`getDimensions`,isDocsPrivate:!1,shortDescription:"The client and scroll size of what scrolls: the layout's container with `withScroll`, the document otherwise.",description:``,type:[`NbLayoutDimensions`],isStatic:!1,params:[]},{name:`getScrollPosition`,isDocsPrivate:!1,shortDescription:"The scroll position of what scrolls: the layout's container with `withScroll`, the window otherwise.",description:``,type:[`NbScrollPosition`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onResize`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`Event`,shortDescription:``,description:``}]},{name:`onScroll`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`$event`,type:`Event`,shortDescription:``,description:``}]}],slag:`nblayoutcomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutComponent

The page's frame: a header, sidebars, columns and a footer. The components go inside it; it also applies the theme
and holds the overlays.`,title:`NbLayoutComponent`,fragment:`nblayoutcomponent`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`layout/layout-showcase.component`,files:[`layout/layout-showcase.component.ts`,`layout/layout-showcase.component.html`]}},{type:`text`,content:[{source:`\`\`\`html
<nb-layout>
 <nb-layout-header></nb-layout-header>
 <nb-layout-footer></nb-layout-footer>
 <nb-layout-column></nb-layout-column>
 <nb-sidebar></nb-sidebar>
</nb-layout>
\`\`\`
### Installation

Import \`NbLayoutComponent\`, \`NbLayoutHeaderComponent\`, \`NbLayoutColumnComponent\` and \`NbLayoutFooterComponent\` into
your standalone component:
\`\`\`ts
@Component({
  imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent],
})
export class PageComponent { }
\`\`\`

### Usage
The layout is at least as tall as the view port (\`layout-min-height\`). The page scrolls as a whole by default;
with \`withScroll\`, the layout's own container scrolls instead, so the body has no scrollbar. \`windowMode\` turns
the layout into a floating window, centred under a margin on wide screens, and scrolls inside it.

The page's content is in one column, which gets \`role="main"\`, so that screen readers can go to it directly; a
page has a single main landmark, so the layout leaves the choice of column to the page:
\`\`\`html
<nb-layout-column role="main">The page's content.</nb-layout-column>
\`\`\`

Overlays, e.g. dialogs, popovers and toasts, are attached to the layout, so they lie over everything in it. The
layout also applies the theme: on a theme change it puts the theme's \`nb-theme-<name>\` class on the body, which
the theme's styles are scoped to. See [Enable Customizable Theme](theme/customization/enable-customizable-theme).`,title:`html Installation`,fragment:`html-installation`}]},{type:`stacked-example`,content:{name:`Layout With Footer`,id:`layout/layout-w-footer.component`,files:[`layout/layout-w-footer.component.ts`,`layout/layout-w-footer.component.html`]}},{type:`text`,content:[{source:'An app that draws under a phone\'s notch and home bar, with `viewport-fit=cover` in its viewport meta tag, keeps\nthem clear: the header\'s colour reaches the top of the screen with its bar below the notch, an open drawer and a\nfixed footer reach its edges with their content clear of them, and the page and toasts stay inside them, also held\nsideways. The browser gives the insets; a native shell that knows them otherwise sets `--nb-safe-area-top`,\n`--nb-safe-area-right`, `--nb-safe-area-bottom` and `--nb-safe-area-left`.\n\n```html\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />\n```\n\nWith `center`, the columns take the theme\'s `layout-content-width` and sit in the middle of wider screens:\n\n```html\n<nb-layout center>\n  <nb-layout-header>Awesome Company</nb-layout-header>\n\n  <nb-layout-column>\n    Hello World!\n  </nb-layout-column>\n\n  <nb-layout-footer>Contact us</nb-layout-footer>\n</nb-layout>\n```\n\nThe columns pad the page by `layout-padding` from 992 px wide, `layout-medium-padding` below it and\n`layout-small-padding` below 768 px, which a column has as `--nb-layout-padding` at the window\'s width. A page\nwhose blocks run edge to edge, e.g. a hero, gives its column `--nb-layout-column-padding` from the layout, and pads\nits other sections as the column would have:\n```css\nnb-layout:has(app-home) { --nb-layout-column-padding: 0; }\napp-home .section { padding: var(--nb-layout-padding); }\n```\n\nA section that runs edge to edge itself, e.g. a band of colour, pads its content at the sides alone with\n`--nb-layout-gutter`, the column\'s side padding at the window\'s width: `padding-inline: var(--nb-layout-gutter)`.\nIt\'s `layout-gutter`, `layout-medium-gutter` and `layout-small-gutter`, the side of each padding by default.\nThe header is `header-height` tall, padded by `header-padding` at every width, and the footer by `footer-padding`;\na site whose header and footer line up with the page gives them the gutter at the sides:\n```css\nnb-layout { --header-padding: 0 var(--nb-layout-gutter); --footer-padding: 2.5rem var(--nb-layout-gutter) 1.5rem; }\n```\n\nOne layout serves every screen. From `md` up, the header holds the sections as tabs (`nb-route-tabset\noutlet="false"`) and the actions; below it, `*nbShownBelow` shows a menu button that opens a drawer (`nb-sidebar\ndrawer`), `nb-actions collapse="menu"` folds the actions into a menu, and the sections are a tab bar along the bottom\n(`appearance="bar"` in a fixed footer):',title:`An app`,fragment:`an-app`}]},{type:`stacked-example`,content:{name:`Adaptive`,id:`layout/layout-adaptive.component`,files:[`layout/layout-adaptive.component.ts`]}}]},{kind:`component`,name:`NbLayoutHeaderComponent`,selector:`nb-layout-header`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`header-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`header-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`header-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`header-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`header-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`header-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`header-height`,description:``,value:`4.5rem`},{name:`header-padding`,description:``,value:`1.25rem`},{name:`header-shadow`,description:``,value:`0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`,parent:`shadow`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Fixed Header`,id:`layout/layout-fixed-header.component`,files:[`layout/layout-fixed-header.component.ts`,`layout/layout-fixed-header.component.html`]}},{type:`stacked-example`,content:{name:`Subheader`,id:`layout/layout-sidebar-subheader.component`,files:[`layout/layout-sidebar-subheader.component.ts`,`layout/layout-sidebar-subheader.component.html`]}},{type:`stacked-example`,content:{name:`Header and subheader`,id:`layout/layout-subheader.component`,files:[`layout/layout-subheader.component.ts`,`layout/layout-subheader.component.html`]}}],props:[{name:`fixed`,shortDescription:`The header stays at the top of the view port while the page scrolls.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`fixedValue`,shortDescription:"A subheader can't be fixed; the `fixed` input is kept, so it applies again when `subheader` is turned off.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`subheader`,shortDescription:"The header sits beside the sidebar, above the columns; it can't be `fixed`, and the sidebar loses its shadow.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLayoutHeaderComponent`],isStatic:!1,params:[]}],slag:`nblayoutheadercomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutHeaderComponent

The page's header, above the columns and sidebars. A \`fixed\` header stays at the top of the view port while the
page scrolls, and the sidebars start below it:`,title:`NbLayoutHeaderComponent`,fragment:`nblayoutheadercomponent`}]},{type:`stacked-example`,content:{name:`Fixed Header`,id:`layout/layout-fixed-header.component`,files:[`layout/layout-fixed-header.component.ts`,`layout/layout-fixed-header.component.html`]}},{type:`text`,content:[{source:"A `subheader` header sits beside the sidebar, above the columns, rather than above the sidebar:\n```html\n<nb-layout-header subheader></nb-layout-header>\n```",title:`A subheader`,fragment:`a-subheader`}]},{type:`stacked-example`,content:{name:`Subheader`,id:`layout/layout-sidebar-subheader.component`,files:[`layout/layout-sidebar-subheader.component.ts`,`layout/layout-sidebar-subheader.component.html`]}},{type:`text`,content:[{source:`The sidebar then has no shadow, and the header can't be \`fixed\`.

A layout can have both, a fixed header and a subheader:`,title:`The sidebar`,fragment:`the-sidebar`}]},{type:`stacked-example`,content:{name:`Header and subheader`,id:`layout/layout-subheader.component`,files:[`layout/layout-subheader.component.ts`,`layout/layout-subheader.component.html`]}}]},{kind:`component`,name:`NbLayoutColumnComponent`,selector:`nb-layout-column`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Column Left`,id:`layout/layout-column-left.component`,files:[`layout/layout-column-left.component.ts`,`layout/layout-column-left.component.html`]}}],props:[{name:`left`,shortDescription:"Moves the column to the left edge, whatever the direction of the page; `start` takes precedence.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`start`,shortDescription:`Moves the column to the start edge: the left in a left to right page, the right in a right to left one.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[],slag:`nblayoutcolumncomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutColumnComponent

A column of the layout's content, between the sidebars; a layout can have any number. The columns share the width
in the order they're written, in the page's direction; \`start\` moves one to the start edge, \`left\` to the left
edge whatever the direction:`,title:`NbLayoutColumnComponent`,fragment:`nblayoutcolumncomponent`}]},{type:`stacked-example`,content:{name:`Column Left`,id:`layout/layout-column-left.component`,files:[`layout/layout-column-left.component.ts`,`layout/layout-column-left.component.html`]}}]},{kind:`component`,name:`NbLayoutFooterComponent`,selector:`nb-layout-footer`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`footer-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`footer-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`footer-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`footer-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`footer-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`footer-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`footer-text-highlight-color`,description:``,value:`#3469d1`,parent:`text-primary-color`},{name:`footer-padding`,description:``,value:`1.25rem`},{name:`footer-divider-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`footer-divider-style`,description:``,value:`solid`,parent:`divider-style`},{name:`footer-divider-width`,description:``,value:`1px`,parent:`divider-width`},{name:`footer-shadow`,description:``,value:`0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`,parent:`shadow`}]}],liveExamples:[],props:[{name:`fixed`,shortDescription:`The footer stays at the bottom of the view port while the columns scroll past it.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLayoutFooterComponent`],isStatic:!1,params:[]}],slag:`nblayoutfootercomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutFooterComponent

The page's footer, under the columns, beside the sidebars. A \`fixed\` footer stays at the bottom of the view port
while the columns scroll past it, clear of a phone's home bar, e.g. with a phone's navigation in it, shown only on
narrow screens with \`*nbShownBelow\`:`,title:`NbLayoutFooterComponent`,fragment:`nblayoutfootercomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-layout-footer fixed *nbShownBelow="'md'">
  <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
</nb-layout-footer>
\`\`\`

A fixed footer's height is \`--nb-layout-footer-height\` on the layout, for what the page fixes above it, e.g. a
booking bar over a phone's tab bar: \`bottom: var(--nb-layout-footer-height, 0px)\`. It follows the footer's size, and
goes with the footer.`,title:`html A`,fragment:`html-a`}]}]},{kind:`directive`,name:`NbShownAboveDirective`,selector:`[nbShownAbove]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbShownAbove`,shortDescription:"The media breakpoint, e.g. `md`, 768 px wide unless the app sets others (`DEFAULT_MEDIA_BREAKPOINTS`).",kind:`input`,type:`string`,isStatic:!1,required:!0,control:{kind:`text`}}],methods:[{name:`constructor`,isDocsPrivate:!1,inherited:`NbBaseBreakpointDirective.constructor`,shortDescription:``,description:``,type:[`NbShownAboveDirective`],isStatic:!1,params:[]}],slag:`nbshownabovedirective`,overview:[{type:`text`,content:[{source:`## NbShownAboveDirective

Shows its content only while the window is as wide as a media breakpoint or wider, e.g. a header's tabs, where a
phone has them along the bottom:`,title:`NbShownAboveDirective`,fragment:`nbshownabovedirective`}]},{type:`text`,content:[{source:'```html\n<nb-route-tabset *nbShownAbove="\'md\'" [tabs]="sections" outlet="false" />\n```\n\nUntil `nb-layout` measures the window, e.g. on the server, the content is shown. Import `NbShownAboveDirective`\ninto your standalone component.',title:`html Until`,fragment:`html-until`}]}]},{kind:`directive`,name:`NbShownBelowDirective`,selector:`[nbShownBelow]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbShownBelow`,shortDescription:"The media breakpoint, e.g. `md`, 768 px wide unless the app sets others (`DEFAULT_MEDIA_BREAKPOINTS`).",kind:`input`,type:`string`,isStatic:!1,required:!0,control:{kind:`text`}}],methods:[{name:`constructor`,isDocsPrivate:!1,inherited:`NbBaseBreakpointDirective.constructor`,shortDescription:``,description:``,type:[`NbShownBelowDirective`],isStatic:!1,params:[]}],slag:`nbshownbelowdirective`,overview:[{type:`text`,content:[{source:`## NbShownBelowDirective

Shows its content only while the window is narrower than a media breakpoint, e.g. a phone's navigation along the
bottom, or the button that opens a phone's drawer:`,title:`NbShownBelowDirective`,fragment:`nbshownbelowdirective`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-layout-footer fixed *nbShownBelow="'md'">
  <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
</nb-layout-footer>
\`\`\`

Until \`nb-layout\` measures the window, e.g. on the server, the content isn't shown. Import \`NbShownBelowDirective\`
into your standalone component.`,title:`html Until`,fragment:`html-until`}]}]},{kind:`directive`,name:`NbLtrDirective`,selector:`[nbLtr]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`constructor`,isDocsPrivate:!1,inherited:`NbBaseLayoutDirectionDirective.constructor`,shortDescription:``,description:``,type:[`NbLtrDirective`],isStatic:!1,params:[]}],slag:`nbltrdirective`,overview:[{type:`text`,content:[{source:`## NbLtrDirective

Shows its content only while the layout's direction is left to right; see \`NbLayoutDirectionService\`.`,title:`NbLtrDirective`,fragment:`nbltrdirective`}]},{type:`text`,content:[{source:"```html\n<div *nbLtr>Shown in a left to right page</div>\n```",title:`html Shown`,fragment:`html-shown`}]}]},{kind:`directive`,name:`NbRtlDirective`,selector:`[nbRtl]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`constructor`,isDocsPrivate:!1,inherited:`NbBaseLayoutDirectionDirective.constructor`,shortDescription:``,description:``,type:[`NbRtlDirective`],isStatic:!1,params:[]}],slag:`nbrtldirective`,overview:[{type:`text`,content:[{source:`## NbRtlDirective

Shows its content only while the layout's direction is right to left; see \`NbLayoutDirectionService\`.`,title:`NbRtlDirective`,fragment:`nbrtldirective`}]},{type:`text`,content:[{source:"```html\n<div *nbRtl>Shown in a right to left page</div>\n```",title:`html Shown`,fragment:`html-shown`}]}]}];var S={"layout/layout-showcase.component.ts":`import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-showcase',
    templateUrl: './layout-showcase.component.html',
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent]
})
export class LayoutShowcaseComponent {}
`,"layout/layout-showcase.component.html":`<nb-layout>
    <nb-layout-header>Awesome Company</nb-layout-header>
    <nb-layout-column class="colored-column-warning">Left column</nb-layout-column>
    <nb-layout-column class="colored-column-danger">Right column</nb-layout-column>
</nb-layout>
`,"layout/layout-w-footer.component.ts":`import { Component } from '@angular/core'
import {
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-w-footer-showcase',
    templateUrl: './layout-w-footer.component.html',
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent]
})
export class LayoutWFooterComponent {}
`,"layout/layout-w-footer.component.html":`<nb-layout>
    <nb-layout-header>Awesome Company</nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
    <nb-layout-footer>Contact us</nb-layout-footer>
</nb-layout>
`,"layout/layout-adaptive.component.ts":`import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, IsActiveMatchOptions } from '@angular/router'
import { map } from 'rxjs'
import {
    NbActionComponent,
    NbActionsComponent,
    NbButtonComponent,
    NbIconComponent,
    NbMenuComponent,
    NbRouteTabsetComponent,
    NbSearchComponent,
    NbSearchService,
    NbSidebarService,
    NbUserComponent,
    type NbMenuItem,
    type NbRouteTab,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    NbShownBelowDirective,
    NbShownAboveDirective,
    NbSidebarComponent,
    NbSidebarHeaderComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbCardHeaderComponent
} from '@liquid-js/lyr-core'

/**
 * One layout for every screen: from \`md\` up, the header holds the brand, the sections as tabs, the actions and the
 * user; below it, a menu button opens a drawer with the account's links, the actions fold into a menu, and the
 * sections are a tab bar along the bottom. Search is an action, so it folds too: it opens a search that draws no button
 * of its own. On a dark header, the menu button is \`status="control"\`, in the header's light text colour.
 */
@Component({
    selector: 'nb-layout-adaptive',
    template: \`
    <nb-layout>
      <nb-layout-header fixed>
        <button *nbShownBelow="'md'" nbButton ghost type="button" aria-label="Open the menu"
          (click)="sidebar.toggle(false, 'drawer')">
          <nb-icon icon="menu-outline" />
        </button>
        <span class="brand">Acme</span>
        <nb-route-tabset *nbShownAbove="'md'" class="sections" [tabs]="headerSections" [activeLinkOptions]="activeLinkOptions" outlet="false" />
        <nb-actions size="small" collapse="menu" below="md" class="actions">
          <nb-action icon="search-outline" title="Search" (click)="search.activateSearch(undefined, 'adaptive')" />
          <nb-action icon="bell-outline" title="Notifications" badgeDot badgeStatus="danger" />
          <nb-action *nbShownAbove="'md'">
            <nb-user name="Jane Doe" title="Designer" size="small" />
          </nb-action>
        </nb-actions>
        <nb-search [button]="false" tag="adaptive" type="rotate-layout" />
      </nb-layout-header>

      <nb-sidebar *nbShownBelow="'md'" fixed drawer tag="drawer" state="collapsed" closeOnNavigation>
        <nb-sidebar-header>
          <nb-user name="Jane Doe" title="Designer" size="large" />
        </nb-sidebar-header>
        <nb-menu [items]="account" />
      </nb-sidebar>

      <nb-layout-column>
        <nb-card>
          <nb-card-header>{{ section() }}</nb-card-header>
          <nb-card-body>The page's content. Narrower than 768 px, the page takes the phone's layout.</nb-card-body>
        </nb-card>
      </nb-layout-column>

      <nb-layout-footer *nbShownBelow="'md'" fixed>
        <nb-route-tabset [tabs]="sections" [activeLinkOptions]="activeLinkOptions" outlet="false" appearance="bar" />
      </nb-layout-footer>
    </nb-layout>
  \`,
    styles: \`
    .brand {
      font-weight: 700;
      margin-inline-end: 2rem;
    }

    /* In the header, the tabs' line is the header's edge, and they take the room between the brand and the actions. */
    .sections {
      --route-tabset-divider-width: 0;

      flex: 1;
      margin-inline-end: 2rem;
    }

    .actions {
      margin-inline-start: auto;
    }
  \`,
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbLayoutFooterComponent,
        NbLayoutHeaderComponent,
        NbShownBelowDirective,
        NbShownAboveDirective,
        NbSidebarComponent,
        NbSidebarHeaderComponent,
        NbMenuComponent,
        NbActionsComponent,
        NbActionComponent,
        NbButtonComponent,
        NbIconComponent,
        NbUserComponent,
        NbRouteTabsetComponent,
        NbSearchComponent,
        NbCardComponent,
        NbCardBodyComponent,
        NbCardHeaderComponent
    ]
})
export class LayoutAdaptiveComponent {
    readonly sidebar = inject(NbSidebarService)
    readonly search = inject(NbSearchService)

    // The sections are this page with a query parameter here, Today the page without one; an app's are its routes,
    // e.g. \`/inbox\`.
    readonly sections: NbRouteTab[] = [
        { title: 'Today', icon: 'home-outline', route: [], queryParams: { section: null } },
        { title: 'Inbox', icon: 'email-outline', route: [], queryParams: { section: 'inbox' }, badgeText: '3', badgeStatus: 'danger' },
        { title: 'Projects', icon: 'folder-outline', route: [], queryParams: { section: 'projects' } },
        { title: 'Reports', icon: 'bar-chart-outline', route: [], queryParams: { section: 'reports' } }
    ]

    // A tab is active on its section: the page with its query, which route tabs ignore by default.
    readonly activeLinkOptions: IsActiveMatchOptions = { paths: 'exact', queryParams: 'exact', matrixParams: 'ignored', fragment: 'ignored' }

    // The header's tabs are titles alone; the phone's bar has the icons too.
    readonly headerSections = this.sections.map(({ icon: _icon, ...tab }) => tab)

    readonly account: NbMenuItem[] = [
        { title: 'Profile', icon: 'person-outline' },
        { title: 'Settings', icon: 'settings-2-outline' },
        { title: 'Sign out', icon: 'log-out-outline' }
    ]

    private readonly query = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('section') ?? 'today')))
    protected readonly section = computed(() => this.sections.find((tab) => (tab.queryParams?.['section'] ?? 'today') === this.query())?.title ?? 'Today')
}
`,"layout/layout-fixed-header.component.ts":`import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-fixed-header',
    templateUrl: './layout-fixed-header.component.html',
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent]
})
export class LayoutFixedHeaderComponent {}
`,"layout/layout-fixed-header.component.html":`<nb-layout>
    <nb-layout-header fixed>Awesome Company</nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
</nb-layout>
`,"layout/layout-sidebar-subheader.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbMenuItem,
    NbSidebarComponent,
    NbSidebarService
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-sidebar-subheader',
    templateUrl: './layout-sidebar-subheader.component.html',
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbMenuComponent,
        NbSidebarComponent
    ]
})
export class LayoutSidebarSubheaderComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(true)
    }
}
`,"layout/layout-sidebar-subheader.component.html":`<nb-layout>
    <nb-layout-header subheader>
        <button nbButton
            ghost
            type="button"
            aria-label="Toggle the sidebar"
            (click)="toggle()"><nb-icon icon="menu-outline" /></button>
    </nb-layout-header>

    <nb-sidebar state="compacted">
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column class="colored-column-basic">Layout Content</nb-layout-column>
</nb-layout>
`,"layout/layout-subheader.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbActionComponent,
    NbActionsComponent,
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbMenuItem,
    NbSidebarComponent,
    NbSidebarService
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-subheader',
    templateUrl: './layout-subheader.component.html',
    imports: [
        NbActionComponent,
        NbActionsComponent,
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbMenuComponent,
        NbSidebarComponent
    ]
})
export class LayoutSubheaderComponent {
    private readonly sidebarService = inject(NbSidebarService)

    readonly items: NbMenuItem[] = [
        { title: 'Home', icon: 'home-outline' },
        { title: 'Projects', icon: 'folder-outline' },
        { title: 'Account', icon: 'person-outline' }
    ]

    toggle() {
        this.sidebarService.toggle(true)
    }
}
`,"layout/layout-subheader.component.html":`<nb-layout>
    <nb-layout-header fixed>
        <button nbButton
            ghost
            type="button"
            aria-label="Toggle the sidebar"
            (click)="toggle()"><nb-icon icon="menu-outline" /></button>
    </nb-layout-header>

    <nb-layout-header subheader>
        <nb-actions>
            <nb-action icon="home-outline"
                title="Home" />
            <nb-action icon="search-outline"
                title="Search" />
            <nb-action icon="edit-outline"
                title="Edit" />
        </nb-actions>
    </nb-layout-header>

    <nb-sidebar state="compacted">
        <nb-menu [items]="items" />
    </nb-sidebar>

    <nb-layout-column class="colored-column-basic">Layout Content</nb-layout-column>
</nb-layout>
`,"layout/layout-column-left.component.ts":`import { Component } from '@angular/core'
import { NbLayoutComponent, NbLayoutColumnComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-column-left',
    templateUrl: './layout-column-left.component.html',
    imports: [NbLayoutComponent, NbLayoutColumnComponent]
})
export class LayoutColumnLeftComponent {}
`,"layout/layout-column-left.component.html":`<nb-layout>
    <nb-layout-column class="colored-column-warning">Second</nb-layout-column>
    <nb-layout-column class="colored-column-info">Third</nb-layout-column>
    <nb-layout-column left
        class="colored-column-success">First (but third in template)</nb-layout-column>
</nb-layout>
`};function D(o,n){if(o&1&&bv(0,`ngd-layout-examples`,3),o&2){let e=SS(),t=e.$implicit,L=e.host;wv(`id`,t)(`host`,L)}}function k(o,n){if(o&1&&hS(0,D,1,2,`ngd-layout-examples`,3),o&2){let t=n.$implicit;mS(t.split(`/`)[0]===`layout`?0:-1)}}var l=class o{constructor(){this.frame=N;this.components=x;this.tab=kt()}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=Y_({type:o,selectors:[[`ngd-components-global-layout-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(S)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(av(0,k,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,R],encapsulation:2})}};export{l as default};