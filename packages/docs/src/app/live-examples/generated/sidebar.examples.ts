// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SIDEBAR_ROUTES } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar.routes'
import { SidebarCloseComponent } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar-close.component'
import { SidebarCompactedComponent } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar-compacted.component'
import { SidebarFixedComponent } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar-fixed.component'
import { SidebarRightComponent } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar-right.component'
import { SidebarShowcaseComponent } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar-showcase.component'
import { SidebarToggleComponent } from '../../../../../playground/src/playground/without-layout/sidebar/sidebar-toggle.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { provideExampleLayout } from '../example-layout'

/** The sidebar examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-sidebar-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('sidebar/sidebar-close.component') {
          <nb-sidebar-close />
        }
        @case ('sidebar/sidebar-compacted.component') {
          <nb-sidebar-compacted />
        }
        @case ('sidebar/sidebar-fixed.component') {
          <nb-sidebar-fixed />
        }
        @case ('sidebar/sidebar-right.component') {
          <nb-sidebar-right />
        }
        @case ('sidebar/sidebar-showcase.component') {
          <nb-sidebar-showcase />
        }
        @case ('sidebar/sidebar-toggle.component') {
          <nb-sidebar-toggle />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SidebarCloseComponent,
        SidebarCompactedComponent,
        SidebarFixedComponent,
        SidebarRightComponent,
        SidebarShowcaseComponent,
        SidebarToggleComponent
    ]
})
export class NgdSidebarExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = [...provideExampleLayout(), ...(SIDEBAR_ROUTES[0].providers ?? [])]
}
