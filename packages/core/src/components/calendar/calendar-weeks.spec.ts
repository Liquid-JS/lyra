import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCalendarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-calendar [date]="date" [visibleDate]="date" [weeks]="2" [firstDayOfWeek]="1" />
    </div>
  `,
    styleUrl: './calendar-corners.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarComponent]
})
class WeeksHostComponent {
    readonly date = new Date(2026, 10, 25)
}

describe('A calendar of weeks', () => {
    it('should show the weeks from the visible date\'s, across months, and move by them', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(WeeksHostComponent)
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const days = () => [...element.querySelectorAll<HTMLElement>('.day-cell')]
        // Monday 23 November to Sunday 6 December.
        expect(days().map((cell) => cell.textContent?.trim())).toEqual(['23', '24', '25', '26', '27', '28', '29', '30', '1', '2', '3', '4', '5', '6'])
        expect(days().some((cell) => cell.classList.contains('bounding-month'))).toBe(false)
        expect(days()[2].classList).toContain('selected')

        ;(element.querySelector('nb-calendar-pageable-navigation button:last-child') as HTMLElement).click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(days()[0].textContent?.trim()).toBe('7')
        expect(days()).toHaveLength(14)
    })
})
