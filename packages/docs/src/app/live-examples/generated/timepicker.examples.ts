// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TIMEPICKER_ROUTES } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker.routes'
import { TimepickerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-showcase.component'
import { TimepickerTwelveHoursFormatComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-twelve-hours-format.component'
import { TimepickerSingleColumnComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-single-column.component'
import { TimepickerWithSecondsComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-with-seconds.component'
import { TimepickerDynamicInputsShowcaseComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-dynamic-inputs-showcase.component'
import { TimepickerFormControlComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-form-control.component'
import { TimepickerNgModelComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-ng-model.component'
import { TimepickerValidationComponent } from '../../../../../playground/src/playground/with-layout/timepicker/timepicker-validation.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The timepicker examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-timepicker-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('timepicker/timepicker-showcase.component') {
          <nb-timepicker-showcase />
        }
        @case ('timepicker/timepicker-twelve-hours-format.component') {
          <nb-timepicker-twelve-hours-format />
        }
        @case ('timepicker/timepicker-single-column.component') {
          <nb-timepicker-single-column />
        }
        @case ('timepicker/timepicker-with-seconds.component') {
          <nb-timepicker-with-seconds />
        }
        @case ('timepicker/timepicker-dynamic-inputs-showcase.component') {
          <npg-timepicker-dynamic-inputs-showcase />
        }
        @case ('timepicker/timepicker-form-control.component') {
          <nb-timepicker-form-control />
        }
        @case ('timepicker/timepicker-ng-model.component') {
          <nb-timepicker-ng-model />
        }
        @case ('timepicker/timepicker-validation.component') {
          <nb-timepicker-validation />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TimepickerShowcaseComponent,
        TimepickerTwelveHoursFormatComponent,
        TimepickerSingleColumnComponent,
        TimepickerWithSecondsComponent,
        TimepickerDynamicInputsShowcaseComponent,
        TimepickerFormControlComponent,
        TimepickerNgModelComponent,
        TimepickerValidationComponent
    ]
})
export class NgdTimepickerExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = TIMEPICKER_ROUTES[0].providers ?? []
}
