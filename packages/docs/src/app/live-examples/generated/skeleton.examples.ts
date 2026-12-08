// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SkeletonShowcaseComponent } from '../../../../../playground/src/playground/with-layout/skeleton/skeleton-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The skeleton examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-skeleton-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('skeleton/skeleton-showcase.component') {
          <nb-skeleton-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SkeletonShowcaseComponent
    ]
})
export class NgdSkeletonExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
