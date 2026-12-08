// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { RadioDisabledComponent } from '../../../../../playground/src/playground/with-layout/radio/radio-disabled.component'
import { RadioShowcaseComponent } from '../../../../../playground/src/playground/with-layout/radio/radio-showcase.component'
import { RadioStatusesComponent } from '../../../../../playground/src/playground/with-layout/radio/radio-statuses.component'
import { RadioDisabledGroupComponent } from '../../../../../playground/src/playground/with-layout/radio/radio-disabled-group.component'
import { RadioFormComponent } from '../../../../../playground/src/playground/with-layout/radio/radio-form.component'
import { RadioSizesComponent } from '../../../../../playground/src/playground/with-layout/radio/radio-sizes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The radio examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-radio-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('radio/radio-disabled.component') {
          <nb-radio-disabled />
        }
        @case ('radio/radio-showcase.component') {
          <nb-radio-showcase />
        }
        @case ('radio/radio-statuses.component') {
          <nb-radio-statuses />
        }
        @case ('radio/radio-disabled-group.component') {
          <nb-radio-disabled-group />
        }
        @case ('radio/radio-form.component') {
          <nb-radio-form />
        }
        @case ('radio/radio-sizes.component') {
          <nb-radio-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        RadioDisabledComponent,
        RadioShowcaseComponent,
        RadioStatusesComponent,
        RadioDisabledGroupComponent,
        RadioFormComponent,
        RadioSizesComponent
    ]
})
export class NgdRadioExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
