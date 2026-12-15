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
