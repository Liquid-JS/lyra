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
import { MenuShortcutsComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-shortcuts.component'
import { MenuServiceComponent } from '../../../../../playground/src/playground/with-layout/menu/menu-service.component'
import { MenuServiceItem2Component, MenuServiceItem3Component, MenuServiceItem31Component, MenuServiceItem32Component, MenuServiceItem33Component, MenuServiceItem331Component, MenuServiceItem332Component, MenuServiceItem1Component } from '../../../../../playground/src/playground/with-layout/menu/menu-service-children'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { NgdExampleRouterDirective, withComponents } from '../example-router'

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
        @case ('menu/menu-shortcuts.component') {
          <nb-menu-shortcuts />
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
        MenuBadgeComponent,
        MenuShortcutsComponent
    ]
})
export class NgdMenuExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = MENU_ROUTES[0].providers ?? []
    /**
     * The examples' routes, at the address they have in the playground, which their routers start at, with the
     * components the page bundles: they show as it hydrates, rather than once they load.
     */
    protected readonly routes: Routes = [{
        path: 'menu',
        children: withComponents(MENU_ROUTES, {
            '/menu-service.component': MenuServiceComponent,
            '/menu-service.component/2': MenuServiceItem2Component,
            '/menu-service.component/3': MenuServiceItem3Component,
            '/menu-service.component/3/1': MenuServiceItem31Component,
            '/menu-service.component/3/2': MenuServiceItem32Component,
            '/menu-service.component/3/3': MenuServiceItem33Component,
            '/menu-service.component/3/3/1': MenuServiceItem331Component,
            '/menu-service.component/3/3/2': MenuServiceItem332Component,
            '/menu-service.component/': MenuServiceItem1Component
        })
    }]
}
