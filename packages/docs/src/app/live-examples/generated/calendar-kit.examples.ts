// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CalendarKitFullCalendarShowcaseComponent } from '../../../../../playground/src/playground/with-layout/calendar-kit/calendar-kit-full-calendar.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The calendar-kit examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-calendar-kit-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('calendar-kit/calendar-kit-full-calendar.component') {
          <nb-calendar-kit-full-calendar-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        CalendarKitFullCalendarShowcaseComponent
    ]
})
export class NgdCalendarKitExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
