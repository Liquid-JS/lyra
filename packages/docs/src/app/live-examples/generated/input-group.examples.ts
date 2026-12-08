// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { InputGroupShowcaseComponent } from '../../../../../playground/src/playground/with-layout/input-group/input-group-showcase.component'
import { InputGroupFullWidthComponent } from '../../../../../playground/src/playground/with-layout/input-group/input-group-full-width.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The input-group examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-input-group-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('input-group/input-group-showcase.component') {
          <nb-input-group-showcase />
        }
        @case ('input-group/input-group-full-width.component') {
          <nb-input-group-full-width />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        InputGroupShowcaseComponent,
        InputGroupFullWidthComponent
    ]
})
export class NgdInputGroupExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
