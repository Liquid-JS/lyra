import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { RouterModule } from '@angular/router'
import { page } from 'vitest/browser'

import { NbCalendarWithTimeComponent, provideNbDatepicker, provideNbTheme, provideNbTimepicker } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default calendar-with-time-host" dir="ltr" style="display: flex">
      <nb-calendar-with-time [date]="date" />
    </div>
  `,
    styleUrl: './calendar-with-time-phone.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCalendarWithTimeComponent]
})
class CalendarWithTimeHostComponent {
    readonly date = new Date(2026, 10, 18, 9, 15)
}

describe('A date-time picker', () => {
    afterEach(async () => {
        await page.viewport(1280, 800)
    })

    const render = async () => {
        const fixture = TestBed.configureTestingModule({
            imports: [RouterModule.forRoot([])],
            providers: [provideNbTheme(), provideNbDatepicker(), provideNbTimepicker()]
        }).createComponent(CalendarWithTimeHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const box = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()
        return { box }
    }

    it('should show the time under the days on a phone, as wide as the calendar and a few hours high', async () => {
        await page.viewport(390, 844)
        const { box } = await render()
        const picker = box('nb-calendar-with-time')
        const calendar = box('nb-base-calendar')
        const time = box('.timepicker-section')
        expect(picker.width).toBeLessThanOrEqual(390)
        expect(time.top).toBeGreaterThanOrEqual(calendar.bottom - 0.5)
        expect(time.width).toBeCloseTo(calendar.width, 0)
        // The columns' header and four hours, right under the days without a title.
        const columns = box('.timepicker-section nb-card.nb-timepicker-container')
        expect(columns.height).toBeCloseTo(5 * 44, 0)
        expect(columns.top).toBeCloseTo(calendar.bottom, 0)
    })

    it('should show the time beside the days on a wider screen', async () => {
        const { box } = await render()
        const calendar = box('nb-base-calendar')
        const time = box('.timepicker-section')
        expect(time.left).toBeGreaterThanOrEqual(calendar.right - 0.5)
        expect(time.height).toBeCloseTo(calendar.height, 0)
    })
})
