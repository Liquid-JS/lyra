// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TableShowcaseComponent } from '../../../../../playground/src/playground/with-layout/table/table-showcase.component'
import { TableInfiniteComponent } from '../../../../../playground/src/playground/with-layout/table/table-infinite.component'
import { TableServerComponent } from '../../../../../playground/src/playground/with-layout/table/table-server.component'
import { TableSelectionComponent } from '../../../../../playground/src/playground/with-layout/table/table-selection.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The table examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-table-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('table/table-showcase.component') {
          <nb-table-showcase />
        }
        @case ('table/table-infinite.component') {
          <nb-table-infinite />
        }
        @case ('table/table-server.component') {
          <nb-table-server />
        }
        @case ('table/table-selection.component') {
          <nb-table-selection />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TableShowcaseComponent,
        TableInfiniteComponent,
        TableServerComponent,
        TableSelectionComponent
    ]
})
export class NgdTableExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
