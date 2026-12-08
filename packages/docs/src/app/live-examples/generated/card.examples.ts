// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CardMediaComponent } from '../../../../../playground/src/playground/with-layout/card/card-media.component'
import { CardAccentsComponent } from '../../../../../playground/src/playground/with-layout/card/card-accents.component'
import { CardColorsComponent } from '../../../../../playground/src/playground/with-layout/card/card-colors.component'
import { CardFullComponent } from '../../../../../playground/src/playground/with-layout/card/card-full.component'
import { CardShowcaseComponent } from '../../../../../playground/src/playground/with-layout/card/card-showcase.component'
import { CardSizesComponent } from '../../../../../playground/src/playground/with-layout/card/card-sizes.component'
import { CardTestComponent } from '../../../../../playground/src/playground/with-layout/card/card-test.component'
import { CardWithoutBodyComponent } from '../../../../../playground/src/playground/with-layout/card/card-without-body.component'
import { CardSizesCombinationsComponent } from '../../../../../playground/src/playground/with-layout/card/card-sizes-combinations.component'
import { CardActionsComponent } from '../../../../../playground/src/playground/with-layout/card/card-actions.component'
import { CardAppearancesComponent } from '../../../../../playground/src/playground/with-layout/card/card-appearances.component'
import { CardInteractiveComponent } from '../../../../../playground/src/playground/with-layout/card/card-interactive.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The card examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-card-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('card/card-media.component') {
          <nb-card-media />
        }
        @case ('card/card-accents.component') {
          <nb-card-accents />
        }
        @case ('card/card-colors.component') {
          <nb-card-colors />
        }
        @case ('card/card-full.component') {
          <nb-card-full />
        }
        @case ('card/card-showcase.component') {
          <nb-card-showcase />
        }
        @case ('card/card-sizes.component') {
          <nb-card-sizes />
        }
        @case ('card/card-test.component') {
          <nb-card-test />
        }
        @case ('card/card-without-body.component') {
          <nb-card-without-body />
        }
        @case ('card/card-sizes-combinations.component') {
          <nb-card-sizes-combinations />
        }
        @case ('card/card-actions.component') {
          <nb-card-actions-example />
        }
        @case ('card/card-appearances.component') {
          <nb-card-appearances />
        }
        @case ('card/card-interactive.component') {
          <nb-card-interactive />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        CardMediaComponent,
        CardAccentsComponent,
        CardColorsComponent,
        CardFullComponent,
        CardShowcaseComponent,
        CardSizesComponent,
        CardTestComponent,
        CardWithoutBodyComponent,
        CardSizesCombinationsComponent,
        CardActionsComponent,
        CardAppearancesComponent,
        CardInteractiveComponent
    ]
})
export class NgdCardExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
