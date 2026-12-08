// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ColorPickerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/color-picker/color-picker-showcase.component'
import { ColorPickerSizesComponent } from '../../../../../playground/src/playground/with-layout/color-picker/color-picker-sizes.component'
import { ColorPickerValidationComponent } from '../../../../../playground/src/playground/with-layout/color-picker/color-picker-validation.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The color-picker examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-color-picker-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('color-picker/color-picker-showcase.component') {
          <nb-color-picker-showcase />
        }
        @case ('color-picker/color-picker-sizes.component') {
          <nb-color-picker-sizes />
        }
        @case ('color-picker/color-picker-validation.component') {
          <nb-color-picker-validation />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ColorPickerShowcaseComponent,
        ColorPickerSizesComponent,
        ColorPickerValidationComponent
    ]
})
export class NgdColorPickerExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
