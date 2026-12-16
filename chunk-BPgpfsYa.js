import{t as x$1}from"./chunk-DOKkqfAO.js";import{t as M}from"./chunk-gBtxBREl.js";import{t}from"./chunk-CAOe5NSI.js";import{t as v}from"./chunk-DB5EsL0X.js";import{t as C}from"./chunk-BLS5BOGC.js";import{t as l}from"./chunk-qxTplF7M.js";import{t as F$1}from"./chunk-lzZ4F7Iq.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import"./chunk-Ck2cnHRM.js";import"./chunk-6qpDYdIK.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-CajfbZ4Z.js";import"./chunk-Bsxai0OY.js";import"./chunk-BDTIWSkK.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-CjpE3lxF.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function A(e,o){e&1&&bv(0,`nb-context-menu-click`)}function U(e,o){e&1&&bv(0,`nb-context-menu-showcase`)}function H(e,o){e&1&&bv(0,`nb-context-menu-modes`)}function R(e,o){e&1&&bv(0,`nb-context-menu-noop`)}function z(e,o){e&1&&bv(0,`nb-context-menu-right-click`)}function F(e,o){if(e&1&&(Fd(0),hS(1,A,1,0,`nb-context-menu-click`)(2,U,1,0,`nb-context-menu-showcase`)(3,H,1,0,`nb-context-menu-modes`)(4,R,1,0,`nb-context-menu-noop`)(5,z,1,0,`nb-context-menu-right-click`),Ia()),e&2){let n,t=SS();iC(),mS((n=t.id())===`context-menu/context-menu-click.component`?1:n===`context-menu/context-menu-showcase.component`?2:n===`context-menu/context-menu-modes.component`?3:n===`context-menu/context-menu-noop.component`?4:n===`context-menu/context-menu-right-click.component`?5:-1)}}var p=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[...F$1(),...t[0].providers??[]]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-context-menu-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,F,6,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,v,C,l,x$1,M],encapsulation:2})}};var q={type:`tabs`,name:`Context Menu`,slag:`modals-overlays_context-menu`,description:`## NbContextMenuDirective

Opens a menu of items from an element, e.g. a profile button, in an overlay beside it.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var O=[{kind:`directive`,name:`NbContextMenuDirective`,selector:`[nbContextMenu]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`context-menu/context-menu-showcase.component`,files:[`context-menu/context-menu-showcase.component.ts`,`context-menu/context-menu-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Menu item click`,id:`context-menu/context-menu-click.component`,files:[`context-menu/context-menu-click.component.ts`,`context-menu/context-menu-click.component.html`]}},{type:`stacked-example`,content:{name:`Available Triggers`,id:`context-menu/context-menu-modes.component`,files:[`context-menu/context-menu-modes.component.html`]}},{type:`stacked-example`,content:{name:`Manual Control`,id:`context-menu/context-menu-noop.component`,files:[`context-menu/context-menu-noop.component.ts`,`context-menu/context-menu-noop.component.html`]}},{type:`stacked-example`,content:{name:`Right Click`,id:`context-menu/context-menu-right-click.component`,files:[`context-menu/context-menu-right-click.component.ts`,`context-menu/context-menu-right-click.component.html`]}}],props:[{name:`nbContextMenuAdjustment`,shortDescription:"Where the menu moves when it doesn't fit the viewport: to the next side `clockwise` (default) or\n`counterclockwise`, to the opposite side `vertical`ly or `horizontal`ly, or nowhere with `noop`. A corner moves to\nits mirror image: `vertical`ly from `bottom-start` to `top-start`, `horizontal`ly to `bottom-end`.",kind:`input`,type:`NbAdjustment`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`clockwise`,`counterclockwise`,`vertical`,`horizontal`]},default:`clockwise`,property:`adjustment`},{name:`nbContextMenuBackdrop`,shortDescription:"Dims the page under the open menu with the theme's backdrop, `overlay-backdrop-background-color`, as a dialog's\nis, e.g. a phone's menu; a click on it closes the menu.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1,property:`backdrop`},{name:`nbContextMenuClass`,shortDescription:`Class added to the overlay pane, for styling the menu.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``,property:`contextMenuClass`},{name:`nbContextMenuDisabled`,shortDescription:"Keeps the menu from opening, as a popover's `nbPopoverDisabled`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1,property:`disabled`},{name:`isOpen`,shortDescription:`Whether the menu is open now.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`nbContextMenu`,isDocsPrivate:!1,shortDescription:`The menu items. Without any, the menu doesn't open.`,kind:`input`,type:`NbMenuItem[]`,isStatic:!1,required:null,control:{kind:`json`},property:`items`,sample:[{title:`Profile`},{title:`Log out`}]},{name:`nbContextMenuOffset`,shortDescription:"The menu's distance from its host, as a popover's `nbPopoverOffset`.",kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:15,property:`offset`},{name:`nbContextMenuPlacement`,shortDescription:"Where the menu opens, relative to the host: `bottom` (default), `top`, `start`, `end`, `left`, `right`, or a\ncorner such as `bottom-start`, below the host and reaching from its end toward its start.",kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]},default:`bottom`,property:`position`},{name:`nbContextMenuTag`,shortDescription:"The tag of the `nb-menu` inside, which tells its events apart in `NbMenuService`.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},property:`tag`},{name:`nbContextMenuTrigger`,shortDescription:"What opens and closes the menu: `click` (default), `hover`, `hint`, `focus` or `noop`.",kind:`input`,type:`NbTrigger`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`click`,`hover`,`hint`,`focus`]},default:`click`,property:`trigger`}],methods:[{name:`hide`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnChanges`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`rebuild`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`show`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`toggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbcontextmenudirective`,overview:[{type:`text`,content:[{source:`## NbContextMenuDirective

Opens a menu of items from an element, e.g. a profile button, in an overlay beside it.`,title:`NbContextMenuDirective`,fragment:`nbcontextmenudirective`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`context-menu/context-menu-showcase.component`,files:[`context-menu/context-menu-showcase.component.ts`,`context-menu/context-menu-showcase.component.html`]}},{type:`text`,content:[{source:`Pass the menu items:

\`\`\`html
<button [nbContextMenu]="items"></button>
...
items = [{ title: 'Profile' }, { title: 'Log out' }];
\`\`\`
### Installation

Import \`NbContextMenuDirective\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbContextMenuDirective],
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

The menu inside is an \`nb-menu\`, so item clicks come through \`NbMenuService\`: give the menu an \`nbContextMenuTag\`
and listen for clicks with that tag. The menu closes after a click on an item.`,title:`Pass the`,fragment:`pass-the`}]},{type:`stacked-example`,content:{name:`Menu item click`,id:`context-menu/context-menu-click.component`,files:[`context-menu/context-menu-click.component.ts`,`context-menu/context-menu-click.component.html`]}},{type:`text`,content:[{source:"`nbContextMenuPlacement` puts the menu at the host's `bottom` (default), `top`, `start`, `end`, `left` or `right`,\nor at a corner, which names the side and then the way the menu reaches from there: `bottom-start` lines the menu up\nwith the host's end and reaches toward its start, e.g. for a button at the end of a row, and `bottom-end` the other\nway:\n\n```html\n<button [nbContextMenu]=\"items\" nbContextMenuPlacement=\"right\"></button>\n```\n\n```ts\nitems = [{ title: 'Profile' }, { title: 'Log out' }];\n```\n\nWhen the menu doesn't fit the viewport it moves to another side, `clockwise` by default; `nbContextMenuAdjustment`\nchanges that to `counterclockwise`, `vertical`, `horizontal`, or `noop` to keep it where it is. `vertical` moves a\ncorner above or below the host and keeps the side it lines up with, e.g. from `bottom-start` to `top-start`, for a\nmenu near the bottom of a page:\n\n```html\n<button [nbContextMenu]=\"items\" nbContextMenuPlacement=\"bottom-start\" nbContextMenuAdjustment=\"vertical\"></button>\n```\n\n```ts\nitems = [{ title: 'Profile' }, { title: 'Log out' }];\n```\n`nbContextMenuTrigger` sets what opens and closes the menu:\n\n- `click` (default) opens it with a click on the host and closes it with a click elsewhere on the page. The host\nis a disclosure then, with `aria-expanded` and `aria-controls`; a menu opened by keyboard takes the focus to its\nfirst item, and Escape brings it back.\n- `hint` opens it while the pointer is over the host.\n- `hover` is `hint`, but the menu stays open while the pointer moves from the host onto it, so its items can be\nclicked.\n- `focus` opens it while the host has focus.\n- `noop` leaves it to `show()`, `hide()` and `toggle()`.",title:`nbContextMenuPlacement puts`,fragment:`nbcontextmenuplacement-puts`}]},{type:`stacked-example`,content:{name:`Available Triggers`,id:`context-menu/context-menu-modes.component`,files:[`context-menu/context-menu-modes.component.html`]}},{type:`text`,content:[{source:"`noop` is for a menu opened from code, e.g. after a request or a check, or on a right click:",title:`noop is`,fragment:`noop-is`}]},{type:`stacked-example`,content:{name:`Manual Control`,id:`context-menu/context-menu-noop.component`,files:[`context-menu/context-menu-noop.component.ts`,`context-menu/context-menu-noop.component.html`]}},{type:`stacked-example`,content:{name:`Right Click`,id:`context-menu/context-menu-right-click.component`,files:[`context-menu/context-menu-right-click.component.ts`,`context-menu/context-menu-right-click.component.html`]}}]},{kind:`component`,name:`NbContextMenuComponent`,selector:`nb-context-menu`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`context-menu-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`context-menu-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`context-menu-border-style`,description:``,value:`solid`},{name:`context-menu-border-width`,description:``,value:`0`},{name:`context-menu-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`context-menu-text-align`,description:``,value:`start`},{name:`context-menu-min-width`,description:``,value:`10rem`},{name:`context-menu-max-width`,description:``,value:`15rem`},{name:`context-menu-shadow`,description:``,value:`0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`,parent:`shadow`}]}],liveExamples:[],props:[{name:`context`,isDocsPrivate:!0,shortDescription:"The items and the tag of the menu inside, from `NbContextMenuDirective`.",kind:`input`,type:`{items: NbMenuItem[], tag: string}`,isStatic:!1,required:null},{name:`items`,isDocsPrivate:!0,shortDescription:"Unused: the menu shows `context`'s items.",kind:`input`,type:`NbMenuItem[]`,isStatic:!1,required:null},{name:`position`,isDocsPrivate:!0,inherited:`NbPositionedContainerComponent.position`,shortDescription:`Where the container opens, relative to its host, which its arrow and class follow.`,kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]}},{name:`tag`,isDocsPrivate:!0,shortDescription:"Unused: the menu takes `context`'s tag.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[{name:`renderContent`,isDocsPrivate:!1,shortDescription:"Nothing to do: change detection renders the menu from `context`.",description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbcontextmenucomponent`,overview:[{type:`text`,content:[{source:"## NbContextMenuComponent\n\nThe overlay `NbContextMenuDirective` opens: an `nb-menu` of its items.",title:`NbContextMenuComponent`,fragment:`nbcontextmenucomponent`}]}]}];var j={"context-menu/context-menu-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbContextMenuDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-showcase',
    templateUrl: './context-menu-showcase.component.html',
    styles: [
        \`
      :host nb-layout-header ::ng-deep nav {
        justify-content: flex-end;
      }
    \`
    ],
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbButtonComponent,
        NbContextMenuDirective,
        NbLayoutColumnComponent
    ]
})
export class ContextMenuShowcaseComponent {
    items = [{ title: 'Profile' }, { title: 'Logout' }]
}
`,"context-menu/context-menu-showcase.component.html":`<nb-layout>
    <nb-layout-header>
        <button outline
            nbButton
            [nbContextMenu]="items">
            Show Menu
        </button>
    </nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
</nb-layout>
`,"context-menu/context-menu-click.component.ts":`import { Component, OnInit, inject } from '@angular/core'
import {
    NB_WINDOW,
    NbMenuService,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbLayoutColumnComponent,
    NbUserComponent,
    NbContextMenuDirective
} from '@liquid-js/lyr-core'
import { filter, map } from 'rxjs/operators'

@Component({
    selector: 'nb-context-menu-click',
    templateUrl: './context-menu-click.component.html',
    styles: [
        \`
      :host nb-layout-header ::ng-deep nav {
        justify-content: flex-end;
      }
    \`
    ],
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbUserComponent,
        NbContextMenuDirective,
        NbLayoutColumnComponent
    ]
})
export class ContextMenuClickComponent implements OnInit {
    private readonly nbMenuService = inject(NbMenuService)
    private readonly window = inject(NB_WINDOW)

    items = [{ title: 'Profile' }, { title: 'Logout' }]

    ngOnInit() {
        this.nbMenuService
            .onItemClick()
            .pipe(
                filter(({ tag }) => tag === 'my-context-menu'),
                map(({ item: { title } }) => title)
            )
            .subscribe((title) => this.window?.alert(\`\${title} was clicked!\`))
    }
}
`,"context-menu/context-menu-click.component.html":`<nb-layout>
    <nb-layout-header>
        <nb-user name="Jane Doe"
            title="full-stack developer"
            [nbContextMenu]="items"
            nbContextMenuTag="my-context-menu" />
    </nb-layout-header>
    <nb-layout-column class="colored-column-basic">Hello World!</nb-layout-column>
</nb-layout>
`,"context-menu/context-menu-modes.component.html":`<nb-layout>
    <nb-layout-column>
        <button nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="click">
            Click Mode
        </button>

        <button nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="focus">
            Focus (Tab) Mode
        </button>

        <button nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="hover">
            Hover Mode
        </button>
    </nb-layout-column>
</nb-layout>
`,"context-menu/context-menu-noop.component.ts":`import { Component, viewChild } from '@angular/core'
import {
    NbContextMenuDirective,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbContextMenuDirective as NbContextMenuDirective_1
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-noop',
    templateUrl: './context-menu-noop.component.html',
    styles: [
        \`
      :host nb-layout-column {
        height: 50cqw;
      }
      .menu-target {
        margin-bottom: 7rem;
      }
      button {
        margin-inline-end: 1rem;
        margin-top: 1rem;
      }
    \`
    ],
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbButtonComponent, NbContextMenuDirective_1]
})
export class ContextMenuNoopComponent {
    readonly contextMenu = viewChild.required(NbContextMenuDirective)

    items = [{ title: 'Profile' }, { title: 'Logout' }]

    open() {
        this.contextMenu().show()
    }

    close() {
        this.contextMenu().hide()
    }
}
`,"context-menu/context-menu-noop.component.html":`<nb-layout>
    <nb-layout-column>
        <button class="menu-target"
            nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="noop">Menu Target</button>

        <div>
            <button nbButton
                size="small"
                status="success"
                (click)="open()">Open Context Menu</button>
            <button nbButton
                size="small"
                status="danger"
                (click)="close()">Close Context Menu</button>
        </div>
    </nb-layout-column>
</nb-layout>
`,"context-menu/context-menu-right-click.component.ts":`import { Component, viewChild } from '@angular/core'
import {
    NbContextMenuDirective,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbButtonComponent,
    NbContextMenuDirective as NbContextMenuDirective_1
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-context-menu-right-click',
    templateUrl: './context-menu-right-click.component.html',
    styles: [
        \`
      button {
        margin-inline-end: 1rem;
        margin-top: 1rem;
      }
    \`
    ],
    host: { '(document:click)': 'close()' },
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbButtonComponent, NbContextMenuDirective_1]
})
export class ContextMenuRightClickComponent {
    readonly contextMenu = viewChild.required(NbContextMenuDirective)

    items = [{ title: 'Profile' }, { title: 'Logout' }]

    open() {
        this.contextMenu().show()
        return false
    }

    close() {
        this.contextMenu().hide()
    }
}
`,"context-menu/context-menu-right-click.component.html":`<nb-layout>
    <nb-layout-column class="colored-column-basic">
        <button class="menu-target"
            nbButton
            [nbContextMenu]="items"
            nbContextMenuTrigger="noop"
            (contextmenu)="open()">
            Right Click
        </button>
    </nb-layout-column>
</nb-layout>
`};function $(e,o){if(e&1&&bv(0,`ngd-context-menu-examples`,3),e&2){let n=SS(),t=n.$implicit,B=n.host;wv(`id`,t)(`host`,B)}}function J(e,o){if(e&1&&hS(0,$,1,2,`ngd-context-menu-examples`,3),e&2){let t=o.$implicit;mS(t.split(`/`)[0]===`context-menu`?0:-1)}}var x=class e{constructor(){this.frame=q;this.components=O;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-modals-overlays-context-menu-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(j)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,J,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,p],encapsulation:2})}};export{x as default};