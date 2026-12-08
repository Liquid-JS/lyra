// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CalendarBoundingMonthComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-bounding-month.component'
import { CalendarCustomDayCellShowcaseComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-custom-day-cell-showcase.component'
import { CalendarFilterComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-filter.component'
import { CalendarMinMaxComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-min-max.component'
import { CalendarRangeShowcaseComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-range-showcase.component'
import { CalendarShowcaseComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-showcase.component'
import { CalendarSizeComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-size.component'
import { CalendarStartViewComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-start-view.component'
import { CalendarWithoutNavigationComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-without-navigation.component'
import { CalendarWeekNumberComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-week-number.component'
import { CalendarFormComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-form.component'
import { CalendarMarkedComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-marked.component'
import { CalendarWeeksComponent } from '../../../../../playground/src/playground/with-layout/calendar/calendar-weeks.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The calendar examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-calendar-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('calendar/calendar-bounding-month.component') {
          <nb-calendar-bounding-month />
        }
        @case ('calendar/calendar-custom-day-cell-showcase.component') {
          <nb-calendar-custom-day-cell-showcase />
        }
        @case ('calendar/calendar-filter.component') {
          <nb-calendar-filter />
        }
        @case ('calendar/calendar-min-max.component') {
          <nb-calendar-min-max />
        }
        @case ('calendar/calendar-range-showcase.component') {
          <nb-calendar-range-showcase />
        }
        @case ('calendar/calendar-showcase.component') {
          <nb-calendar-showcase />
        }
        @case ('calendar/calendar-size.component') {
          <nb-calendar-size />
        }
        @case ('calendar/calendar-start-view.component') {
          <nb-calendar-start-view />
        }
        @case ('calendar/calendar-without-navigation.component') {
          <nb-calendar-without-header />
        }
        @case ('calendar/calendar-week-number.component') {
          <nb-calendar-week-number />
        }
        @case ('calendar/calendar-form.component') {
          <nb-calendar-form />
        }
        @case ('calendar/calendar-marked.component') {
          <nb-calendar-marked />
        }
        @case ('calendar/calendar-weeks.component') {
          <nb-calendar-weeks />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        CalendarBoundingMonthComponent,
        CalendarCustomDayCellShowcaseComponent,
        CalendarFilterComponent,
        CalendarMinMaxComponent,
        CalendarRangeShowcaseComponent,
        CalendarShowcaseComponent,
        CalendarSizeComponent,
        CalendarStartViewComponent,
        CalendarWithoutNavigationComponent,
        CalendarWeekNumberComponent,
        CalendarFormComponent,
        CalendarMarkedComponent,
        CalendarWeeksComponent
    ]
})
export class NgdCalendarExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
