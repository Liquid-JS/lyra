import { Component, signal } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { Subject } from 'rxjs'

import {
    nbTableDataSource,
    NbTablePage,
    NbListComponent,
    NbListItemComponent,
    NbInfiniteListDirective,
    provideNbTheme,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbCellDirective,
    NbRowComponent,
    NbTableComponent,
    NbTreeGridComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridColumnDefDirective
} from '@liquid-js/lyr-core'

const wait = () => new Promise((resolve) => setTimeout(resolve, 20))

@Component({
    template: `
    <nb-list nbInfiniteList [threshold]="10" [loading]="loading()" [loadingPrevious]="loadingPrevious()" (bottomThreshold)="asked = asked + 1"
      style="display: block; height: 100px; overflow: auto; overflow-anchor: none">
      @for (placeholder of placeholders(); track placeholder) {
        <nb-list-item style="height: 10px; padding: 0" />
      }
      @for (item of items(); track item) {
        <nb-list-item style="height: 20px; padding: 0">{{ item }}</nb-list-item>
      }
    </nb-list>
  `,
    imports: [NbListComponent, NbListItemComponent, NbInfiniteListDirective]
})
class ListHostComponent {
    readonly items = signal([1])
    readonly loading = signal(false)
    readonly loadingPrevious = signal(false)
    readonly placeholders = signal(new Array<number>())
    asked = 0
}

describe('nbInfiniteList with nb-list', () => {
    let fixture: ComponentFixture<ListHostComponent>
    let host: ListHostComponent
    const render = async () => {
        fixture.detectChanges()
        await wait()
        fixture.detectChanges()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ imports: [ListHostComponent],
            providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(ListHostComponent)
        host = fixture.componentInstance
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => {
        fixture.destroy()
        fixture.nativeElement.remove()
    })

    it('should ask for more again while the items don\'t fill the list, and not once they do', async () => {
        expect(host.asked).toBe(1)
        host.items.set([1, 2])
        await render()
        expect(host.asked).toBe(2)
        host.items.set(Array.from({ length: 20 }, (_, index) => index))
        await render()
        expect(host.asked).toBe(2)
    })

    // Without the browser's own scroll anchoring, as in Safari.
    it('should keep the item in view in place as items are added above it', async () => {
        host.items.set(Array.from({ length: 20 }, (_, index) => index + 10))
        await render()
        const list = fixture.nativeElement.querySelector('nb-list') as HTMLElement
        list.scrollTop = 50
        list.dispatchEvent(new Event('scroll'))
        await render()
        const inView = () => [...list.querySelectorAll('nb-list-item')].find((item) => item.getBoundingClientRect().bottom > list.getBoundingClientRect().top + 1)
        expect(inView()?.textContent?.trim()).toBe('12')
        host.items.set([...Array.from({ length: 5 }, (_, index) => index + 1), ...host.items()])
        await render()
        expect(inView()?.textContent?.trim()).toBe('12')
        expect(list.scrollTop).toBe(150)
    })

    it('should keep a scroll made just before items are added above', async () => {
        host.items.set(Array.from({ length: 20 }, (_, index) => index + 10))
        await render()
        const list = fixture.nativeElement.querySelector('nb-list') as HTMLElement
        list.scrollTop = 50
        list.dispatchEvent(new Event('scroll'))
        await render()
        // Back to the top, and items added above in the same task, before the scroll is reported.
        list.scrollTop = 0
        host.items.set([...Array.from({ length: 5 }, (_, index) => index + 1), ...host.items()])
        await render()
        expect(list.scrollTop).toBe(100)
    })

    it('should keep an item in view in place as the placeholders above it are replaced', async () => {
        host.items.set(Array.from({ length: 20 }, (_, index) => index + 10))
        await render()
        const list = fixture.nativeElement.querySelector('nb-list') as HTMLElement
        const scroll = async (top: number) => {
            list.scrollTop = top
            list.dispatchEvent(new Event('scroll'))
            await render()
        }
        await scroll(20)
        host.placeholders.set([1, 2, 3, 4, 5])
        await render()
        expect(list.scrollTop).toBe(70)
        // The last placeholder is the first in view, then item 10, 5px from the top.
        await scroll(45)
        host.placeholders.set([])
        host.items.set([...Array.from({ length: 5 }, (_, index) => index + 1), ...host.items()])
        await render()
        // The items are 50px taller than the placeholders were.
        expect(list.scrollTop).toBe(95)
    })

    it('should show a spinner as the first item while loading earlier items', async () => {
        const list = fixture.nativeElement.querySelector('nb-list') as HTMLElement
        host.loadingPrevious.set(true)
        await render()
        const first = list.firstElementChild as HTMLElement
        expect(first.localName).toBe('nb-list-item')
        expect(first.querySelector('nb-spinner')).not.toBeNull()
        expect(list.getAttribute('aria-busy')).toBe('true')
    })

    it('should show a spinner as the last item while loading, and be busy', async () => {
        const list = fixture.nativeElement.querySelector('nb-list') as HTMLElement
        expect(list.querySelector('nb-spinner')).toBeNull()
        host.loading.set(true)
        await render()
        const last = list.lastElementChild as HTMLElement
        expect(last.localName).toBe('nb-list-item')
        expect(last.querySelector('nb-spinner')).not.toBeNull()
        expect(list.getAttribute('aria-busy')).toBe('true')
        host.loading.set(false)
        await render()
        expect(list.querySelector('nb-spinner')).toBeNull()
        expect(list.hasAttribute('aria-busy')).toBe(false)
    })
})

interface Row {
    id: number
}

@Component({
    template: `
    <div nbInfiniteList [threshold]="10" (bottomThreshold)="source.loadMore()" style="height: 100px; overflow: auto">
      <table nbTable [dataSource]="source">
        <ng-container nbColumnDef="id">
          <td nbCell *nbCellDef="let row; of: source" style="height: 20px; padding: 0">{{ row.id }}</td>
        </ng-container>
        <tr nbRow *nbRowDef="let row; of: source; columns: ['id']"></tr>
      </table>
    </div>
  `,
    imports: [NbColumnDefDirective, NbCellDefDirective, NbRowDefDirective, NbCellDirective, NbRowComponent, NbTableComponent, NbInfiniteListDirective]
})
class TableHostComponent {
    readonly pages = new Array<Subject<NbTablePage<Row>>>()
    readonly source = nbTableDataSource({
        load: () => {
            const page = new Subject<NbTablePage<Row>>()
            this.pages.push(page)
            return page
        },
        pageSize: 2,
        infinite: true
    })

    answer(rows: number[]) {
        this.pages.at(-1)?.next({ rows: rows.map((id) => ({ id })), total: 20 })
    }
}

describe('nbInfiniteList around an infinite nbTable', () => {
    it('should load more rows while they don\'t fill it, with a spinner row while they load', async () => {
        TestBed.configureTestingModule({ imports: [TableHostComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TableHostComponent)
        const host = fixture.componentInstance
        document.body.appendChild(fixture.nativeElement)
        const render = async () => {
            fixture.detectChanges()
            await wait()
            fixture.detectChanges()
            await wait()
        }
        await render()
        host.answer([1, 2])
        await render()
        // Two rows don't fill it, so the next page is asked for, with a spinner row after the rows.
        expect(host.pages.length).toBe(2)
        const table = fixture.nativeElement.querySelector('table') as HTMLElement
        expect(table.querySelector('tbody > tr:last-child nb-spinner')).not.toBeNull()
        expect(table.getAttribute('aria-busy')).toBe('true')

        host.answer([3, 4])
        await render()
        expect(host.pages.length).toBe(3)
        host.answer([5, 6, 7, 8, 9, 10])
        await render()
        expect(host.source.rows().length).toBe(10)
        expect(host.pages.length).toBe(3)
        expect(table.querySelector('nb-spinner')).toBeNull()
        fixture.destroy()
        fixture.nativeElement.remove()
    })
})

@Component({
    template: `
    <table [nbTreeGrid]="rows" [loading]="loading()">
      <tr nbTreeGridRow *nbTreeGridRowDef="let row; columns: ['name', 'size']"></tr>
      <ng-container nbTreeGridColumnDef="name">
        <td nbTreeGridCell *nbTreeGridCellDef="let row">{{ row.data.name }}</td>
      </ng-container>
      <ng-container nbTreeGridColumnDef="size">
        <td nbTreeGridCell *nbTreeGridCellDef="let row">{{ row.data.size }}</td>
      </ng-container>
    </table>
  `,
    imports: [NbTreeGridComponent, NbTreeGridRowDefDirective, NbTreeGridRowComponent, NbTreeGridCellDefDirective, NbTreeGridCellDirective, NbTreeGridColumnDefDirective]
})
class TreeGridHostComponent {
    readonly rows = [{ data: { name: 'notes.txt', size: '10 KB' } }]
    readonly loading = signal(false)
}

describe('nbTreeGrid loading', () => {
    it('should show a spinner row across the columns after the rows while loading', async () => {
        TestBed.configureTestingModule({ imports: [TreeGridHostComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TreeGridHostComponent)
        fixture.detectChanges()
        const table = fixture.nativeElement.querySelector('table') as HTMLElement
        expect(table.querySelector('nb-spinner')).toBeNull()
        fixture.componentInstance.loading.set(true)
        fixture.detectChanges()
        await fixture.whenStable()
        const last = table.querySelector('tbody > tr:last-child') as HTMLElement
        expect(last.querySelector('nb-spinner')).not.toBeNull()
        expect(last.querySelector('td')?.getAttribute('colspan')).toBe('2')
        expect(table.getAttribute('aria-busy')).toBe('true')
        fixture.destroy()
    })
})
