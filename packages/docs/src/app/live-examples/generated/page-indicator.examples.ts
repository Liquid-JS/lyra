// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { PageIndicatorShowcaseComponent } from '../../../../../playground/src/playground/with-layout/page-indicator/page-indicator-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The page-indicator examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-page-indicator-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('page-indicator/page-indicator-showcase.component') {
          <nb-page-indicator-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        PageIndicatorShowcaseComponent
    ]
})
export class NgdPageIndicatorExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
