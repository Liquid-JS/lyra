// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { PaginationShowcaseComponent } from '../../../../../playground/src/playground/with-layout/pagination/pagination-showcase.component'
import { PaginationTreeGridComponent } from '../../../../../playground/src/playground/with-layout/pagination/pagination-tree-grid.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The pagination examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-pagination-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('pagination/pagination-showcase.component') {
          <nb-pagination-showcase />
        }
        @case ('pagination/pagination-tree-grid.component') {
          <nb-pagination-tree-grid />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        PaginationShowcaseComponent,
        PaginationTreeGridComponent
    ]
})
export class NgdPaginationExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
