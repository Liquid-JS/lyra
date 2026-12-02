import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbCalendarComponent, NbCalendarRangeComponent, NbDateService } from '@liquid-js/lyr-core'

import { combinations, FixedTodayDateService, kit } from './specimen'

/** A cell's state by its classes, the most particular first, as the kit reads it where a calendar holds one. */
const STATES: ReadonlyArray<[string, string]> = [
    ['start', 'range start'],
    ['end', 'range end'],
    ['in-range', 'in range'],
    ['selected', 'selected'],
    ['today', 'today'],
    ['disabled', 'disabled'],
    ['bounding-month', 'other month']
]

/**
 * The day cells of the calendars' specimens, one in each state, in each kind and size: the calendars are those of the
 * calendar's page, and their cells are tagged once they're shown.
 */
@Component({
    template: `
        <div class="specimens">
            @for (calendar of calendars; track $index) {
            @if (calendar.kind === 'range') {
            <nb-calendar-range [attr.data-cells]="kit('calendar-cell', { kind: calendar.kind, size: calendar.size })" [attr.data-marks]="calendar.marks"
                [size]="calendar.size"
                [visibleDate]="visible"
                [range]="range"
                [min]="min"
                [marked]="calendar.marks ? marked : undefined" />
            } @else {
            <nb-calendar [attr.data-cells]="kit('calendar-cell', { kind: calendar.kind, size: calendar.size })" [attr.data-marks]="calendar.marks"
                [size]="calendar.size"
                [visibleDate]="visible"
                [date]="chosen"
                [min]="min"
                [marked]="calendar.marks ? marked : undefined" />
            }
            }
        </div>
    `,
    providers: [{ provide: NbDateService, useClass: FixedTodayDateService }],
    imports: [NbCalendarComponent, NbCalendarRangeComponent]
})
export class CalendarCellSpecimenComponent {
    readonly kit = kit
    readonly visible = new Date(2026, 2, 1)
    readonly chosen = new Date(2026, 2, 12)
    readonly min = new Date(2026, 2, 5)
    readonly range = { start: new Date(2026, 2, 9), end: new Date(2026, 2, 13) }
    // Each without marks and with them, so every state is drawn plain and marked.
    readonly calendars = combinations({ kind: ['single', 'range'] as const, size: ['medium', 'large'] as const }).flatMap((calendar) => [
        { ...calendar, marks: false },
        { ...calendar, marks: true }
    ])
    // Days marked in each state a mark shows on, e.g. an event on the chosen day or in the range.
    readonly marked = (date: Date) => date.getMonth() === 2 && [9, 10, 12, 13, 18, 20, 26].includes(date.getDate())

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => {
            for (const calendar of Array.from(host.querySelectorAll<HTMLElement>('[data-cells]'))) {
                const inputs = JSON.parse(calendar.getAttribute('data-cells') ?? '{}') as Record<string, string>
                const tagged = new Set<string>()
                for (const cell of Array.from(calendar.querySelectorAll('nb-calendar-day-cell, nb-calendar-range-day-cell'))) {
                    const state = STATES.find(([name]) => cell.classList.contains(name))?.[1] ?? 'default'
                    const marked = cell.classList.contains('marked')
                    // A calendar with marks gives the marked cells; the one without, the plain ones.
                    if (marked !== (calendar.getAttribute('data-marks') === 'true')) {
                        continue
                    }
                    if (!tagged.has(`${state} ${marked}`)) {
                        tagged.add(`${state} ${marked}`)
                        cell.setAttribute('data-kit', JSON.stringify({ ...inputs, state, marked }))
                    }
                }
            }
        })
    }
}
