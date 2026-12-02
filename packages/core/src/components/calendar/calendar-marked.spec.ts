import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCalendarModule, NbCalendarRangeModule, NbThemeModule } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-calendar class="single" [date]="date" [marked]="hasEvent" markedLabel="Team event" />
      <nb-calendar-range class="range" [range]="{ start: date }" [marked]="hasEvent" />
    </div>
  `,
    styleUrl: './calendar-corners.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarModule, NbCalendarRangeModule]
})
class MarkedHostComponent {
    readonly date = new Date(2026, 10, 18)
    readonly hasEvent = (date: Date) => date.getMonth() === 10 && [3, 18].includes(date.getDate())
}

describe('A calendar\'s marked days', () => {
    it('should show a dot on the days marked, named for screen readers with what it means', async () => {
        const fixture = TestBed.configureTestingModule({ imports: [NbThemeModule.forRoot(), NbCalendarRangeModule] }).createComponent(MarkedHostComponent)
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const days = (calendar: string) => [...element.querySelectorAll<HTMLElement>(`.${calendar} .day-cell:not(.bounding-month)`)]
        const marked = (calendar: string) => days(calendar).filter((cell) => cell.classList.contains('marked')).map((cell) => cell.textContent?.trim())
        expect(marked('single')).toEqual(['3', '18'])
        expect(marked('range')).toEqual(['3', '18'])

        const dot = (cell: HTMLElement) => getComputedStyle(cell.querySelector('.cell-content') as HTMLElement, '::after')
        const third = days('single')[2]
        const selected = days('single')[17]
        expect(dot(third).width).toBe('4px')
        expect(dot(third).backgroundColor).not.toBe(dot(selected).backgroundColor)
        expect(dot(days('single')[3]).content).toBe('none')

        expect(third.getAttribute('aria-label')).toMatch(/3.*, Team event$/)
        expect(days('single')[3].getAttribute('aria-label')).not.toContain('Team event')
        // Without a label, a marked day's name is its date's.
        expect(days('range')[2].getAttribute('aria-label')).not.toContain(',  ')
    })
})
