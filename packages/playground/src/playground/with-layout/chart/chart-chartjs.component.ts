import { Component } from '@angular/core'
import { Chart, ChartData, ChartOptions, Plugin } from 'chart.js'
import { NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'
import { NbChartComponent, nbReadChartTheme } from '@liquid-js/lyr-extras/chart'

/** The temperatures most people find comfortable, as a band behind the chart. */
const COMFORT = { from: 15, to: 22 }

/**
 * A plugin of the app's own: paints a band on the temperature scale, under the datasets, in a colour of the theme, which
 * `nbReadChartTheme` reads where the chart is, as a canvas can't read CSS variables itself.
 */
const comfortBand: Plugin<'bar' | 'line'> = {
    id: 'comfortBand',
    beforeDatasetsDraw: (chart: Chart<'bar' | 'line'>) => {
        const scale = chart.scales['temperature']
        if (!scale) {
            return
        }
        const { ctx, chartArea } = chart
        const top = scale.getPixelForValue(COMFORT.to)
        const bottom = scale.getPixelForValue(COMFORT.from)
        ctx.save()
        ctx.fillStyle = nbReadChartTheme(chart.canvas).colorOf('success').tint
        ctx.fillRect(chartArea.left, top, chartArea.right - chartArea.left, bottom - top)
        ctx.restore()
    }
}

@Component({
    selector: 'nb-chart-chartjs',
    template: `
    <nb-card>
      <nb-card-header>London's weather</nb-card-header>
      <nb-card-body>
        <nb-chart [type]="type"
          [data]="data"
          [options]="options"
          [plugins]="plugins"
          aria-label="Rainfall and average temperature in London by month: wettest in October, warmest in July" />
      </nb-card-body>
    </nb-card>
  `,
    styles: `
    /* On a phone, taller than its width over Chart.js's aspect ratio, so the months and the legend have room. */
    nb-chart {
      min-height: 16rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent, NbChartComponent]
})
export class ChartChartjsComponent {
    // A bar chart with a line of its own on a second scale: Chart.js types a mixed chart by all its types.
    readonly type: 'bar' | 'line' = 'bar'

    readonly data: ChartData<'bar' | 'line'> = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            // The line over the bars: a lower order is drawn later.
            { type: 'bar', label: 'Rainfall (mm)', data: [55, 41, 41, 44, 49, 45, 45, 50, 49, 69, 59, 55], yAxisID: 'rain', order: 2 },
            { type: 'line', label: 'Temperature (°C)', data: [5, 6, 8, 11, 14, 17, 19, 19, 16, 12, 8, 6], yAxisID: 'temperature', order: 1 }
        ]
    }

    readonly options: ChartOptions<'bar' | 'line'> = {
        // One tooltip for both datasets of a month.
        interaction: { mode: 'index', intersect: false },
        scales: {
            rain: { position: 'left', beginAtZero: true, title: { display: true, text: 'mm' } },
            temperature: {
                position: 'right',
                min: 0,
                max: 25,
                grid: { drawOnChartArea: false },
                ticks: { callback: (value) => `${value}°` }
            }
        },
        plugins: { legend: { position: 'bottom' } }
    }

    readonly plugins = [comfortBand]
}
