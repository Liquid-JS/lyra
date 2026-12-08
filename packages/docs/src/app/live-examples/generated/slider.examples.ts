// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SliderShowcaseComponent } from '../../../../../playground/src/playground/with-layout/slider/slider-showcase.component'
import { SliderSizesComponent } from '../../../../../playground/src/playground/with-layout/slider/slider-sizes.component'
import { SliderOpenComponent } from '../../../../../playground/src/playground/with-layout/slider/slider-open.component'
import { SliderTransformComponent } from '../../../../../playground/src/playground/with-layout/slider/slider-transform.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The slider examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-slider-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('slider/slider-showcase.component') {
          <nb-slider-showcase />
        }
        @case ('slider/slider-sizes.component') {
          <nb-slider-sizes />
        }
        @case ('slider/slider-open.component') {
          <nb-slider-open />
        }
        @case ('slider/slider-transform.component') {
          <nb-slider-transform />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SliderShowcaseComponent,
        SliderSizesComponent,
        SliderOpenComponent,
        SliderTransformComponent
    ]
})
export class NgdSliderExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
