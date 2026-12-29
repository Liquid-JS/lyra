// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { EmptyStateShowcaseComponent } from '../../../../../playground/src/playground/with-layout/empty-state/empty-state-showcase.component'
import { EmptyStateFolderComponent } from '../../../../../playground/src/playground/with-layout/empty-state/empty-state-folder.component'
import { EmptyStateCardComponent } from '../../../../../playground/src/playground/with-layout/empty-state/empty-state-card.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The empty-state examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-empty-state-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('empty-state/empty-state-showcase.component') {
          <nb-empty-state-showcase />
        }
        @case ('empty-state/empty-state-folder.component') {
          <nb-empty-state-folder />
        }
        @case ('empty-state/empty-state-card.component') {
          <nb-empty-state-card />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        EmptyStateShowcaseComponent,
        EmptyStateFolderComponent,
        EmptyStateCardComponent
    ]
})
export class NgdEmptyStateExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
