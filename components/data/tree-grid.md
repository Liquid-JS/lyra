# Tree Grid

## NbTreeGridComponent

A table of nested rows, which open and close, with sorting and filtering.

### Example: Showcase

`tree-grid/tree-grid-showcase.component.ts`:

```ts
import { Component, inject, forwardRef, input } from '@angular/core'
import {
    NbSortDirection,
    NbSortRequest,
    NbTreeGridDataSource,
    NbTreeGridDataSourceBuilder,
    NbTreeGridRowToggleComponent,
    NbIconComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbFilterInputDirective,
    NbTreeGridComponent,
    NbSortDirective,
    NbSortHeaderComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDirective
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
}

@Component({
    selector: 'nb-tree-grid-showcase',
    templateUrl: './tree-grid-showcase.component.html',
    styleUrls: ['./tree-grid-shared.scss', './tree-grid-showcase.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbFilterInputDirective,
        NbTreeGridComponent,
        NbSortDirective,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbSortHeaderComponent,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        forwardRef(() => FsIconComponent)
    ]
})
export class TreeGridShowcaseComponent {
    private readonly dataSourceBuilder = inject<NbTreeGridDataSourceBuilder<FSEntry>>(NbTreeGridDataSourceBuilder)

    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]

    dataSource: NbTreeGridDataSource<FSEntry>

    sortColumn?: string
    sortDirection: NbSortDirection = NbSortDirection.NONE

    constructor() {
        this.dataSource = this.dataSourceBuilder.create(this.data)
    }

    updateSort(sortRequest: NbSortRequest) {
        this.sortColumn = sortRequest.column
        this.sortDirection = sortRequest.direction
    }

    getSortDirection(column: string): NbSortDirection {
        if (this.sortColumn === column) {
            return this.sortDirection
        }
        return NbSortDirection.NONE
    }

    private data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
                { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
                {
                    data: { name: 'project-3', kind: 'dir', size: '466 KB', items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: '200 KB' } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: '266 KB' } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: '0' } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: '100 KB', items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: '300 KB', items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: '290 KB' } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } }
            ]
        }
    ]

    getShowOn(index: number) {
        const minWithForMultipleColumns = 400
        const nextColumnStep = 100
        return minWithForMultipleColumns + nextColumnStep * index
    }
}

@Component({
    selector: 'nb-fs-icon',
    template: `
    @if (isDir()) {
      <nb-tree-grid-row-toggle [expanded]="expanded()" />
    } @else {
      <nb-icon icon="file-text-outline" />
    }
  `,
    imports: [NbTreeGridRowToggleComponent, NbIconComponent]
})
export class FsIconComponent {
    readonly kind = input<string>()
    readonly expanded = input<boolean>()

    isDir(): boolean {
        return this.kind() === 'dir'
    }
}
```

`tree-grid/tree-grid-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>

        <label class="search-label"
            for="search">Search:</label>
        <input nbInput
            [nbFilterInput]="dataSource"
            id="search"
            class="search-input">

        <table [nbTreeGrid]="dataSource"
            [nbSort]="dataSource"
            (sort)="updateSort($event)">

            <tr nbTreeGridHeaderRow
                *nbTreeGridHeaderRowDef="allColumns"></tr>
            <tr nbTreeGridRow
                *nbTreeGridRowDef="let row; columns: allColumns"></tr>

            <ng-container [nbTreeGridColumnDef]="customColumn">
                <th nbTreeGridHeaderCell
                    [nbSortHeader]="getSortDirection(customColumn)"
                    *nbTreeGridHeaderCellDef>
                    {{customColumn}}
                </th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">
                    <nb-fs-icon [kind]="row.data.kind"
                        [expanded]="row.expanded" />
                    {{row.data[customColumn]}}
                </td>
            </ng-container>

            @for (column of defaultColumns; track column; let index = $index) {
            <ng-container [nbTreeGridColumnDef]="column"
                [showOn]="getShowOn(index)">
                <th nbTreeGridHeaderCell
                    [nbSortHeader]="getSortDirection(column)"
                    *nbTreeGridHeaderCellDef>
                    {{column}}
                </th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">{{row.data[column] || '-'}}</td>
            </ng-container>
            }

        </table>

    </nb-card-body>
</nb-card>
```

`tree-grid/tree-grid-showcase.component.scss`:

```scss
button[nbTreeGridRowToggle] {
    background: transparent;
    border: none;
    padding: 0;
}

.search-label {
    display: block;
}

.search-input {
    margin-bottom: 1rem;
}

.nb-column-name {
    width: 100%;
}

@media screen and (width >= 400px) {
    .nb-column-name,
    .nb-column-size {
        width: 50%;
    }
}

@media screen and (width >= 500px) {
    .nb-column-name,
    .nb-column-size,
    .nb-column-kind {
        width: 33.333%;
    }
}

@media screen and (width >= 600px) {
    .nb-column-name {
        width: 31%;
    }

    .nb-column-size,
    .nb-column-kind,
    .nb-column-items {
        width: 23%;
    }
}
```

### Installation

Import the parts your template uses into your standalone component, e.g. for a grid with a header row:
```ts
@Component({
  imports: [
    NbTreeGridComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
  ],
})
export class PageComponent { }
```
Sorting and filtering add `NbSortDirective` and `NbSortHeaderComponent`, and `NbFilterInputDirective`.

### Usage

At the least, define the row with [nbTreeGridRowDef](https://liquid-js.github.io/lyra/components/data/tree-grid.md#nbtreegridrowdefdirective),
which lists the columns to show, and a
[nbTreeGridColumnDef](https://liquid-js.github.io/lyra/components/data/tree-grid.md#nbtreegridcolumndefdirective) for each of those columns, with
its cell definitions.

### Example: Basic

`tree-grid/tree-grid-basic.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbTreeGridComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
}

@Component({
    selector: 'nb-tree-grid-basic',
    templateUrl: './tree-grid-basic.component.html',
    styleUrls: ['./tree-grid-shared.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTreeGridComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleComponent
    ]
})
export class TreeGridBasicComponent {
    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]

    data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
                { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
                {
                    data: { name: 'project-3', kind: 'dir', size: '466 KB', items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: '200 KB' } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: '266 KB' } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: '0' } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: '100 KB', items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: '300 KB', items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: '290 KB' } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-basic.component.html`:

```html
<nb-card>
    <nb-card-body>
        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="data"
                equalColumnsWidth>
                <tr nbTreeGridRow
                    *nbTreeGridRowDef="let row; columns: allColumns"></tr>

                <ng-container [nbTreeGridColumnDef]="customColumn">
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.data.kind === 'dir') {
                        <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                        }

                        {{ row.data.name }}
                    </td>
                </ng-container>

                @for (column of defaultColumns; track column) {
                <ng-container [nbTreeGridColumnDef]="column">
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data[column] }}</td>
                </ng-container>
                }
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

The `source` input and `NbTreeGridDataSourceBuilder.create` take an array of nodes with `data`, `children` and
`expanded` properties. For nodes of another shape, pass `NbTreeGridDataSourceBuilder.create` a getter for each of
the three.

### Example: Custom node structure

`tree-grid/tree-grid-custom-node-structure.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbGetters,
    NbTreeGridDataSource,
    NbTreeGridDataSourceBuilder,
    NbCardComponent,
    NbCardBodyComponent,
    NbTreeGridComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
    childEntries?: FSEntry[]
    expanded?: boolean
}

@Component({
    selector: 'nb-tree-grid-custom-node-structure',
    templateUrl: './tree-grid-custom-node-structure.component.html',
    styleUrls: ['./tree-grid-shared.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTreeGridComponent,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleComponent
    ]
})
export class TreeGridCustomNodeStructureComponent {
    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]
    source: NbTreeGridDataSource<FSEntry>

    constructor() {
        const dataSourceBuilder = inject<NbTreeGridDataSourceBuilder<FSEntry>>(NbTreeGridDataSourceBuilder)

        const getters: NbGetters<FSEntry, FSEntry> = {
            dataGetter: (node: FSEntry) => node,
            childrenGetter: (node: FSEntry) => node.childEntries || undefined,
            expandedGetter: (node: FSEntry) => !!node.expanded
        }
        this.source = dataSourceBuilder.create(this.data, getters)
    }

    private data: FSEntry[] = [
        {
            name: 'Projects',
            size: '1.8 MB',
            items: 5,
            kind: 'dir',
            expanded: true,
            childEntries: [
                { name: 'project-1.doc', kind: 'doc', size: '240 KB' },
                { name: 'project-2.doc', kind: 'doc', size: '290 KB' },
                {
                    name: 'project-3',
                    kind: 'dir',
                    size: '466 KB',
                    items: 3,
                    childEntries: [
                        { name: 'project-3A.doc', kind: 'doc', size: '200 KB' },
                        { name: 'project-3B.doc', kind: 'doc', size: '266 KB' },
                        { name: 'project-3C.doc', kind: 'doc', size: '0' }
                    ]
                },
                { name: 'project-4.docx', kind: 'docx', size: '900 KB' }
            ]
        },
        {
            name: 'Reports',
            kind: 'dir',
            size: '400 KB',
            items: 2,
            childEntries: [
                {
                    name: 'Report 1',
                    kind: 'dir',
                    size: '100 KB',
                    items: 1,
                    childEntries: [{ name: 'report-1.doc', kind: 'doc', size: '100 KB' }]
                },
                {
                    name: 'Report 2',
                    kind: 'dir',
                    size: '300 KB',
                    items: 2,
                    childEntries: [
                        { name: 'report-2.doc', kind: 'doc', size: '290 KB' },
                        { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' }
                    ]
                }
            ]
        },
        {
            name: 'Other',
            kind: 'dir',
            size: '109 MB',
            items: 2,
            childEntries: [
                { name: 'backup.bkp', kind: 'bkp', size: '107 MB' },
                { name: 'secret-note.txt', kind: 'txt', size: '2 MB' }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-custom-node-structure.component.html`:

```html
<nb-card>
    <nb-card-body>
        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="source">
                <tr nbTreeGridHeaderRow
                    *nbTreeGridHeaderRowDef="allColumns"></tr>
                <tr nbTreeGridRow
                    *nbTreeGridRowDef="let row; columns: allColumns"></tr>

                <ng-container [nbTreeGridColumnDef]="customColumn">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>{{ customColumn }}</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.data.kind === 'dir') {
                        <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                        }

                        {{ row.data[customColumn] }}
                    </td>
                </ng-container>

                @for (column of defaultColumns; track column) {
                <ng-container [nbTreeGridColumnDef]="column">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>{{ column }}</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data[column] || '-' }}</td>
                </ng-container>
                }
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

To sort, put the `nbSort` directive on the table and `nbSortHeader` on the header cells. A click on a header
emits `sort` with the column's name and the next direction, and sorts the data source when `nbSort` is given one.
The data source sorts every level: the top-level rows, and each row's children among themselves, so a child stays
under its parent. Values compare as JavaScript compares them, so a column to sort by holds numbers or dates rather
than their text.

### Example: Sortable

`tree-grid/tree-grid-sortable.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbSortDirection,
    NbSortRequest,
    NbTreeGridDataSource,
    NbTreeGridDataSourceBuilder,
    NbCardComponent,
    NbCardBodyComponent,
    NbTreeGridComponent,
    NbSortDirective,
    NbSortHeaderComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    /** In bytes: a number, so sorting by size orders by size rather than by text. */
    size: number
    kind: string
    items?: number
}

const KB = 1024
const MB = 1024 * KB

@Component({
    selector: 'nb-tree-grid-sortable',
    templateUrl: './tree-grid-sortable.component.html',
    styleUrls: ['./tree-grid-shared.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTreeGridComponent,
        NbSortDirective,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbSortHeaderComponent,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleComponent
    ]
})
export class TreeGridSortableComponent {
    private readonly dataSourceBuilder = inject<NbTreeGridDataSourceBuilder<any>>(NbTreeGridDataSourceBuilder)

    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]

    dataSource: NbTreeGridDataSource<any>

    sortColumn = ''
    sortDirection: NbSortDirection = NbSortDirection.NONE

    constructor() {
        this.dataSource = this.dataSourceBuilder.create(this.data)
    }

    changeSort(sortRequest: NbSortRequest) {
        this.dataSource.sort(sortRequest)
        this.sortColumn = sortRequest.column
        this.sortDirection = sortRequest.direction
    }

    formatSize(size: number): string {
        return size >= MB ? `${(size / MB).toFixed(1).replace(/\.0$/, '')} MB` : `${Math.round(size / KB)} KB`
    }

    getDirection(column: string): NbSortDirection {
        if (column === this.sortColumn) {
            return this.sortDirection
        }
        return NbSortDirection.NONE
    }

    private data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: 1.8 * MB, items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: 240 * KB } },
                { data: { name: 'project-2.doc', kind: 'doc', size: 290 * KB } },
                {
                    data: { name: 'project-3', kind: 'dir', size: 466 * KB, items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: 200 * KB } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: 266 * KB } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: 0 } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: 900 * KB } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: 400 * KB, items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: 100 * KB, items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: 100 * KB } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: 300 * KB, items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: 290 * KB } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: 10 * KB } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: 109 * MB, items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: 107 * MB } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: 2 * MB } }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-sortable.component.html`:

```html
<nb-card>
    <nb-card-body>
        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="dataSource"
                nbSort
                (sort)="changeSort($event)"
                equalColumnsWidth>
                <tr nbTreeGridHeaderRow
                    *nbTreeGridHeaderRowDef="allColumns"></tr>
                <tr nbTreeGridRow
                    *nbTreeGridRowDef="let row; columns: allColumns"></tr>

                <ng-container [nbTreeGridColumnDef]="customColumn">
                    <th nbTreeGridHeaderCell
                        [nbSortHeader]="getDirection(customColumn)"
                        *nbTreeGridHeaderCellDef>
                        {{ customColumn }}
                    </th>

                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.data.kind === 'dir') {
                        <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                        }

                        {{ row.data.name }}
                    </td>
                </ng-container>

                @for (column of defaultColumns; track column) {
                <ng-container [nbTreeGridColumnDef]="column">
                    <th nbTreeGridHeaderCell
                        [nbSortHeader]="getDirection(column)"
                        *nbTreeGridHeaderCellDef>
                        {{ column }}
                    </th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ column === 'size' ? formatSize(row.data.size) : row.data[column] }}</td>
                </ng-container>
                }
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

`NbTreeGridDataSourceBuilder` creates an `NbTreeGridDataSource`, whose `toggle`, `sort` and `filter` methods
change the grid from code. The `nbSort` and `nbFilterInput` directives take the data source directly and call
them themselves.

### Example: Data Source Builder

`tree-grid/tree-grid-showcase.component.ts`, as above.

`tree-grid/tree-grid-showcase.component.html`, as above.

`tree-grid/tree-grid-showcase.component.scss`, as above.

The data source's `filter(query)` shows only the rows that match, e.g. as the user types in a field:

### Example: Filter

`tree-grid/tree-grid-filterable.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbTreeGridDataSource,
    NbTreeGridDataSourceBuilder,
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbTreeGridComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
}

@Component({
    selector: 'nb-tree-grid-filterable',
    templateUrl: './tree-grid-filterable.component.html',
    styleUrls: ['./tree-grid-shared.scss', './tree-grid-showcase.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbTreeGridComponent,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleComponent
    ]
})
export class TreeGridFilterableComponent {
    private readonly dataSourceBuilder = inject<NbTreeGridDataSourceBuilder<any>>(NbTreeGridDataSourceBuilder)

    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]

    dataSource: NbTreeGridDataSource<any>

    constructor() {
        this.dataSource = this.dataSourceBuilder.create(this.data)
    }

    filter(event: Event) {
        this.dataSource.filter((event.target as HTMLInputElement).value)
    }

    private data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
                { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
                {
                    data: { name: 'project-3', kind: 'dir', size: '466 KB', items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: '200 KB' } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: '266 KB' } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: '0' } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: '100 KB', items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: '300 KB', items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: '290 KB' } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-filterable.component.html`:

```html
<nb-card>
    <nb-card-body>
        <label class="search-label"
            for="search">Type to filter:</label>
        <input nbInput
            (input)="filter($event)"
            id="search"
            class="search-input" />

        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="dataSource"
                equalColumnsWidth>
                <tr nbTreeGridHeaderRow
                    *nbTreeGridHeaderRowDef="allColumns"></tr>
                <tr nbTreeGridRow
                    *nbTreeGridRowDef="let row; columns: allColumns"></tr>

                <ng-container [nbTreeGridColumnDef]="customColumn">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>
                        {{ customColumn }}
                    </th>

                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.data.kind === 'dir') {
                        <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                        }

                        {{ row.data.name }}
                    </td>
                </ng-container>

                @for (column of defaultColumns; track column) {
                <ng-container [nbTreeGridColumnDef]="column">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>{{ column }}</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data[column] }}</td>
                </ng-container>
                }
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

The `hideOn` and `showOn` inputs of
[nbTreeGridColumnDef](https://liquid-js.github.io/lyra/components/data/tree-grid.md#nbtreegridcolumndefdirective) hide or show a column by the
window's width, which the grid follows as the window is resized.

### Example: Responsive columns

`tree-grid/tree-grid-responsive.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbTreeGridComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
}

@Component({
    selector: 'nb-tree-grid-responsive',
    templateUrl: './tree-grid-responsive.component.html',
    styleUrls: ['./tree-grid-shared.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTreeGridComponent,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleComponent
    ]
})
export class TreeGridResponsiveComponent {
    allColumns = ['name', 'size', 'kind', 'items']

    data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
                { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
                {
                    data: { name: 'project-3', kind: 'dir', size: '466 KB', items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: '200 KB' } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: '266 KB' } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: '0' } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: '100 KB', items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: '300 KB', items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: '290 KB' } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-responsive.component.html`:

```html
<nb-card>
    <nb-card-body>
        <table [nbTreeGrid]="data"
            equalColumnsWidth>
            <tr nbTreeGridHeaderRow
                *nbTreeGridHeaderRowDef="allColumns"></tr>
            <tr nbTreeGridRow
                *nbTreeGridRowDef="let row; columns: allColumns"></tr>

            <ng-container nbTreeGridColumnDef="name">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>name</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">
                    @if (row.data.kind === 'dir') {
                    <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                    }

                    {{ row.data.name }}
                </td>
            </ng-container>

            <ng-container nbTreeGridColumnDef="size"
                [hideOn]="600">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>size</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">{{ row.data.size }}</td>
            </ng-container>

            <ng-container nbTreeGridColumnDef="kind"
                [hideOn]="1000">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>kind</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">{{ row.data.kind }}</td>
            </ng-container>

            <ng-container nbTreeGridColumnDef="items"
                [showOn]="1200">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>items</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">{{ row.data.items || '-' }}</td>
            </ng-container>
        </table>
    </nb-card-body>
</nb-card>
```

To customise the sort or row toggle icons, use the `nbSortHeaderIcon` and `nbTreeGridRowToggle` directives.
`nbSortHeaderIcon` is a structural directive whose implicit context is the current direction; the context also
has `isAscending`, `isDescending` and `isNone`.

### Example: Custom icons

`tree-grid/tree-grid-custom-icons.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import {
    NbTreeGridDataSource,
    NbTreeGridDataSourceBuilder,
    NbCardComponent,
    NbCardBodyComponent,
    NbTreeGridComponent,
    NbSortDirective,
    NbSortHeaderComponent,
    NbSortHeaderIconDirective,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridCellDirective,
    NbIconComponent,
    NbTreeGridRowToggleDirective
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
}

@Component({
    selector: 'nb-tree-grid-custom-icons',
    templateUrl: './tree-grid-custom-icons.component.html',
    styleUrls: ['./tree-grid-shared.scss', './tree-grid-custom-icons.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTreeGridComponent,
        NbSortDirective,
        NbTreeGridHeaderRowDefDirective,
        NbTreeGridHeaderRowComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridHeaderCellDefDirective,
        NbTreeGridHeaderCellDirective,
        NbSortHeaderComponent,
        NbSortHeaderIconDirective,
        NbIconComponent,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleDirective
    ]
})
export class TreeGridCustomIconsComponent {
    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]

    dataSource: NbTreeGridDataSource<FSEntry>

    constructor() {
        const dataSourceBuilder = inject<NbTreeGridDataSourceBuilder<FSEntry>>(NbTreeGridDataSourceBuilder)

        this.dataSource = dataSourceBuilder.create(this.data)
    }

    private data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
                { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
                {
                    data: { name: 'project-3', kind: 'dir', size: '466 KB', items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: '200 KB' } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: '266 KB' } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: '0' } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: '100 KB', items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: '300 KB', items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: '290 KB' } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-custom-icons.component.html`:

```html
<nb-card>
    <nb-card-body>
        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="dataSource"
                [nbSort]="dataSource"
                equalColumnsWidth>
                <tr nbTreeGridHeaderRow
                    *nbTreeGridHeaderRowDef="allColumns"></tr>
                <tr nbTreeGridRow
                    *nbTreeGridRowDef="let row; columns: allColumns"></tr>

                <ng-container [nbTreeGridColumnDef]="customColumn">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef
                        nbSortHeader>
                        {{ customColumn }}
                        <span *nbSortHeaderIcon="let asc = isAscending; let desc = isDescending">
                            @if (asc) {
                            <nb-icon icon="chevron-down-outline"
                                aria-label="sorted ascending" />
                            }
                            @if (desc) {
                            <nb-icon icon="chevron-up-outline"
                                aria-label="sorted descending" />
                            }
                        </span>
                    </th>

                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.hasChildren()) {
                        <button nbTreeGridRowToggle
                            [attr.aria-label]="row.expanded ? 'collapse' : 'expand'">
                            <nb-icon [icon]="row.expanded ? 'chevron-down-outline' : 'chevron-right-outline'"
                                aria-hidden="true" />
                        </button>
                        }
                        {{ row.data.name }}
                    </td>
                </ng-container>

                @for (column of defaultColumns; track column) {
                <ng-container [nbTreeGridColumnDef]="column">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>{{ column }}</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data[column] }}</td>
                </ng-container>
                }
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

`tree-grid/tree-grid-custom-icons.component.scss`:

```scss
button {
    background: transparent;
    border: none;
    padding: 0;
}

.nb-column-name nb-icon {
    vertical-align: bottom;
}
```

By default, a click anywhere in a row toggles it, and a double click toggles it with all its descendants.
`[clickToToggle]="false"` on `nbTreeGridRow` turns both off.

### Example: Disable click toggle

`tree-grid/tree-grid-disable-click-toggle.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbTreeGridComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridCellDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridColumnDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
    items?: number
}

@Component({
    selector: 'nb-tree-grid-disable-click-toggle',
    templateUrl: './tree-grid-disable-click-toggle.component.html',
    styleUrls: ['./tree-grid-shared.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTreeGridComponent,
        NbTreeGridRowDefDirective,
        NbTreeGridRowComponent,
        NbTreeGridColumnDefDirective,
        NbTreeGridCellDefDirective,
        NbTreeGridCellDirective,
        NbTreeGridRowToggleComponent
    ]
})
export class TreeGridDisableClickToggleComponent {
    customColumn = 'name'
    defaultColumns = ['size', 'kind', 'items']
    allColumns = [this.customColumn, ...this.defaultColumns]

    data: Array<TreeNode<FSEntry>> = [
        {
            data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
            children: [
                { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
                { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
                {
                    data: { name: 'project-3', kind: 'dir', size: '466 KB', items: 3 },
                    children: [
                        { data: { name: 'project-3A.doc', kind: 'doc', size: '200 KB' } },
                        { data: { name: 'project-3B.doc', kind: 'doc', size: '266 KB' } },
                        { data: { name: 'project-3C.doc', kind: 'doc', size: '0' } }
                    ]
                },
                { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } }
            ]
        },
        {
            data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
            children: [
                {
                    data: { name: 'Report 1', kind: 'dir', size: '100 KB', items: 1 },
                    children: [{ data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } }]
                },
                {
                    data: { name: 'Report 2', kind: 'dir', size: '300 KB', items: 2 },
                    children: [
                        { data: { name: 'report-2.doc', kind: 'doc', size: '290 KB' } },
                        { data: { name: 'report-2-note.txt', kind: 'txt', size: '10 KB' } }
                    ]
                }
            ]
        },
        {
            data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
            children: [
                { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
                { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } }
            ]
        }
    ]
}
```

`tree-grid/tree-grid-disable-click-toggle.component.html`:

```html
<nb-card>
    <nb-card-body>
        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="data"
                equalColumnsWidth>
                <tr nbTreeGridRow
                    [clickToToggle]="false"
                    *nbTreeGridRowDef="let row; columns: allColumns"></tr>

                <ng-container [nbTreeGridColumnDef]="customColumn">
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.data.kind === 'dir') {
                        <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                        }

                        {{ row.data.name }}
                    </td>
                </ng-container>

                @for (column of defaultColumns; track column) {
                <ng-container [nbTreeGridColumnDef]="column">
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data[column] }}</td>
                </ng-container>
                }
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

A grid with no rows to show, e.g. no data or none that matches a filter, shows its `nbTreeGridNoDataRowDef` row.
Its `nbTreeGridNoDataCell` spans the columns the grid shows.

```html
<tr *nbTreeGridNoDataRowDef>
  <td nbTreeGridNoDataCell>No files match</td>
</tr>
```

An `nb-empty-state` alone in the cell, e.g. for an empty folder, pads itself in place of the cell's
`tree-grid-no-data-padding`: `<td nbTreeGridNoDataCell><nb-empty-state icon="folder-outline">…</nb-empty-state></td>`.

### Example: No data

`tree-grid/tree-grid-no-data.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbTreeGridDataSourceBuilder,
    NbTreeGridComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridColumnDefDirective,
    NbTreeGridNoDataRowDefDirective,
    NbTreeGridNoDataCellDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
}

const files: Array<TreeNode<FSEntry>> = [
    {
        data: { name: 'Projects', size: '1.8 MB', kind: 'dir' },
        children: [
            { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
            { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } }
        ]
    },
    {
        data: { name: 'Reports', kind: 'dir', size: '400 KB' },
        children: [
            { data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } },
            { data: { name: 'report-2.doc', kind: 'doc', size: '300 KB' } }
        ]
    },
    { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
    { data: { name: 'notes.txt', kind: 'txt', size: '2 KB' } }
]

@Component({
    selector: 'nb-tree-grid-no-data',
    templateUrl: './tree-grid-no-data.component.html',
    styleUrls: ['./tree-grid-shared.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective, NbTreeGridComponent, NbTreeGridRowDefDirective, NbTreeGridRowComponent, NbTreeGridCellDefDirective, NbTreeGridCellDirective, NbTreeGridHeaderRowDefDirective, NbTreeGridHeaderRowComponent, NbTreeGridHeaderCellDefDirective, NbTreeGridHeaderCellDirective, NbTreeGridColumnDefDirective, NbTreeGridNoDataRowDefDirective, NbTreeGridNoDataCellDirective, NbTreeGridRowToggleComponent]
})
export class TreeGridNoDataComponent {
    readonly columns = ['name', 'kind', 'size']
    readonly dataSource = inject(NbTreeGridDataSourceBuilder<FSEntry>).create(files)
    readonly query = signal('')

    filter(event: Event) {
        this.query.set((event.target as HTMLInputElement).value)
        this.dataSource.filter(this.query())
    }
}
```

`tree-grid/tree-grid-no-data.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input nbInput
            type="search"
            placeholder="Filter files"
            aria-label="Filter files"
            (input)="filter($event)" />

        <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
        <div class="table">
            <table [nbTreeGrid]="dataSource">
                <tr nbTreeGridHeaderRow
                    *nbTreeGridHeaderRowDef="columns"></tr>
                <tr nbTreeGridRow
                    *nbTreeGridRowDef="let row; columns: columns"></tr>
                <tr *nbTreeGridNoDataRowDef>
                    <td nbTreeGridNoDataCell>No files match "{{ query() }}"</td>
                </tr>

                <ng-container nbTreeGridColumnDef="name">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>Name</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">
                        @if (row.data.kind === 'dir') {
                        <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                        }
                        {{ row.data.name }}
                    </td>
                </ng-container>

                <ng-container nbTreeGridColumnDef="kind">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>Kind</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data.kind }}</td>
                </ng-container>

                <ng-container nbTreeGridColumnDef="size">
                    <th nbTreeGridHeaderCell
                        *nbTreeGridHeaderCellDef>Size</th>
                    <td nbTreeGridCell
                        *nbTreeGridCellDef="let row">{{ row.data.size }}</td>
                </ng-container>
            </table>
        </div>
    </nb-card-body>
</nb-card>
```

`compact` takes less padding in the cells, and `striped` gives every other row a background. A grid placed directly
in `nb-card` lines up with the card's header and footer, and the card's border takes the place of its own.

### Example: Compact and striped in a card

`tree-grid/tree-grid-variants.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCheckboxComponent,
    NbTreeGridComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridColumnDefDirective,
    NbTreeGridRowToggleComponent
} from '@liquid-js/lyr-core'

interface TreeNode<T> {
    data: T
    children?: Array<TreeNode<T>>
    expanded?: boolean
}

interface FSEntry {
    name: string
    size: string
    kind: string
}

const files: Array<TreeNode<FSEntry>> = [
    {
        data: { name: 'Projects', size: '1.8 MB', kind: 'dir' },
        children: [
            { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
            { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } }
        ]
    },
    {
        data: { name: 'Reports', kind: 'dir', size: '400 KB' },
        children: [
            { data: { name: 'report-1.doc', kind: 'doc', size: '100 KB' } },
            { data: { name: 'report-2.doc', kind: 'doc', size: '300 KB' } }
        ]
    },
    { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
    { data: { name: 'notes.txt', kind: 'txt', size: '2 KB' } }
]

@Component({
    selector: 'nb-tree-grid-variants',
    templateUrl: './tree-grid-variants.component.html',
    styles: `
    nb-card-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem;
    }

    h6 {
      margin: 0;
      margin-inline-end: auto;
    }

    .table {
      overflow-x: auto;
    }

    .table > table {
      min-width: 30rem;
    }
  `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCheckboxComponent, NbTreeGridComponent, NbTreeGridRowDefDirective, NbTreeGridRowComponent, NbTreeGridCellDefDirective, NbTreeGridCellDirective, NbTreeGridHeaderRowDefDirective, NbTreeGridHeaderRowComponent, NbTreeGridHeaderCellDefDirective, NbTreeGridHeaderCellDirective, NbTreeGridColumnDefDirective, NbTreeGridRowToggleComponent]
})
export class TreeGridVariantsComponent {
    readonly columns = ['name', 'kind', 'size']
    readonly data = files
    readonly compact = signal(true)
    readonly striped = signal(true)
}
```

`tree-grid/tree-grid-variants.component.html`:

```html
<nb-card>
    <nb-card-header>
        <h6>Files</h6>
        <nb-checkbox size="small"
            [(checked)]="compact">Compact</nb-checkbox>
        <nb-checkbox size="small"
            [(checked)]="striped">Striped</nb-checkbox>
    </nb-card-header>
    <!-- Scrolls sideways when the columns don't fit, e.g. on a phone. -->
    <div class="table">
        <table [nbTreeGrid]="data"
            [compact]="compact()"
            [striped]="striped()">
            <tr nbTreeGridHeaderRow
                *nbTreeGridHeaderRowDef="columns"></tr>
            <tr nbTreeGridRow
                *nbTreeGridRowDef="let row; columns: columns"></tr>

            <ng-container nbTreeGridColumnDef="name">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>Name</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">
                    @if (row.data.kind === 'dir') {
                    <nb-tree-grid-row-toggle [expanded]="row.expanded" />
                    }
                    {{ row.data.name }}
                </td>
            </ng-container>

            <ng-container nbTreeGridColumnDef="kind">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>Kind</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">{{ row.data.kind }}</td>
            </ng-container>

            <ng-container nbTreeGridColumnDef="size">
                <th nbTreeGridHeaderCell
                    *nbTreeGridHeaderCellDef>Size</th>
                <td nbTreeGridCell
                    *nbTreeGridCellDef="let row">{{ row.data.size }}</td>
            </ng-container>
        </table>
    </div>
</nb-card>
```

### Inputs

- `appearance`: `NbContainerAppearance | undefined` — Appearance on its own: `outline`, its cells' borders, or `floating`, a shadow in place of its outer borders, over the page. In a card, it has the card's.
- `compact`: `boolean` — Less padding in the cells, for dense data.
- `equalColumnsWidth`: `boolean` — Gives every shown column the same width.
- `levelPadding`: `string` — The indent of each nesting level, e.g. `1rem`, applied to a nested row's first cell as its start padding. By default the cell's own padding, once per level.
- `loading`: `boolean` — Shows a spinner row after the rows, e.g. while more rows load as the grid is scrolled to its end with `nbInfiniteList`.
- `nbTreeGrid`: `T[] | NbTreeGridDataSource<T>` — The rows: an array of nodes (`{ data, children, expanded }`), or a data source built from one.
- `striped`: `boolean` — A background on every other row.

### Properties

- `appearance`: `WritableSignal<NbContainerAppearance>` — The appearance in use: the input's, the app's default, or 'outline'.
- `toggling`: `boolean` — Whether the rows rendered now are shown or hidden by a toggle, so they fade in or out, unlike those a sort, a filter or new data renders.

### Methods

- `getCellLevel(cell: NbTreeGridCellDirective, columnName: string): number`
- `getColumnsCount(): number` — How many columns the grid shows, which can change with the window's width.
- `getColumnWidth(): string`
- `ngAfterContentInit(): void`
- `ngAfterViewInit(): void`
- `ngOnChanges({ source }: SimpleChanges): void`
- `ngOnDestroy(): void`
- `toggleCellRow(cell: NbTreeGridCellDirective): void`
- `toggleRow(row: NbTreeGridRowComponent, options: NbToggleOptions): void`

### Theme variables

- `tree-grid-cell-border-width`: `1px`
- `tree-grid-cell-border-style`: `solid`
- `tree-grid-cell-border-color`: `#edf1f7`, following `list-item-divider-color`
- `tree-grid-row-min-height`: `2rem`
- `tree-grid-cell-padding`: `0.875rem 1.25rem`
- `tree-grid-compact-cell-padding`: `0.375rem 1.25rem`
- `tree-grid-card-edge-padding`: `1.5rem`
- `tree-grid-edge-padding`: `1.1875rem`, following `list-item-padding-inline`
- `tree-grid-floating-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `card-floating-shadow`
- `tree-grid-header-background-color`: `#ffffff`, following `background-basic-color-1`
- `tree-grid-header-text-color`: `#222b45`, following `text-basic-color`
- `tree-grid-header-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `tree-grid-header-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `tree-grid-header-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `tree-grid-header-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `tree-grid-footer-background-color`: `#ffffff`, following `background-basic-color-1`
- `tree-grid-footer-text-color`: `#222b45`, following `text-basic-color`
- `tree-grid-footer-text-font-family`: `Inter, sans-serif`, following `tree-grid-header-text-font-family`
- `tree-grid-footer-text-font-size`: `0.9375rem`, following `tree-grid-header-text-font-size`
- `tree-grid-footer-text-font-weight`: `600`, following `tree-grid-header-text-font-weight`
- `tree-grid-footer-text-line-height`: `1.5rem`, following `tree-grid-header-text-line-height`
- `tree-grid-row-background-color`: `#ffffff`, following `background-basic-color-1`
- `tree-grid-row-even-background-color`: `#ffffff`, following `background-basic-color-1`
- `tree-grid-row-hover-background-color`: `#ffffff`, following `background-basic-color-1`
- `tree-grid-row-text-color`: `#222b45`, following `text-basic-color`
- `tree-grid-row-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `tree-grid-row-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `tree-grid-row-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `tree-grid-row-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `tree-grid-striped-row-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `tree-grid-no-data-text-color`: `#8f9bb3`, following `text-hint-color`
- `tree-grid-no-data-padding`: `2rem 1.25rem`
- `tree-grid-sort-header-button-background-color`: `rgba(0, 0, 0, 0)`
- `tree-grid-sort-header-button-border`: `none`
- `tree-grid-sort-header-button-padding`: `0`
- `tree-grid-button-outline-width`: `0.1875rem`, following `link-outline-width`
- `tree-grid-button-outline-color`: `rgba(143, 155, 179, 0.16)`, following `link-outline-color`
- `tree-grid-button-outline-border-radius`: `0.25rem`, following `link-outline-border-radius`

## NbTreeGridPresentationNode

A row as the grid renders it, and the implicit context of its cells: the row's data, its child rows, whether it's
open, and its nesting level, from 0.

### Methods

- `hasChildren(): this is { children: Array<NbTreeGridPresentationNode<T>> }`

## NbTreeGridSortService

Sorts the tree grid's rows by a column's value at every level, comparing values as JavaScript does. For custom
sorting, extend the service and override `comparator` or `sort`.

### Methods

- `sort(request: NbSortRequest | undefined, data: Array<NbTreeGridPresentationNode<T>>): Array<NbTreeGridPresentationNode<T>>`

## NbTreeGridFilterService

Filters the tree grid's rows: a row matches when any of its data's values contains the query, ignoring case. A
row whose descendants match stays, expanded. For a custom filter, extend the service and override
`filterPredicate` or `filter`.

### Methods

- `filter(query: string, data: Array<NbTreeGridPresentationNode<T>>): Array<NbTreeGridPresentationNode<T>>`

## NbTreeGridColumnDefDirective

Defines a column: its name, which row definitions list, and its header, data and footer cell definitions.

### Inputs

- `hideOn`: `number | undefined` — The window width, in px, at or below which the column is hidden. Not together with `showOn`.
- `showOn`: `number | undefined` — The window width, in px, from which the column is shown; it's hidden below. Not together with `hideOn`.
- `sticky`: `boolean` — Whether the column stays in view at the start of the row as the table scrolls sideways.
- `stickyEnd`: `boolean` — Whether the column stays in view at the end of the row as the table scrolls sideways.

### Methods

- `hasStickyChanged(): boolean` — Whether `sticky` or `stickyEnd` changed since last asked; asking resets it.
- `ngOnChanges(): void`
- `resetStickyChanged(): void`
- `shouldHide(width: number): boolean`
- `shouldShow(width: number): boolean`

## NbTreeGridRowDefDirective

Defines the data row: its template, and the columns it shows via `nbTreeGridRowDefColumns`.

### Inputs

- `nbTreeGridRowDefColumns`: `Iterable<string>` — The names of the columns to show, in order.
- `nbRowDefOf`: `NbTableRowsOf<T> | undefined` — Where the rows come from, for the row's type in the template only: `*nbRowDef="let user; of: source; …"`.

### Methods

- `getVisibleColumns(): Iterable<string>`
- `ngOnChanges(changes: SimpleChanges<this>): void`
- `static ngTemplateContextGuard(_directive: NbRowDefDirective<T>, _context: unknown): _context is NbTableRowContext<T>`
- `updateColumns(columns: Iterable<string>): void`

## NbTreeGridRowComponent

A data row. A click toggles it and a double click toggles it with all its descendants, unless `clickToToggle` is
off.

### Inputs

- `clickToToggle`: `boolean` — Whether clicks toggle the row.
- `doubleClickDelay`: `number` — How long a click waits for a second one, in ms, before it toggles the row; a double click within that time toggles the row deeply instead. 200 by default.

### Methods

- `ngOnDestroy(): void`
- `toggleIfEnabledNode(): void`
- `toggleIfEnabledNodeDeep(): void`

## NbSortDirective

On the table: when one of its `nbSortHeader` cells is clicked, sorts what it's given (`sortBy` or `sort`, e.g. the
tree grid's data source) and emits `sort`. A data source that tells its direction also drives the headers' icons.

### Inputs

- `nbSort`: `NbSortable | NbSortState` — What it sorts, e.g. the tree grid's data source: an `NbSortable`, or an `NbSortState`, which also tells each column's direction.

### Outputs

- `sort`: `NbSortRequest` — Emits the column and direction each time a header sorts.

### Methods

- `directionOf(column: string): NbSortDirection | undefined` — The direction a column is sorted in, when what's sorted tells it.
- `emitSort(sortRequest: NbSortRequest): void`

## NbSortHeaderComponent

A header cell that sorts its column. Each click cycles the direction, ascending, descending, none, and the table's
`nbSort` directive sorts and emits. The cell is a button, so the keyboard reaches it, and it carries `aria-sort`.

### Inputs

- `nbSortHeader`: `NbSortDirection | NbSortDirectionValues | undefined` — Current sort direction. Possible values: `asc`, `desc`, ``(none). It supports two-way binding with `[(nbSortHeader)]`, and changes when the header sorts.
- `disabled`: `boolean` — Keeps the column from sorting when its header is clicked.

### Outputs

- `nbSortHeaderChange`: `NbSortDirection | NbSortDirectionValues | undefined` — Emits when `nbSortHeader` changes.

### Properties

- `shownDirection`: `Signal<NbSortDirection | NbSortDirectionValues | undefined>` — The direction shown: what's sorted tells it, e.g. a table's data source, or else `direction`.

### Methods

- `sortData(): void`
- `sortIfEnabled(): void`

## NbSortHeaderIconDirective

A custom sort icon, as a structural directive inside `nbSortHeader`. The template's implicit context is the current
direction; the context also has `isAscending`, `isDescending` and `isNone`.

## NbFilterInputDirective

On an input: filters what it's given, e.g. the tree grid's data source, by the input's value as the user types,
after a pause of `debounceTime`.

### Inputs

- `debounceTime`: `number` — How long typing pauses, in ms, before the filter runs.
- `nbFilterInput`: `NbFilterable` — What the input's text filters, e.g. the tree grid's data source.

### Methods

- `filter(event: Event | string): void`
- `ngOnDestroy(): void`
- `ngOnInit(): void`

## NbTreeGridRowToggleDirective

A custom row toggle: a click on the element toggles the cell's row. Put it on a `<button>`, which Enter and Space
click; it's in the Tab order in every browser, Safari included.

### Inputs

- `tabindex`: `number | string` — The toggle's place in the Tab order; Safari leaves out a button without one.

### Methods

- `toggleRow($event: Event): void`

This page on the web: https://liquid-js.github.io/lyra/components/data/tree-grid/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
