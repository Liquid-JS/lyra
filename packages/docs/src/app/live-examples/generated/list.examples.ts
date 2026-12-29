// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SimpleListShowcaseComponent } from '../../../../../playground/src/playground/with-layout/list/simple-list-showcase.component'
import { UsersListShowcaseComponent } from '../../../../../playground/src/playground/with-layout/list/users-list-showcase.component'
import { ListItemLayoutComponent } from '../../../../../playground/src/playground/with-layout/list/list-item-layout.component'
import { ListSelectedComponent } from '../../../../../playground/src/playground/with-layout/list/list-selected.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The list examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-list-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('list/simple-list-showcase.component') {
          <nb-simple-list-showcase />
        }
        @case ('list/users-list-showcase.component') {
          <nb-users-list-showcase />
        }
        @case ('list/list-item-layout.component') {
          <nb-list-item-layout />
        }
        @case ('list/list-selected.component') {
          <nb-list-selected />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SimpleListShowcaseComponent,
        UsersListShowcaseComponent,
        ListItemLayoutComponent,
        ListSelectedComponent
    ]
})
export class NgdListExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
