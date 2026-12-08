// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ButtonColorsComponent } from '../../../../../playground/src/playground/with-layout/button/button-colors.component'
import { ButtonFullWidthComponent } from '../../../../../playground/src/playground/with-layout/button/button-full-width.component'
import { ButtonHeroComponent } from '../../../../../playground/src/playground/with-layout/button/button-hero.component'
import { ButtonOutlineComponent } from '../../../../../playground/src/playground/with-layout/button/button-outline.component'
import { ButtonShapesComponent } from '../../../../../playground/src/playground/with-layout/button/button-shapes.component'
import { ButtonShowcaseComponent } from '../../../../../playground/src/playground/with-layout/button/button-showcase.component'
import { ButtonSizesComponent } from '../../../../../playground/src/playground/with-layout/button/button-sizes.component'
import { ButtonTypesComponent } from '../../../../../playground/src/playground/with-layout/button/button-types.component'
import { ButtonIconComponent } from '../../../../../playground/src/playground/with-layout/button/button-icon.component'
import { ButtonInteractiveComponent } from '../../../../../playground/src/playground/with-layout/button/button-interactive.component'
import { ButtonLoadingComponent } from '../../../../../playground/src/playground/with-layout/button/button-loading.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The button examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-button-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('button/button-colors.component') {
          <nb-button-colors />
        }
        @case ('button/button-full-width.component') {
          <nb-button-full-width />
        }
        @case ('button/button-hero.component') {
          <nb-button-hero />
        }
        @case ('button/button-outline.component') {
          <nb-button-outline />
        }
        @case ('button/button-shapes.component') {
          <nb-button-shapes />
        }
        @case ('button/button-showcase.component') {
          <nb-button-showcase />
        }
        @case ('button/button-sizes.component') {
          <nb-button-sizes />
        }
        @case ('button/button-types.component') {
          <nb-button-types />
        }
        @case ('button/button-icon.component') {
          <nb-button-icon />
        }
        @case ('button/button-interactive.component') {
          <nb-button-interactive />
        }
        @case ('button/button-loading.component') {
          <nb-button-loading />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ButtonColorsComponent,
        ButtonFullWidthComponent,
        ButtonHeroComponent,
        ButtonOutlineComponent,
        ButtonShapesComponent,
        ButtonShowcaseComponent,
        ButtonSizesComponent,
        ButtonTypesComponent,
        ButtonIconComponent,
        ButtonInteractiveComponent,
        ButtonLoadingComponent
    ]
})
export class NgdButtonExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
