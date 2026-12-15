import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'
import { NbChartSeries, NbLineChartComponent } from '@liquid-js/lyr-extras/chart'

@Component({
    selector: 'nb-chart-styled',
    template: `
    <nb-card class="quiet">
      <nb-card-header>Active users</nb-card-header>
      <nb-card-body>
        <nb-line-chart smooth area
          legend="bottom"
          [points]="false"
          [labels]="weeks"
          [series]="users"
          aria-label="Active users per week, rising from 820 to 1,240" />
      </nb-card-body>
    </nb-card>
  `,
    // The theme's chart variables, for the charts in this card: a theme sets them for every chart of the app.
    styles: `
    .quiet {
      --chart-line-width: 2px;
      --chart-grid-width: 0;
      --chart-axis-line-width: 0;
      --chart-axis-text-color: var(--text-disabled-color);
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent, NbLineChartComponent]
})
export class ChartStyledComponent {
    readonly weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
    readonly users: NbChartSeries[] = [
        { name: 'This quarter', data: [820, 880, 910, 990, 1050, 1110, 1170, 1240] },
        { name: 'Last quarter', data: [760, 790, 800, 850, 870, 900, 930, 960], status: 'basic', area: false, dashed: true }
    ]
}
