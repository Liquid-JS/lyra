// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ThemeSelectShowcaseComponent } from '../../../../../playground/src/playground/with-layout/theme-select/theme-select-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { provideExampleTheme } from '../example-theme'

/** The theme-select examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-theme-select-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('theme-select/theme-select-showcase.component') {
          <nb-theme-select-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ThemeSelectShowcaseComponent
    ]
})
export class NgdThemeSelectExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = provideExampleTheme()
}
