// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SwatchFilterComponent } from '../../../../../playground/src/playground/with-layout/swatch/swatch-filter.component'
import { SwatchShowcaseComponent } from '../../../../../playground/src/playground/with-layout/swatch/swatch-showcase.component'
import { SwatchSizesComponent } from '../../../../../playground/src/playground/with-layout/swatch/swatch-sizes.component'
import { SwatchFormComponent } from '../../../../../playground/src/playground/with-layout/swatch/swatch-form.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The swatch examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-swatch-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('swatch/swatch-filter.component') {
          <nb-swatch-filter />
        }
        @case ('swatch/swatch-showcase.component') {
          <nb-swatch-showcase />
        }
        @case ('swatch/swatch-sizes.component') {
          <nb-swatch-sizes />
        }
        @case ('swatch/swatch-form.component') {
          <nb-swatch-form />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SwatchFilterComponent,
        SwatchShowcaseComponent,
        SwatchSizesComponent,
        SwatchFormComponent
    ]
})
export class NgdSwatchExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
