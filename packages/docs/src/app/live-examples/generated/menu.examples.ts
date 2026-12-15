// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { RouterOutlet, Routes } from '@angular/router'
import { MENU_ROUTES } from '../../../../../playground/src/playground/with-layout/menu/menu.routes'
import { MenuHorizontalComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-horizontal.component'
import { MenuChildrenComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-children.component'
import { MenuShowcaseComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-showcase.component'
import { MenuAutoCollapseComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-autocollapse.component'
import { MenuLinkParamsComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-link-params.component'
import { MenuBadgeComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-badge.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { NgdExampleRouterDirective } from '../example-router'

/** The menu examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-menu-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('menu/menu-horizontal.component') {
          <nb-menu-horizontal />
        }
        @case ('menu/menu-children.component') {
          <nb-menu-children />
        }
        @case ('menu/menu-showcase.component') {
          <nb-menu-showcase />
        }
        @case ('menu/menu-autocollapse.component') {
          <npg-menu-autocollapse />
        }
        @case ('menu/menu-link-params.component') {
          <nb-menu-link-params />
        }
        @case ('menu/menu-badge.component') {
          <nb-menu-badge />
        }
        @case ('menu/menu-service.component') {
          <ng-container *ngdExampleRouter="routes; url: '/menu/menu-service.component'"><router-outlet /></ng-container>
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        NgdExampleRouterDirective,
        RouterOutlet,
        MenuHorizontalComponent,
        MenuChildrenComponent,
        MenuShowcaseComponent,
        MenuAutoCollapseComponent,
        MenuLinkParamsComponent,
        MenuBadgeComponent
    ]
})
export class NgdMenuExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = MENU_ROUTES[0].providers ?? []
    /** The examples' routes, at the address they have in the playground, which their routers start at. */
    protected readonly routes: Routes = [{ path: 'menu', children: MENU_ROUTES }]
}
