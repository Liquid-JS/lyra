// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TooltipColorsComponent } from '../../../../../playground/src/playground/with-layout/tooltip/tooltip-colors.component'
import { TooltipPlacementsComponent } from '../../../../../playground/src/playground/with-layout/tooltip/tooltip-placements.component'
import { TooltipShowcaseComponent } from '../../../../../playground/src/playground/with-layout/tooltip/tooltip-showcase.component'
import { TooltipWithIconComponent } from '../../../../../playground/src/playground/with-layout/tooltip/tooltip-with-icon.component'
import { TooltipKeysComponent } from '../../../../../playground/src/playground/with-layout/tooltip/tooltip-keys.component'
import { TooltipTemplateComponent } from '../../../../../playground/src/playground/with-layout/tooltip/tooltip-template.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The tooltip examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-tooltip-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('tooltip/tooltip-colors.component') {
          <nb-tooltip-colors />
        }
        @case ('tooltip/tooltip-placements.component') {
          <nb-tooltip-placements />
        }
        @case ('tooltip/tooltip-showcase.component') {
          <nb-tooltip-showcase />
        }
        @case ('tooltip/tooltip-with-icon.component') {
          <nb-tooltip-with-icon />
        }
        @case ('tooltip/tooltip-keys.component') {
          <nb-tooltip-keys />
        }
        @case ('tooltip/tooltip-template.component') {
          <nb-tooltip-template />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TooltipColorsComponent,
        TooltipPlacementsComponent,
        TooltipShowcaseComponent,
        TooltipWithIconComponent,
        TooltipKeysComponent,
        TooltipTemplateComponent
    ]
})
export class NgdTooltipExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
