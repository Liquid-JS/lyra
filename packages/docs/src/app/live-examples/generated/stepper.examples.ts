// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { StepperShowcaseComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-showcase.component'
import { StepperTestComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-test.component'
import { StepperValidationComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-validation.component'
import { StepperVerticalComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-vertical.component'
import { StepperDisabledStepNavComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-disabled-step-nav.component'
import { StepperLinearComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-linear.component'
import { StepperStepChangeEventComponent } from '../../../../../playground/src/playground/with-layout/stepper/stepper-step-change-event.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The stepper examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-stepper-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('stepper/stepper-showcase.component') {
          <nb-stepper-showcase />
        }
        @case ('stepper/stepper-test.component') {
          <nb-stepper-test />
        }
        @case ('stepper/stepper-validation.component') {
          <nb-stepper-validation />
        }
        @case ('stepper/stepper-vertical.component') {
          <nb-stepper-vertical />
        }
        @case ('stepper/stepper-disabled-step-nav.component') {
          <nb-stepper-disabled-step-nav />
        }
        @case ('stepper/stepper-linear.component') {
          <nb-stepper-linear />
        }
        @case ('stepper/stepper-step-change-event.component') {
          <nb-stepper-step-change-event />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        StepperShowcaseComponent,
        StepperTestComponent,
        StepperValidationComponent,
        StepperVerticalComponent,
        StepperDisabledStepNavComponent,
        StepperLinearComponent,
        StepperStepChangeEventComponent
    ]
})
export class NgdStepperExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
