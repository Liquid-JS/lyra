// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { AlertAccentsComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-accents.component'
import { AlertColorsComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-colors.component'
import { AlertOutlineComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-outline.component'
import { AlertShowcaseComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-showcase.component'
import { AlertSizesComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-sizes.component'
import { AlertTestComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-test.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The alert examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-alert-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('alert/alert-accents.component') {
          <nb-alert-accents />
        }
        @case ('alert/alert-colors.component') {
          <nb-alert-colors />
        }
        @case ('alert/alert-outline.component') {
          <nb-alert-outline />
        }
        @case ('alert/alert-showcase.component') {
          <nb-alert-showcase />
        }
        @case ('alert/alert-sizes.component') {
          <nb-alert-sizes />
        }
        @case ('alert/alert-test.component') {
          <nb-alert-test />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        AlertAccentsComponent,
        AlertColorsComponent,
        AlertOutlineComponent,
        AlertShowcaseComponent,
        AlertSizesComponent,
        AlertTestComponent
    ]
})
export class NgdAlertExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
