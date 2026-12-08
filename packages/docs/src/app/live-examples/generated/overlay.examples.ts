// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { OverlayShowcaseComponent } from '../../../../../playground/src/playground/with-layout/overlay/overlay-showcase.component'
import { OverlayHostComponent } from '../../../../../playground/src/playground/with-layout/overlay/overlay-host.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The overlay examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-overlay-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('overlay/overlay-showcase.component') {
          <nb-overlay-showcase />
        }
        @case ('overlay/overlay-host.component') {
          <nb-overlay-host />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        OverlayShowcaseComponent,
        OverlayHostComponent
    ]
})
export class NgdOverlayExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
