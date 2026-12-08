// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CHART_ROUTES } from '../../../../../playground/src/playground/with-layout/chart/chart.routes'
import { ChartShowcaseComponent } from '../../../../../playground/src/playground/with-layout/chart/chart-showcase.component'
import { ChartChartjsComponent } from '../../../../../playground/src/playground/with-layout/chart/chart-chartjs.component'
import { ChartStyledComponent } from '../../../../../playground/src/playground/with-layout/chart/chart-styled.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The chart examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-chart-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('chart/chart-showcase.component') {
          <nb-chart-showcase />
        }
        @case ('chart/chart-chartjs.component') {
          <nb-chart-chartjs />
        }
        @case ('chart/chart-styled.component') {
          <nb-chart-styled />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ChartShowcaseComponent,
        ChartChartjsComponent,
        ChartStyledComponent
    ]
})
export class NgdChartExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = CHART_ROUTES[0].providers ?? []
}
