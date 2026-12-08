// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TabsetBadgeComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-badge.component'
import { TabsetIconComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-icon.component'
import { TabsetShowcaseComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-showcase.component'
import { TabsetTestComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-test.component'
import { TabsetWidthComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-width.component'
import { TabsetDisabledComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-disabled.component'
import { TabsetTemplateTitleComponent } from '../../../../../playground/src/playground/with-layout/tabset/tabset-template-title.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The tabset examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-tabset-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('tabset/tabset-badge.component') {
          <nb-tabset-badge />
        }
        @case ('tabset/tabset-icon.component') {
          <nb-tabset-icon />
        }
        @case ('tabset/tabset-showcase.component') {
          <nb-tabset-showcase />
        }
        @case ('tabset/tabset-test.component/:tab') {
          <nb-tabset-test />
        }
        @case ('tabset/tabset-width.component') {
          <nb-tabset-width />
        }
        @case ('tabset/tabset-disabled.component') {
          <nb-tabset-disabled />
        }
        @case ('tabset/tabset-template-title.component') {
          <nb-tabset-template-title />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TabsetBadgeComponent,
        TabsetIconComponent,
        TabsetShowcaseComponent,
        TabsetTestComponent,
        TabsetWidthComponent,
        TabsetDisabledComponent,
        TabsetTemplateTitleComponent
    ]
})
export class NgdTabsetExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
