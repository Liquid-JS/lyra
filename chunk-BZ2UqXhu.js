import{a as p$1,c as y,i as l,n as d,o as u,r as f,s as v$1,t as C}from"./chunk-B6accDWn.js";import{t}from"./chunk-CwjCojXm.js";import{t as g}from"./chunk-BrOK9Drn.js";import{t as c}from"./chunk-CNn-Enin.js";import{t as p$2}from"./chunk-C8exp1ZY.js";import{t as m}from"./chunk-DIcj2MK8.js";import{t as s}from"./chunk-DnckLCv0.js";import{t as c$1}from"./chunk-DmVcI7TI.js";import{t as k}from"./chunk-D8mvnx9O.js";import{a as _e,i as Ye,n as Be,r as Ee}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re$1,t as G$1}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,X as hr,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function X(e,t){e&1&&bv(0,`nb-menu-horizontal`)}function Y(e,t){e&1&&bv(0,`nb-menu-children`)}function Z(e,t){e&1&&bv(0,`nb-menu-showcase`)}function ee(e,t){e&1&&bv(0,`npg-menu-autocollapse`)}function ne(e,t){e&1&&bv(0,`nb-menu-link-params`)}function te(e,t){e&1&&bv(0,`nb-menu-badge`)}function oe(e,t){e&1&&(Fd(0),bv(1,`router-outlet`),Ia())}function ie(e,t){if(e&1&&av(0,oe,2,0,`ng-container`,1),e&2){let n=SS(2);wv(`ngdExampleRouter`,n.routes)(`ngdExampleRouterUrl`,`/menu/menu-service.component`)}}function re(e,t){if(e&1&&(Fd(0),hS(1,X,1,0,`nb-menu-horizontal`)(2,Y,1,0,`nb-menu-children`)(3,Z,1,0,`nb-menu-showcase`)(4,ee,1,0,`npg-menu-autocollapse`)(5,ne,1,0,`nb-menu-link-params`)(6,te,1,0,`nb-menu-badge`)(7,ie,1,2,`ng-container`),Ia()),e&2){let n,o=SS();iC(),mS((n=o.id())===`menu/menu-horizontal.component`?1:n===`menu/menu-children.component`?2:n===`menu/menu-showcase.component`?3:n===`menu/menu-autocollapse.component`?4:n===`menu/menu-link-params.component`?5:n===`menu/menu-badge.component`?6:n===`menu/menu-service.component`?7:-1)}}var p=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=t[0].providers??[];this.routes=[{path:`menu`,children:Ye(t,{"/menu-service.component":k,"/menu-service.component/2":p$1,"/menu-service.component/3":l,"/menu-service.component/3/1":d,"/menu-service.component/3/2":f,"/menu-service.component/3/3":y,"/menu-service.component/3/3/1":v$1,"/menu-service.component/3/3/2":C,"/menu-service.component/":u})}]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-menu-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`],[4,`ngdExampleRouter`,`ngdExampleRouterUrl`]],template:function(n,o){n&1&&av(0,re,8,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,o.providers)(`ngdExampleEnvironmentHost`,o.host())},dependencies:[Be,Ee,hr,g,c,p$2,m,s,c$1],encapsulation:2})}};var $={type:`tabs`,name:`Menu`,slag:`navigation_menu`,description:`## NbMenuComponent

A navigation menu of \`NbMenuItem\`s, with submenus of any depth, in a column or in a row.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var G=[{kind:`component`,name:`NbMenuComponent`,selector:`nb-menu`,module:`@liquid-js/lyr-core`,playground:[{title:`In the header`,markup:`<nb-layout>
  <nb-layout-header>
    <nb-menu orientation="horizontal" />
    <button nbButton>Sign in</button>
  </nb-layout-header>
  <nb-layout-column>The page's content.</nb-layout-column>
</nb-layout>`},{title:`In a sidebar`,markup:`<nb-layout>
  <nb-layout-header fixed>
    <button nbButton ghost aria-label="Menu" (click)="sidebar.toggle(true)"><nb-icon icon="menu-outline" /></button>
  </nb-layout-header>
  <nb-sidebar #sidebar responsive closeOnNavigation closeOnOutsideClick>
    <nb-menu />
  </nb-sidebar>
  <nb-layout-column>The page's content.</nb-layout-column>
</nb-layout>`}],projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`menu-background-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`menu-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`menu-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-subtitle-2-font-family`},{name:`menu-text-font-size`,description:``,value:`0.8125rem`,parent:`text-subtitle-2-font-size`},{name:`menu-text-font-weight`,description:``,value:`600`,parent:`text-subtitle-2-font-weight`},{name:`menu-text-line-height`,description:``,value:`1.5rem`,parent:`text-subtitle-2-line-height`},{name:`menu-group-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`menu-item-border-radius`,description:``,value:`0`},{name:`menu-item-padding`,description:``,value:`0.75rem,1rem`},{name:`menu-header-item-padding`,description:``,value:`0.5rem,1rem`},{name:`menu-item-hover-background-color`,description:``,value:`#f7f9fc`,parent:`background-basic-color-2`},{name:`menu-item-hover-cursor`,description:``,value:`pointer`},{name:`menu-item-focus-background-color`,description:``,value:`#edf1f7`,parent:`background-basic-color-3`},{name:`menu-item-outline-width`,description:``,value:`0.375rem`,parent:`outline-width`},{name:`menu-item-outline-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`outline-color`},{name:`menu-item-hover-text-color`,description:``,value:`#5c89e4`,parent:`text-primary-hover-color`},{name:`menu-item-icon-hover-color`,description:``,value:`#5c89e4`,parent:`menu-item-hover-text-color`},{name:`menu-item-active-background-color`,description:``,value:`rgba(52, 105, 209, 0.08)`,parent:`color-primary-transparent-100`},{name:`menu-item-active-text-color`,description:``,value:`#3469d1`,parent:`text-primary-color`},{name:`menu-item-icon-active-color`,description:``,value:`#3469d1`,parent:`menu-item-active-text-color`},{name:`menu-item-active-indicator-width`,description:``,value:`0.25rem`},{name:`menu-item-active-indicator-color`,description:``,value:`#3469d1`,parent:`menu-item-active-text-color`},{name:`menu-item-icon-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`menu-item-icon-end-margin`,description:``,value:`0.5rem`},{name:`menu-item-icon-width`,description:``,value:`1.25rem`},{name:`menu-item-divider-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`menu-item-divider-style`,description:``,value:`solid`,parent:`divider-style`},{name:`menu-item-divider-width`,description:``,value:`1px`,parent:`divider-width`},{name:`menu-submenu-background-color`,description:``,value:`rgba(0, 0, 0, 0)`,parent:`menu-background-color`},{name:`menu-submenu-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`menu-submenu-margin`,description:``,value:`0`},{name:`menu-submenu-start-padding`,description:``,value:`1.25rem`},{name:`menu-submenu-item-border-color`,description:``,value:`rgba(0, 0, 0, 0)`,parent:`menu-submenu-background-color`},{name:`menu-submenu-item-border-style`,description:``,value:`solid`},{name:`menu-submenu-item-border-width`,description:``,value:`0`},{name:`menu-submenu-item-border-radius`,description:``,value:`0`,parent:`menu-item-border-radius`},{name:`menu-submenu-item-padding`,description:``,value:`0.75rem,1rem`,parent:`menu-item-padding`},{name:`menu-submenu-item-hover-background-color`,description:``,value:`#f7f9fc`,parent:`menu-item-hover-background-color`},{name:`menu-submenu-item-focus-background-color`,description:``,value:`#edf1f7`,parent:`menu-item-focus-background-color`},{name:`menu-submenu-item-hover-border-color`,description:``,value:`rgba(0, 0, 0, 0)`,parent:`menu-submenu-item-border-color`},{name:`menu-submenu-item-hover-text-color`,description:``,value:`#5c89e4`,parent:`menu-item-hover-text-color`},{name:`menu-submenu-item-icon-hover-color`,description:``,value:`#5c89e4`,parent:`menu-item-icon-hover-color`},{name:`menu-submenu-item-active-background-color`,description:``,value:`rgba(52, 105, 209, 0.08)`,parent:`menu-item-active-background-color`},{name:`menu-submenu-item-active-border-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`menu-submenu-item-active-text-color`,description:``,value:`#3469d1`,parent:`menu-item-active-text-color`},{name:`menu-submenu-item-icon-active-color`,description:``,value:`#3469d1`,parent:`menu-item-icon-active-color`},{name:`menu-submenu-item-active-hover-background-color`,description:``,value:`#f7f9fc`,parent:`menu-submenu-item-hover-background-color`},{name:`menu-submenu-item-active-hover-border-color`,description:``,value:`#5c89e4`,parent:`color-primary-hover`},{name:`menu-submenu-item-active-hover-text-color`,description:``,value:`#5c89e4`,parent:`menu-submenu-item-hover-text-color`},{name:`menu-submenu-item-icon-active-hover-color`,description:``,value:`#5c89e4`,parent:`menu-submenu-item-icon-hover-color`},{name:`menu-dropdown-background-color`,description:``,value:`#ffffff`,parent:`option-list-background-color`},{name:`menu-dropdown-border-style`,description:``,value:`solid`,parent:`option-list-border-style`},{name:`menu-dropdown-border-width`,description:``,value:`0.0625rem`,parent:`option-list-border-width`},{name:`menu-dropdown-border-color`,description:``,value:`#e4e9f2`,parent:`option-list-border-color`},{name:`menu-dropdown-border-radius`,description:``,value:`0.25rem`,parent:`option-list-border-radius`},{name:`menu-dropdown-shadow`,description:``,value:`none`,parent:`option-list-shadow`},{name:`menu-dropdown-min-width`,description:``,value:`12rem`},{name:`menu-dropdown-padding`,description:``,value:`0.25rem`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`menu/menu-showcase.component`,files:[`menu/menu-showcase.component.ts`,`menu/menu-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Two Levels`,id:`menu/menu-children.component`,files:[`menu/menu-children.component.ts`,`menu/menu-children.component.html`]}},{type:`stacked-example`,content:{name:`Autocollapse Menu`,id:`menu/menu-autocollapse.component`,files:[`menu/menu-autocollapse.component.ts`,`menu/menu-autocollapse.component.html`]}},{type:`stacked-example`,content:{name:`Menu item badge`,id:`menu/menu-badge.component`,files:[`menu/menu-badge.component.ts`,`menu/menu-badge.component.html`,`menu/menu-badge.component.scss`]}},{type:`stacked-example`,content:{name:`Horizontal`,id:`menu/menu-horizontal.component`,files:[`menu/menu-horizontal.component.ts`,`menu/menu-horizontal.component.html`,`menu/menu-horizontal.component.scss`]}}],props:[{name:`autoCollapse`,shortDescription:`Closes the other submenus when one opens, and when an item is selected.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`highlightParents`,shortDescription:"Shows the parents of the selected item as selected too (`true` by default). With `false` only the item shows as\nselected, and a parent while its closed submenu hides the item.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`items`,isDocsPrivate:!1,shortDescription:"The items. The menu changes them in place: it sets `parent`, `selected` and `expanded`.",kind:`input`,type:`NbMenuItem[]`,isStatic:!1,required:null,control:{kind:`json`},sample:[{title:`Workspace`,group:!0},{title:`Dashboard`,icon:`home-outline`},{title:`Inbox`,icon:`email-outline`,badge:{text:`12`,status:`primary`}},{title:`Projects`,icon:`folder-outline`,expanded:!0,children:[{title:`Website`,badge:{dotMode:!0,status:`warning`}},{title:`Mobile app`,children:[{title:`iOS`},{title:`Android`}]},{title:`Archived`}]},{title:`Reports`,icon:`bar-chart-outline`,children:[{title:`Sales`},{title:`Traffic`}]},{title:`Account`,group:!0},{title:`Settings`,icon:`settings-2-outline`},{title:`Help`,icon:`question-mark-circle-outline`,url:`https://example.com`,target:`_blank`},{title:`Log out`,icon:`log-out-outline`}]},{name:`orientation`,shortDescription:`Shows the top-level items in a column, or in a row with their children in dropdowns.`,kind:`input`,type:`NbMenuOrientation`,isStatic:!1,required:null,control:{kind:`select`,options:[`vertical`,`horizontal`]},default:`vertical`},{name:`tag`,shortDescription:"Names the menu, so `NbMenuService` can address it and tell its events apart when there are several menus.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnChanges`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`changes`,type:`SimpleChanges`,shortDescription:``,description:``}]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onAddItem`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`data`,type:`{tag: string, items: NbMenuItem[]}`,shortDescription:``,description:``}]},{name:`onDocumentClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`MouseEvent`,shortDescription:``,description:``}]},{name:`onEscape`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`Event`,shortDescription:``,description:``}]},{name:`onFocusOut`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`FocusEvent`,shortDescription:``,description:``}]},{name:`onHoverItem`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`item`,type:`NbMenuItem`,shortDescription:``,description:``}]},{name:`onItemClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`item`,type:`NbMenuItem`,shortDescription:``,description:``}]},{name:`onSelectItem`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`item`,type:`NbMenuItem`,shortDescription:``,description:``}]},{name:`onToggleSubMenu`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`item`,type:`NbMenuItem`,shortDescription:``,description:``}]}],slag:`nbmenucomponent`,overview:[{type:`text`,content:[{source:`## NbMenuComponent

A navigation menu of \`NbMenuItem\`s, with submenus of any depth, in a column or in a row.`,title:`NbMenuComponent`,fragment:`nbmenucomponent`}]},{type:`text`,content:[{source:`Basic example`,title:`Basic example`,fragment:`basic-example`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`menu/menu-showcase.component`,files:[`menu/menu-showcase.component.ts`,`menu/menu-showcase.component.html`]}},{type:`text`,content:[{source:`\`\`\`ts
// ...
items: NbMenuItem[] = [
 {
   title: 'Home',
   link: '/'
 },
 {
   title: 'Dashboard',
   link: 'dashboard'
 }
];
// ...
<nb-menu [items]="items"></nb-menu>
\`\`\`
### Installation

Import \`NbMenuComponent\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbMenuComponent],
})
export class PageComponent { }
\`\`\`

and add \`provideNbMenu()\` to the application providers:
\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [provideNbMenu()],
});
\`\`\`

### Usage

Two-level menu example`,title:`ts //`,fragment:`ts`}]},{type:`stacked-example`,content:{name:`Two Levels`,id:`menu/menu-children.component`,files:[`menu/menu-children.component.ts`,`menu/menu-children.component.html`]}},{type:`text`,content:[{source:'An item with children and a `link` or `url` has its own page: its title goes there and opens its submenu, and a\nseparate button, named "{title} submenu", opens and closes the submenu without leaving the page.\n\n\nWith `autoCollapse`, opening a submenu closes the others:',title:`An item`,fragment:`an-item`}]},{type:`stacked-example`,content:{name:`Autocollapse Menu`,id:`menu/menu-autocollapse.component`,files:[`menu/menu-autocollapse.component.ts`,`menu/menu-autocollapse.component.html`]}},{type:`text`,content:[{source:"The parents of the selected item show as selected too. With `highlightParents` set to `false`, only the item does,\nand a parent while its closed submenu hides the item. An item with `collapsible: false` always shows its children,\nwithout a toggle, e.g. the sections of the page it links to:\n```html\n<nb-menu [items]=\"[{ title: 'Guide', link: '/guide', collapsible: false, children: sections }]\"\n         [highlightParents]=\"false\" />\n```\n\nAn item's `badge` shows an `nb-badge` after its title:",title:`The parents`,fragment:`the-parents`}]},{type:`stacked-example`,content:{name:`Menu item badge`,id:`menu/menu-badge.component`,files:[`menu/menu-badge.component.ts`,`menu/menu-badge.component.html`,`menu/menu-badge.component.scss`]}},{type:`text`,content:[{source:`With \`orientation="horizontal"\` the top-level items are in a row, e.g. in the layout header, and their children
open in a dropdown below them. One dropdown is open at a time, and it closes when an item in it is picked, on
Escape, and when focus or a click goes elsewhere. Deeper levels expand inside the dropdown. In the layout header,
the top-level items take \`menu-header-item-padding\`, which makes them as tall as the header's medium buttons.`,title:`With orientation="horizontal"`,fragment:`with-orientation-horizontal`}]},{type:`stacked-example`,content:{name:`Horizontal`,id:`menu/menu-horizontal.component`,files:[`menu/menu-horizontal.component.ts`,`menu/menu-horizontal.component.html`,`menu/menu-horizontal.component.scss`]}}]},{kind:`class`,name:`NbMenuItem`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Menu Link Parameters`,id:`menu/menu-link-params.component`,files:[`menu/menu-link-params.component.ts`,`menu/menu-link-params.component.html`]}}],props:[{name:`ariaRole`,shortDescription:"ARIA role of the link; an item with neither `link` nor `url` is a `button` by default.",kind:`property`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`badge`,shortDescription:`A badge shown after the title.`,kind:`property`,type:`NbMenuBadgeConfig`,isStatic:!1,required:null},{name:`children`,shortDescription:`The items of the submenu.`,kind:`property`,type:`Array<NbMenuItem<D>>`,isStatic:!1,required:null},{name:`collapsible`,shortDescription:"Whether the submenu opens and closes (`true` by default). With `false` the children always show and the item has\nno toggle, e.g. the sections of the page it links to. A horizontal menu's dropdowns still open and close.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`data`,shortDescription:`The app's own data of the item.`,kind:`property`,type:`D`,isStatic:!1,required:null},{name:`expanded`,shortDescription:`Whether the submenu is open; the menu updates it as the user opens and closes submenus.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`group`,shortDescription:`A heading rather than a link: shown as plain text.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`hidden`,shortDescription:`Leaves the item out of the menu; a parent whose children are all hidden shows as a plain item.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`home`,shortDescription:"The item `NbMenuService.navigateHome()` goes to.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`icon`,shortDescription:`Icon name, or an icon config.`,kind:`property`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`}},{name:`link`,shortDescription:"Link for the router (`routerLink`).",kind:`property`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`pathMatch`,shortDescription:"How the URL must match `link` for the item to be selected: wholly (`full`, the default), or as a prefix ending\nat a path segment (`prefix`). `queryParams` and `fragment` are matched the same way.",kind:`property`,type:`'full' | 'prefix'`,isStatic:!1,required:null,control:{kind:`select`,options:[`full`,`prefix`]},default:`full`},{name:`queryParams`,shortDescription:"Query params of the `routerLink`; they also tell items with the same `link` apart when selecting from the URL.",kind:`property`,type:`Params`,isStatic:!1,required:null},{name:`skipLocationChange`,shortDescription:"The `routerLink`'s `skipLocationChange`.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`target`,shortDescription:"The link's `target`; a link that opens elsewhere (e.g. `_blank`) doesn't take the selection.",kind:`property`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`url`,shortDescription:"Plain `href`, e.g. for a page outside the app.",kind:`property`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[{name:`getParents`,isDocsPrivate:!1,shortDescription:`The item's parents, from the top down.`,description:``,type:[`Array<NbMenuItem<D>>`],isStatic:!0,params:[{name:`item`,type:`NbMenuItem<D>`,shortDescription:``,description:``}]},{name:`isParent`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`boolean`],isStatic:!0,params:[{name:`item`,type:`NbMenuItem<D>`,shortDescription:``,description:``},{name:`possibleChild`,type:`NbMenuItem<D>`,shortDescription:``,description:``}]}],slag:`nbmenuitem`,overview:[{type:`text`,content:[{source:"## NbMenuItem\n\nAn item of an `nb-menu`: a router `link`, a plain `url`, an action without either, a `group` heading, or a parent\nof `children`. The menu sets `parent`, `selected` and `expanded` on it.",title:`NbMenuItem`,fragment:`nbmenuitem`}]},{type:`stacked-example`,content:{name:`Menu Link Parameters`,id:`menu/menu-link-params.component`,files:[`menu/menu-link-params.component.ts`,`menu/menu-link-params.component.html`]}}]},{kind:`service`,name:`NbMenuService`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Menu Service`,id:`menu/menu-service.component`,files:[`menu/menu-service.component.ts`,`menu/menu-service.component.html`,`menu/menu-service.component.scss`,`menu/menu-service-items.ts`]}}],props:[],methods:[{name:`addItems`,isDocsPrivate:!1,shortDescription:`Adds items to the end of the menu. A command sent before the menu exists waits for it.`,description:``,type:[`void`],isStatic:!1,params:[{name:`items`,type:`NbMenuItem[]`,shortDescription:``,description:``},{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`collapseAll`,isDocsPrivate:!1,shortDescription:`Closes all submenus.`,description:``,type:[`void`],isStatic:!1,params:[{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`getSelectedItem`,isDocsPrivate:!1,shortDescription:"The selected item as it is now, not followed afterwards: the observable emits `undefined` until the menu answers,\nthen once with the item (or none).",description:``,type:[`Observable<{tag: string, item: NbMenuItem} | undefined>`],isStatic:!1,params:[{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`navigateHome`,isDocsPrivate:!1,shortDescription:"Goes to the item marked `home`.",description:``,type:[`void`],isStatic:!1,params:[{name:`tag`,type:`string`,shortDescription:``,description:``}]},{name:`onItemClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbMenuBag>`],isStatic:!1,params:[]},{name:`onItemHover`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbMenuBag>`],isStatic:!1,params:[]},{name:`onItemSelect`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbMenuBag>`],isStatic:!1,params:[]},{name:`onSubmenuToggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbMenuBag>`],isStatic:!1,params:[]}],slag:`nbmenuservice`,overview:[{type:`text`,content:[{source:`## NbMenuService

Listens to menu events and sends commands to menus. A \`tag\` addresses the menu with that tag; without one, a command
goes to every menu. Events carry the tag of the menu they come from.`,title:`NbMenuService`,fragment:`nbmenuservice`}]},{type:`stacked-example`,content:{name:`Menu Service`,id:`menu/menu-service.component`,files:[`menu/menu-service.component.ts`,`menu/menu-service.component.html`,`menu/menu-service.component.scss`,`menu/menu-service-items.ts`]}}]}];var J={"menu/menu-showcase.component.ts":`import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-showcase',
    templateUrl: './menu-showcase.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuShowcaseComponent {

    items: NbMenuItem[] = [
        {
            title: 'Profile',
            icon: 'person-outline'
        },
        {
            title: 'Change Password',
            icon: 'lock-outline'
        },
        {
            title: 'Privacy Policy',
            icon: { icon: 'checkmark-outline', pack: 'icons' }
        },
        {
            title: 'Logout',
            icon: 'unlock-outline'
        }
    ]
}
`,"menu/menu-showcase.component.html":`<nb-card>
    <nb-menu [items]="items" />
</nb-card>
`,"menu/menu-children.component.ts":`import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-children',
    templateUrl: './menu-children.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuChildrenComponent {

    items: NbMenuItem[] = [
        {
            title: 'Profile',
            expanded: true,
            children: [
                {
                    title: 'Change Password'
                },
                {
                    title: 'Privacy Policy'
                },
                {
                    title: 'Logout'
                }
            ]
        },
        {
            title: 'Shopping Bag'
        },
        {
            // A parent with its own page: the title goes there, and the chevron opens the submenu.
            title: 'Orders',
            link: '/menu/menu-children.component',
            children: [
                {
                    title: 'Returns'
                },
                {
                    title: 'Invoices'
                }
            ]
        }
    ]
}
`,"menu/menu-children.component.html":`<nb-card>
    <nb-menu [items]="items" />
</nb-card>
`,"menu/menu-autocollapse.component.ts":`import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'npg-menu-autocollapse',
    templateUrl: './menu-autocollapse.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuAutoCollapseComponent {
    items: NbMenuItem[] = [
        {
            title: 'Profile',
            expanded: true,
            ariaRole: 'button',
            children: [
                {
                    title: 'Change Password'
                },
                {
                    title: 'Privacy Policy'
                },
                {
                    title: 'Logout'
                }
            ]
        },
        {
            title: 'Shopping Bag',
            ariaRole: 'button',
            children: [
                {
                    title: 'First Product'
                },
                {
                    title: 'Second Product'
                },
                {
                    title: 'Third Product'
                }
            ]
        },
        {
            title: 'Orders',
            ariaRole: 'button',
            children: [
                {
                    title: 'First Order'
                },
                {
                    title: 'Second Order'
                },
                {
                    title: 'Third Order'
                }
            ]
        }
    ]
}
`,"menu/menu-autocollapse.component.html":`<nb-card>
    <nb-menu [items]="items"
        autoCollapse="true" />
</nb-card>
`,"menu/menu-badge.component.ts":`import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-badge',
    templateUrl: './menu-badge.component.html',
    styleUrls: ['./menu-badge.component.scss'],
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuBadgeComponent {

    items: NbMenuItem[] = [
        {
            title: 'Profile',
            expanded: true,
            badge: {
                text: '30',
                status: 'primary'
            },
            children: [
                {
                    title: 'Messages',
                    badge: {
                        text: '99+',
                        status: 'danger'
                    }
                },
                {
                    title: 'Notifications',
                    badge: {
                        dotMode: true,
                        status: 'warning'
                    }
                },
                {
                    title: 'Emails',
                    badge: {
                        text: 'new',
                        status: 'success'
                    }
                }
            ]
        }
    ]
}
`,"menu/menu-badge.component.html":`<nb-card>
    <nb-menu [items]="items" />
</nb-card>
`,"menu/menu-badge.component.scss":`nb-card {
    width: 20rem;
}
`,"menu/menu-horizontal.component.ts":`import { Component, inject } from '@angular/core'
import { Router } from '@angular/router'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbMenuComponent,
    NbMenuItem
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-horizontal',
    templateUrl: './menu-horizontal.component.html',
    styleUrls: ['./menu-horizontal.component.scss'],
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbMenuComponent]
})
export class MenuHorizontalComponent {
    // The items link to sections of this page, wherever it's shown.
    protected readonly link = inject(Router).url.split(/[?#]/)[0]

    readonly items: NbMenuItem[] = [
        { title: 'Overview', link: this.link, fragment: 'overview' },
        {
            title: 'Products',
            children: [
                { title: 'Phones', link: this.link, fragment: 'phones' },
                { title: 'Laptops', link: this.link, fragment: 'laptops' },
                {
                    title: 'Accessories',
                    children: [
                        { title: 'Chargers', link: this.link, fragment: 'chargers' },
                        { title: 'Cases', link: this.link, fragment: 'cases' }
                    ]
                }
            ]
        },
        { title: 'Pricing', link: this.link, fragment: 'pricing' },
        {
            title: 'Support',
            children: [
                { title: 'Documentation', link: this.link, fragment: 'documentation' },
                { title: 'Contact us', link: this.link, fragment: 'contact' }
            ]
        }
    ]
}
`,"menu/menu-horizontal.component.html":`<nb-card>
    <nb-card-header>
        <nb-menu orientation="horizontal"
            tag="horizontal"
            [items]="items" />
    </nb-card-header>
    <nb-card-body>
        The menu's dropdowns open over the page content.
    </nb-card-body>
</nb-card>
`,"menu/menu-horizontal.component.scss":`nb-card-header {
    padding-block: 0;
}

// Room for the dropdowns in the example.
nb-card-body {
    min-height: 16rem;
}
`,"menu/menu-link-params.component.ts":`import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-link-params',
    templateUrl: './menu-link-params.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuLinkParamsComponent {

    items: NbMenuItem[] = [
        {
            title: 'Menu link with parameters',
            expanded: true,
            children: [
                {
                    title: 'Router link',
                    link: '' // goes into angular \`routerLink\`
                },
                {
                    title: 'URL in href',
                    url: '/example/menu/menu-link-params.component#some-location' // goes directly into \`href\` attribute
                },
                {
                    title: 'Matches the path prefix',
                    link: '/example/menu/menu-link-params.component',
                    queryParams: { someUrlParam: 'true' },
                    pathMatch: 'prefix'
                },
                {
                    title: 'Opens in a new window',
                    url: 'https://github.com/Liquid-JS/lyra',
                    target: '_blank'
                },
                {
                    title: 'With an icon',
                    link: '/example/menu/menu-link-params.component',
                    icon: 'search-outline'
                },
                {
                    title: 'Hidden menu item',
                    link: '',
                    hidden: true
                }
            ]
        }
    ]
}
`,"menu/menu-link-params.component.html":`<nb-card>
    <nb-menu [items]="items" />
</nb-card>
`,"menu/menu-service.component.ts":`import { Component, DestroyRef, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { Router, RouterOutlet } from '@angular/router'
import { NbMenuService, NbCardComponent, NbMenuComponent, NbButtonComponent } from '@liquid-js/lyr-core'
import { menuServiceItems } from './menu-service-items'

@Component({
    selector: 'nb-menu-services',
    templateUrl: './menu-service.component.html',
    styleUrls: ['./menu-service.component.scss'],
    imports: [NbCardComponent, NbMenuComponent, RouterOutlet, NbButtonComponent]
})
export class MenuServiceComponent {
    private readonly menuService = inject(NbMenuService)
    private readonly destroyRef = inject(DestroyRef)

    // Served at /menu/... in the playground and at /example/menu/... in the docs.
    menuItems = menuServiceItems(inject(Router).url.split('/menu/menu-service.component')[0])

    readonly selectedItem = signal('')

    addMenuItem() {
        this.menuService.addItems(
            [
                {
                    title: '@liquid-js/lyr-core',
                    target: '_blank',
                    icon: 'plus-outline',
                    url: 'https://github.com/Liquid-JS/lyra'
                }
            ],
            'menu'
        )
    }

    collapseAll() {
        this.menuService.collapseAll('menu')
    }

    navigateHome() {
        this.menuService.navigateHome('menu')
    }

    getSelectedItem() {
        this.menuService
            .getSelectedItem('menu')
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((menuBag) => {
                this.selectedItem.set(menuBag?.item?.title ?? 'Nothing selected')
            })
    }
}
`,"menu/menu-service.component.html":`<nb-card>
    <nb-menu tag="menu"
        [items]="menuItems" />
    <div class="control-panel">
        <router-outlet />
        <h3 class="h4">Selected item: {{ selectedItem() }}</h3>
        <button nbButton
            (click)="addMenuItem()">Add Menu Item</button>
        <button nbButton
            (click)="collapseAll()">Collapse all menu items</button>
        <button nbButton
            (click)="navigateHome()">Home</button>
        <button nbButton
            (click)="getSelectedItem()">Get Selected Item</button>
    </div>
</nb-card>
`,"menu/menu-service.component.scss":`// The menu beside the controls where both fit, so they stay in place as its items open and close, in a card at least
// as tall as the menu with them open, which grows with the items added.
nb-card {
    min-height: 25rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    align-items: start;
}

[nbButton] {
    margin-inline-end: 1rem;
    margin-bottom: 1rem;
}

h3 {
    margin-top: 1rem;
    margin-bottom: 1rem;
}

.control-panel {
    padding: 2rem;
}
`,"menu/menu-service-items.ts":`import { NbMenuItem } from '@liquid-js/lyr-core'

/**
 * Menu items for the menu service example. The example runs in the playground and inside the docs, where examples
 * live under \`/example\`, so links are built from the prefix the example is served at.
 */
export function menuServiceItems(base: string): NbMenuItem[] {
    return [
        {
            title: 'Home',
            link: \`\${base}/menu/menu-service.component\`,
            icon: 'home-outline',
            home: true
        },
        {
            title: 'User account',
            link: \`\${base}/menu/menu-service.component/2\`,
            icon: 'person-outline'
        },
        {
            title: 'Shop',
            icon: 'shopping-cart-outline',
            expanded: true,
            children: [
                {
                    title: 'Services',
                    link: \`\${base}/menu/menu-service.component/3/1\`,
                    icon: 'settings-outline'
                },
                {
                    title: 'Hardware',
                    link: \`\${base}/menu/menu-service.component/3/2\`,
                    icon: 'bulb-outline'
                },
                {
                    title: 'Software',
                    icon: 'grid-outline',
                    expanded: true,
                    children: [
                        {
                            title: 'Open Source',
                            link: \`\${base}/menu/menu-service.component/3/3/1\`,
                            icon: 'grid-outline'
                        },
                        {
                            title: 'Commercial',
                            link: \`\${base}/menu/menu-service.component/3/3/2\`,
                            icon: 'grid-outline',
                            queryParams: { param: 2 },
                            fragment: 'fragment'
                        }
                    ]
                }
            ]
        }
    ]
}
`};function ae(e,t){if(e&1&&bv(0,`ngd-menu-examples`,3),e&2){let n=SS(),o=n.$implicit,Q=n.host;wv(`id`,o)(`host`,Q)}}function me(e,t){if(e&1&&hS(0,ae,1,2,`ngd-menu-examples`,3),e&2){let o=t.$implicit;mS(o.split(`/`)[0]===`menu`?0:-1)}}var v=class e{constructor(){this.frame=$;this.components=G;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-navigation-menu-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re$1(J)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,o){n&1&&(av(0,me,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,o.frame)(`tab`,o.tab),iC(),wv(`source`,o.components)(`tabs`,o.frame.tabs)(`tab`,o.tab))},dependencies:[Q,_e,G$1,p],encapsulation:2})}};export{v as default};