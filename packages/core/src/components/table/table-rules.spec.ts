import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    nbTableDataSource,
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
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      @for (rules of ['all', 'rows']; track rules) {
        <table nbTable [rules]="$any(rules)" [attr.data-rules]="rules" [dataSource]="source">
          <ng-container nbColumnDef="title">
            <th nbHeaderCell *nbHeaderCellDef>Title</th>
            <td nbCell *nbCellDef="let track; of: source">{{ track.title }}</td>
          </ng-container>
          <ng-container nbColumnDef="time">
            <th nbHeaderCell *nbHeaderCellDef>Time</th>
            <td nbCell *nbCellDef="let track; of: source">{{ track.time }}</td>
          </ng-container>
          <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
          <tr nbRow *nbRowDef="let track; of: source; columns: columns"></tr>
        </table>
      }
    </div>
  `,
    styleUrl: './table-rules.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent]
})
class TableRulesHostComponent {
    readonly columns = ['title', 'time']
    readonly source = nbTableDataSource({ data: [{ title: 'Opening', time: '0:00' }, { title: 'Second', time: '3:12' }] })
}

describe('nbTable rules', () => {
    it('should draw lines around every cell by default, and only between the rows with rules="rows"', async () => {
        TestBed.configureTestingModule({ imports: [TableRulesHostComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TableRulesHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const cell = (rules: string) => getComputedStyle(fixture.nativeElement.querySelector(`[data-rules="${rules}"] .nb-cell`))
        expect(cell('all').borderInlineStartWidth).not.toBe('0px')
        expect(cell('all').borderTopWidth).not.toBe('0px')
        expect(cell('rows').borderInlineStartWidth).toBe('0px')
        expect(cell('rows').borderInlineEndWidth).toBe('0px')
        expect(cell('rows').borderTopWidth).not.toBe('0px')
        fixture.destroy()
    })

    it('should give the header cells the header text weight, not the bold of a th', async () => {
        TestBed.configureTestingModule({ imports: [TableRulesHostComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TableRulesHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const table = fixture.nativeElement.querySelector('[data-rules="all"]') as HTMLElement
        table.style.setProperty('--table-header-text-font-weight', '400')
        expect(getComputedStyle(table.querySelector('th.nb-header-cell') as HTMLElement).fontWeight).toBe('400')
        fixture.destroy()
    })
})
