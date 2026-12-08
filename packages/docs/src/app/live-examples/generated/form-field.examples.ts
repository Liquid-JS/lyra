// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { FormFieldShowcaseComponent } from '../../../../../playground/src/playground/with-layout/form-field/form-field-showcase.component'
import { FormFieldPasswordComponent } from '../../../../../playground/src/playground/with-layout/form-field/form-field-password.component'
import { FormFieldInputComponent } from '../../../../../playground/src/playground/with-layout/form-field/form-field-input.component'
import { FormFieldTextComponent } from '../../../../../playground/src/playground/with-layout/form-field/form-field-text.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The form-field examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-form-field-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('form-field/form-field-showcase.component') {
          <form-field-showcase-component />
        }
        @case ('form-field/form-field-password.component') {
          <nb-form-field-password />
        }
        @case ('form-field/form-field-input.component') {
          <nb-form-field-input />
        }
        @case ('form-field/form-field-text.component') {
          <nb-form-field-text />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        FormFieldShowcaseComponent,
        FormFieldPasswordComponent,
        FormFieldInputComponent,
        FormFieldTextComponent
    ]
})
export class NgdFormFieldExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
