// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { RouterOutlet, Routes } from '@angular/router'
import { LAYOUT_ROUTES } from '../../../../../playground/src/playground/without-layout/layout/layout.routes'
import { LayoutColumnLeftComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-column-left.component'
import { LayoutFixedHeaderComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-fixed-header.component'
import { LayoutShowcaseComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-showcase.component'
import { LayoutPageHeaderComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-page-header.component'
import { LayoutSidebarSubheaderComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-sidebar-subheader.component'
import { LayoutSubheaderComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-subheader.component'
import { LayoutWFooterComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-w-footer.component'
import { LayoutPageHeaderCenterComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-page-header-center.component'
import { LayoutTabBarAccessoryComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-tab-bar-accessory.component'
import { LayoutAdaptiveComponent } from '../../../../../playground/src/playground/without-layout/layout/layout-adaptive.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { provideExampleLayout } from '../example-layout'
import { NgdExampleRouterDirective, withComponents } from '../example-router'

/** The layout examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-layout-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('layout/layout-adaptive.component') {
          <ng-container *ngdExampleRouter="routes; url: '/layout/layout-adaptive.component'"><router-outlet /></ng-container>
        }
        @case ('layout/layout-column-left.component') {
          <nb-layout-column-left />
        }
        @case ('layout/layout-fixed-header.component') {
          <nb-layout-fixed-header />
        }
        @case ('layout/layout-showcase.component') {
          <nb-layout-showcase />
        }
        @case ('layout/layout-page-header.component') {
          <nb-layout-page-header />
        }
        @case ('layout/layout-sidebar-subheader.component') {
          <nb-layout-sidebar-subheader />
        }
        @case ('layout/layout-subheader.component') {
          <nb-layout-subheader />
        }
        @case ('layout/layout-w-footer.component') {
          <nb-w-footer-showcase />
        }
        @case ('layout/layout-page-header-center.component') {
          <nb-layout-page-header-center />
        }
        @case ('layout/layout-tab-bar-accessory.component') {
          <nb-layout-tab-bar-accessory />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        NgdExampleRouterDirective,
        RouterOutlet,
        LayoutColumnLeftComponent,
        LayoutFixedHeaderComponent,
        LayoutShowcaseComponent,
        LayoutPageHeaderComponent,
        LayoutSidebarSubheaderComponent,
        LayoutSubheaderComponent,
        LayoutWFooterComponent,
        LayoutPageHeaderCenterComponent,
        LayoutTabBarAccessoryComponent
    ]
})
export class NgdLayoutExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = [...provideExampleLayout(), ...(LAYOUT_ROUTES[0].providers ?? [])]
    /**
     * The examples' routes, at the address they have in the playground, which their routers start at, with the
     * components the page bundles: they show as it hydrates, rather than once they load.
     */
    protected readonly routes: Routes = [{
        path: 'layout',
        children: withComponents(LAYOUT_ROUTES, {
            '/layout-adaptive.component': LayoutAdaptiveComponent
        })
    }]
}
