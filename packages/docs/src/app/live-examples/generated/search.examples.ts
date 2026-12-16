// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SEARCH_ROUTES } from '../../../../../playground/src/playground/without-layout/search/search.routes'
import { SearchEventComponent } from '../../../../../playground/src/playground/without-layout/search/search-event.component'
import { SearchShowcaseComponent } from '../../../../../playground/src/playground/without-layout/search/search-showcase.component'
import { SearchWithInputEventComponent } from '../../../../../playground/src/playground/without-layout/search/search-with-input-event.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { provideExampleLayout } from '../example-layout'

/** The search examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-search-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('search/search-event.component') {
          <nb-search-event />
        }
        @case ('search/search-showcase.component') {
          <nb-search-showcase />
        }
        @case ('search/search-with-input-event.component') {
          <nb-search-with-input-event />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SearchEventComponent,
        SearchShowcaseComponent,
        SearchWithInputEventComponent
    ]
})
export class NgdSearchExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = [...provideExampleLayout(), ...(SEARCH_ROUTES[0].providers ?? [])]
}
