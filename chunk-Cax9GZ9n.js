import{t as Q}from"./chunk-Dm6aCUlw.js";import{t as ee}from"./chunk-DggR2yok.js";import{t as A}from"./chunk-jZC2fjJg.js";import{t as L$1}from"./chunk-CvhLK1Dx.js";import"./chunk-2wuIGVCw.js";import"./chunk-CIjjokn1.js";import"./chunk-DOvAhAAq.js";import"./chunk-zm8qOQUj.js";import{a as _e,n as Be}from"./chunk-ZrYJMKdR.js";import"./chunk-KS-nXC4r.js";import"./chunk-CCnsZBR7.js";import"./chunk-CNaT7N0T.js";import"./chunk-BN33hWMu.js";import"./chunk-BwARwfYn.js";import{a as ce,t as K}from"./chunk-C8SDqRt-.js";import"./chunk-DGu7X8l8.js";import"./chunk-BWi7_7_t.js";import"./chunk-CgRHj74O.js";import"./chunk-Decqfp1R.js";import"./chunk-Bxv8DYAf.js";import"./chunk-08KWvCs0.js";import"./chunk-2cEp527k.js";import"./chunk-B719syoS.js";import"./chunk-Ce80mnc6.js";import{n as kt,t as Q$1}from"./chunk-Ds2d1v0A.js";import"./chunk-Gannlx1g.js";import"./chunk-D5MI1JuB.js";import"./chunk-Bp_mX1al.js";import"./chunk-DudlWmzb.js";import"./chunk-DkPaftly.js";import"./chunk-Bq_WkFn6.js";import"./chunk-Cm-VwZwU.js";import"./chunk-CI07fsyh.js";import"./chunk-iwNr6qtL.js";import"./chunk-B0CvoBEg.js";import"./chunk-BSDmK7zp.js";import"./chunk-CNhchtBR.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-XFVKVA54.js";import"./chunk-BDEiYCTG.js";import"./chunk-DylDBtUf.js";import"./chunk-CUa1i6Lc.js";import"./chunk-CtkrcXcD.js";import"./chunk-D2N1oWE4.js";function j(e,o){e&1&&Ov(0,`nb-table-showcase`)}function z(e,o){e&1&&Ov(0,`nb-table-infinite`)}function L(e,o){e&1&&Ov(0,`nb-table-server`)}function U(e,o){e&1&&Ov(0,`nb-table-selection`)}function B(e,o){if(e&1&&(jd(0),MS(1,j,1,0,`nb-table-showcase`)(2,z,1,0,`nb-table-infinite`)(3,L,1,0,`nb-table-server`)(4,U,1,0,`nb-table-selection`),Ea()),e&2){let n,t=BS();gC(),NS((n=t.id())===`table/table-showcase.component`?1:n===`table/table-infinite.component`?2:n===`table/table-server.component`?3:n===`table/table-selection.component`?4:-1)}}var b=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-table-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&mv(0,B,5,1,`ng-container`,0),n&2&&Rv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,L$1,Q,ee,A],encapsulation:2})}};var E={type:`tabs`,name:`Table`,slag:`data_table`,description:`## NbTableComponent

A table of rows from a data source, typically \`nbTableDataSource()\`, in columns described with templates:`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var _=[{kind:`component`,name:`NbTableComponent`,selector:`table[nbTable]`,module:`@liquid-js/lyr-core`,playground:[{markup:`@let users = [
  { name: 'Alex Smith', email: 'alex.smith@example.com', role: 'Admin', joined: '12 Mar 2024' },
  { name: 'Sam Taylor', email: 'sam.taylor@example.com', role: 'Editor', joined: '2 Jun 2024' },
  { name: 'Jordan Lee', email: 'jordan.lee@example.com', role: 'Viewer', joined: '19 Aug 2024' },
  { name: 'Casey Brown', email: 'casey.brown@example.com', role: 'Editor', joined: '7 Jan 2025' },
  { name: 'Morgan Davis', email: 'morgan.davis@example.com', role: 'Viewer', joined: '23 Apr 2025' }
];
@let columns = ['name', 'email', 'role', 'joined'];
<table nbTable [dataSource]="users">
  <ng-container nbColumnDef="name">
    <th nbHeaderCell *nbHeaderCellDef>Name</th>
    <td nbCell *nbCellDef="let user; of: users">{{ user.name }}</td>
  </ng-container>
  <ng-container nbColumnDef="email">
    <th nbHeaderCell *nbHeaderCellDef>Email</th>
    <td nbCell *nbCellDef="let user; of: users">{{ user.email }}</td>
  </ng-container>
  <ng-container nbColumnDef="role">
    <th nbHeaderCell *nbHeaderCellDef>Role</th>
    <td nbCell *nbCellDef="let user; of: users">{{ user.role }}</td>
  </ng-container>
  <ng-container nbColumnDef="joined">
    <th nbHeaderCell *nbHeaderCellDef>Joined</th>
    <td nbCell *nbCellDef="let user; of: users">{{ user.joined }}</td>
  </ng-container>
  <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
  <tr nbRow *nbRowDef="let user; of: users; columns: columns"></tr>
</table>`},{title:`Infinite scrolling`,markup:`<div nbInfiniteList [threshold]="100" (bottomThreshold)="users.loadMore()" style="max-block-size: 20rem; overflow: auto">
  <table nbTable [dataSource]="users">
    <ng-container nbColumnDef="name">
      <th nbHeaderCell *nbHeaderCellDef>Name</th>
      <td nbCell *nbCellDef="let user; of: users">{{ user.name }}</td>
    </ng-container>
    <ng-container nbColumnDef="email">
      <th nbHeaderCell *nbHeaderCellDef>Email</th>
      <td nbCell *nbCellDef="let user; of: users">{{ user.email }}</td>
    </ng-container>
    <tr nbHeaderRow *nbHeaderRowDef="['name', 'email']"></tr>
    <tr nbRow *nbRowDef="let user; of: users; columns: ['name', 'email']"></tr>
  </table>
</div>`,setup:`import { delay, of } from 'rxjs'
import { nbTableDataSource } from '@liquid-js/lyr-core'

readonly users = nbTableDataSource({
  load: ({ page, pageSize }) => {
    const rows = Array.from({ length: pageSize }, (_, index) => page * pageSize + index + 1)
      .map((n) => ({ name: \`User \${n}\`, email: \`user\${n}@example.com\` }))
    return of({ rows, total: 40 }).pipe(delay(800))
  },
  infinite: true
})`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`table-cell-border-width`,description:``,value:`1px`,parent:`tree-grid-cell-border-width`},{name:`table-cell-border-style`,description:``,value:`solid`,parent:`tree-grid-cell-border-style`},{name:`table-cell-border-color`,description:``,value:`#edf1f7`,parent:`tree-grid-cell-border-color`},{name:`table-row-min-height`,description:``,value:`2rem`,parent:`tree-grid-row-min-height`},{name:`table-cell-padding`,description:``,value:`0.875rem 1.25rem`,parent:`tree-grid-cell-padding`},{name:`table-compact-cell-padding`,description:``,value:`0.375rem 1.25rem`,parent:`tree-grid-compact-cell-padding`},{name:`table-card-edge-padding`,description:``,value:`1.5rem`,parent:`tree-grid-card-edge-padding`},{name:`table-edge-padding`,description:``,value:`1.1875rem`,parent:`tree-grid-edge-padding`},{name:`table-floating-shadow`,description:``,value:`0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`,parent:`tree-grid-floating-shadow`},{name:`table-header-background-color`,description:``,value:`#ffffff`,parent:`tree-grid-header-background-color`},{name:`table-header-text-color`,description:``,value:`#222b45`,parent:`tree-grid-header-text-color`},{name:`table-header-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`tree-grid-header-text-font-family`},{name:`table-header-text-font-size`,description:``,value:`0.9375rem`,parent:`tree-grid-header-text-font-size`},{name:`table-header-text-font-weight`,description:``,value:`600`,parent:`tree-grid-header-text-font-weight`},{name:`table-header-text-line-height`,description:``,value:`1.5rem`,parent:`tree-grid-header-text-line-height`},{name:`table-footer-background-color`,description:``,value:`#ffffff`,parent:`tree-grid-footer-background-color`},{name:`table-footer-text-color`,description:``,value:`#222b45`,parent:`tree-grid-footer-text-color`},{name:`table-footer-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`tree-grid-footer-text-font-family`},{name:`table-footer-text-font-size`,description:``,value:`0.9375rem`,parent:`tree-grid-footer-text-font-size`},{name:`table-footer-text-font-weight`,description:``,value:`600`,parent:`tree-grid-footer-text-font-weight`},{name:`table-footer-text-line-height`,description:``,value:`1.5rem`,parent:`tree-grid-footer-text-line-height`},{name:`table-row-background-color`,description:``,value:`#ffffff`,parent:`tree-grid-row-background-color`},{name:`table-row-even-background-color`,description:``,value:`#ffffff`,parent:`tree-grid-row-even-background-color`},{name:`table-row-hover-background-color`,description:``,value:`#ffffff`,parent:`tree-grid-row-hover-background-color`},{name:`table-row-selected-background-color`,description:``,value:`rgba(52, 105, 209, 0.08)`,parent:`color-primary-transparent-100`},{name:`table-row-text-color`,description:``,value:`#222b45`,parent:`tree-grid-row-text-color`},{name:`table-row-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`tree-grid-row-text-font-family`},{name:`table-row-text-font-size`,description:``,value:`0.9375rem`,parent:`tree-grid-row-text-font-size`},{name:`table-row-text-font-weight`,description:``,value:`400`,parent:`tree-grid-row-text-font-weight`},{name:`table-row-text-line-height`,description:``,value:`1.25rem`,parent:`tree-grid-row-text-line-height`},{name:`table-striped-row-background-color`,description:``,value:`#f7f9fc`,parent:`tree-grid-striped-row-background-color`},{name:`table-detail-row-background-color`,description:``,value:`#f7f9fc`,parent:`background-basic-color-2`},{name:`table-no-data-text-color`,description:``,value:`#8f9bb3`,parent:`tree-grid-no-data-text-color`},{name:`table-no-data-padding`,description:``,value:`2rem 1.25rem`,parent:`tree-grid-no-data-padding`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`table/table-showcase.component`,files:[`table/table-showcase.component.ts`,`table/table-showcase.component.html`,`table/table-users.ts`]}},{type:`stacked-example`,content:{name:`Rows from a server`,id:`table/table-server.component`,files:[`table/table-server.component.ts`,`table/table-server.component.html`,`table/table-users.ts`]}},{type:`stacked-example`,content:{name:`Infinite scrolling`,id:`table/table-infinite.component`,files:[`table/table-infinite.component.ts`,`table/table-users.ts`]}},{type:`stacked-example`,content:{name:`Selection and details`,id:`table/table-selection.component`,files:[`table/table-selection.component.ts`,`table/table-selection.component.html`,`table/table-users.ts`]}}],props:[{name:`appearance`,shortDescription:`The appearance in use: the input's, the app's default, or 'outline'.`,kind:`property`,type:`WritableSignal<NbContainerAppearance>`,isStatic:!1,required:null},{name:`appearance`,shortDescription:"Appearance on its own: `outline`, its cells' borders, or `floating`, a shadow in place of its outer borders, over\nthe page. In a card, it has the card's.",kind:`input`,type:`NbContainerAppearance | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`outline`,`floating`]},property:`appearanceInput`},{name:`columnCount`,shortDescription:`How many columns the rows show, which detail and no-data cells span.`,kind:`property`,type:`WritableSignal<number>`,isStatic:!1,required:null},{name:`compact`,shortDescription:`Less padding in the cells.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`rules`,shortDescription:"The lines between its cells, as HTML's `rules` names them: `all`, the default, around every cell, or `rows`, only\nbetween the rows, e.g. a track list's.",kind:`input`,type:`'all' | 'rows'`,isStatic:!1,required:null,control:{kind:`select`,options:[`all`,`rows`]},default:`all`},{name:`striped`,shortDescription:`A background on every other row.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`source`,shortDescription:"The table's data source, when it's an `NbTableDataSource`.",kind:`property`,type:`NbTableDataSource<T, unknown> | undefined`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbTableComponent`],isStatic:!1,params:[]},{name:`ngAfterContentChecked`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngAfterContentInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbtablecomponent`,overview:[{type:`text`,content:[{source:`## NbTableComponent

A table of rows from a data source, typically \`nbTableDataSource()\`, in columns described with templates:`,title:`NbTableComponent`,fragment:`nbtablecomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<table nbTable [dataSource]="source" [nbSort]="source">
  <ng-container nbColumnDef="name">
    <th nbHeaderCell *nbHeaderCellDef nbSortHeader>Name</th>
    <td nbCell *nbCellDef="let user; of: source">{{ user.name }}</td>
  </ng-container>
  <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
  <tr nbRow *nbRowDef="let user; of: source; columns: columns"></tr>
</table>
<nb-pagination [for]="source" />
\`\`\``,title:`html Name`,fragment:`html-name`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`table/table-showcase.component`,files:[`table/table-showcase.component.ts`,`table/table-showcase.component.html`,`table/table-users.ts`]}},{type:`text`,content:[{source:"`of: source` gives the row its type in the cell and row templates, so `user.name` is checked; without it, a row is\n`unknown` in a strict template. A few rows that don't change can be an array, as `dataSource` and `of:` alike,\ne.g. `[dataSource]=\"steps\"` and `*nbCellDef=\"let step; of: steps\"`. The data source sorts\n(`nbSort` with `nbSortHeader`), filters (`source.filters`) and pages (`nb-pagination [for]`) rows in the browser,\nfrom `data`, or asks a server for a page with `load`, given its `params`, e.g. a customer's id. New filters, a new\norder or new params go back to the first page. Rows in the browser are all shown until a pagination pages them, by\nits `pageSize`, or the source's own; a server's come 10 at a time. Create the source once, as a field: rows that\nchange are a signal given as `data`, not a new source in a `computed`. It can start in an order, and sort a column by\na value of its own:\n```ts\nreadonly source = nbTableDataSource({\n  data: this.swims,\n  pageSize: 6,\n  sort: { column: 'date', direction: 'desc' },\n  sortValue: (swim, column) => (column === 'date' ? swim.date.getTime() : swim[column]),\n});\n```\n\n`source.loading()` is true while a page loads. Keep the rows shown meanwhile, with an `indeterminate` progress bar\nalong the table's top, so the page doesn't jump:",title:`of: source`,fragment:`of-source`}]},{type:`stacked-example`,content:{name:`Rows from a server`,id:`table/table-server.component`,files:[`table/table-server.component.ts`,`table/table-server.component.html`,`table/table-users.ts`]}},{type:`text`,content:[{source:"With `infinite`, the data source shows more rows after the ones shown, in place of a pagination: `loadMore()` loads\nthe next page, e.g. as `nbInfiniteList` on what scrolls the table reaches its end, and the table shows a spinner row\nwhile it does. It's the same for rows in the browser, with a `pageSize`.",title:`With infinite,`,fragment:`with-infinite`}]},{type:`stacked-example`,content:{name:`Infinite scrolling`,id:`table/table-infinite.component`,files:[`table/table-infinite.component.ts`,`table/table-users.ts`]}},{type:`text`,content:[{source:"`nb-select-column` adds a column of checkboxes, with one in the header for all the rows of the page; the data\nsource's `selection()` has the selected rows, which a new page, order or filters clear. A detail row\n(`*nbDetailRowDef`) shows under a row while it's expanded, e.g. by a button with `[nbExpandRow]=\"user\"`:",title:`nb-select-column adds`,fragment:`nb-select-column-adds`}]},{type:`stacked-example`,content:{name:`Selection and details`,id:`table/table-selection.component`,files:[`table/table-selection.component.ts`,`table/table-selection.component.html`,`table/table-users.ts`]}},{type:`text`,content:[{source:'`compact` takes less padding in the cells, `striped` gives every other row a background, and `rules="rows"` draws\nlines only between the rows, not between the columns. Like the tree grid, a table placed directly in `nb-card`\nlines up with the card, with lines between its rows. Its rows have a card\'s background wherever it is: for a table\nstraight on the page that shows the page under it, set `--table-header-background-color`,\n`--table-row-background-color`, `--table-row-even-background-color` and `--table-row-hover-background-color` to\n`transparent`, e.g. with `rules="rows"`. A `*nbNoDataRow` shows while there are no rows.\n\nEach cell has its column\'s class, `nb-column-<name>` from its `nbColumnDef`, e.g. `nb-column-name`, for a column\'s\nown CSS, e.g. its width or alignment: `.nb-column-price { width: 8rem; text-align: end }`.',title:`compact takes`,fragment:`compact-takes`}]}]},{kind:`class`,name:`NbTableDataSource`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`done`,shortDescription:"Whether an infinite table shows all the rows, so `loadMore()` has nothing more to show.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`error`,shortDescription:`What the last load failed with, until the next one succeeds.`,kind:`property`,type:`Signal<unknown>`,isStatic:!1,required:null},{name:`expanded`,shortDescription:`The expanded rows of the page; a new page, page size, order, filters or params collapse them.`,kind:`property`,type:`Signal<ReadonlyArray<T>>`,isStatic:!1,required:null},{name:`filters`,shortDescription:`The filters; a change goes back to the first page.`,kind:`property`,type:`WritableSignal<NbTableFilters>`,isStatic:!1,required:null},{name:`infinite`,shortDescription:"Whether `loadMore()` shows more rows, after the ones shown, instead of pages in place of each other.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`}},{name:`loading`,shortDescription:`Whether a page is loading from the server.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`page`,shortDescription:`The page, from 0; new filters, order or params go back to the first page.`,kind:`property`,type:`WritableSignal<number>`,isStatic:!1,required:null},{name:`pageSize`,shortDescription:"Rows on a page; `Infinity` for all of them.",kind:`property`,type:`WritableSignal<number>`,isStatic:!1,required:null},{name:`rows`,shortDescription:`The rows of the page.`,kind:`property`,type:`Signal<ReadonlyArray<T>>`,isStatic:!1,required:null},{name:`selection`,shortDescription:`The selected rows of the page; a new page, page size, order, filters or params clear them.`,kind:`property`,type:`Signal<ReadonlyArray<T>>`,isStatic:!1,required:null},{name:`sort`,shortDescription:"The order; `undefined` for the rows' own. A change goes back to the first page.",kind:`property`,type:`WritableSignal<NbTableSort | undefined>`,isStatic:!1,required:null},{name:`total`,shortDescription:`How many rows there are on all pages.`,kind:`property`,type:`Signal<number>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbTableDataSource`],isStatic:!1,params:[{name:`options`,type:`NbTableDataSourceOptions<T, P>`,shortDescription:``,description:``},{name:`injector`,type:`Injector`,shortDescription:``,description:``}]},{name:`connect`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<ReadonlyArray<T>>`],isStatic:!1,params:[]},{name:`disconnect`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`expand`,isDocsPrivate:!1,shortDescription:"Expands a row's details, or with `expanded` false collapses them.",description:``,type:[`void`],isStatic:!1,params:[{name:`row`,type:`T`,shortDescription:``,description:``},{name:`expanded`,type:``,shortDescription:``,description:``}]},{name:`isExpanded`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`boolean`],isStatic:!1,params:[{name:`row`,type:`T`,shortDescription:``,description:``}]},{name:`isSelected`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`boolean`],isStatic:!1,params:[{name:`row`,type:`T`,shortDescription:``,description:``}]},{name:`loadMore`,isDocsPrivate:!1,shortDescription:`Shows the next page's rows after the ones shown, in an infinite table, or after a failed load tries its page
again; does nothing while a page loads or when all the rows are shown.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`reload`,isDocsPrivate:!1,shortDescription:`Loads the page again, e.g. after the server's data changed; an infinite table's rows from the first page.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`select`,isDocsPrivate:!1,shortDescription:"Selects a row, or with `selected` false deselects it.",description:``,type:[`void`],isStatic:!1,params:[{name:`row`,type:`T`,shortDescription:``,description:``},{name:`selected`,type:``,shortDescription:``,description:``}]},{name:`selectAll`,isDocsPrivate:!1,shortDescription:`Selects all rows of the page, or deselects them when they all are.`,description:``,type:[`void`],isStatic:!1,params:[{name:`selected`,type:``,shortDescription:``,description:``}]},{name:`setFilter`,isDocsPrivate:!1,shortDescription:`Sets one filter; empty values filter nothing.`,description:``,type:[`void`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`value`,type:`unknown`,shortDescription:``,description:``}]},{name:`sortBy`,isDocsPrivate:!1,shortDescription:"Sorts by a sort header's request, for `nbSort`.",description:``,type:[`void`],isStatic:!1,params:[{name:`request`,type:`NbSortRequest`,shortDescription:``,description:``}]},{name:`sortDirection`,isDocsPrivate:!1,shortDescription:`The direction a column is sorted in, for its sort header.`,description:``,type:[`NbSortDirection`],isStatic:!1,params:[{name:`column`,type:`string`,shortDescription:``,description:``}]}],slag:`nbtabledatasource`,overview:[{type:`text`,content:[{source:"## NbTableDataSource\n\nThe rows of a `nbTable`, from an array in the browser or a server, sorted, filtered and a page at a time; it's also\nwhat `nbSort` sorts and `nb-pagination [for]` pages, and it keeps the selection and the expanded rows of the page.",title:`NbTableDataSource`,fragment:`nbtabledatasource`}]},{type:`text`,content:[{source:"Create it with `nbTableDataSource()` in an injection context, e.g. a component's field, with either:\n\n- `data`: rows in the browser, an array or a signal of one, which it sorts, filters and pages itself. `sortValue`\n  gives a row's value to sort a column by, its property of the column's name by default; `filter` says whether a\n  row passes the filters, by default each filter's text in the row's property of its name, or a value equal to it.\n- `load`: a function that loads a page of rows for a query, as an observable of `{ rows, total }`; the query has\n  `page`, from 0, `pageSize`, `sort`, `filters` and `params`. `params` is a signal of what the rows depend on, e.g. a customer's id, whose\n  change loads the first page again.\n\nBoth take `pageSize`, the rows on a page; `sort`, the order it starts in, e.g. `{ column: 'name', direction: 'asc' }`;\nand `rowId`, a row's identity, which keeps it selected and expanded when the rows load again. Without `pageSize`,\nrows in the browser are all shown, until a `nb-pagination [for]` pages them by its own `pageSize`; a server's come\n10 at a time.\n\nWith `infinite`, `loadMore()` shows the next page's rows after the ones shown, e.g. as `nbInfiniteList` reaches the\ntable's end, in place of a pagination; the table shows a spinner row while they load, and `done()` says when all are\nshown. New filters, a new order or new params start from the first page again, and the selection and the expanded\nrows stay as more rows load.",title:`Create it`,fragment:`create-it`}]}]},{kind:`component`,name:`NbSelectColumnComponent`,selector:`nb-select-column`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`name`,shortDescription:`The column's name, for the row definitions' columns.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:`select`}],methods:[{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbselectcolumncomponent`,overview:[{type:`text`,content:[{source:`## NbSelectColumnComponent

A column of checkboxes that select rows of the page, with one in the header for all of them. The table's data
source keeps the selection: \`source.selection()\`.`,title:`NbSelectColumnComponent`,fragment:`nbselectcolumncomponent`}]},{type:`text`,content:[{source:"```html\n<nb-select-column />\n<tr nbHeaderRow *nbHeaderRowDef=\"['select', 'name']\"></tr>\n```",title:`html`,fragment:`html`}]}]},{kind:`directive`,name:`NbDetailRowDefDirective`,selector:`[nbDetailRowDef]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbDetailRowDefOf`,shortDescription:`The table's data source, which knows the expanded rows, and gives the row its type.`,kind:`input`,type:`NbTableDataSource<T, unknown>`,isStatic:!1,required:!0,property:`of`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbDetailRowDefDirective`],isStatic:!1,params:[]},{name:`ngTemplateContextGuard`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`_context is NbTableRowContext<T>`],isStatic:!0,params:[{name:`_directive`,type:`NbDetailRowDefDirective<T>`,shortDescription:``,description:``},{name:`_context`,type:`unknown`,shortDescription:``,description:``}]}],slag:`nbdetailrowdefdirective`,overview:[{type:`text`,content:[{source:"## NbDetailRowDefDirective\n\nA row of details under a row of a `nbTable`, shown while the row is expanded, e.g. by a button with `nbExpandRow`.\nPut it on a `tr nbDetailRow`; its content spans the columns:",title:`NbDetailRowDefDirective`,fragment:`nbdetailrowdefdirective`}]},{type:`text`,content:[{source:'```html\n<tr nbDetailRow *nbDetailRowDef="let user; of: source">{{ user.bio }}</tr>\n```',title:`html {{`,fragment:`html`}]}]},{kind:`directive`,name:`NbExpandRowDirective`,selector:`[nbExpandRow]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbExpandRow`,shortDescription:`The row whose details it expands.`,kind:`input`,type:`T`,isStatic:!1,required:!0,property:`row`}],methods:[{name:`expanded`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`boolean`],isStatic:!1,params:[]},{name:`toggle`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbexpandrowdirective`,overview:[{type:`text`,content:[{source:`## NbExpandRowDirective

Expands or collapses a row's details (\`*nbDetailRowDef\`): put it on a button in the row, with the row.`,title:`NbExpandRowDirective`,fragment:`nbexpandrowdirective`}]},{type:`text`,content:[{source:'```html\n<button nbButton ghost [nbExpandRow]="user">Details</button>\n```',title:`html Details`,fragment:`html-details`}]}]},{kind:`directive`,name:`NbNoDataRowDirective`,selector:`ng-template[nbNoDataRow]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbnodatarowdirective`,overview:[{type:`text`,content:[{source:"## NbNoDataRowDirective\n\nThe row a `nbTable` shows while it has no rows to show, e.g. no data, or none that matches the filters. Put it on a\n`tr` with an `nbNoDataCell`, which spans the columns:",title:`NbNoDataRowDirective`,fragment:`nbnodatarowdirective`}]},{type:`text`,content:[{source:`\`\`\`html
<tr *nbNoDataRow><td nbNoDataCell>No users match</td></tr>
\`\`\`

An \`nb-empty-state\` alone in the cell, e.g. for a table with no data yet, pads itself in place of the cell's
\`table-no-data-padding\`:

\`\`\`html
<tr *nbNoDataRow>
  <td nbNoDataCell>
    <nb-empty-state icon="people-outline">
      <nb-empty-state-title>No users yet</nb-empty-state-title>
      <nb-empty-state-actions><button nbButton status="primary">Invite users</button></nb-empty-state-actions>
    </nb-empty-state>
  </td>
</tr>
\`\`\``,title:`html No`,fragment:`html-no`}]}]}];var P={"table/table-showcase.component.ts":`import { DatePipe } from '@angular/common'
import { Component } from '@angular/core'
import {
    NbPaginationComponent,
    NbTagComponent,
    nbTableDataSource,
    type NbComponentStatus,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbHeaderCellDefDirective,
    NbHeaderRowDefDirective,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbHeaderCellDirective,
    NbCellDirective,
    NbHeaderRowComponent,
    NbRowComponent,
    NbTableComponent,
    NbNoDataRowDirective,
    NbNoDataCellDirective,
    NbSortDirective,
    NbSortHeaderComponent,
    NbInputDirective
} from '@liquid-js/lyr-core'

import { TABLE_USERS, type TableUser } from './table-users'

@Component({
    selector: 'nb-table-showcase',
    templateUrl: './table-showcase.component.html',
    styles: \`
    .table {
      overflow-x: auto;
    }

    nb-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
  \`,
    imports: [DatePipe, NbCardComponent, NbCardFooterComponent, NbCardHeaderComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbNoDataRowDirective, NbNoDataCellDirective, NbSortDirective, NbSortHeaderComponent, NbInputDirective, NbPaginationComponent, NbTagComponent]
})
export class TableShowcaseComponent {
    readonly columns = ['name', 'email', 'role', 'status', 'joined']
    readonly source = nbTableDataSource({ data: TABLE_USERS, pageSize: 5 })
    readonly tagStatus: Record<TableUser['status'], NbComponentStatus> = { Active: 'success', Invited: 'info', Suspended: 'basic' }
}
`,"table/table-showcase.component.html":`<nb-card>
    <nb-card-header>
        Users
        <input nbInput
            fieldSize="small"
            type="search"
            placeholder="Search names"
            aria-label="Search names"
            (input)="source.setFilter('name', $any($event.target).value)" />
    </nb-card-header>
    <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
    <div class="table">
        <table nbTable
            [dataSource]="source"
            [nbSort]="source">
            <ng-container nbColumnDef="name">
                <th nbHeaderCell
                    *nbHeaderCellDef
                    nbSortHeader>Name</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.name }}</td>
            </ng-container>
            <ng-container nbColumnDef="email">
                <th nbHeaderCell
                    *nbHeaderCellDef
                    nbSortHeader>Email</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.email }}</td>
            </ng-container>
            <ng-container nbColumnDef="role">
                <th nbHeaderCell
                    *nbHeaderCellDef
                    nbSortHeader>Role</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.role }}</td>
            </ng-container>
            <ng-container nbColumnDef="status">
                <th nbHeaderCell
                    *nbHeaderCellDef>Status</th>
                <td nbCell
                    *nbCellDef="let user; of: source">
                    <nb-tag size="small"
                        appearance="outline"
                        [status]="tagStatus[user.status]"
                        [text]="user.status" />
                </td>
            </ng-container>
            <ng-container nbColumnDef="joined">
                <th nbHeaderCell
                    *nbHeaderCellDef
                    nbSortHeader>Joined</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.joined | date: 'mediumDate' }}</td>
            </ng-container>

            <tr nbHeaderRow
                *nbHeaderRowDef="columns"></tr>
            <tr nbRow
                *nbRowDef="let user; of: source; columns: columns"></tr>
            <tr *nbNoDataRow>
                <td nbNoDataCell>No users match</td>
            </tr>
        </table>
    </div>
    <nb-card-footer>
        <nb-pagination [for]="source"
            [pageSizeOptions]="[5, 10, 25]" />
    </nb-card-footer>
</nb-card>
`,"table/table-users.ts":`export interface TableUser {
    id: number
    name: string
    email: string
    role: 'Admin' | 'Editor' | 'Viewer'
    status: 'Active' | 'Invited' | 'Suspended'
    city: string
    joined: Date
}

const names = [
    'Jane Doe',
    'John Smith',
    'Alex Johnson',
    'Sam Taylor',
    'Chris Brown',
    'Pat Miller',
    'Jordan Davis',
    'Taylor Wilson',
    'Morgan Moore',
    'Casey Clark',
    'Riley Lewis',
    'Jamie Walker',
    'Drew Hall',
    'Avery Allen',
    'Quinn Young',
    'Reese King',
    'Skyler Wright',
    'Parker Scott',
    'Rowan Green',
    'Hayden Adams',
    'Emerson Baker',
    'Finley Nelson',
    'Sage Carter',
    'Blake Mitchell'
]
const cities = ['London', 'New York', 'Chicago', 'Manchester', 'Boston', 'Leeds']
const roles: Array<TableUser['role']> = ['Admin', 'Editor', 'Viewer', 'Viewer']
const statuses: Array<TableUser['status']> = ['Active', 'Active', 'Invited', 'Active', 'Suspended']

/** Example users, the same every time. */
export const TABLE_USERS: TableUser[] = names.map((name, index) => ({
    id: index + 1,
    name,
    email: \`\${name.toLowerCase().replace(' ', '.')}@example.com\`,
    role: roles[index % roles.length],
    status: statuses[index % statuses.length],
    city: cities[(index * 5) % cities.length],
    joined: new Date(2024, (index * 7) % 12, 1 + ((index * 11) % 28))
}))
`,"table/table-server.component.ts":`import { Component, computed, signal } from '@angular/core'
import { delay, Observable, of } from 'rxjs'
import {
    NbPaginationComponent,
    nbTableDataSource,
    NbTablePage,
    NbTableQuery,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbHeaderCellDefDirective,
    NbHeaderRowDefDirective,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbHeaderCellDirective,
    NbCellDirective,
    NbHeaderRowComponent,
    NbRowComponent,
    NbTableComponent,
    NbNoDataRowDirective,
    NbNoDataCellDirective,
    NbSortDirective,
    NbSortHeaderComponent,
    NbInputDirective,
    NbSelectComponent,
    NbOptionComponent,
    NbProgressBarComponent
} from '@liquid-js/lyr-core'

import { TABLE_USERS, TableUser } from './table-users'

/** A server's users endpoint, here answered in the browser after a moment. */
function fetchUsers({ page, pageSize, sort, filters, params }: NbTableQuery<{ city: string }>): Observable<
    NbTablePage<TableUser>
> {
    const search = String(filters['search'] ?? '').toLowerCase()
    const users = TABLE_USERS.filter(
        (user) => (!params.city || user.city === params.city) && user.name.toLowerCase().includes(search)
    ).sort((a, b) => {
        if (!sort) {
            return 0
        }
        const order = String(a[sort.column as keyof TableUser]).localeCompare(String(b[sort.column as keyof TableUser]))
        return sort.direction === 'asc' ? order : -order
    })
    return of({ rows: users.slice(page * pageSize, (page + 1) * pageSize), total: users.length }).pipe(delay(400))
}

@Component({
    selector: 'nb-table-server',
    templateUrl: './table-server.component.html',
    styles: \`
    .table {
      overflow-x: auto;
    }

    nb-card-header {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .loading {
      visibility: hidden;
    }

    .loading.shown {
      visibility: visible;
    }
  \`,
    imports: [NbCardComponent, NbCardFooterComponent, NbCardHeaderComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbNoDataRowDirective, NbNoDataCellDirective, NbSortDirective, NbSortHeaderComponent, NbInputDirective, NbSelectComponent, NbOptionComponent, NbProgressBarComponent, NbPaginationComponent]
})
export class TableServerComponent {
    readonly cities = ['London', 'New York', 'Chicago', 'Manchester', 'Boston', 'Leeds']
    readonly city = signal('')
    readonly columns = ['name', 'city', 'role']

    readonly source = nbTableDataSource({
        load: fetchUsers,
        params: computed(() => ({ city: this.city() })),
        pageSize: 5,
        rowId: (user) => user.id
    })

    selectCity(city: string | null) {
        this.city.set(city ?? '')
    }
}
`,"table/table-server.component.html":`<nb-card>
    <nb-card-header>
        <nb-select placeholder="All cities"
            size="small"
            aria-label="City"
            [selected]="city()"
            (selectedChange)="selectCity($event)">
            <nb-option value="">All cities</nb-option>
            @for (name of cities; track name) {
            <nb-option [value]="name">{{ name }}</nb-option>
            }
        </nb-select>
        <input nbInput
            fieldSize="small"
            type="search"
            placeholder="Search names"
            aria-label="Search names"
            (input)="source.setFilter('search', $any($event.target).value)" />
    </nb-card-header>
    <!-- Along the table's top while a page loads; it keeps its room, so the rows don't move. -->
    <nb-progress-bar class="loading"
        shape="line"
        size="tiny"
        status="primary"
        indeterminate
        aria-label="Loading users"
        [class.shown]="source.loading()" />
    <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
    <div class="table">
        <table nbTable
            [dataSource]="source"
            [nbSort]="source">
            <ng-container nbColumnDef="name">
                <th nbHeaderCell
                    *nbHeaderCellDef
                    nbSortHeader>Name</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.name }}</td>
            </ng-container>
            <ng-container nbColumnDef="city">
                <th nbHeaderCell
                    *nbHeaderCellDef
                    nbSortHeader>City</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.city }}</td>
            </ng-container>
            <ng-container nbColumnDef="role">
                <th nbHeaderCell
                    *nbHeaderCellDef>Role</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.role }}</td>
            </ng-container>

            <tr nbHeaderRow
                *nbHeaderRowDef="columns"></tr>
            <tr nbRow
                *nbRowDef="let user; of: source; columns: columns"></tr>
            <tr *nbNoDataRow>
                <td nbNoDataCell>{{ source.loading() ? 'Loading\u2026' : 'No users match' }}</td>
            </tr>
        </table>
    </div>
    <nb-card-footer>
        <nb-pagination [for]="source" />
    </nb-card-footer>
</nb-card>
`,"table/table-infinite.component.ts":`import { Component } from '@angular/core'
import { delay, Observable, of } from 'rxjs'
import {
    nbTableDataSource,
    NbTablePage,
    NbTableQuery,
    NbCardComponent,
    NbHeaderCellDefDirective,
    NbHeaderRowDefDirective,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbHeaderCellDirective,
    NbCellDirective,
    NbHeaderRowComponent,
    NbRowComponent,
    NbTableComponent,
    NbNoDataRowDirective,
    NbNoDataCellDirective,
    NbSortDirective,
    NbSortHeaderComponent,
    NbInfiniteListDirective
} from '@liquid-js/lyr-core'

import { TABLE_USERS, TableUser } from './table-users'

/** A server's users endpoint, here answered in the browser after a moment. */
function fetchUsers({ page, pageSize, sort }: NbTableQuery<void>): Observable<NbTablePage<TableUser>> {
    const users = [...TABLE_USERS].sort((a, b) => {
        if (!sort) {
            return 0
        }
        const order = String(a[sort.column as keyof TableUser]).localeCompare(String(b[sort.column as keyof TableUser]))
        return sort.direction === 'asc' ? order : -order
    })
    return of({ rows: users.slice(page * pageSize, (page + 1) * pageSize), total: users.length }).pipe(delay(800))
}

@Component({
    selector: 'nb-table-infinite',
    template: \`
    <nb-card>
      <div class="rows" nbInfiniteList [threshold]="100" (bottomThreshold)="source.loadMore()">
        <table nbTable [dataSource]="source" [nbSort]="source">
          <ng-container nbColumnDef="name">
            <th nbHeaderCell *nbHeaderCellDef nbSortHeader>Name</th>
            <td nbCell *nbCellDef="let user; of: source">{{ user.name }}</td>
          </ng-container>
          <ng-container nbColumnDef="city">
            <th nbHeaderCell *nbHeaderCellDef nbSortHeader>City</th>
            <td nbCell *nbCellDef="let user; of: source">{{ user.city }}</td>
          </ng-container>
          <ng-container nbColumnDef="role">
            <th nbHeaderCell *nbHeaderCellDef>Role</th>
            <td nbCell *nbCellDef="let user; of: source">{{ user.role }}</td>
          </ng-container>
          <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
          <tr nbRow *nbRowDef="let user; of: source; columns: columns"></tr>
          <tr *nbNoDataRow>
            <td nbNoDataCell>{{ source.loading() ? 'Loading\u2026' : 'No users' }}</td>
          </tr>
        </table>
      </div>
    </nb-card>
  \`,
    styles: \`
    .rows {
      max-height: 20rem;
      overflow: auto;
    }
  \`,
    imports: [NbCardComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbNoDataRowDirective, NbNoDataCellDirective, NbSortDirective, NbSortHeaderComponent, NbInfiniteListDirective]
})
export class TableInfiniteComponent {
    readonly columns = ['name', 'city', 'role']
    readonly source = nbTableDataSource({ load: fetchUsers, pageSize: 8, infinite: true })
}
`,"table/table-selection.component.ts":`import { Component } from '@angular/core'
import {
    NbPaginationComponent,
    nbTableDataSource,
    NbCardComponent,
    NbCardFooterComponent,
    NbHeaderCellDefDirective,
    NbHeaderRowDefDirective,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbHeaderCellDirective,
    NbCellDirective,
    NbHeaderRowComponent,
    NbRowComponent,
    NbTableComponent,
    NbDetailRowDefDirective,
    NbDetailRowComponent,
    NbExpandRowDirective,
    NbSelectColumnComponent,
    NbButtonComponent,
    NbIconComponent
} from '@liquid-js/lyr-core'

import { TABLE_USERS } from './table-users'

@Component({
    selector: 'nb-table-selection',
    templateUrl: './table-selection.component.html',
    styles: \`
    .table {
      overflow-x: auto;
    }

    nb-card-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
  \`,
    imports: [NbCardComponent, NbCardFooterComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbDetailRowDefDirective, NbDetailRowComponent, NbExpandRowDirective, NbSelectColumnComponent, NbButtonComponent, NbIconComponent, NbPaginationComponent]
})
export class TableSelectionComponent {
    readonly columns = ['select', 'name', 'role', 'details']
    readonly source = nbTableDataSource({ data: TABLE_USERS, pageSize: 5, rowId: (user) => user.id })
}
`,"table/table-selection.component.html":`<nb-card>
    <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
    <div class="table">
        <table nbTable
            [dataSource]="source">
            <nb-select-column />
            <ng-container nbColumnDef="name">
                <th nbHeaderCell
                    *nbHeaderCellDef>Name</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.name }}</td>
            </ng-container>
            <ng-container nbColumnDef="role">
                <th nbHeaderCell
                    *nbHeaderCellDef>Role</th>
                <td nbCell
                    *nbCellDef="let user; of: source">{{ user.role }}</td>
            </ng-container>
            <ng-container nbColumnDef="details">
                <th nbHeaderCell
                    *nbHeaderCellDef><span class="visually-hidden">Details</span></th>
                <td nbCell
                    *nbCellDef="let user; of: source">
                    <button nbButton
                        ghost
                        size="small"
                        [nbExpandRow]="user"
                        [attr.aria-label]="'Details of ' + user.name">
                        <nb-icon [icon]="source.isExpanded(user) ? 'chevron-up-outline' : 'chevron-down-outline'" />
                    </button>
                </td>
            </ng-container>

            <tr nbHeaderRow
                *nbHeaderRowDef="columns"></tr>
            <tr nbRow
                *nbRowDef="let user; of: source; columns: columns"></tr>
            <tr nbDetailRow
                *nbDetailRowDef="let user; of: source">
                {{ user.email }}, in {{ user.city }} since {{ user.joined.getFullYear() }}
            </tr>
        </table>
    </div>
    <nb-card-footer>
        <span class="caption">{{ source.selection().length }} selected</span>
        <nb-pagination [for]="source" />
    </nb-card-footer>
</nb-card>
`};function M(e,o){if(e&1&&Ov(0,`ngd-table-examples`,3),e&2){let n=BS(),t=n.$implicit,A=n.host;Rv(`id`,t)(`host`,A)}}function F(e,o){if(e&1&&MS(0,M,1,2,`ngd-table-examples`,3),e&2){let t=o.$implicit;NS(t.split(`/`)[0]===`table`?0:-1)}}var u=class e{constructor(){this.frame=E;this.components=_;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-data-table-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(P)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(mv(0,F,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),n&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q$1,_e,K,b],encapsulation:2})}};export{u as default};