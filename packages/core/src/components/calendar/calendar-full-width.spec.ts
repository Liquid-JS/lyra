import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCalendarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr">
      <div class="row" style="display: flex; width: 500px; --calendar-large-width: 100%">
        <nb-calendar class="in-flex" [date]="date" size="large" style="flex: 1" />
      </div>
      <div class="row" style="width: 500px; --calendar-large-width: 100%">
        <nb-calendar class="in-block" [date]="date" size="large" />
      </div>
      <div class="row" style="display: grid; width: 500px; --calendar-large-width: 100%">
        <nb-calendar class="in-grid" [date]="date" size="large" />
      </div>
    </div>
  `,
    styleUrl: './calendar-narrow.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarComponent]
})
class CalendarFullWidthHostComponent {
    readonly date = new Date(2026, 10, 18)
}

describe('A calendar as wide as what holds it', () => {
    let element: HTMLElement

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(CalendarFullWidthHostComponent)
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    const box = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()

    it('should fill a block, a grid cell, or a flex row it grows in, with a percentage width', () => {
        for (const calendar of ['in-flex', 'in-block', 'in-grid']) {
            const card = box(`.${calendar} nb-card`)
            const days = element.querySelectorAll(`.${calendar} nb-calendar-picker-row:first-child nb-calendar-day-cell`)
            expect(card.width, calendar).toBeCloseTo(500, 0)
            expect(days[days.length - 1].getBoundingClientRect().right, calendar).toBeGreaterThan(card.right - 30)
        }
    })
})
