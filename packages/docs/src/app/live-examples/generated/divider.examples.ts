// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { DividerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/divider/divider-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The divider examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-divider-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('divider/divider-showcase.component') {
          <nb-divider-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        DividerShowcaseComponent
    ]
})
export class NgdDividerExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
