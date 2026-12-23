// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { FormLayoutShowcaseComponent } from '../../../../../playground/src/playground/with-layout/form-layout/form-layout-showcase.component'
import { FormLayoutStartComponent } from '../../../../../playground/src/playground/with-layout/form-layout/form-layout-start.component'
import { FormLayoutListComponent } from '../../../../../playground/src/playground/with-layout/form-layout/form-layout-list.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The form-layout examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-form-layout-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('form-layout/form-layout-showcase.component') {
          <nb-form-layout-showcase />
        }
        @case ('form-layout/form-layout-start.component') {
          <nb-form-layout-start />
        }
        @case ('form-layout/form-layout-list.component') {
          <nb-form-layout-list />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        FormLayoutShowcaseComponent,
        FormLayoutStartComponent,
        FormLayoutListComponent
    ]
})
export class NgdFormLayoutExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
