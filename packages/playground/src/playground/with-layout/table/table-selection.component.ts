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
