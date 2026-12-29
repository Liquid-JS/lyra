// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { AlertAccentsComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-accents.component'
import { AlertColorsComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-colors.component'
import { AlertOutlineComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-outline.component'
import { AlertPartsComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-parts.component'
import { AlertShowcaseComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-showcase.component'
import { AlertSizesComponent } from '../../../../../playground/src/playground/with-layout/alert/alert-sizes.component'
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
        @case ('alert/alert-parts.component') {
          <nb-alert-parts />
        }
        @case ('alert/alert-showcase.component') {
          <nb-alert-showcase />
        }
        @case ('alert/alert-sizes.component') {
          <nb-alert-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        AlertAccentsComponent,
        AlertColorsComponent,
        AlertOutlineComponent,
        AlertPartsComponent,
        AlertShowcaseComponent,
        AlertSizesComponent
    ]
})
export class NgdAlertExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
