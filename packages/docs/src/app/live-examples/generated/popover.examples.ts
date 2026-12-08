// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { PopoverCustomComponentComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-custom-component.component'
import { PopoverModesComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-modes.component'
import { PopoverPlacementsComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-placements.component'
import { PopoverShowcaseComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-showcase.component'
import { PopoverTemplateRefComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-template-ref.component'
import { PopoverNoopComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-noop.component'
import { PopoverDynamicComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-dynamic.component'
import { PopoverDynamicCodeComponent } from '../../../../../playground/src/playground/with-layout/popover/popover-dynamic-code.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The popover examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-popover-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('popover/popover-custom-component.component') {
          <nb-popover-custom-component />
        }
        @case ('popover/popover-modes.component') {
          <nb-popover-modes />
        }
        @case ('popover/popover-placements.component') {
          <nb-popover-placements />
        }
        @case ('popover/popover-showcase.component') {
          <nb-popover-showcase />
        }
        @case ('popover/popover-template-ref.component') {
          <nb-popover-template-ref />
        }
        @case ('popover/popover-noop.component') {
          <nb-popover-noop />
        }
        @case ('popover/popover-dynamic.component') {
          <nb-popover-dynamic />
        }
        @case ('popover/popover-dynamic-code.component') {
          <nb-popover-dynamic-code />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        PopoverCustomComponentComponent,
        PopoverModesComponent,
        PopoverPlacementsComponent,
        PopoverShowcaseComponent,
        PopoverTemplateRefComponent,
        PopoverNoopComponent,
        PopoverDynamicComponent,
        PopoverDynamicCodeComponent
    ]
})
export class NgdPopoverExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
