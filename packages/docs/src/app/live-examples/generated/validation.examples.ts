// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ValidationShowcaseComponent } from '../../../../../playground/src/playground/with-layout/validation/validation-showcase.component'
import { ValidationMessagesComponent } from '../../../../../playground/src/playground/with-layout/validation/validation-messages.component'
import { ValidationTemplateDrivenComponent } from '../../../../../playground/src/playground/with-layout/validation/validation-template-driven.component'
import { ValidationSignalFormsComponent } from '../../../../../playground/src/playground/with-layout/validation/validation-signal-forms.component'
import { ValidationGroupComponent } from '../../../../../playground/src/playground/with-layout/validation/validation-group.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The validation examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-validation-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('validation/validation-showcase.component') {
          <nb-validation-showcase />
        }
        @case ('validation/validation-messages.component') {
          <nb-validation-messages />
        }
        @case ('validation/validation-template-driven.component') {
          <nb-validation-template-driven />
        }
        @case ('validation/validation-signal-forms.component') {
          <nb-validation-signal-forms />
        }
        @case ('validation/validation-group.component') {
          <nb-validation-group />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ValidationShowcaseComponent,
        ValidationMessagesComponent,
        ValidationTemplateDrivenComponent,
        ValidationSignalFormsComponent,
        ValidationGroupComponent
    ]
})
export class NgdValidationExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
