import { Component, Type } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { provideRouter } from '@angular/router'

import {
    NB_DATE_ADAPTER,
    NbCalendarRange,
    NbDatepickerAdapter,
    NbDatepickerComponent,
    NbDatepickerDirective,
    NbRangepickerComponent,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
        <nb-layout>
            <nb-layout-column>
                <input class="date" [formControl]="date" [nbDatepicker]="datepicker" />
                <nb-datepicker #datepicker format="yyyy-MM-dd" />
                <input class="range" [formControl]="range" [nbDatepicker]="rangepicker" />
                <nb-rangepicker #rangepicker format="yyyy-MM-dd" />
            </nb-layout-column>
        </nb-layout>
    `,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, ReactiveFormsModule, NbDatepickerDirective, NbDatepickerComponent, NbRangepickerComponent]
})
class OwnAdaptersTestComponent {
    readonly date = new FormControl<Date | null>(null)
    readonly range = new FormControl<NbCalendarRange<Date> | null>(null)
}

/** An app's adapter for the date picker: it writes the day of the month alone. */
class DayAdapter extends NbDatepickerAdapter<Date> {
    picker: Type<unknown> = NbDatepickerComponent
    parse(value: string) {
        return new Date(2026, 0, Number(value.replace('day ', '')))
    }
    format(value?: Date) {
        return value ? `day ${value.getDate()}` : ''
    }
    isValid(value: string) {
        return /^day \d+$/.test(value)
    }
}

describe('datepicker adapters', () => {
    function render(providers: unknown[] = []) {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideRouter([]), ...providers as []]
        })
        const fixture = TestBed.createComponent(OwnAdaptersTestComponent)
        fixture.detectChanges()
        const element: HTMLElement = fixture.nativeElement
        return {
            fixture,
            date: element.querySelector('input.date') as HTMLInputElement,
            range: element.querySelector('input.range') as HTMLInputElement
        }
    }

    it('should read and write each picker\'s values with its own adapter, with none provided', () => {
        const { fixture, date, range } = render()
        fixture.componentInstance.date.setValue(new Date(2026, 0, 5))
        fixture.componentInstance.range.setValue({ start: new Date(2026, 0, 5), end: new Date(2026, 0, 9) })
        fixture.detectChanges()
        expect(date.value).toBe('2026-01-05')
        expect(range.value).toContain('–')

        date.value = '2026-02-03'
        date.dispatchEvent(new Event('input'))
        expect(fixture.componentInstance.date.value?.getMonth()).toBe(1)
        expect(fixture.componentInstance.date.value?.getDate()).toBe(3)
    })

    it('should use an app\'s adapter for its picker, and the other pickers\' own', () => {
        const { fixture, date, range } = render([{ provide: NB_DATE_ADAPTER, multi: true, useValue: new DayAdapter() }])
        fixture.componentInstance.date.setValue(new Date(2026, 0, 5))
        fixture.componentInstance.range.setValue({ start: new Date(2026, 0, 5), end: new Date(2026, 0, 9) })
        fixture.detectChanges()
        expect(date.value).toBe('day 5')
        expect(range.value).toContain('–')

        date.value = 'day 7'
        date.dispatchEvent(new Event('input'))
        expect(fixture.componentInstance.date.value?.getDate()).toBe(7)
    })
})
