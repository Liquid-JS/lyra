// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ToggleDisabledComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-disabled.component'
import { ToggleShowcaseComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-showcase.component'
import { ToggleStatusComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-status.component'
import { ToggleTestComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-test.component'
import { ToggleLabelPositionComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-label-position.component'
import { ToggleFormComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-form.component'
import { ToggleSizesComponent } from '../../../../../playground/src/playground/with-layout/toggle/toggle-sizes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The toggle examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-toggle-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('toggle/toggle-disabled.component') {
          <nb-toggle-disabled />
        }
        @case ('toggle/toggle-showcase.component') {
          <nb-toggle-showcase />
        }
        @case ('toggle/toggle-status.component') {
          <nb-toggle-status />
        }
        @case ('toggle/toggle-test.component') {
          <nb-app-toggle-test />
        }
        @case ('toggle/toggle-label-position.component') {
          <nb-toggle-label-position />
        }
        @case ('toggle/toggle-form.component') {
          <nb-toggle-form />
        }
        @case ('toggle/toggle-sizes.component') {
          <nb-toggle-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ToggleDisabledComponent,
        ToggleShowcaseComponent,
        ToggleStatusComponent,
        ToggleTestComponent,
        ToggleLabelPositionComponent,
        ToggleFormComponent,
        ToggleSizesComponent
    ]
})
export class NgdToggleExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
