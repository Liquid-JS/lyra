// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CheckboxDisabledComponent } from '../../../../../playground/src/playground/with-layout/checkbox/checkbox-disabled.component'
import { CheckboxShowcaseComponent } from '../../../../../playground/src/playground/with-layout/checkbox/checkbox-showcase.component'
import { CheckboxStatusComponent } from '../../../../../playground/src/playground/with-layout/checkbox/checkbox-status.component'
import { CheckboxTestComponent } from '../../../../../playground/src/playground/with-layout/checkbox/checkbox-test.component'
import { CheckboxIndeterminateComponent } from '../../../../../playground/src/playground/with-layout/checkbox/checkbox-indeterminate.component'
import { CheckboxSizesComponent } from '../../../../../playground/src/playground/with-layout/checkbox/checkbox-sizes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The checkbox examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-checkbox-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('checkbox/checkbox-disabled.component') {
          <nb-checkbox-disabled />
        }
        @case ('checkbox/checkbox-showcase.component') {
          <nb-checkbox-showcase />
        }
        @case ('checkbox/checkbox-status.component') {
          <nb-checkbox-status />
        }
        @case ('checkbox/checkbox-test.component') {
          <nb-app-checkbox-test />
        }
        @case ('checkbox/checkbox-indeterminate.component') {
          <nb-checkbox-indeterminate />
        }
        @case ('checkbox/checkbox-sizes.component') {
          <nb-checkbox-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        CheckboxDisabledComponent,
        CheckboxShowcaseComponent,
        CheckboxStatusComponent,
        CheckboxTestComponent,
        CheckboxIndeterminateComponent,
        CheckboxSizesComponent
    ]
})
export class NgdCheckboxExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
