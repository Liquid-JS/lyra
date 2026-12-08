// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { PhoneInputShowcaseComponent } from '../../../../../playground/src/playground/with-layout/phone-input/phone-input-showcase.component'
import { PhoneInputSizesComponent } from '../../../../../playground/src/playground/with-layout/phone-input/phone-input-sizes.component'
import { PhoneInputValidationComponent } from '../../../../../playground/src/playground/with-layout/phone-input/phone-input-validation.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The phone-input examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-phone-input-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('phone-input/phone-input-showcase.component') {
          <nb-phone-input-showcase />
        }
        @case ('phone-input/phone-input-sizes.component') {
          <nb-phone-input-sizes />
        }
        @case ('phone-input/phone-input-validation.component') {
          <nb-phone-input-validation />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        PhoneInputShowcaseComponent,
        PhoneInputSizesComponent,
        PhoneInputValidationComponent
    ]
})
export class NgdPhoneInputExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
