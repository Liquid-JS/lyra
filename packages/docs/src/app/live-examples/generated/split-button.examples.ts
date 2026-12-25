// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SPLIT_BUTTON_ROUTES } from '../../../../../playground/src/playground/with-layout/split-button/split-button.routes'
import { SplitButtonShowcaseComponent } from '../../../../../playground/src/playground/with-layout/split-button/split-button-showcase.component'
import { SplitButtonAppearancesComponent } from '../../../../../playground/src/playground/with-layout/split-button/split-button-appearances.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The split-button examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-split-button-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('split-button/split-button-showcase.component') {
          <nb-split-button-showcase />
        }
        @case ('split-button/split-button-appearances.component') {
          <nb-split-button-appearances />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SplitButtonShowcaseComponent,
        SplitButtonAppearancesComponent
    ]
})
export class NgdSplitButtonExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = SPLIT_BUTTON_ROUTES[0].providers ?? []
}
