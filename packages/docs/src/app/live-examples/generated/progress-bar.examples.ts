// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { ProgressBarInteractiveComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-interactive.component'
import { ProgressBarRingComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-ring.component'
import { ProgressBarShowcaseComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-showcase.component'
import { ProgressBarSizeComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-size.component'
import { ProgressBarStatusComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-status.component'
import { ProgressBarValueComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-value.component'
import { ProgressBarLineComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-line.component'
import { ProgressBarIndeterminateComponent } from '../../../../../playground/src/playground/with-layout/progress-bar/progress-bar-indeterminate.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The progress-bar examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-progress-bar-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('progress-bar/progress-bar-interactive.component') {
          <nb-progress-bar-interactive />
        }
        @case ('progress-bar/progress-bar-ring.component') {
          <nb-progress-bar-ring />
        }
        @case ('progress-bar/progress-bar-showcase.component') {
          <nb-progress-bar-showcase />
        }
        @case ('progress-bar/progress-bar-size.component') {
          <nb-progress-bar-size />
        }
        @case ('progress-bar/progress-bar-status.component') {
          <nb-progress-bar-status />
        }
        @case ('progress-bar/progress-bar-value.component') {
          <nb-progress-bar-value />
        }
        @case ('progress-bar/progress-bar-line.component') {
          <nb-progress-bar-line />
        }
        @case ('progress-bar/progress-bar-indeterminate.component') {
          <nb-progress-bar-indeterminate />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ProgressBarInteractiveComponent,
        ProgressBarRingComponent,
        ProgressBarShowcaseComponent,
        ProgressBarSizeComponent,
        ProgressBarStatusComponent,
        ProgressBarValueComponent,
        ProgressBarLineComponent,
        ProgressBarIndeterminateComponent
    ]
})
export class NgdProgressBarExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
