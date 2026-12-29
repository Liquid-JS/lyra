import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbCellDefDirective,
    NbCellDirective,
    NbColumnDefDirective,
    NbEmptyStateComponent,
    NbHeaderCellDefDirective,
    NbHeaderCellDirective,
    NbHeaderRowComponent,
    NbHeaderRowDefDirective,
    NbNoDataCellDirective,
    NbNoDataRowDirective,
    NbRowComponent,
    NbRowDefDirective,
    NbTableComponent,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridColumnDefDirective,
    NbTreeGridComponent,
    NbTreeGridHeaderCellDefDirective,
    NbTreeGridHeaderCellDirective,
    NbTreeGridHeaderRowComponent,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridNoDataCellDirective,
    NbTreeGridNoDataRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridRowDefDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

// A table and a tree grid with no rows, each once with plain text in its no-data row and once with an empty state.
@Component({
    template: `
    <div class="nb-theme-default" dir="ltr">
      @for (kind of ['text', 'empty']; track kind) {
        <table nbTable [class]="'table-' + kind" [dataSource]="[]">
          <ng-container nbColumnDef="name">
            <th nbHeaderCell *nbHeaderCellDef>Name</th>
            <td nbCell *nbCellDef="let user">{{ user }}</td>
          </ng-container>
          <tr nbHeaderRow *nbHeaderRowDef="['name']"></tr>
          <tr nbRow *nbRowDef="let user; columns: ['name']"></tr>
          <tr *nbNoDataRow>
            <td nbNoDataCell>
              @if (kind === 'empty') {
                <nb-empty-state><nb-empty-state-title>No users</nb-empty-state-title></nb-empty-state>
              } @else {
                No users
              }
            </td>
          </tr>
        </table>
        <table [class]="'grid-' + kind" [nbTreeGrid]="[]">
          <tr nbTreeGridHeaderRow *nbTreeGridHeaderRowDef="['name']"></tr>
          <tr nbTreeGridRow *nbTreeGridRowDef="let row; columns: ['name']"></tr>
          <tr *nbTreeGridNoDataRowDef>
            <td nbTreeGridNoDataCell>
              @if (kind === 'empty') {
                <nb-empty-state><nb-empty-state-title>No files</nb-empty-state-title></nb-empty-state>
              } @else {
                No files
              }
            </td>
          </tr>
          <ng-container nbTreeGridColumnDef="name">
            <th nbTreeGridHeaderCell *nbTreeGridHeaderCellDef>Name</th>
            <td nbTreeGridCell *nbTreeGridCellDef="let row">{{ row.data }}</td>
          </ng-container>
        </table>
      }
    </div>
  `,
    styleUrl: './table-empty-state.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbTableComponent, NbColumnDefDirective, NbHeaderCellDefDirective, NbHeaderCellDirective, NbCellDefDirective, NbCellDirective, NbHeaderRowDefDirective,
        NbHeaderRowComponent, NbRowDefDirective, NbRowComponent, NbNoDataRowDirective, NbNoDataCellDirective, NbTreeGridComponent, NbTreeGridRowDefDirective,
        NbTreeGridRowComponent, NbTreeGridCellDefDirective, NbTreeGridCellDirective, NbTreeGridHeaderRowDefDirective, NbTreeGridHeaderRowComponent,
        NbTreeGridHeaderCellDefDirective, NbTreeGridHeaderCellDirective, NbTreeGridColumnDefDirective, NbTreeGridNoDataRowDefDirective,
        NbTreeGridNoDataCellDirective, NbEmptyStateComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class NoDataHostComponent {}

describe('An empty state in a no-data row', () => {
    it('should pad itself, without the cell\'s padding, where plain text keeps the cell\'s', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NoDataHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const style = (selector: string) => getComputedStyle(element.querySelector(selector) as Element)

        for (const [table, cell] of [['table', '.nb-no-data-cell'], ['grid', '.nb-tree-grid-no-data-cell']]) {
            expect(style(`.${table}-text ${cell}`).paddingTop, table).not.toBe('0px')
            expect(style(`.${table}-empty ${cell}`).paddingTop, table).toBe('0px')
            expect(style(`.${table}-empty nb-empty-state`).paddingTop, table).toBe('40px')
        }
        fixture.destroy()
    })
})
