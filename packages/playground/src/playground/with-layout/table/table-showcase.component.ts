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
