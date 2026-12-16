import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCalendarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr">
      <div class="row" style="display: flex; width: 280px">
        <nb-calendar class="plain" [date]="date" />
      </div>
      <div class="row" style="display: flex; width: 280px">
        <nb-calendar class="week-number" [date]="date" showWeekNumber />
      </div>
      <div class="row" style="display: flex; width: 300px">
        <nb-calendar class="large" [date]="date" size="large" />
      </div>
      <div class="row" style="display: flex; width: 220px">
        <nb-calendar class="tiny" [date]="date" />
      </div>
      <div class="row" style="display: flex; width: 600px">
        <nb-calendar class="wide" [date]="date" />
      </div>
    </div>
  `,
    styleUrl: './calendar-narrow.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarComponent]
})
class CalendarInRowHostComponent {
    readonly date = new Date(2026, 10, 18)
}

describe('A calendar in a row narrower than it', () => {
    let element: HTMLElement

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(CalendarInRowHostComponent)
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    const box = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()

    it('should narrow to fit the row, as it does in a narrow block', () => {
        expect(box('.plain').width).toBeLessThanOrEqual(280)
        expect(box('.plain nb-card').width).toBeLessThanOrEqual(280)
    })

    it('should keep its arrows over the last two days of a week as its days narrow', () => {
        for (const calendar of ['plain', 'week-number', 'large', 'wide']) {
            const arrows = element.querySelectorAll(`.${calendar} nb-calendar-pageable-navigation [nbButton]`)
            const next = arrows[arrows.length - 1].getBoundingClientRect()
            const days = element.querySelectorAll(`.${calendar} nb-calendar-picker-row:first-child nb-calendar-day-cell`)
            const last = days[days.length - 1].getBoundingClientRect()
            expect(next.width, calendar).toBeCloseTo(last.width, 0)
            expect(next.right, calendar).toBeCloseTo(last.right, 0)
        }
    })

    it('should shorten its month, and not its year, where its title has no room', () => {
        const text = element.querySelector('.tiny .calendar-view-mode-text') as HTMLElement
        const month = text.firstElementChild as HTMLElement
        const year = box('.tiny .calendar-view-mode-year')
        expect(month.scrollWidth).toBeGreaterThan(month.clientWidth)
        expect(year.width).toBeGreaterThan(0)
        expect(year.right).toBeLessThanOrEqual(text.getBoundingClientRect().right + 0.5)
        expect(text.textContent).toBe('November 2026')
    })
})
