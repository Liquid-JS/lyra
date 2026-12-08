// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TocShowcaseComponent } from '../../../../../playground/src/playground/with-layout/toc/toc-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The toc examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-toc-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('toc/toc-showcase.component') {
          <nb-toc-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TocShowcaseComponent
    ]
})
export class NgdTocExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
