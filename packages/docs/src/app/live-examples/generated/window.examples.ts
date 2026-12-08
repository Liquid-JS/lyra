// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { WINDOW_ROUTES } from '../../../../../playground/src/playground/with-layout/window/window.routes'
import { TemplateWindowComponent } from '../../../../../playground/src/playground/with-layout/window/template-window.component'
import { WindowShowcaseComponent } from '../../../../../playground/src/playground/with-layout/window/window-showcase.component'
import { WindowsBackdropComponent } from '../../../../../playground/src/playground/with-layout/window/windows-backdrop.component'
import { WindowControlsComponent } from '../../../../../playground/src/playground/with-layout/window/window-controls.component'
import { WindowTemplateTitleComponent } from '../../../../../playground/src/playground/with-layout/window/window-template-title.component'
import { WindowResultComponent } from '../../../../../playground/src/playground/with-layout/window/window-result.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The window examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-window-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('window/template-window.component') {
          <nb-template-window />
        }
        @case ('window/window-showcase.component') {
          <nb-window-showcase />
        }
        @case ('window/windows-backdrop.component') {
          <nb-windows-backdrop />
        }
        @case ('window/window-controls.component') {
          <nb-window-controls />
        }
        @case ('window/window-template-title.component') {
          <nb-window-template-title />
        }
        @case ('window/window-result.component') {
          <nb-window-result />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TemplateWindowComponent,
        WindowShowcaseComponent,
        WindowsBackdropComponent,
        WindowControlsComponent,
        WindowTemplateTitleComponent,
        WindowResultComponent
    ]
})
export class NgdWindowExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = WINDOW_ROUTES[0].providers ?? []
}
