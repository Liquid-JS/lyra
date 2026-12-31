import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbListComponent, NbListItemComponent, NbOptionComponent, NbSelectComponent, provideNbTheme } from '@liquid-js/lyr-core'

// A row with a select beside its title, at the page's end, beside a row without one.
@Component({
    template: `
    <div class="nb-theme-ios" dir="ltr" style="width: 100vw">
      <nb-list>
        <nb-list-item id="plain">Plain</nb-list-item>
        <nb-list-item id="picker">
          <span style="flex: 1">Repeat</span>
          <nb-select selected="daily">
            <nb-option value="daily">Daily</nb-option>
            <nb-option value="weekly">Weekly</nb-option>
          </nb-select>
        </nb-list-item>
      </nb-list>
    </div>
  `,
    styleUrl: './select-pickers.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent, NbListItemComponent, NbSelectComponent, NbOptionComponent]
})
class PickerComponent {}

describe('A select in a list row in the iOS look', () => {
    afterEach(() => document.body.classList.remove('nb-theme-ios'))

    it('should be a menu picker as wide as its value at the row\'s end, in a row as tall as one without it', async () => {
        // The look's class on the page, as an app sets it, so the options list in its overlay has the look too.
        document.body.classList.add('nb-theme-ios')
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(PickerComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        const plain = (element.querySelector('#plain') as HTMLElement).getBoundingClientRect()
        const row = element.querySelector('#picker') as HTMLElement
        expect(row.getBoundingClientRect().height).toBeCloseTo(plain.height, 0)

        const select = (row.querySelector('nb-select') as HTMLElement).getBoundingClientRect()
        expect(select.right).toBeCloseTo(row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingInlineEnd), 0)
        expect(select.width).toBeLessThan(120)

        // Its options a menu as wide as iOS's, on the screen.
        ;(row.querySelector('.select-button') as HTMLElement).click()
        fixture.detectChanges()
        await fixture.whenStable()
        const list = (document.querySelector('nb-option-list') as HTMLElement).getBoundingClientRect()
        expect(list.width).toBeCloseTo(250, 0)
        expect(list.right).toBeLessThanOrEqual(window.innerWidth)
        fixture.destroy()
        element.remove()
    })
})
