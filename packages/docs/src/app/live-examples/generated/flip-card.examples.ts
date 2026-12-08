// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { FlipCardAccentsComponent } from '../../../../../playground/src/playground/with-layout/flip-card/flip-card-accents.component'
import { FlipCardColorsComponent } from '../../../../../playground/src/playground/with-layout/flip-card/flip-card-colors.component'
import { FlipCardFullComponent } from '../../../../../playground/src/playground/with-layout/flip-card/flip-card-full.component'
import { FlipCardShowcaseComponent } from '../../../../../playground/src/playground/with-layout/flip-card/flip-card-showcase.component'
import { FlipCardSizesComponent } from '../../../../../playground/src/playground/with-layout/flip-card/flip-card-sizes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The flip-card examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-flip-card-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('flip-card/flip-card-accents.component') {
          <nb-flip-card-accents />
        }
        @case ('flip-card/flip-card-colors.component') {
          <nb-flip-card-colors />
        }
        @case ('flip-card/flip-card-full.component') {
          <nb-flip-card-full />
        }
        @case ('flip-card/flip-card-showcase.component') {
          <nb-flip-card-showcase />
        }
        @case ('flip-card/flip-card-sizes.component') {
          <nb-flip-card-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        FlipCardAccentsComponent,
        FlipCardColorsComponent,
        FlipCardFullComponent,
        FlipCardShowcaseComponent,
        FlipCardSizesComponent
    ]
})
export class NgdFlipCardExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
