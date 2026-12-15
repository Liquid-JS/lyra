// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { InfiniteListLoadingComponent } from '../../../../../playground/src/playground/with-layout/infinite-list/infinite-list-loading.component'
import { InfiniteListPlaceholdersComponent } from '../../../../../playground/src/playground/with-layout/infinite-list/infinite-list-placeholders.component'
import { InfiniteListScrollModesComponent } from '../../../../../playground/src/playground/with-layout/infinite-list/infinite-list-scroll-modes.component'
import { InfiniteListShowcaseComponent } from '../../../../../playground/src/playground/with-layout/infinite-list/infinite-list-showcase.component'
import { InfiniteNewsListComponent } from '../../../../../playground/src/playground/with-layout/infinite-list/infinite-news-list.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { NgdExampleScrollDirective } from '../example-scroll.directive'

/** The infinite-list examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-infinite-list-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('infinite-list/infinite-list-loading.component') {
          <nb-infinite-list-loading />
        }
        @case ('infinite-list/infinite-list-placeholders.component') {
          <div ngdExampleScroll><nb-infinite-list-placeholders /></div>
        }
        @case ('infinite-list/infinite-list-scroll-modes.component') {
          <div ngdExampleScroll><nb-infinite-list-scroll-modes /></div>
        }
        @case ('infinite-list/infinite-list-showcase.component') {
          <div ngdExampleScroll><nb-infinite-list-showcase /></div>
        }
        @case ('infinite-list/infinite-news-list.component') {
          <div ngdExampleScroll><nb-infinite-news-list /></div>
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        NgdExampleScrollDirective,
        InfiniteListLoadingComponent,
        InfiniteListPlaceholdersComponent,
        InfiniteListScrollModesComponent,
        InfiniteListShowcaseComponent,
        InfiniteNewsListComponent
    ]
})
export class NgdInfiniteListExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
