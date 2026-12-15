// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { RouterOutlet, Routes } from '@angular/router'
import { BREADCRUMBS_ROUTES } from '../../../../../playground/src/playground/with-layout/breadcrumbs/breadcrumbs.routes'
import { BreadcrumbsSeparatorComponent } from '../../../../../playground/src/playground/with-layout/breadcrumbs/breadcrumbs-separator.component'
import { BreadcrumbsShowcaseComponent } from '../../../../../playground/src/playground/with-layout/breadcrumbs/breadcrumbs-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { NgdExampleRouterDirective, withComponents } from '../example-router'

/** The breadcrumbs examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-breadcrumbs-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('breadcrumbs/breadcrumbs-showcase.component') {
          <ng-container *ngdExampleRouter="routes; url: '/breadcrumbs/breadcrumbs-showcase.component'"><router-outlet /></ng-container>
        }
        @case ('breadcrumbs/breadcrumbs-separator.component') {
          <nb-breadcrumbs-separator />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        NgdExampleRouterDirective,
        RouterOutlet,
        BreadcrumbsSeparatorComponent
    ]
})
export class NgdBreadcrumbsExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
    /**
     * The examples' routes, at the address they have in the playground, which their routers start at, with the
     * components the page bundles: they show as it hydrates, rather than once they load.
     */
    protected readonly routes: Routes = [{
        path: 'breadcrumbs',
        children: withComponents(BREADCRUMBS_ROUTES, {
            'breadcrumbs-showcase.component': BreadcrumbsShowcaseComponent
        })
    }]
}
