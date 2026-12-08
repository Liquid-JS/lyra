// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { BreadcrumbsSeparatorComponent } from '../../../../../playground/src/playground/with-layout/breadcrumbs/breadcrumbs-separator.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The breadcrumbs examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-breadcrumbs-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('breadcrumbs/breadcrumbs-separator.component') {
          <nb-breadcrumbs-separator />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        BreadcrumbsSeparatorComponent
    ]
})
export class NgdBreadcrumbsExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
