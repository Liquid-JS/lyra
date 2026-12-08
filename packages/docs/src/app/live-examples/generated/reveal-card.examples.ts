// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { RevealCardAccentsComponent } from '../../../../../playground/src/playground/with-layout/reveal-card/reveal-card-accents.component'
import { RevealCardColorsComponent } from '../../../../../playground/src/playground/with-layout/reveal-card/reveal-card-colors.component'
import { RevealCardFullComponent } from '../../../../../playground/src/playground/with-layout/reveal-card/reveal-card-full.component'
import { RevealCardShowcaseComponent } from '../../../../../playground/src/playground/with-layout/reveal-card/reveal-card-showcase.component'
import { RevealCardSizesComponent } from '../../../../../playground/src/playground/with-layout/reveal-card/reveal-card-sizes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The reveal-card examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-reveal-card-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('reveal-card/reveal-card-accents.component') {
          <nb-reveal-card-accents />
        }
        @case ('reveal-card/reveal-card-colors.component') {
          <nb-reveal-card-colors />
        }
        @case ('reveal-card/reveal-card-full.component') {
          <nb-reveal-card-full />
        }
        @case ('reveal-card/reveal-card-showcase.component') {
          <nb-reveal-card-showcase />
        }
        @case ('reveal-card/reveal-card-sizes.component') {
          <nb-reveal-card-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        RevealCardAccentsComponent,
        RevealCardColorsComponent,
        RevealCardFullComponent,
        RevealCardShowcaseComponent,
        RevealCardSizesComponent
    ]
})
export class NgdRevealCardExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
