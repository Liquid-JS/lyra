// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { InputColorsComponent } from '../../../../../playground/src/playground/with-layout/input/input-colors.component'
import { InputFullWidthComponent } from '../../../../../playground/src/playground/with-layout/input/input-full-width.component'
import { InputShapesComponent } from '../../../../../playground/src/playground/with-layout/input/input-shapes.component'
import { InputsShowcaseComponent } from '../../../../../playground/src/playground/with-layout/input/input-showcase.component'
import { InputSizesComponent } from '../../../../../playground/src/playground/with-layout/input/input-sizes.component'
import { InputTypesComponent } from '../../../../../playground/src/playground/with-layout/input/input-types.component'
import { InputFormComponent } from '../../../../../playground/src/playground/with-layout/input/input-form.component'
import { InputGhostComponent } from '../../../../../playground/src/playground/with-layout/input/input-ghost.component'
import { InputNumberComponent } from '../../../../../playground/src/playground/with-layout/input/input-number.component'
import { InputSpinButtonsComponent } from '../../../../../playground/src/playground/with-layout/input/input-spin-buttons.component'
import { InputSpinButtonsLayoutsComponent } from '../../../../../playground/src/playground/with-layout/input/input-spin-buttons-layouts.component'
import { InputAutosizeComponent } from '../../../../../playground/src/playground/with-layout/input/input-autosize.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The input examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-input-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('input/input-colors.component') {
          <nb-input-colors />
        }
        @case ('input/input-full-width.component') {
          <nb-input-full-width />
        }
        @case ('input/input-shapes.component') {
          <nb-input-shapes />
        }
        @case ('input/input-showcase.component') {
          <nb-input-showcase />
        }
        @case ('input/input-sizes.component') {
          <nb-input-sizes />
        }
        @case ('input/input-types.component') {
          <nb-input-types />
        }
        @case ('input/input-form.component') {
          <nb-input-form />
        }
        @case ('input/input-ghost.component') {
          <nb-input-ghost />
        }
        @case ('input/input-number.component') {
          <nb-input-number />
        }
        @case ('input/input-spin-buttons.component') {
          <nb-input-spin-buttons />
        }
        @case ('input/input-spin-buttons-layouts.component') {
          <nb-input-spin-buttons-layouts />
        }
        @case ('input/input-autosize.component') {
          <nb-input-autosize />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        InputColorsComponent,
        InputFullWidthComponent,
        InputShapesComponent,
        InputsShowcaseComponent,
        InputSizesComponent,
        InputTypesComponent,
        InputFormComponent,
        InputGhostComponent,
        InputNumberComponent,
        InputSpinButtonsComponent,
        InputSpinButtonsLayoutsComponent,
        InputAutosizeComponent
    ]
})
export class NgdInputExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
