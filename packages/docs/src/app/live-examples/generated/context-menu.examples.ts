// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CONTEXT_MENU_ROUTES } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu.routes'
import { ContextMenuClickComponent } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu-click.component'
import { ContextMenuShowcaseComponent } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu-showcase.component'
import { ContextMenuItemsComponent } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu-items.component'
import { ContextMenuModesComponent } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu-modes.component'
import { ContextMenuNoopComponent } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu-noop.component'
import { ContextMenuRightClickComponent } from '../../../../../playground/src/playground/without-layout/context-menu/context-menu-right-click.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { provideExampleLayout } from '../example-layout'

/** The context-menu examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-context-menu-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('context-menu/context-menu-click.component') {
          <nb-context-menu-click />
        }
        @case ('context-menu/context-menu-showcase.component') {
          <nb-context-menu-showcase />
        }
        @case ('context-menu/context-menu-items.component') {
          <nb-context-menu-items />
        }
        @case ('context-menu/context-menu-modes.component') {
          <nb-context-menu-modes />
        }
        @case ('context-menu/context-menu-noop.component') {
          <nb-context-menu-noop />
        }
        @case ('context-menu/context-menu-right-click.component') {
          <nb-context-menu-right-click />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ContextMenuClickComponent,
        ContextMenuShowcaseComponent,
        ContextMenuItemsComponent,
        ContextMenuModesComponent,
        ContextMenuNoopComponent,
        ContextMenuRightClickComponent
    ]
})
export class NgdContextMenuExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = [...provideExampleLayout(), ...(CONTEXT_MENU_ROUTES[0].providers ?? [])]
}
