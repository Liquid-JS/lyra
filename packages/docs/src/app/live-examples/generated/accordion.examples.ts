// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { AccordionMultiComponent } from '../../../../../playground/src/playground/with-layout/accordion/accordion-multi.component'
import { AccordionShowcaseComponent } from '../../../../../playground/src/playground/with-layout/accordion/accordion-showcase.component'
import { AccordionTestComponent } from '../../../../../playground/src/playground/with-layout/accordion/accordion-test.component'
import { AccordionToggleComponent } from '../../../../../playground/src/playground/with-layout/accordion/accordion-toggle.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The accordion examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-accordion-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('accordion/accordion-multi.component') {
          <nb-accordion-multi />
        }
        @case ('accordion/accordion-showcase.component') {
          <nb-accordion-showcase />
        }
        @case ('accordion/accordion-test.component') {
          <nb-accordion-test />
        }
        @case ('accordion/accordion-toggle.component') {
          <nb-accordion-toggle />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        AccordionMultiComponent,
        AccordionShowcaseComponent,
        AccordionTestComponent,
        AccordionToggleComponent
    ]
})
export class NgdAccordionExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
