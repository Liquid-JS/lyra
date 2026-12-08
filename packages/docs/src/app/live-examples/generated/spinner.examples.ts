// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SpinnerButtonComponent } from '../../../../../playground/src/playground/with-layout/spinner/spinner-button.component'
import { SpinnerCardComponent } from '../../../../../playground/src/playground/with-layout/spinner/spinner-card.component'
import { SpinnerColorsComponent } from '../../../../../playground/src/playground/with-layout/spinner/spinner-colors.component'
import { SpinnerSizesComponent } from '../../../../../playground/src/playground/with-layout/spinner/spinner-sizes.component'
import { SpinnerTabsComponent } from '../../../../../playground/src/playground/with-layout/spinner/spinner-tabs.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The spinner examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-spinner-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('spinner/spinner-button.component') {
          <nb-app-spinner-button />
        }
        @case ('spinner/spinner-card.component') {
          <nb-app-spinner-card />
        }
        @case ('spinner/spinner-colors.component') {
          <nb-spinner-colors />
        }
        @case ('spinner/spinner-sizes.component') {
          <nb-spinner-sizes />
        }
        @case ('spinner/spinner-tabs.component') {
          <nb-app-spinner-tabs />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SpinnerButtonComponent,
        SpinnerCardComponent,
        SpinnerColorsComponent,
        SpinnerSizesComponent,
        SpinnerTabsComponent
    ]
})
export class NgdSpinnerExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
