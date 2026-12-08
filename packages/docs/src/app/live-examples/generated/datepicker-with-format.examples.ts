// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { DATEPICKER_WITH_FORMAT_ROUTES } from '../../../../../playground/src/playground/with-layout/datepicker-with-format/datepicker-with-format.routes'
import { DateTimepickerDynamicInputsShowcaseComponent } from '../../../../../playground/src/playground/with-layout/datepicker-with-format/date-timepicker-dynamic-inputs-showcase.component'
import { DatepickerDynamicInputsShowcaseComponent } from '../../../../../playground/src/playground/with-layout/datepicker-with-format/datepicker-dynamic-inputs-showcase.component'
import { RangepickerDynamicInputsShowcaseComponent } from '../../../../../playground/src/playground/with-layout/datepicker-with-format/rangepicker-dynamic-inputs-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The datepicker-with-format examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-datepicker-with-format-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('datepicker-with-format/date-timepicker-dynamic-inputs-showcase.component') {
          <npg-date-timepicker-dynamic-inputs-showcase />
        }
        @case ('datepicker-with-format/datepicker-dynamic-inputs-showcase.component') {
          <npg-datepicker-dynamic-inputs-showcase />
        }
        @case ('datepicker-with-format/rangepicker-dynamic-inputs-showcase.component') {
          <npg-rangepicker-dynamic-inputs-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        DateTimepickerDynamicInputsShowcaseComponent,
        DatepickerDynamicInputsShowcaseComponent,
        RangepickerDynamicInputsShowcaseComponent
    ]
})
export class NgdDatepickerWithFormatExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = DATEPICKER_WITH_FORMAT_ROUTES[0].providers ?? []
}
