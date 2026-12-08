// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { IconShowcaseComponent } from '../../../../../playground/src/playground/with-layout/icon/icon-showcase.component'
import { IconColorsComponent } from '../../../../../playground/src/playground/with-layout/icon/icon-colors.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The icon examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-icon-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('icon/icon-showcase.component') {
          <nb-icon-showcase />
        }
        @case ('icon/icon-colors.component') {
          <nb-icon-colors />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        IconShowcaseComponent,
        IconColorsComponent
    ]
})
export class NgdIconExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
