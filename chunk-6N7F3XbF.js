import{t as v}from"./chunk-JWXbs2_7.js";import{t as x}from"./chunk-DUdXXvuG.js";import"./chunk-eEd6rQ5u.js";import"./chunk-DuWyHgLE.js";import"./chunk-Bw587ZW4.js";import"./chunk-TxcEOMBx.js";import"./chunk-DrRFYNyY.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-B4JVYSNC.js";import"./chunk-CXEvbw7r.js";import"./chunk-BLlOm9o4.js";import"./chunk-POgorfXB.js";import"./chunk-BX_N0V8O.js";import"./chunk-D0ogMWiU.js";import"./chunk-CcsaaL_b.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-CSaqYzyO.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function H(e,a){e&1&&bv(0,`nb-pagination-showcase`)}function R(e,a){e&1&&bv(0,`nb-pagination-tree-grid`)}function I(e,a){if(e&1&&(Fd(0),hS(1,H,1,0,`nb-pagination-showcase`)(2,R,1,0,`nb-pagination-tree-grid`),Ia()),e&2){let n,t=SS();iC(),mS((n=t.id())===`pagination/pagination-showcase.component`?1:n===`pagination/pagination-tree-grid.component`?2:-1)}}var g=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-pagination-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,I,3,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,v,x],encapsulation:2})}};var z={type:`tabs`,name:`Pagination`,slag:`data_pagination`,description:`## NbPaginationComponent

Moves through the pages of a list or table: shows which items are on the page, and goes to the first, previous,
next, last, or a typed page.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var _=[{kind:`component`,name:`NbPaginationComponent`,selector:`nb-pagination`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`pagination-gap`,description:``,value:`0.5rem`},{name:`pagination-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`pagination-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-2-font-family`},{name:`pagination-text-font-size`,description:``,value:`0.8125rem`,parent:`text-paragraph-2-font-size`},{name:`pagination-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-2-font-weight`},{name:`pagination-text-line-height`,description:``,value:`1.125rem`,parent:`text-paragraph-2-line-height`},{name:`pagination-page-input-width`,description:``,value:`4rem`},{name:`pagination-page-size-width`,description:``,value:`5.5rem`},{name:`pagination-loading-opacity`,description:``,value:`0.5`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`pagination/pagination-showcase.component`,files:[`pagination/pagination-showcase.component.ts`,`pagination/pagination-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Tree grid`,id:`pagination/pagination-tree-grid.component`,files:[`pagination/pagination-tree-grid.component.ts`,`pagination/pagination-tree-grid.component.html`]}}],props:[{name:`edge`,shortDescription:`Whether the last button lines up with the end: the input's, the app's default, or on.`,kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null},{name:`edge`,shortDescription:`Whether the last button lines up its icon with the end of the row, as text would, its box reaching past it when
hovered (\`edge="end"\` on a button): for a pagination at the end of a card footer or a page. Turn it off where the
pagination sits inside a row, e.g. with more content after it. By default, the app's default for pagination, or on.`,kind:`input`,type:`boolean | undefined`,isStatic:!1,required:null,control:{kind:`boolean`},property:`edgeInput`},{name:`for`,shortDescription:"What the pagination moves through, such as a table's data source, in place of its own `page`, `pageSize` and\n`length`; its page and size are set too, so `pageChange` and `pageSizeChange` still fire. One that shows all its\nitems, with a page size of `Infinity`, takes the pagination's `pageSize`.",kind:`input`,type:`NbPageable | undefined`,isStatic:!1,required:null},{name:`length`,isDocsPrivate:!1,shortDescription:"How many items there are in all; ignored while `for` is set.",kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0,sample:240},{name:`loading`,shortDescription:`Whether the page is loading: the controls are dimmed and ignore changes, but keep focus.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`page`,shortDescription:"The page shown, counting from 0; ignored while `for` is set.",kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`pageChange`,shortDescription:"Emits when `page` changes.",kind:`output`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`pageSize`,shortDescription:"How many items a page has; ignored while `for` is set.",kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:10},{name:`pageSizeChange`,shortDescription:"Emits when `pageSize` changes.",kind:`output`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:10},{name:`pageSizeOptions`,isDocsPrivate:!1,shortDescription:`Page sizes to choose from; the select is shown when there are any, with the current size added if it's missing.`,kind:`input`,type:`number[]`,isStatic:!1,required:null,control:{kind:`json`},sample:[10,25,50]},{name:`showFirstLast`,shortDescription:`Whether to show the buttons for the first and the last page.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`size`,shortDescription:`The size in use: the input's, the app's default, or 'small'.`,kind:`property`,type:`WritableSignal<NbComponentSize>`,isStatic:!1,required:null},{name:`size`,shortDescription:"`tiny`, `small`, `medium`, `large` or `giant`; the app's default for pagination, or `small`, when unset.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`sizeInput`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbPaginationComponent`],isStatic:!1,params:[]},{name:`first`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`goTo`,isDocsPrivate:!1,shortDescription:`Goes to a page, clamped to the existing ones; does nothing while loading.`,description:``,type:[`void`],isStatic:!1,params:[{name:`page`,type:`number`,shortDescription:``,description:``}]},{name:`last`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`next`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`previous`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbpaginationcomponent`,overview:[{type:`text`,content:[{source:`## NbPaginationComponent

Moves through the pages of a list or table: shows which items are on the page, and goes to the first, previous,
next, last, or a typed page.`,title:`NbPaginationComponent`,fragment:`nbpaginationcomponent`}]},{type:`text`,content:[{source:'```html\n<nb-pagination [length]="total()" [(page)]="page" [(pageSize)]="size" [pageSizeOptions]="[10, 25, 50]" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`pagination/pagination-showcase.component`,files:[`pagination/pagination-showcase.component.ts`,`pagination/pagination-showcase.component.html`]}},{type:`text`,content:[{source:'`page` counts from 0, as a page indicator\'s does, and `pageSize` is the number of items on a page; both are\nmodels, so bind them both ways or listen to `pageChange` and `pageSizeChange` and load the page. Set `loading`\nwhile it loads: the controls ignore changes but keep focus.\n\n`for` moves through something with pages instead, such as a table\'s data source: the pagination reads and sets its\npage and page size, and shows its total and whether it\'s loading.\n\n```html\n<nb-pagination [for]="source" [pageSizeOptions]="[10, 25, 50]" />\n```\n\nPlaced under a tree grid:',title:`page counts`,fragment:`page-counts`}]},{type:`stacked-example`,content:{name:`Tree grid`,id:`pagination/pagination-tree-grid.component`,files:[`pagination/pagination-tree-grid.component.ts`,`pagination/pagination-tree-grid.component.html`]}}]}];var k={"pagination/pagination-showcase.component.ts":`import { Component, computed, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardFooterComponent,
    NbListComponent,
    NbListItemComponent,
    NbPaginationComponent
} from '@liquid-js/lyr-core'

const orders = Array.from({ length: 57 }, (_, i) => \`Order #\${1001 + i}\`)

@Component({
    selector: 'nb-pagination-showcase',
    templateUrl: './pagination-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardFooterComponent,
        NbListComponent,
        NbListItemComponent,
        NbPaginationComponent
    ]
})
export class PaginationShowcaseComponent {
    readonly length = orders.length
    readonly page = signal(0)
    readonly pageSize = signal(5)
    readonly orders = computed(() => {
        const start = this.page() * this.pageSize()
        return orders.slice(start, start + this.pageSize())
    })
}
`,"pagination/pagination-showcase.component.html":`<nb-card>
    <nb-list>
        @for (order of orders(); track $index) {
        <nb-list-item>{{ order }}</nb-list-item>
        }
    </nb-list>
    <nb-card-footer>
        <nb-pagination [length]="length"
            [(page)]="page"
            [(pageSize)]="pageSize"
            [pageSizeOptions]="[5, 10, 25]" />
    </nb-card-footer>
</nb-card>
`,"pagination/pagination-tree-grid.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardFooterComponent,
    NbPaginationComponent,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridColumnDefDirective,
    NbTreeGridComponent,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridRowDefDirective
} from '@liquid-js/lyr-core'

interface Invoice {
    number: string
    customer: string
    total: string
}

const customers = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli']
const invoices: Invoice[] = Array.from({ length: 132 }, (_, i) => ({
    number: \`INV-\${2001 + i}\`,
    customer: customers[i % customers.length],
    total: \`\u20AC\${(((i * 37) % 900) + 100).toFixed(2)}\`
}))

@Component({
    selector: 'nb-pagination-tree-grid',
    templateUrl: './pagination-tree-grid.component.html',
    imports: [
        NbCardComponent,
        NbCardFooterComponent,
        NbPaginationComponent,
        NbTreeGridComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective
    ]
})
export class PaginationTreeGridComponent {
    readonly columns = ['number', 'customer', 'total'] as const
    readonly length = invoices.length
    readonly page = signal(0)
    readonly pageSize = signal(10)
    readonly loading = signal(false)
    readonly rows = signal(this.slice())

    // Stands in for loading a page from a server.
    load() {
        this.loading.set(true)
        setTimeout(() => {
            this.rows.set(this.slice())
            this.loading.set(false)
        }, 500)
    }

    private slice() {
        const start = this.page() * this.pageSize()
        return invoices.slice(start, start + this.pageSize()).map((data) => ({ data }))
    }
}
`,"pagination/pagination-tree-grid.component.html":`<nb-card>
    <table [nbTreeGrid]="rows()">
        <tr nbTreeGridHeaderRow
            *nbTreeGridHeaderRowDef="columns"></tr>
        <tr nbTreeGridRow
            *nbTreeGridRowDef="let row; columns: columns"></tr>

        @for (column of columns; track column) {
        <ng-container [nbTreeGridColumnDef]="column">
            <th nbTreeGridHeaderCell
                *nbTreeGridHeaderCellDef>{{ column }}</th>
            <td nbTreeGridCell
                *nbTreeGridCellDef="let row">{{ row.data[column] }}</td>
        </ng-container>
        }
    </table>
    <nb-card-footer>
        <nb-pagination [length]="length"
            [(page)]="page"
            [(pageSize)]="pageSize"
            [pageSizeOptions]="[10, 25, 50]"
            [loading]="loading()"
            (pageChange)="load()"
            (pageSizeChange)="load()" />
    </nb-card-footer>
</nb-card>
`};function F(e,a){if(e&1&&bv(0,`ngd-pagination-examples`,3),e&2){let n=SS(),t=n.$implicit,G=n.host;wv(`id`,t)(`host`,G)}}function M(e,a){if(e&1&&hS(0,F,1,2,`ngd-pagination-examples`,3),e&2){let t=a.$implicit;mS(t.split(`/`)[0]===`pagination`?0:-1)}}var h=class e{constructor(){this.frame=z;this.components=_;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-data-pagination-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(k)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,M,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,g],encapsulation:2})}};export{h as default};