// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { DATEPICKER_ROUTES } from '../../../../../playground/src/playground/with-layout/datepicker/datepicker.routes'
import { DatepickerFormsComponent } from '../../../../../playground/src/playground/with-layout/datepicker/datepicker-forms.component'
import { DatepickerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/datepicker/datepicker-showcase.component'
import { DateTimepickerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/datepicker/date-timepicker-showcase.component'
import { DateTimepickerSingleColumnComponent } from '../../../../../playground/src/playground/with-layout/datepicker/date-timepicker-single-column.component'
import { DatepickerValidationComponent } from '../../../../../playground/src/playground/with-layout/datepicker/datepicker-validation.component'
import { RangepickerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/datepicker/rangepicker-showcase.component'
import { DatepickerFilterComponent } from '../../../../../playground/src/playground/with-layout/datepicker/datepicker-filter.component'
import { DatepickerPickerModeComponent } from '../../../../../playground/src/playground/with-layout/datepicker/datepicker-picker-mode.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The datepicker examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-datepicker-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('datepicker/datepicker-forms.component') {
          <nb-datepicker-forms />
        }
        @case ('datepicker/datepicker-showcase.component') {
          <nb-datepicker-showcase />
        }
        @case ('datepicker/date-timepicker-showcase.component') {
          <nb-date-timepicker-showcase />
        }
        @case ('datepicker/date-timepicker-single-column.component') {
          <nb-date-timepicker-single-column />
        }
        @case ('datepicker/datepicker-validation.component') {
          <nb-datepicker-validation />
        }
        @case ('datepicker/rangepicker-showcase.component') {
          <nb-rangepicker-showcase />
        }
        @case ('datepicker/datepicker-filter.component') {
          <nb-datepicker-filter />
        }
        @case ('datepicker/datepicker-picker-mode.component') {
          <nb-datepicker-picker-mode />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        DatepickerFormsComponent,
        DatepickerShowcaseComponent,
        DateTimepickerShowcaseComponent,
        DateTimepickerSingleColumnComponent,
        DatepickerValidationComponent,
        RangepickerShowcaseComponent,
        DatepickerFilterComponent,
        DatepickerPickerModeComponent
    ]
})
export class NgdDatepickerExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = DATEPICKER_ROUTES[0].providers ?? []
}
