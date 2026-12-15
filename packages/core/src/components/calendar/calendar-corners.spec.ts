import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCalendarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-calendar class="plain" [date]="date" />
      <nb-calendar class="rounded" [date]="date" style="--calendar-border-radius: 24px; --calendar-cell-border-radius: 6px" />
    </div>
  `,
    styleUrl: './calendar-corners.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarComponent]
})
class CalendarCornersHostComponent {
    readonly date = new Date(2026, 10, 18)
}

describe('A calendar\'s corners', () => {
    it('should round the calendar with calendar-border-radius, and its days with calendar-cell-border-radius', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(CalendarCornersHostComponent)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const radius = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).borderTopLeftRadius
        const card = (calendar: string) => radius(`.${calendar} nb-card`)
        const day = (calendar: string) => radius(`.${calendar} nb-calendar-day-cell.selected .cell-content`)
        // By default the calendar has a card's corners and its days the theme's, as before.
        expect(card('plain')).toBe('4px')
        expect(day('plain')).toBe('4px')
        expect(card('rounded')).toBe('24px')
        expect(day('rounded')).toBe('6px')
    })
})
