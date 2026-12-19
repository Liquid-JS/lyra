# Pagination

## NbPaginationComponent

Moves through the pages of a list or table: shows which items are on the page, and goes to the first, previous,
next, last, or a typed page.

```html
<nb-pagination [length]="total()" [(page)]="page" [(pageSize)]="size" [pageSizeOptions]="[10, 25, 50]" />
```

### Example: Showcase

`pagination/pagination-showcase.component.ts`:

```ts
import { Component, computed, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardFooterComponent,
    NbListComponent,
    NbListItemComponent,
    NbPaginationComponent
} from '@liquid-js/lyr-core'

const orders = Array.from({ length: 57 }, (_, i) => `Order #${1001 + i}`)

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
```

`pagination/pagination-showcase.component.html`:

```html
<nb-card>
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
```

`page` counts from 0, as a page indicator's does, and `pageSize` is the number of items on a page; both are
models, so bind them both ways or listen to `pageChange` and `pageSizeChange` and load the page. Set `loading`
while it loads: the controls ignore changes but keep focus.

`for` moves through something with pages instead, such as a table's data source: the pagination reads and sets its
page and page size, and shows its total and whether it's loading.

```html
<nb-pagination [for]="source" [pageSizeOptions]="[10, 25, 50]" />
```

Placed under a tree grid:

### Example: Tree grid

`pagination/pagination-tree-grid.component.ts`:

```ts
import { Component, signal } from '@angular/core'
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
    number: `INV-${2001 + i}`,
    customer: customers[i % customers.length],
    total: `€${(((i * 37) % 900) + 100).toFixed(2)}`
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
```

`pagination/pagination-tree-grid.component.html`:

```html
<nb-card>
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
```

### Inputs

- `edge`: `boolean | undefined` — Whether the last button lines up its icon with the end of the row, as text would, its box reaching past it when hovered (`edge="end"` on a button): for a pagination at the end of a card footer or a page. Turn it off where the pagination sits inside a row, e.g. with more content after it. By default, the app's default for pagination, or on.
- `for`: `NbPageable | undefined` — What the pagination moves through, such as a table's data source, in place of its own `page`, `pageSize` and `length`; its page and size are set too, so `pageChange` and `pageSizeChange` still fire. One that shows all its items, with a page size of `Infinity`, takes the pagination's `pageSize`.
- `length`: `number` — How many items there are in all; ignored while `for` is set.
- `loading`: `boolean` — Whether the page is loading: the controls are dimmed and ignore changes, but keep focus.
- `page`: `number` — The page shown, counting from 0; ignored while `for` is set.
- `pageSize`: `number` — How many items a page has; ignored while `for` is set.
- `pageSizeOptions`: `number[]` — Page sizes to choose from; the select is shown when there are any, with the current size added if it's missing.
- `showFirstLast`: `boolean` — Whether to show the buttons for the first and the last page.
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium`, `large` or `giant`; the app's default for pagination, or `small`, when unset.

### Outputs

- `pageChange`: `number` — Emits when `page` changes.
- `pageSizeChange`: `number` — Emits when `pageSize` changes.

### Properties

- `edge`: `WritableSignal<boolean>` — Whether the last button lines up with the end: the input's, the app's default, or on.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'small'.

### Methods

- `first(): void`
- `goTo(page: number): void` — Goes to a page, clamped to the existing ones; does nothing while loading.
- `last(): void`
- `next(): void`
- `previous(): void`

### Theme variables

- `pagination-gap`: `0.5rem`
- `pagination-text-color`: `#8f9bb3`, following `text-hint-color`
- `pagination-text-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `pagination-text-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `pagination-text-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `pagination-text-line-height`: `1.125rem`, following `text-paragraph-2-line-height`
- `pagination-page-input-width`: `4rem`
- `pagination-page-size-width`: `5.5rem`
- `pagination-loading-opacity`: `0.5`

This page on the web: https://liquid-js.github.io/lyra/components/data/pagination/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
