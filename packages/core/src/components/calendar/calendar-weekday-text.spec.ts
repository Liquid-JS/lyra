import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCalendarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default" style="--calendar-weekday-text-font-family: monospace; --calendar-weekday-text-transform: uppercase; --calendar-weekday-text-letter-spacing: 2px">
      <nb-calendar [date]="date" />
    </div>
  `,
    styleUrl: './calendar-corners.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarComponent]
})
class WeekdaysHostComponent {
    readonly date = new Date(2026, 11, 5)
}

describe('A calendar\'s weekday names', () => {
    it('should take their font, case and letter spacing from the theme', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(WeekdaysHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const day = getComputedStyle((fixture.nativeElement as HTMLElement).querySelector('nb-calendar-days-names .day') as HTMLElement)
        expect(day.fontFamily).toBe('monospace')
        expect(day.textTransform).toBe('uppercase')
        expect(day.letterSpacing).toBe('2px')
        fixture.destroy()
    })
})
