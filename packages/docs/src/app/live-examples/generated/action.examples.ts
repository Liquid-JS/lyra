// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ActionBadgeComponent } from '../../../../../playground/src/playground/with-layout/action/action-badge.component'
import { ActionShowcaseComponent } from '../../../../../playground/src/playground/with-layout/action/action-showcase.component'
import { ActionSizesComponent } from '../../../../../playground/src/playground/with-layout/action/action-sizes.component'
import { ActionWidthComponent } from '../../../../../playground/src/playground/with-layout/action/action-width.component'
import { ActionDotModeComponent } from '../../../../../playground/src/playground/with-layout/action/action-dot-mode.component'
import { ActionLoadingComponent } from '../../../../../playground/src/playground/with-layout/action/action-loading.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The action examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-action-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('action/action-badge.component') {
          <nb-action-badge />
        }
        @case ('action/action-showcase.component') {
          <nb-action-showcase />
        }
        @case ('action/action-sizes.component') {
          <nb-action-sizes />
        }
        @case ('action/action-width.component') {
          <nb-action-width />
        }
        @case ('action/action-dot-mode.component') {
          <nb-action-dot-mode />
        }
        @case ('action/action-loading.component') {
          <nb-action-loading />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ActionBadgeComponent,
        ActionShowcaseComponent,
        ActionSizesComponent,
        ActionWidthComponent,
        ActionDotModeComponent,
        ActionLoadingComponent
    ]
})
export class NgdActionExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
