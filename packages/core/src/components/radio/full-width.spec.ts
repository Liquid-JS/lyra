import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, NbRadioComponent, NbRadioGroupComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div style="width: 400px">
      <nb-radio-group name="slot">
        <nb-radio fullWidth value="morning"><span class="row">Morning <span class="end">9:00</span></span></nb-radio>
        <nb-radio value="evening">Evening</nb-radio>
      </nb-radio-group>
      <nb-checkbox fullWidth><span class="row">Breakfast <span class="end">$12</span></span></nb-checkbox>
      <nb-checkbox>Lunch</nb-checkbox>
    </div>
  `,
    styles: '.row { display: flex; justify-content: space-between; }',
    imports: [NbRadioGroupComponent, NbRadioComponent, NbCheckboxComponent]
})
class RowsComponent {}

describe('A full-width radio or checkbox', () => {
    it('should span its row, its content reaching the row\'s end, and be checked from there', async () => {
        TestBed.configureTestingModule({ imports: [RowsComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(RowsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement

        for (const selector of ['nb-radio', 'nb-checkbox']) {
            const [wide, plain] = Array.from(element.querySelectorAll<HTMLElement>(selector))
            const label = wide.querySelector('label') as HTMLElement
            expect(label.getBoundingClientRect().width).toBeCloseTo(400, 0)
            expect((plain.querySelector('label') as HTMLElement).getBoundingClientRect().width).toBeLessThan(200)
            // The content's end is at the label's, but for its end padding.
            const end = (wide.querySelector('.end') as HTMLElement).getBoundingClientRect().right
            expect(label.getBoundingClientRect().right - end).toBeLessThan(24)

            const input = wide.querySelector('input') as HTMLInputElement
            ;(wide.querySelector('.end') as HTMLElement).click()
            fixture.detectChanges()
            expect(input.checked).toBe(true)
        }
        fixture.destroy()
    })
})
