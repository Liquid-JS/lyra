# Table

## NbTableComponent

A table of rows from a data source, typically `nbTableDataSource()`, in columns described with templates:

```html
<table nbTable [dataSource]="source" [nbSort]="source">
  <ng-container nbColumnDef="name">
    <th nbHeaderCell *nbHeaderCellDef nbSortHeader>Name</th>
    <td nbCell *nbCellDef="let user; of: source">{{ user.name }}</td>
  </ng-container>
  <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
  <tr nbRow *nbRowDef="let user; of: source; columns: columns"></tr>
</table>
<nb-pagination [for]="source" />
```

### Example: Showcase

`table/table-showcase.component.ts`:

```ts
import { DatePipe } from '@angular/common'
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
    styles: `
    .table {
      overflow-x: auto;
    }

    nb-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
  `,
    imports: [DatePipe, NbCardComponent, NbCardFooterComponent, NbCardHeaderComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbNoDataRowDirective, NbNoDataCellDirective, NbSortDirective, NbSortHeaderComponent, NbInputDirective, NbPaginationComponent, NbTagComponent]
})
export class TableShowcaseComponent {
    readonly columns = ['name', 'email', 'role', 'status', 'joined']
    readonly source = nbTableDataSource({ data: TABLE_USERS, pageSize: 5 })
    readonly tagStatus: Record<TableUser['status'], NbComponentStatus> = { Active: 'success', Invited: 'info', Suspended: 'basic' }
}
```

`table/table-showcase.component.html`:

```html
<nb-card>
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
```

`table/table-users.ts`:

```ts
export interface TableUser {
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
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    role: roles[index % roles.length],
    status: statuses[index % statuses.length],
    city: cities[(index * 5) % cities.length],
    joined: new Date(2024, (index * 7) % 12, 1 + ((index * 11) % 28))
}))
```

`of: source` gives the row its type in the cell and row templates, so `user.name` is checked; without it, a row is
`unknown` in a strict template. A few rows that don't change can be an array, as `dataSource` and `of:` alike,
e.g. `[dataSource]="steps"` and `*nbCellDef="let step; of: steps"`. The data source sorts
(`nbSort` with `nbSortHeader`), filters (`source.filters`) and pages (`nb-pagination [for]`) rows in the browser,
from `data`, or asks a server for a page with `load`, given its `params`, e.g. a customer's id. New filters, a new
order or new params go back to the first page. Rows in the browser are all shown until a pagination pages them, by
its `pageSize`, or the source's own; a server's come 10 at a time. Create the source once, as a field: rows that
change are a signal given as `data`, not a new source in a `computed`. It can start in an order, and sort a column by
a value of its own:
```ts
readonly source = nbTableDataSource({
  data: this.swims,
  pageSize: 6,
  sort: { column: 'date', direction: 'desc' },
  sortValue: (swim, column) => (column === 'date' ? swim.date.getTime() : swim[column]),
});
```

`source.loading()` is true while a page loads. Keep the rows shown meanwhile, with an `indeterminate` progress bar
along the table's top, so the page doesn't jump:

### Example: Rows from a server

`table/table-server.component.ts`:

```ts
import { Component, computed, signal } from '@angular/core'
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
    styles: `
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
  `,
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
```

`table/table-server.component.html`:

```html
<nb-card>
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
                <td nbNoDataCell>{{ source.loading() ? 'Loading…' : 'No users match' }}</td>
            </tr>
        </table>
    </div>
    <nb-card-footer>
        <nb-pagination [for]="source" />
    </nb-card-footer>
</nb-card>
```

`table/table-users.ts`, as above.

With `infinite`, the data source shows more rows after the ones shown, in place of a pagination: `loadMore()` loads
the next page, e.g. as `nbInfiniteList` on what scrolls the table reaches its end, and the table shows a spinner row
while it does. It's the same for rows in the browser, with a `pageSize`.

### Example: Infinite scrolling

`table/table-infinite.component.ts`:

```ts
import { Component } from '@angular/core'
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
    template: `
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
            <td nbNoDataCell>{{ source.loading() ? 'Loading…' : 'No users' }}</td>
          </tr>
        </table>
      </div>
    </nb-card>
  `,
    styles: `
    .rows {
      max-height: 20rem;
      overflow: auto;
    }
  `,
    imports: [NbCardComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbNoDataRowDirective, NbNoDataCellDirective, NbSortDirective, NbSortHeaderComponent, NbInfiniteListDirective]
})
export class TableInfiniteComponent {
    readonly columns = ['name', 'city', 'role']
    readonly source = nbTableDataSource({ load: fetchUsers, pageSize: 8, infinite: true })
}
```

`table/table-users.ts`, as above.

`nb-select-column` adds a column of checkboxes, with one in the header for all the rows of the page; the data
source's `selection()` has the selected rows, which a new page, order or filters clear. A detail row
(`*nbDetailRowDef`) shows under a row while it's expanded, e.g. by a button with `[nbExpandRow]="user"`:

### Example: Selection and details

`table/table-selection.component.ts`:

```ts
import { Component } from '@angular/core'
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
    styles: `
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
  `,
    imports: [NbCardComponent, NbCardFooterComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NbDetailRowDefDirective, NbDetailRowComponent, NbExpandRowDirective, NbSelectColumnComponent, NbButtonComponent, NbIconComponent, NbPaginationComponent]
})
export class TableSelectionComponent {
    readonly columns = ['select', 'name', 'role', 'details']
    readonly source = nbTableDataSource({ data: TABLE_USERS, pageSize: 5, rowId: (user) => user.id })
}
```

`table/table-selection.component.html`:

```html
<nb-card>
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
```

`table/table-users.ts`, as above.

`compact` takes less padding in the cells, `striped` gives every other row a background, and `rules="rows"` draws
lines only between the rows, not between the columns. Like the tree grid, a table placed directly in `nb-card`
lines up with the card, with lines between its rows. Its rows have a card's background wherever it is: for a table
straight on the page that shows the page under it, set `--table-header-background-color`,
`--table-row-background-color`, `--table-row-even-background-color` and `--table-row-hover-background-color` to
`transparent`, e.g. with `rules="rows"`. A `*nbNoDataRow` shows while there are no rows.

Each cell has its column's class, `nb-column-<name>` from its `nbColumnDef`, e.g. `nb-column-name`, for a column's
own CSS, e.g. its width or alignment: `.nb-column-price { width: 8rem; text-align: end }`.

### Inputs

- `appearance`: `NbContainerAppearance | undefined` — Appearance on its own: `outline`, its cells' borders, or `floating`, a shadow in place of its outer borders, over the page. In a card, it has the card's.
- `compact`: `boolean` — Less padding in the cells.
- `rules`: `'all' | 'rows'` — The lines between its cells, as HTML's `rules` names them: `all`, the default, around every cell, or `rows`, only between the rows, e.g. a track list's.
- `striped`: `boolean` — A background on every other row.

### Properties

- `appearance`: `WritableSignal<NbContainerAppearance>` — The appearance in use: the input's, the app's default, or 'outline'.
- `columnCount`: `WritableSignal<number>` — How many columns the rows show, which detail and no-data cells span.
- `source`: `NbTableDataSource<T, unknown> | undefined` — The table's data source, when it's an `NbTableDataSource`.

### Methods

- `ngAfterContentChecked(): void`
- `ngAfterContentInit(): void`

### Theme variables

- `table-cell-border-width`: `1px`, following `tree-grid-cell-border-width`
- `table-cell-border-style`: `solid`, following `tree-grid-cell-border-style`
- `table-cell-border-color`: `#edf1f7`, following `tree-grid-cell-border-color`
- `table-row-min-height`: `2rem`, following `tree-grid-row-min-height`
- `table-cell-padding`: `0.875rem 1.25rem`, following `tree-grid-cell-padding`
- `table-compact-cell-padding`: `0.375rem 1.25rem`, following `tree-grid-compact-cell-padding`
- `table-card-edge-padding`: `1.5rem`, following `tree-grid-card-edge-padding`
- `table-edge-padding`: `1.1875rem`, following `tree-grid-edge-padding`
- `table-floating-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `tree-grid-floating-shadow`
- `table-header-background-color`: `#ffffff`, following `tree-grid-header-background-color`
- `table-header-text-color`: `#222b45`, following `tree-grid-header-text-color`
- `table-header-text-font-family`: `Inter, sans-serif`, following `tree-grid-header-text-font-family`
- `table-header-text-font-size`: `0.9375rem`, following `tree-grid-header-text-font-size`
- `table-header-text-font-weight`: `600`, following `tree-grid-header-text-font-weight`
- `table-header-text-line-height`: `1.5rem`, following `tree-grid-header-text-line-height`
- `table-footer-background-color`: `#ffffff`, following `tree-grid-footer-background-color`
- `table-footer-text-color`: `#222b45`, following `tree-grid-footer-text-color`
- `table-footer-text-font-family`: `Inter, sans-serif`, following `tree-grid-footer-text-font-family`
- `table-footer-text-font-size`: `0.9375rem`, following `tree-grid-footer-text-font-size`
- `table-footer-text-font-weight`: `600`, following `tree-grid-footer-text-font-weight`
- `table-footer-text-line-height`: `1.5rem`, following `tree-grid-footer-text-line-height`
- `table-row-background-color`: `#ffffff`, following `tree-grid-row-background-color`
- `table-row-even-background-color`: `#ffffff`, following `tree-grid-row-even-background-color`
- `table-row-hover-background-color`: `#ffffff`, following `tree-grid-row-hover-background-color`
- `table-row-selected-background-color`: `rgba(52, 105, 209, 0.08)`, following `color-primary-transparent-100`
- `table-row-text-color`: `#222b45`, following `tree-grid-row-text-color`
- `table-row-text-font-family`: `Inter, sans-serif`, following `tree-grid-row-text-font-family`
- `table-row-text-font-size`: `0.9375rem`, following `tree-grid-row-text-font-size`
- `table-row-text-font-weight`: `400`, following `tree-grid-row-text-font-weight`
- `table-row-text-line-height`: `1.25rem`, following `tree-grid-row-text-line-height`
- `table-striped-row-background-color`: `#f7f9fc`, following `tree-grid-striped-row-background-color`
- `table-detail-row-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `table-no-data-text-color`: `#8f9bb3`, following `tree-grid-no-data-text-color`
- `table-no-data-padding`: `2rem 1.25rem`, following `tree-grid-no-data-padding`

## NbTableDataSource

The rows of a `nbTable`, from an array in the browser or a server, sorted, filtered and a page at a time; it's also
what `nbSort` sorts and `nb-pagination [for]` pages, and it keeps the selection and the expanded rows of the page.

Create it with `nbTableDataSource()` in an injection context, e.g. a component's field, with either:

- `data`: rows in the browser, an array or a signal of one, which it sorts, filters and pages itself. `sortValue`
  gives a row's value to sort a column by, its property of the column's name by default; `filter` says whether a
  row passes the filters, by default each filter's text in the row's property of its name, or a value equal to it.
- `load`: a function that loads a page of rows for a query, as an observable of `{ rows, total }`; the query has
  `page`, from 0, `pageSize`, `sort`, `filters` and `params`. `params` is a signal of what the rows depend on, e.g. a customer's id, whose
  change loads the first page again.

Both take `pageSize`, the rows on a page; `sort`, the order it starts in, e.g. `{ column: 'name', direction: 'asc' }`;
and `rowId`, a row's identity, which keeps it selected and expanded when the rows load again. Without `pageSize`,
rows in the browser are all shown, until a `nb-pagination [for]` pages them by its own `pageSize`; a server's come
10 at a time.

With `infinite`, `loadMore()` shows the next page's rows after the ones shown, e.g. as `nbInfiniteList` reaches the
table's end, in place of a pagination; the table shows a spinner row while they load, and `done()` says when all are
shown. New filters, a new order or new params start from the first page again, and the selection and the expanded
rows stay as more rows load.

### Properties

- `done`: `Signal<boolean>` — Whether an infinite table shows all the rows, so `loadMore()` has nothing more to show.
- `error`: `Signal<unknown>` — What the last load failed with, until the next one succeeds.
- `expanded`: `Signal<ReadonlyArray<T>>` — The expanded rows of the page; a new page, page size, order, filters or params collapse them.
- `filters`: `WritableSignal<NbTableFilters>` — The filters; a change goes back to the first page.
- `infinite`: `boolean` — Whether `loadMore()` shows more rows, after the ones shown, instead of pages in place of each other.
- `loading`: `Signal<boolean>` — Whether a page is loading from the server.
- `page`: `WritableSignal<number>` — The page, from 0; new filters, order or params go back to the first page.
- `pageSize`: `WritableSignal<number>` — Rows on a page; `Infinity` for all of them.
- `rows`: `Signal<ReadonlyArray<T>>` — The rows of the page.
- `selection`: `Signal<ReadonlyArray<T>>` — The selected rows of the page; a new page, page size, order, filters or params clear them.
- `sort`: `WritableSignal<NbTableSort | undefined>` — The order; `undefined` for the rows' own. A change goes back to the first page.
- `total`: `Signal<number>` — How many rows there are on all pages.

### Methods

- `connect(): Observable<ReadonlyArray<T>>`
- `disconnect(): void`
- `expand(row: T, expanded: ): void` — Expands a row's details, or with `expanded` false collapses them.
- `isExpanded(row: T): boolean`
- `isSelected(row: T): boolean`
- `loadMore(): void` — Shows the next page's rows after the ones shown, in an infinite table, or after a failed load tries its page again; does nothing while a page loads or when all the rows are shown.
- `reload(): void` — Loads the page again, e.g. after the server's data changed; an infinite table's rows from the first page.
- `select(row: T, selected: ): void` — Selects a row, or with `selected` false deselects it.
- `selectAll(selected: ): void` — Selects all rows of the page, or deselects them when they all are.
- `setFilter(name: string, value: unknown): void` — Sets one filter; empty values filter nothing.
- `sortBy(request: NbSortRequest): void` — Sorts by a sort header's request, for `nbSort`.
- `sortDirection(column: string): NbSortDirection` — The direction a column is sorted in, for its sort header.

## NbSelectColumnComponent

A column of checkboxes that select rows of the page, with one in the header for all of them. The table's data
source keeps the selection: `source.selection()`.

```html
<nb-select-column />
<tr nbHeaderRow *nbHeaderRowDef="['select', 'name']"></tr>
```

### Inputs

- `name`: `string` — The column's name, for the row definitions' columns.

### Methods

- `ngOnDestroy(): void`
- `ngOnInit(): void`

## NbDetailRowDefDirective

A row of details under a row of a `nbTable`, shown while the row is expanded, e.g. by a button with `nbExpandRow`.
Put it on a `tr nbDetailRow`; its content spans the columns:

```html
<tr nbDetailRow *nbDetailRowDef="let user; of: source">{{ user.bio }}</tr>
```

### Inputs

- `nbDetailRowDefOf`: `NbTableDataSource<T, unknown>` — The table's data source, which knows the expanded rows, and gives the row its type.

### Methods

- `static ngTemplateContextGuard(_directive: NbDetailRowDefDirective<T>, _context: unknown): _context is NbTableRowContext<T>`

## NbExpandRowDirective

Expands or collapses a row's details (`*nbDetailRowDef`): put it on a button in the row, with the row.

```html
<button nbButton ghost [nbExpandRow]="user">Details</button>
```

### Inputs

- `nbExpandRow`: `T` — The row whose details it expands.

### Methods

- `expanded(): boolean`
- `toggle(): void`

## NbNoDataRowDirective

The row a `nbTable` shows while it has no rows to show, e.g. no data, or none that matches the filters. Put it on a
`tr` with an `nbNoDataCell`, which spans the columns:

```html
<tr *nbNoDataRow><td nbNoDataCell>No users match</td></tr>
```

An `nb-empty-state` alone in the cell, e.g. for a table with no data yet, pads itself in place of the cell's
`table-no-data-padding`:

```html
<tr *nbNoDataRow>
  <td nbNoDataCell>
    <nb-empty-state icon="people-outline">
      <nb-empty-state-title>No users yet</nb-empty-state-title>
      <nb-empty-state-actions><button nbButton status="primary">Invite users</button></nb-empty-state-actions>
    </nb-empty-state>
  </td>
</tr>
```

This page on the web: https://liquid-js.github.io/lyra/components/data/table/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
