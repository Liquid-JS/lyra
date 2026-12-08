// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { BadgeShowcaseComponent } from '../../../../../playground/src/playground/with-layout/badge/badge-showcase.component'
import { BadgeInlineComponent } from '../../../../../playground/src/playground/with-layout/badge/badge-inline.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The badge examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-badge-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('badge/badge-showcase.component') {
          <nb-badge-showcase />
        }
        @case ('badge/badge-inline.component') {
          <nb-badge-inline />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        BadgeShowcaseComponent,
        BadgeInlineComponent
    ]
})
export class NgdBadgeExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
