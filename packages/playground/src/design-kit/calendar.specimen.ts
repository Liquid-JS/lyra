import { Component } from '@angular/core'
import { NbCalendarComponent, NbCalendarRangeComponent, NbDateService } from '@liquid-js/lyr-core'

import { combinations, FixedTodayDateService, kit } from './specimen'

/**
 * Calendars in March 2026 (today the 18th, the 12th chosen, before the 5th disabled), in each view and size, and their
 * days in May 2026 and February 2026 too, which take six weeks and four, as some months do.
 */
@Component({
    template: `
        <div class="specimens">
            @for (calendar of calendars; track $index) {
            @if (calendar.kind === 'range') {
            <nb-calendar-range [attr.data-kit]="kit('calendar', calendar)"
                [size]="calendar.size"
                [startView]="calendar.view"
                [visibleDate]="months[calendar.rows].visible"
                [range]="months[calendar.rows].range"
                [min]="months[calendar.rows].min" />
            } @else {
            <nb-calendar [attr.data-kit]="kit('calendar', calendar)"
                [size]="calendar.size"
                [startView]="calendar.view"
                [visibleDate]="months[calendar.rows].visible"
                [date]="months[calendar.rows].chosen"
                [min]="months[calendar.rows].min" />
            }
            }
        </div>
    `,
    providers: [{ provide: NbDateService, useClass: FixedTodayDateService }],
    imports: [NbCalendarComponent, NbCalendarRangeComponent]
})
export class CalendarSpecimenComponent {
    readonly kit = kit
    // March 2026 takes five weeks; May 2026 starts on a Friday, so its days take six, and February 2026 on a Sunday, the
    // first day of the week, so its 28 days take four.
    readonly months = {
        4: { visible: new Date(2026, 1, 1), chosen: new Date(2026, 1, 12), min: new Date(2026, 1, 5), range: { start: new Date(2026, 1, 9), end: new Date(2026, 1, 13) } },
        5: { visible: new Date(2026, 2, 1), chosen: new Date(2026, 2, 12), min: new Date(2026, 2, 5), range: { start: new Date(2026, 2, 9), end: new Date(2026, 2, 13) } },
        6: { visible: new Date(2026, 4, 1), chosen: new Date(2026, 4, 12), min: new Date(2026, 4, 5), range: { start: new Date(2026, 4, 11), end: new Date(2026, 4, 15) } }
    }

    readonly calendars = [
        ...combinations({ kind: ['single'] as const, size: ['medium', 'large'] as const, view: ['date', 'month', 'year'] as const, rows: [5] as const }),
        ...combinations({ kind: ['range'] as const, size: ['medium', 'large'] as const, view: ['date'] as const, rows: [5] as const }),
        ...combinations({ kind: ['single', 'range'] as const, size: ['medium', 'large'] as const, view: ['date'] as const, rows: [4, 6] as const })
    ]
}
