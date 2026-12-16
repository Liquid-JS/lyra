import { Component, signal } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbTreeGridComponent,
    NbTreeGridRowDefDirective,
    NbTreeGridRowComponent,
    NbTreeGridCellDefDirective,
    NbTreeGridCellDirective,
    NbTreeGridColumnDefDirective,
    NbTreeGridRowToggleDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

interface Entry {
    name: string
}

@Component({
    template: `
    <table [nbTreeGrid]="rows">
      <tr nbTreeGridRow *nbTreeGridRowDef="let row; columns: ['name']" [clickToToggle]="false"></tr>
      <ng-container nbTreeGridColumnDef="name">
        <td nbTreeGridCell *nbTreeGridCellDef="let row">
          <button nbTreeGridRowToggle [tabindex]="tabindex()">Toggle</button>
          {{ row.data.name }}
        </td>
      </ng-container>
    </table>
  `,
    imports: [NbTreeGridComponent, NbTreeGridRowDefDirective, NbTreeGridRowComponent, NbTreeGridCellDefDirective, NbTreeGridCellDirective, NbTreeGridColumnDefDirective, NbTreeGridRowToggleDirective]
})
class RowToggleHostComponent {
    readonly rows = [{ data: { name: 'Projects' } as Entry, children: [{ data: { name: 'Report' } as Entry }] }]
    readonly tabindex = signal<number | string>(0)
}

describe('NbTreeGridRowToggleDirective', () => {
    it('should be in the Tab order, which Safari leaves a button out of without a tabindex, and toggle its row', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(RowToggleHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const toggle = (fixture.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement
        expect(toggle.getAttribute('tabindex')).toBe('0')

        toggle.click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(fixture.nativeElement.querySelectorAll('tr[nbTreeGridRow]').length).toBe(2)

        // A tabindex of the app's own is kept.
        fixture.componentInstance.tabindex.set(-1)
        fixture.detectChanges()
        const toggles = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
        expect(toggles.map((button) => button.getAttribute('tabindex'))).toEqual(['-1', '-1'])
    })

    it('should fade in the rows it shows and out those it hides, unlike the first ones', async () => {
        // Animations run, as TestBed turns them off by default.
        TestBed.configureTestingModule({ providers: [provideNbTheme()], animationsEnabled: true })
        const fixture = TestBed.createComponent(RowToggleHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        expect(element.querySelector<HTMLElement>('tr[nbTreeGridRow]')?.getAnimations()).toEqual([])

        // The shown row is there, fading in, as the click toggles it: no frame shows it before.
        ;(element.querySelector('button') as HTMLButtonElement).click()
        const shown = element.querySelectorAll('tr[nbTreeGridRow]')[1] as HTMLElement
        expect(shown.textContent).toContain('Report')
        expect(shown.getAnimations().length).toBe(1)
        await fixture.whenStable()

        ;(element.querySelector('button') as HTMLButtonElement).click()
        fixture.detectChanges()
        expect(shown.classList.contains('nb-tree-grid-row-leave')).toBe(true)
        await expect.poll(() => shown.isConnected).toBe(false)
    })

    it('should slide the rows under the ones it shows to their new places', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()], animationsEnabled: true })
        const fixture = TestBed.createComponent(RowToggleHostComponent)
        fixture.componentInstance.rows.push({ data: { name: 'Archive' }, children: [] })
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        document.body.appendChild(element)
        const archive = () => Array.from(element.querySelectorAll<HTMLElement>('tr[nbTreeGridRow]')).find((row) => row.textContent?.includes('Archive')) as HTMLElement

        ;(element.querySelector('button') as HTMLButtonElement).click()
        fixture.detectChanges()
        await fixture.whenStable()
        await new Promise((resolve) => requestAnimationFrame(resolve))
        expect(archive().getAnimations().length).toBeGreaterThan(0)
        fixture.destroy()
    })
})
