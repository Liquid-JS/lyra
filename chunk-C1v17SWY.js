import{t as H}from"./chunk-zQ8kYY3k.js";import"./chunk-CPp7ck8R.js";import{a as _e}from"./chunk-ZrYJMKdR.js";import"./chunk-KS-nXC4r.js";import"./chunk-DQ8w14hq.js";import"./chunk-BaN1akbw.js";import"./chunk-CXJS2T8j.js";import"./chunk-9Epz11zi.js";import"./chunk-CCnsZBR7.js";import"./chunk-CNaT7N0T.js";import"./chunk-BN33hWMu.js";import"./chunk-DEesr7id.js";import"./chunk-BuO8wHiQ.js";import"./chunk-DrtG7Eyd.js";import"./chunk-BPFVIauG.js";import"./chunk-CoI6K-3D.js";import"./chunk-DtWirQrT.js";import"./chunk-Tx1Ytoej.js";import"./chunk-033d81ii.js";import"./chunk-CggBhzna.js";import"./chunk-BwARwfYn.js";import{a as ce,t as K}from"./chunk-C8SDqRt-.js";import"./chunk-DGu7X8l8.js";import"./chunk-BWi7_7_t.js";import"./chunk-CgRHj74O.js";import"./chunk-Decqfp1R.js";import"./chunk-CuY5kbbD.js";import"./chunk-BPXteOCN.js";import"./chunk-Bxv8DYAf.js";import"./chunk-08KWvCs0.js";import"./chunk-2cEp527k.js";import"./chunk-B719syoS.js";import"./chunk-Ce80mnc6.js";import{n as kt,t as Q}from"./chunk-Ds2d1v0A.js";import"./chunk-Gannlx1g.js";import"./chunk-D5MI1JuB.js";import"./chunk-Bp_mX1al.js";import"./chunk-DudlWmzb.js";import"./chunk-DhdFM_Vi.js";import"./chunk-BKFG5VRH.js";import"./chunk-B0CvoBEg.js";import"./chunk-DfQ94g_K.js";import"./chunk-ndcY4AH9.js";import"./chunk-CNhchtBR.js";import{Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-XFVKVA54.js";import"./chunk-DylDBtUf.js";import"./chunk-CUa1i6Lc.js";import"./chunk-CtkrcXcD.js";import"./chunk-D2N1oWE4.js";var N={type:`tabs`,name:`Layout`,slag:`global_layout`,description:`## NbLayoutComponent

The page's frame: a header, sidebars, columns and a footer. The components go inside it; it also applies the theme
and holds the overlays.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var x=[{kind:`component`,name:`NbLayoutComponent`,selector:`nb-layout`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-layout>
  <nb-layout-header>Header</nb-layout-header>
  <nb-sidebar>Sidebar</nb-sidebar>
  <nb-layout-column>The page's content.</nb-layout-column>
  <nb-layout-footer>Footer</nb-layout-footer>
</nb-layout>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`layout-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`layout-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`layout-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`layout-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`layout-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`layout-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`layout-min-height`,description:``,value:`100dvh`},{name:`layout-content-width`,description:``,value:`900px`},{name:`layout-window-mode-min-width`,description:``,value:`300px`},{name:`layout-window-mode-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`layout-window-mode-padding-top`,description:``,value:`4.75rem`},{name:`layout-window-shadow`,description:``,value:`0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`,parent:`shadow`},{name:`layout-padding`,description:``,value:`2.25rem`},{name:`layout-medium-padding`,description:``,value:`1.5rem`},{name:`layout-small-padding`,description:``,value:`1rem`},{name:`layout-scrollbar-background-color`,description:``,value:`#f7f9fc`,parent:`scrollbar-background-color`},{name:`layout-scrollbar-color`,description:``,value:`#e4e9f2`,parent:`scrollbar-color`},{name:`layout-scrollbar-width`,description:``,value:`0.3125rem`,parent:`scrollbar-width`},{name:`page-transition`,description:``,value:`slide`},{name:`page-transition-duration`,description:``,value:`300ms`},{name:`page-transition-easing`,description:``,value:`cubic-bezier(0.2, 0, 0, 1)`},{name:`page-transition-fade-duration`,description:``,value:`150ms`},{name:`page-transition-slide-offset`,description:``,value:`100%`},{name:`page-transition-slide-parallax`,description:``,value:`30%`},{name:`page-transition-slide-shade`,description:``,value:`4%`},{name:`page-transition-slide-opacity`,description:``,value:`1`},{name:`page-transition-rise-offset`,description:``,value:`50%`},{name:`page-transition-zoom-scale`,description:``,value:`0.94`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`layout/layout-showcase.component`,files:[`layout/layout-showcase.component.ts`,`layout/layout-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Layout With Footer`,id:`layout/layout-w-footer.component`,files:[`layout/layout-w-footer.component.ts`,`layout/layout-w-footer.component.html`]}},{type:`stacked-example`,content:{name:`Adaptive`,id:`layout/layout-adaptive.component`,files:[`layout/layout-adaptive.component.ts`]}}],props:[{name:`center`,shortDescription:"The columns take the theme's `layout-content-width` and sit in the middle of wider screens.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`restoreScrollTop`,shortDescription:"Scrolls to the top when the router navigates to another path; on by default. A navigation with\n`scroll: 'manual'`, e.g. from a `routerLink` with `scroll=\"manual\"`, keeps its place, as the router's own\nscrolling does. Where the window scrolls rather than the layout, the router's `withInMemoryScrolling` with a\n`scrollPositionRestoration` already scrolls to the top or back to where a page was, and this can be off.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`windowMode`,shortDescription:"The layout, with its sidebars and fixed header, floats like a window: centred, with a margin above it, on\nscreens wider than the theme's `$layout-window-mode-max-width`. The layout scrolls inside, as with `withScroll`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`withScroll`,shortDescription:"The layout's own container scrolls, rather than the page; `windowMode` implies it.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`withScrollValue`,shortDescription:"Whether the scrollbars are on the layout: with `withScroll`, or in window mode.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`withSubheader`,shortDescription:"Whether the layout has a subheader, which `nb-layout-header` sets.",kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLayoutComponent`],isStatic:!1,params:[]},{name:`getDimensions`,isDocsPrivate:!1,shortDescription:"The client and scroll size of what scrolls: the layout's container with `withScroll`, the document otherwise.",description:``,type:[`NbLayoutDimensions`],isStatic:!1,params:[]},{name:`getScrollPosition`,isDocsPrivate:!1,shortDescription:"The scroll position of what scrolls: the layout's container with `withScroll`, the window otherwise.",description:``,type:[`NbScrollPosition`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onResize`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`Event`,shortDescription:``,description:``}]},{name:`onScroll`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`$event`,type:`Event`,shortDescription:``,description:``}]}],slag:`nblayoutcomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutComponent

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
the theme's styles are scoped to. See [Enable Customizable Theme](theme/customization/enable-customizable-theme).`,title:`html Installation`,fragment:`html-installation`}]},{type:`stacked-example`,content:{name:`Layout With Footer`,id:`layout/layout-w-footer.component`,files:[`layout/layout-w-footer.component.ts`,`layout/layout-w-footer.component.html`]}},{type:`text`,content:[{source:"An app that draws under a phone's notch and home bar, with `viewport-fit=cover` in its viewport meta tag, keeps\nthem clear: the header's colour reaches the top of the screen with its bar below the notch, an open drawer and a\nfixed footer reach its edges with their content clear of them, and the page and toasts stay inside them, also held\nsideways. The browser gives the insets; a native shell that knows them otherwise sets `--nb-safe-area-top`,\n`--nb-safe-area-right`, `--nb-safe-area-bottom` and `--nb-safe-area-left`. Without a header, the page starts below\nthe notch itself; a header that holds only an `nb-page-header-outlet` draws no bar on a page without an\n`nb-page-header`, e.g. a phone app's root page, only the notch's space in its colour.\n\nTheir own padding shares the insets' space rather than adding to it, as far as the theme's overlaps say: the header's\nbar's top padding by `header-safe-area-overlap`, a fixed footer's bottom padding by `footer-safe-area-overlap`, an\nopen drawer's by `sidebar-safe-area-overlap`, and a card's bottom padding in a sheet by `card-safe-area-overlap`,\neach its padding by default, so the content sits just inside the insets. An app that pads one less sets its overlap\nto that padding at most, e.g. `nb-layout { --footer-padding: 0.5rem 1rem; --footer-safe-area-overlap: 0.5rem; }`,\nand the header's to the space above its bar's content, e.g. less for a shorter `header-height`. A footer holding a\nphone's tab bar (`nb-route-tabset` with `appearance=\"bar\"`), which has no padding, keeps the whole inset below it;\n`footer-tab-bar-safe-area-overlap` is how much of the inset the bar and the space below it may lie over instead,\n`0px` by default, e.g. the whole home bar for a bar that floats over it, as iOS's does.\n\n```html\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\" />\n```\n\nWith `center`, the columns take the theme's `layout-content-width` and sit in the middle of wider screens:\n\n```html\n<nb-layout center>\n  <nb-layout-header>Awesome Company</nb-layout-header>\n\n  <nb-layout-column>\n    Hello World!\n  </nb-layout-column>\n\n  <nb-layout-footer>Contact us</nb-layout-footer>\n</nb-layout>\n```\n\nThe columns pad the page by `layout-padding` from 992 px wide, `layout-medium-padding` below it and\n`layout-small-padding` below 768 px, which a column has as `--nb-layout-padding` at the window's width. A page\nwhose blocks run edge to edge, e.g. a hero, gives its column `--nb-layout-column-padding` from the layout, and pads\nits other sections as the column would have:\n```css\nnb-layout:has(app-home) { --nb-layout-column-padding: 0; }\napp-home .section { padding: var(--nb-layout-padding); }\n```\n\nA section that runs edge to edge itself, e.g. a band of colour, pads its content at the sides alone with\n`--nb-layout-gutter`, the column's side padding at the window's width: `padding-inline: var(--nb-layout-gutter)`.\nIt's `layout-gutter`, `layout-medium-gutter` and `layout-small-gutter`, the side of each padding by default.\nThe header is `header-height` tall, padded by `header-padding` at every width, and the footer by `footer-padding`;\na site whose header and footer line up with the page gives them the gutter at the sides:\n```css\nnb-layout { --header-padding: 0 var(--nb-layout-gutter); --footer-padding: 2.5rem var(--nb-layout-gutter) 1.5rem; }\n```\n\nOne layout serves every screen. From `md` up, the header holds the sections as tabs (`nb-route-tabset\noutlet=\"false\"`) and the actions; below it, `*nbShownBelow` shows a menu button that opens a drawer (`nb-sidebar\ndrawer`), `nb-actions collapse=\"menu\"` folds the actions into a menu, and the sections are a tab bar along the bottom\n(`appearance=\"bar\"` in a fixed footer):",title:`An app`,fragment:`an-app`}]},{type:`stacked-example`,content:{name:`Adaptive`,id:`layout/layout-adaptive.component`,files:[`layout/layout-adaptive.component.ts`]}},{type:`text`,content:[{source:"### Page transitions\n\nWith `withNbPageTransitions` in the router's features, the pages give way to each other as an app's do, with the\nbrowser's View Transitions:\n```ts\nprovideRouter(routes, withNbPageTransitions({ transition: 'slide' }))\n```\n`transition`, or the theme's `page-transition` without one, is `slide`, the new page sliding in from the end over\nthe one under it, which moves back by `page-transition-slide-parallax` (0 for none) and darkens by\n`page-transition-slide-shade`, as a phone's do; `rise`, the new page rising by `page-transition-rise-offset` as it\nfades in; `zoom`, the new page growing from `page-transition-zoom-scale` as the old one fades out, as a Windows app's\ndo; `fade`; or `none`, as on a Mac. A page under the current one's path, e.g. `/projects/12` from `/projects`, comes\nforward, and going up plays the transition back; `direction` decides where the paths don't tell. Another top-level\nsection, e.g. from a tab bar, switches at once, or cross-fades with `switch: 'fade'`, and never slides. The motion\nmirrors in a right-to-left page, and with reduced motion pages change at once, as they do where the browser has no\nView Transitions.\n\nThe outermost layout's columns move, with the page, over the layout's background colour, which the columns have; its\nheader and footer stay above them, what changes in them, e.g. the page's header in an `nb-page-header-outlet`,\ncross-fading in `page-transition-fade-duration`. While a transition plays, the browser draws the header and the\nfooter from images of their own, so a translucent bar's backdrop blur doesn't blur the page moving under it until it\nends; a `view-transition-name` an app gives a bar itself stops its blur at all times, as a named element is a\nbackdrop root.\n\nA navigation that doesn't animate still waits a frame for the browser to capture the page; a transition takes the\npage's pointer events while it plays, for `page-transition-duration`.",title:`Page transitions`,fragment:`page-transitions`}]}]},{kind:`component`,name:`NbLayoutHeaderComponent`,selector:`nb-layout-header`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`header-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`header-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`header-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`header-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`header-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`header-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`header-height`,description:``,value:`4.5rem`},{name:`header-padding`,description:``,value:`1.25rem`},{name:`header-safe-area-overlap`,description:``,value:`1.25rem`},{name:`header-shadow`,description:``,value:`0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`,parent:`shadow`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Fixed Header`,id:`layout/layout-fixed-header.component`,files:[`layout/layout-fixed-header.component.ts`,`layout/layout-fixed-header.component.html`]}},{type:`stacked-example`,content:{name:`Subheader`,id:`layout/layout-sidebar-subheader.component`,files:[`layout/layout-sidebar-subheader.component.ts`,`layout/layout-sidebar-subheader.component.html`]}},{type:`stacked-example`,content:{name:`Header and subheader`,id:`layout/layout-subheader.component`,files:[`layout/layout-subheader.component.ts`,`layout/layout-subheader.component.html`]}}],props:[{name:`fixed`,shortDescription:`The header stays at the top of the view port while the page scrolls.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`fixedValue`,shortDescription:"A subheader can't be fixed; the `fixed` input is kept, so it applies again when `subheader` is turned off.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`subheader`,shortDescription:"The header sits beside the sidebar, above the columns; it can't be `fixed`, and the sidebar loses its shadow.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLayoutHeaderComponent`],isStatic:!1,params:[]}],slag:`nblayoutheadercomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutHeaderComponent

The page's header, above the columns and sidebars. A \`fixed\` header stays at the top of the view port while the
page scrolls, and the sidebars start below it:`,title:`NbLayoutHeaderComponent`,fragment:`nblayoutheadercomponent`}]},{type:`stacked-example`,content:{name:`Fixed Header`,id:`layout/layout-fixed-header.component`,files:[`layout/layout-fixed-header.component.ts`,`layout/layout-fixed-header.component.html`]}},{type:`text`,content:[{source:"A `subheader` header sits beside the sidebar, above the columns, rather than above the sidebar:\n```html\n<nb-layout-header subheader></nb-layout-header>\n```",title:`A subheader`,fragment:`a-subheader`}]},{type:`stacked-example`,content:{name:`Subheader`,id:`layout/layout-sidebar-subheader.component`,files:[`layout/layout-sidebar-subheader.component.ts`,`layout/layout-sidebar-subheader.component.html`]}},{type:`text`,content:[{source:`The sidebar then has no shadow, and the header can't be \`fixed\`.

A layout can have both, a fixed header and a subheader:`,title:`The sidebar`,fragment:`the-sidebar`}]},{type:`stacked-example`,content:{name:`Header and subheader`,id:`layout/layout-subheader.component`,files:[`layout/layout-subheader.component.ts`,`layout/layout-subheader.component.html`]}},{type:`text`,content:[{source:"A header in a dark colour or the brand's, by `header-background-color` and `header-text-color`, needs its controls\ndrawn light: `status=\"control\"` on its buttons, route tabs and other controls, as on any coloured surface.\n\nA routed page puts its title and actions into the header with an `nb-page-header`, where the header has an\n`nb-page-header-outlet`, e.g. a desktop app's toolbar or a phone's navigation bar, in a `fixed` header, which stays\nas the page scrolls, and which the macOS look lays beside a sidebar that runs to the top. A subheader scrolls with\nthe page, unless a look keeps it at the top, as the GNOME look does.\n\nIn a desktop app that draws its page over its title bar, e.g. Electron's `titleBarOverlay` or an installed web app's\nwindow controls overlay, a top header's bar starts beside the window controls, and moves the window as a title bar\ndoes, its links, buttons and fields still working. A subheader, beside a sidebar that runs to the top as a Mac app's\ndoes, moves it too, and so does that sidebar's header, under the controls at the start. Where the page isn't told where the controls are, e.g. with\nTauri's overlay title bar, the app sets the title bar's area beside them, as `env(titlebar-area-*)` would:\n```css\nnb-layout { --nb-titlebar-area-x: 78px; }\n```",title:`A header`,fragment:`a-header`}]}]},{kind:`component`,name:`NbLayoutColumnComponent`,selector:`nb-layout-column`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Column Left`,id:`layout/layout-column-left.component`,files:[`layout/layout-column-left.component.ts`,`layout/layout-column-left.component.html`]}}],props:[{name:`left`,shortDescription:"Moves the column to the left edge, whatever the direction of the page; `start` takes precedence.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`start`,shortDescription:`Moves the column to the start edge: the left in a left to right page, the right in a right to left one.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[],slag:`nblayoutcolumncomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutColumnComponent

A column of the layout's content, between the sidebars; a layout can have any number. The columns share the width
in the order they're written, in the page's direction; \`start\` moves one to the start edge, \`left\` to the left
edge whatever the direction:`,title:`NbLayoutColumnComponent`,fragment:`nblayoutcolumncomponent`}]},{type:`stacked-example`,content:{name:`Column Left`,id:`layout/layout-column-left.component`,files:[`layout/layout-column-left.component.ts`,`layout/layout-column-left.component.html`]}}]},{kind:`component`,name:`NbLayoutFooterComponent`,selector:`nb-layout-footer`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`footer-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`footer-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`footer-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`footer-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`footer-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`footer-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`footer-text-highlight-color`,description:``,value:`#3469d1`,parent:`text-primary-color`},{name:`footer-padding`,description:``,value:`1.25rem`},{name:`footer-safe-area-overlap`,description:``,value:`1.25rem`},{name:`footer-tab-bar-safe-area-overlap`,description:``,value:`0px`},{name:`footer-divider-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`footer-divider-style`,description:``,value:`solid`,parent:`divider-style`},{name:`footer-divider-width`,description:``,value:`1px`,parent:`divider-width`},{name:`footer-shadow`,description:``,value:`0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`,parent:`shadow`}]}],liveExamples:[],props:[{name:`fixed`,shortDescription:`The footer stays at the bottom of the view port while the columns scroll past it.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLayoutFooterComponent`],isStatic:!1,params:[]}],slag:`nblayoutfootercomponent`,overview:[{type:`text`,content:[{source:`## NbLayoutFooterComponent

The page's footer, under the columns, beside the sidebars. A \`fixed\` footer stays at the bottom of the view port
while the columns scroll past it, clear of a phone's home bar, e.g. with a phone's navigation in it, shown only on
narrow screens with \`*nbShownBelow\`:`,title:`NbLayoutFooterComponent`,fragment:`nblayoutfootercomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-layout-footer fixed *nbShownBelow="'md'">
  <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
</nb-layout-footer>
\`\`\`

A bar shown above a phone's tab bar on every tab, e.g. a song in progress, is an \`nbTabBarAccessory\` before the tab
bar in the footer, which stacks the two.

A fixed footer's height is \`--nb-layout-footer-height\` on the layout, for what the page fixes above it, e.g. a
booking bar over a phone's tab bar: \`bottom: var(--nb-layout-footer-height, 0px)\`. It follows the footer's size, and
goes with the footer. Toasts at the bottom of the screen show above it.`,title:`html A`,fragment:`html-a`}]}]},{kind:`component`,name:`NbPageHeaderComponent`,selector:`nb-page-header`,module:`@liquid-js/lyr-core`,playground:[{title:`Page header with a centre`,markup:`<nb-layout>
  <nb-layout-header><nb-page-header-outlet /></nb-layout-header>
  <nb-layout-column>
    <nb-page-header>
      <h1 *nbPageHeaderTitle>Album</h1>
      <p *nbPageHeaderSubtitle>48 photos</p>
      <nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" value="photos">
        <button nbButtonToggle value="photos">Photos</button>
        <button nbButtonToggle value="albums">Albums</button>
      </nb-button-group>
      <button *nbPageHeaderEnd nbButton ghost aria-label="Search"><nb-icon icon="search-outline" /></button>
    </nb-page-header>
    The page's content.
  </nb-layout-column>
</nb-layout>`}],projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`page-header-gap`,description:``,value:`0.5rem`},{name:`page-header-padding`,description:``,value:`0 0 1rem`},{name:`page-header-title-text-align`,description:``,value:`start`},{name:`page-header-title-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-heading-6-font-family`},{name:`page-header-title-text-font-size`,description:``,value:`1.125rem`,parent:`text-heading-6-font-size`},{name:`page-header-title-text-font-weight`,description:``,value:`700`,parent:`text-heading-6-font-weight`},{name:`page-header-title-text-line-height`,description:``,value:`1.5rem`,parent:`text-heading-6-line-height`},{name:`page-header-subtitle-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`page-header-subtitle-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-caption-font-family`},{name:`page-header-subtitle-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`page-header-subtitle-text-font-weight`,description:``,value:`400`,parent:`text-caption-font-weight`},{name:`page-header-subtitle-text-line-height`,description:``,value:`1rem`,parent:`text-caption-line-height`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Page Header`,id:`layout/layout-page-header.component`,files:[`layout/layout-page-header.component.ts`,`layout/layout-page-header.component.html`]}},{type:`stacked-example`,content:{name:`Centre of a Page Header`,id:`layout/layout-page-header-center.component`,files:[`layout/layout-page-header-center.component.ts`,`layout/layout-page-header-center.component.html`]}}],props:[{name:`center`,shortDescription:`What goes in the middle of the header.`,kind:`property`,type:`Signal<NbPageHeaderCenterDirective | undefined>`,isStatic:!1,required:null},{name:`end`,shortDescription:`What goes at the header's end.`,kind:`property`,type:`Signal<NbPageHeaderEndDirective | undefined>`,isStatic:!1,required:null},{name:`start`,shortDescription:`What goes at the header's start.`,kind:`property`,type:`Signal<NbPageHeaderStartDirective | undefined>`,isStatic:!1,required:null},{name:`subtitle`,shortDescription:`The line under the title.`,kind:`property`,type:`Signal<NbPageHeaderSubtitleDirective | undefined>`,isStatic:!1,required:null},{name:`title`,shortDescription:`The page's title.`,kind:`property`,type:`Signal<NbPageHeaderTitleDirective | undefined>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbPageHeaderComponent`],isStatic:!1,params:[]}],slag:`nbpageheadercomponent`,overview:[{type:`text`,content:[{source:`## NbPageHeaderComponent

A routed page's header: a bar with what goes at its start, e.g. a back button, its title, and what goes at its end,
e.g. the page's actions, each a template of the page's:`,title:`NbPageHeaderComponent`,fragment:`nbpageheadercomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-page-header>
  <button nbButton ghost *nbPageHeaderStart routerLink=".." aria-label="Back">
    <nb-icon icon="arrow-back-outline" />
  </button>
  <h1 *nbPageHeaderTitle>Edit project</h1>
  <ng-container *nbPageHeaderEnd>
    <button nbButton ghost routerLink="..">Cancel</button>
    <button nbButton status="primary" type="submit" form="project">Save</button>
  </ng-container>
</nb-page-header>
\`\`\`

Where the layout's header has an \`nb-page-header-outlet\`, the page's header shows there, e.g. as a desktop app's
toolbar or a phone's navigation bar, and nothing shows in the page; without one, it's a bar at the top of the page,
padded below by \`page-header-padding\`. Its content keeps the page's bindings, and renders on the server as in the
browser.

A child route's page header takes the outlet over from its parent's, which shows again once the child's goes.

\`page-header-title-text-align: center\` centres the title on the bar, in the outlet and in the page alike, with the
start and the end the same room either side of it.

A heading or paragraph as the title takes the \`page-header-title-text-*\` type, without its margins. Those variables
set on the heading change that page's title alone, e.g. a larger one on a section's first page:

\`\`\`html
<h1 *nbPageHeaderTitle style="--page-header-title-text-font-size: 2rem">Projects</h1>
\`\`\`

A \`*nbPageHeaderSubtitle\` is a second line under the title, e.g. a count or a status, as a desktop app's toolbar
or a phone's navigation bar shows one: aligned as the title is, in the caption's type and the hint's colour by the
\`page-header-subtitle-text-*\` variables, and, like the title, cut short on one line.

\`\`\`html
<h1 *nbPageHeaderTitle>Inbox</h1>
<p *nbPageHeaderSubtitle>12 unread</p>
\`\`\`

A \`*nbPageHeaderCenter\` goes in the middle of the bar, e.g. a view switcher, as macOS's toolbar and the title bar of
a Windows app centre one. It's centred on the bar, the title's side and the end as wide either side of it unless the
end needs more room; with too little room, the title is cut short first. A start, e.g. a back button, puts it half
the start's width off the middle, so it suits a section's first page best. Where the look centres the title,
\`page-header-title-text-align: center\`, e.g. a phone's navigation bar or GNOME's header bar, it takes the title's
place, as their title view and view switcher do: the title, hidden from sight, stays the page's heading for
assistive technologies.

\`\`\`html
<h1 *nbPageHeaderTitle>Album</h1>
<nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" [(value)]="view">
  <button nbButtonToggle value="photos">Photos</button>
  <button nbButtonToggle value="albums">Albums</button>
</nb-button-group>
\`\`\``,title:`html Edit`,fragment:`html-edit`}]},{type:`stacked-example`,content:{name:`Page Header`,id:`layout/layout-page-header.component`,files:[`layout/layout-page-header.component.ts`,`layout/layout-page-header.component.html`]}},{type:`stacked-example`,content:{name:`Centre of a Page Header`,id:`layout/layout-page-header-center.component`,files:[`layout/layout-page-header-center.component.ts`,`layout/layout-page-header-center.component.html`]}}]},{kind:`component`,name:`NbPageHeaderOutletComponent`,selector:`nb-page-header-outlet`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbPageHeaderOutletComponent`],isStatic:!1,params:[]}],slag:`nbpageheaderoutletcomponent`,overview:[{type:`text`,content:[{source:"## NbPageHeaderOutletComponent\n\nWhere the routed page's `nb-page-header` shows, in the layout's header: the page's start, title, subtitle, centre\nand end, in a bar that takes the room the header leaves it, e.g. beside the app's brand. In a `fixed` header it's a\ntoolbar that stays as the page scrolls, as a desktop app's, which the macOS look lays beside a sidebar that runs to\nthe top; in a `subheader`, beside the sidebar, it scrolls with the page, unless a look keeps it at the top:",title:`NbPageHeaderOutletComponent`,fragment:`nbpageheaderoutletcomponent`}]},{type:`text`,content:[{source:"```html\n<nb-layout-header fixed>\n  <nb-page-header-outlet />\n</nb-layout-header>\n```\n\nThe bar shows the page's title at its start, by `page-header-title-text-align`; `center` centres it on the bar, as a\nphone's navigation bar does, also with something at only one end, e.g. a back button: the start and the end take as\nmuch room either side, unless the title leaves them too little, when it's cut short between them.\n\nOn a page without an `nb-page-header`, the outlet is empty; a header that holds nothing else then draws no bar, only\na phone's notch above it.",title:`html The`,fragment:`html-the`}]}]},{kind:`directive`,name:`NbTabBarAccessoryDirective`,selector:`[nbTabBarAccessory]`,module:`@liquid-js/lyr-core`,playground:[{title:`Tab bar accessory`,markup:`<nb-layout>
  <nb-layout-column>The page's content.</nb-layout-column>
  <nb-layout-footer fixed>
    <a nbTabBarAccessory href="#walk">Turn 4 \xB7 in 120 m, left onto Park Lane</a>
    <nb-route-tabset outlet="false" appearance="bar" [tabs]="tabs" />
  </nb-layout-footer>
</nb-layout>`,setup:`import { NbRouteTab } from '@liquid-js/lyr-core'

readonly tabs: NbRouteTab[] = [
  { title: 'Walk', icon: 'navigation-2-outline', route: '.', queryParams: { tab: 'walk' } },
  { title: 'Album', icon: 'grid-outline', route: '.', queryParams: { tab: 'album' } },
  { title: 'Letters', icon: 'email-outline', route: '.', queryParams: { tab: 'letters' } }
]`}],description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`tab-bar-accessory-background-color`,description:``,value:`#ffffff`,parent:`footer-background-color`},{name:`tab-bar-accessory-text-color`,description:``,value:`#222b45`,parent:`footer-text-color`},{name:`tab-bar-accessory-min-height`,description:``,value:`3rem`},{name:`tab-bar-accessory-padding`,description:``,value:`0.5rem 1rem`},{name:`tab-bar-accessory-margin`,description:``,value:`0`},{name:`tab-bar-accessory-border-radius`,description:``,value:`0`},{name:`tab-bar-accessory-divider-width`,description:``,value:`1px`,parent:`footer-divider-width`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Tab Bar Accessory`,id:`layout/layout-tab-bar-accessory.component`,files:[`layout/layout-tab-bar-accessory.component.ts`,`layout/layout-tab-bar-accessory.component.html`,`layout/layout-tab-bar-accessory.component.scss`]}}],props:[],methods:[],slag:`nbtabbaraccessorydirective`,overview:[{type:`text`,content:[{source:`## NbTabBarAccessoryDirective

A bar above a phone's tab bar, shown on every tab, e.g. a walk or a song in progress, as iOS's tab bar accessory
(\`tabViewBottomAccessory\`) and an Android app's mini player are. Put it in the fixed footer before the
\`appearance="bar"\` route tabset, and the footer stacks the two, the accessory as wide as the bar:`,title:`NbTabBarAccessoryDirective`,fragment:`nbtabbaraccessorydirective`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-layout-footer fixed>
  @if (walk.active()) {
    <a nbTabBarAccessory routerLink="/walk" aria-label="Back to your walk">Turn left onto Park Lane</a>
  }
  <nb-route-tabset [tabs]="tabs" outlet="false" appearance="bar" />
</nb-layout-footer>
\`\`\`

It's a row of what it holds, its items centred across it, at least \`tab-bar-accessory-min-height\` high, in the
footer's colours by default with a divider between it and the bar. The footer's height counts it, so the page still
scrolls clear of both, toasts at the bottom show above it, and \`--nb-layout-footer-height\` takes it in, as it comes
and goes. A platform look draws it as its platform does: iOS's as a glass capsule as wide as the floating tab bar,
Android's as a strip on the navigation bar's surface.`,title:`html @if`,fragment:`html-if`}]},{type:`stacked-example`,content:{name:`Tab Bar Accessory`,id:`layout/layout-tab-bar-accessory.component`,files:[`layout/layout-tab-bar-accessory.component.ts`,`layout/layout-tab-bar-accessory.component.html`,`layout/layout-tab-bar-accessory.component.scss`]}}]},{kind:`directive`,name:`NbShownAboveDirective`,selector:`[nbShownAbove]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbShownAbove`,shortDescription:"The media breakpoint, e.g. `md`, 768 px wide unless the app sets others (`DEFAULT_MEDIA_BREAKPOINTS`).",kind:`input`,type:`string`,isStatic:!1,required:!0,control:{kind:`text`}}],methods:[{name:`constructor`,isDocsPrivate:!1,inherited:`NbBaseBreakpointDirective.constructor`,shortDescription:``,description:``,type:[`NbShownAboveDirective`],isStatic:!1,params:[]}],slag:`nbshownabovedirective`,overview:[{type:`text`,content:[{source:`## NbShownAboveDirective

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

Shows its content only while the layout's direction is right to left; see \`NbLayoutDirectionService\`.`,title:`NbRtlDirective`,fragment:`nbrtldirective`}]},{type:`text`,content:[{source:"```html\n<div *nbRtl>Shown in a right to left page</div>\n```",title:`html Shown`,fragment:`html-shown`}]}]}];var k={"layout/layout-showcase.component.ts":`import { Component } from '@angular/core'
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
`,"layout/layout-page-header.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderStartDirective,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-page-header',
    templateUrl: './layout-page-header.component.html',
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderComponent,
        NbPageHeaderEndDirective,
        NbPageHeaderOutletComponent,
        NbPageHeaderStartDirective,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderTitleDirective
    ]
})
export class LayoutPageHeaderComponent {
    readonly saved = signal(false)
}
`,"layout/layout-page-header.component.html":`<nb-layout>
    <nb-layout-header>
        <nb-page-header-outlet />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <!-- The routed page's header, which shows in the layout's header. -->
        <nb-page-header>
            <button nbButton
                ghost
                type="button"
                aria-label="Back"
                *nbPageHeaderStart><nb-icon icon="arrow-back-outline" /></button>
            <h1 *nbPageHeaderTitle>Edit project</h1>
            <p *nbPageHeaderSubtitle>{{ saved() ? 'All changes saved' : 'Unsaved changes' }}</p>
            <button nbButton
                status="primary"
                type="button"
                *nbPageHeaderEnd
                (click)="saved.set(true)">{{ saved() ? 'Saved' : 'Save' }}</button>
        </nb-page-header>
        The project's details.
    </nb-layout-column>
</nb-layout>
`,"layout/layout-page-header-center.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderCenterDirective,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-page-header-center',
    templateUrl: './layout-page-header-center.component.html',
    imports: [
        NbButtonComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderCenterDirective,
        NbPageHeaderComponent,
        NbPageHeaderEndDirective,
        NbPageHeaderOutletComponent,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderTitleDirective
    ]
})
export class LayoutPageHeaderCenterComponent {
    readonly view = signal('photos')
}
`,"layout/layout-page-header-center.component.html":`<nb-layout>
    <nb-layout-header>
        <nb-page-header-outlet />
    </nb-layout-header>

    <nb-layout-column class="colored-column-basic">
        <!-- The switcher in the middle of the bar; in a look that centres the title, in the title's place. -->
        <nb-page-header>
            <h1 *nbPageHeaderTitle>Album</h1>
            <p *nbPageHeaderSubtitle>{{ view() === 'photos' ? '48 photos' : '6 albums' }}</p>
            <nb-button-group segmented
                size="small"
                aria-label="Show"
                *nbPageHeaderCenter
                [(value)]="view">
                <button nbButtonToggle
                    value="photos">Photos</button>
                <button nbButtonToggle
                    value="albums">Albums</button>
            </nb-button-group>
            <button nbButton
                ghost
                type="button"
                aria-label="Search"
                *nbPageHeaderEnd><nb-icon icon="search-outline" /></button>
        </nb-page-header>
        {{ view() === 'photos' ? 'All photos, newest first.' : 'Albums, by name.' }}
    </nb-layout-column>
</nb-layout>
`,"layout/layout-tab-bar-accessory.component.ts":`import { Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutFooterComponent,
    NbListComponent,
    NbListItemComponent,
    NbRouteTab,
    NbRouteTabsetComponent,
    NbTabBarAccessoryDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-layout-tab-bar-accessory',
    templateUrl: './layout-tab-bar-accessory.component.html',
    styleUrl: './layout-tab-bar-accessory.component.scss',
    imports: [
        RouterLink,
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutFooterComponent,
        NbListComponent,
        NbListItemComponent,
        NbRouteTabsetComponent,
        NbTabBarAccessoryDirective
    ]
})
export class LayoutTabBarAccessoryComponent {
    readonly walking = signal(true)
    readonly places = ['Riverside', 'Old town', 'Harbour', 'Park Lane', 'Market Street', 'Hilltop', 'Station', 'Gardens', 'Bridge', 'Library']
    readonly tabs: NbRouteTab[] = [
        { title: 'Walk', icon: 'navigation-2-outline', route: '.', queryParams: { tab: 'walk' } },
        { title: 'Album', icon: 'grid-outline', route: '.', queryParams: { tab: 'album' } },
        { title: 'Letters', icon: 'email-outline', route: '.', queryParams: { tab: 'letters' } }
    ]
}
`,"layout/layout-tab-bar-accessory.component.html":`<nb-layout>
    <nb-layout-column class="colored-column-basic">
        <button nbButton
            size="small"
            type="button"
            (click)="walking.set(!walking())">{{ walking() ? 'End the walk' : 'Start a walk' }}</button>
        <nb-list>
            @for (place of places; track place) {
            <nb-list-item>{{ place }}</nb-list-item>
            }
        </nb-list>
    </nb-layout-column>

    <nb-layout-footer fixed>
        <!-- Shown above the tab bar on every tab while a walk is on. -->
        @if (walking()) {
        <a class="walk"
            nbTabBarAccessory
            routerLink="."
            [queryParams]="{ tab: 'walk' }"
            aria-label="Back to your walk">
            <nb-icon icon="navigation-2-outline" />
            <span class="text">Turn 4 \xB7 in 120 m<span class="cue">Left onto Park Lane</span></span>
            <span class="eta">In by 10:40</span>
        </a>
        }
        <nb-route-tabset appearance="bar"
            outlet="false"
            [tabs]="tabs" />
    </nb-layout-footer>
</nb-layout>
`,"layout/layout-tab-bar-accessory.component.scss":`.walk {
    .text {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
        font-weight: 600;
    }

    .cue {
        overflow: hidden;
        font-weight: 400;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .eta {
        white-space: nowrap;
    }
}
`};function L(n,o){if(n&1&&Ov(0,`ngd-layout-examples`,3),n&2){let e=BS(),t=e.$implicit,S=e.host;Rv(`id`,t)(`host`,S)}}function D(n,o){if(n&1&&MS(0,L,1,2,`ngd-layout-examples`,3),n&2){let t=o.$implicit;NS(t.split(`/`)[0]===`layout`?0:-1)}}var s=class n{constructor(){this.frame=N;this.components=x;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-components-global-layout-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(k)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(mv(0,D,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),e&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,H],encapsulation:2})}};export{s as default};