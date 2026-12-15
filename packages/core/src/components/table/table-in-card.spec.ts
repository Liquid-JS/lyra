import { NgTemplateOutlet } from '@angular/common'
import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    nbTableDataSource,
    NbCardComponent,
    NbCardBodyComponent,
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
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <ng-template #table>
      <table nbTable [dataSource]="source">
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
    </ng-template>
    <div class="nb-theme-default">
      <nb-card class="direct">
        <nb-card-header>Tracks</nb-card-header>
        <ng-container [ngTemplateOutlet]="table" />
      </nb-card>
      <!-- In a frame that scrolls it sideways on a narrow screen. -->
      <nb-card class="wrapped">
        <nb-card-header>Tracks</nb-card-header>
        <div style="overflow-x: auto"><ng-container [ngTemplateOutlet]="table" /></div>
      </nb-card>
      <nb-card class="body">
        <nb-card-body><ng-container [ngTemplateOutlet]="table" /></nb-card-body>
      </nb-card>
    </div>
  `,
    styleUrl: './table-rules.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent, NbHeaderCellDefDirective, NbHeaderRowDefDirective, NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbHeaderCellDirective, NbCellDirective, NbHeaderRowComponent, NbRowComponent, NbTableComponent, NgTemplateOutlet]
})
class TablesInCardsComponent {
    readonly columns = ['title', 'time']
    readonly source = nbTableDataSource({ data: [{ title: 'Opening', time: '0:00' }, { title: 'Second', time: '3:12' }] })
}

describe('A table in a card', () => {
    it('should leave its outer lines to the card, also in a frame that scrolls it, and keep them in a card\'s body', async () => {
        TestBed.configureTestingModule({ imports: [TablesInCardsComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TablesInCardsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const first = (card: string) => getComputedStyle(fixture.nativeElement.querySelector(`.${card} .nb-header-cell`))

        for (const card of ['direct', 'wrapped']) {
            expect(first(card).borderInlineStartWidth).toBe('0px')
            // Under the header's divider.
            expect(first(card).borderTopWidth).toBe('0px')
        }
        expect(first('body').borderInlineStartWidth).not.toBe('0px')
        fixture.destroy()
    })
})
