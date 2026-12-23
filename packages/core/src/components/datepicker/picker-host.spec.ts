import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbDatepickerComponent,
    NbDatepickerDirective,
    NbDateTimePickerComponent,
    NbRangepickerComponent,
    NbTimePickerComponent,
    NbTimePickerDirective,
    provideNbDatepicker,
    provideNbTheme,
    provideNbTimepicker
} from '@liquid-js/lyr-core'

// Each picker's element after its input, in rows that space their items, as a form's may.
@Component({
    template: `
    <div class="row date"><input [nbDatepicker]="date" /><nb-datepicker #date /><span>After</span></div>
    <div class="row range"><input [nbDatepicker]="range" /><nb-rangepicker #range /><span>After</span></div>
    <div class="row date-time"><input [nbDatepicker]="dateTime" /><nb-date-timepicker #dateTime /><span>After</span></div>
    <div class="row time"><input [nbTimepicker]="time" /><nb-timepicker #time /><span>After</span></div>
  `,
    styles: '.row { display: flex; gap: 12px; }',
    imports: [
        NbDatepickerDirective,
        NbDatepickerComponent,
        NbRangepickerComponent,
        NbDateTimePickerComponent,
        NbTimePickerDirective,
        NbTimePickerComponent
    ]
})
class PickersComponent {}

describe('A picker\'s element', () => {
    it('should take no room in the page, its calendar or time list being an overlay', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDatepicker(), provideNbTimepicker()] })
        const fixture = TestBed.createComponent(PickersComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const row of ['date', 'range', 'date-time', 'time']) {
            const input = (element.querySelector(`.${row} input`) as HTMLElement).getBoundingClientRect()
            const after = (element.querySelector(`.${row} span`) as HTMLElement).getBoundingClientRect()
            expect(after.left - input.right, row).toBeCloseTo(12, 0)
        }
        fixture.destroy()
    })
})
