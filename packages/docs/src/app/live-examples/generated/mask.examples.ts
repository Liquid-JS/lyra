// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { MaskShowcaseComponent } from '../../../../../playground/src/playground/with-layout/mask/mask-showcase.component'
import { MaskValidationComponent } from '../../../../../playground/src/playground/with-layout/mask/mask-validation.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The mask examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-mask-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('mask/mask-showcase.component') {
          <nb-mask-showcase />
        }
        @case ('mask/mask-validation.component') {
          <nb-mask-validation />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        MaskShowcaseComponent,
        MaskValidationComponent
    ]
})
export class NgdMaskExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
