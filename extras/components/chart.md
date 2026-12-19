# Chart

## NbChartComponent

A [Chart.js](https://www.chartjs.org/docs/latest/) chart in the theme's colours, font and lines, which follows the
theme and the content size as they change:

```html
<nb-chart type="bar" [data]="{ labels: months, datasets: [{ label: 'Orders', data: orders() }] }"
  aria-label="Orders per month" />
```

### Example: Showcase

`chart/chart-showcase.component.ts`:

```ts
import { Component, computed, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'
import {
    NbBarChartComponent,
    NbChartComponent,
    NbChartSeries,
    NbLineChartComponent,
    NbPieChartComponent
} from '@liquid-js/lyr-extras/chart'

@Component({
    selector: 'nb-chart-showcase',
    templateUrl: './chart-showcase.component.html',
    styles: `
    .charts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
      gap: 1.5rem;
    }

  `,
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbCardHeaderComponent,
        NbButtonComponent,
        NbChartComponent,
        NbLineChartComponent,
        NbBarChartComponent,
        NbPieChartComponent
    ]
})
export class ChartShowcaseComponent {
    readonly months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    readonly visits = signal([1200, 1900, 1700, 2400, 2100, 2900])
    readonly signups = signal([140, 210, 180, 260, 240, 330])

    readonly traffic = computed<NbChartSeries[]>(() => [
        { name: 'Visits', data: this.visits() },
        { name: 'Sign-ups', data: this.signups(), status: 'success' }
    ])

    readonly orders: NbChartSeries[] = [
        { name: 'Online', data: [42, 51, 47, 62, 58, 70] },
        { name: 'In store', data: [30, 28, 35, 33, 40, 38], status: 'info' }
    ]

    readonly invoices = [
        { label: 'Paid', value: 42, status: 'success' as const },
        { label: 'Due', value: 8, status: 'warning' as const },
        { label: 'Overdue', value: 3, status: 'danger' as const }
    ]

    /** A month more of made-up visits, to show the chart updating. */
    addMonth() {
        this.visits.update((visits) => [...visits.slice(1), Math.round(1500 + Math.random() * 1800)])
        this.signups.update((signups) => [...signups.slice(1), Math.round(150 + Math.random() * 200)])
    }
}
```

`chart/chart-showcase.component.html`:

```html
<div class="charts">
    <nb-card>
        <nb-card-header>Traffic</nb-card-header>
        <nb-card-body>
            <nb-line-chart area
                smooth
                [labels]="months"
                [series]="traffic()"
                aria-label="Visits and sign-ups per month, both rising" />
        </nb-card-body>
        <nb-card-footer>
            <button nbButton
                size="small"
                (click)="addMonth()">Next month</button>
        </nb-card-footer>
    </nb-card>

    <nb-card>
        <nb-card-header>Orders</nb-card-header>
        <nb-card-body>
            <nb-bar-chart stacked
                [labels]="months"
                [series]="orders"
                aria-label="Online and in-store orders per month" />
        </nb-card-body>
    </nb-card>

    <nb-card>
        <nb-card-header>Invoices</nb-card-header>
        <nb-card-body>
            <nb-pie-chart doughnut
                [slices]="invoices"
                aria-label="42 invoices paid, 8 due, 3 overdue" />
        </nb-card-body>
    </nb-card>

    <nb-card>
        <nb-card-header>Response time</nb-card-header>
        <nb-card-body>
            <nb-chart type="bar"
                [data]="{ labels: ['API', 'Web', 'Search'], datasets: [{ label: 'Median (ms)', data: [120, 340, 210] }] }"
                [options]="{ indexAxis: 'y', plugins: { legend: { display: false } } }"
                [palette]="['warning']"
                aria-label="Median response time: API 120 ms, web 340 ms, search 210 ms" />
        </nb-card-body>
    </nb-card>
</div>
```

It's all of Chart.js: `type`, `data`, `options` and `plugins` are Chart.js's, with its types, so every chart type,
scale, interaction, animation and plugin Chart.js has, or one of the app's own, draws here, and the chart updates
when they change. `chart()` is the Chart.js chart, e.g. to export it as an image. A data visualisation needn't fit
the common charts: mix datasets, add scales, write a plugin. A plugin draws in the theme with `nbReadChartTheme`, the
theme where the chart is, as the chart draws with it, e.g. `nbReadChartTheme(chart.canvas).colorOf('success').tint`:
a canvas can't read CSS variables itself. The chart draws again as the theme or its fonts load or change, and its
plugins with it.

### Example: Chart.js options and plugins

`chart/chart-chartjs.component.ts`:

```ts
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
```

Datasets get the colours of the statuses in `palette` (primary, success, info, warning, danger), in the datasets'
order, whichever Chart.js `order` draws them in; slices of a pie or doughnut each get one. A colour a dataset gives
stays, and only the ones it leaves out come from the palette: a line with a gradient area of its own, a scriptable
`backgroundColor`, still takes its line's colour from it. Text, axes, grid lines, lines, points, bars, slices,
tooltips and the font come from the theme's `chart-*` variables, under the chart's own options: a theme sets them for
all of an app's charts, and CSS variables on an element for the charts in it.

### Example: Styled

`chart/chart-styled.component.ts`:

```ts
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
```

Two things Chart.js does that surprise: a legend with `usePointStyle` draws each marker as the dataset's points, so
`pointStyle: 'line'` is as thick as `pointBorderWidth`, and none where the points have no border; and a scale's
`stepSize` gives way where `max` isn't a whole number of steps from `min`, e.g. ticks every 315 for a `max` of 1260
and a `stepSize` of 300: ticks at values of your own are the scale's `afterBuildTicks`. Chart.js also animates a
chart as it's drawn and as its data or size change, for about a second, so a screenshot taken at once has its bars
flat or its lines low: `options: { animation: false }` draws it at once.

Register the Chart.js parts the app's charts use with `provideNbCharts`, e.g. `NB_LINE_CHART_PARTS`, or Chart.js's
own, e.g. `ScatterController` or `RadialLinearScale`, in the app's providers or a route's:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS)],
});
```

A chart is drawn on a canvas, which assistive technologies see as an image: name it, or describe what it shows,
with `aria-label`.

It's as wide as its element, and as tall as CSS makes it, e.g. `height: 12rem` on `nb-chart` or `nb-bar-chart`, or
a grid row it stretches in; without a height, its width over Chart.js's `aspectRatio`, 2, or 1 for a pie, doughnut,
polar area or radar chart.

For common charts, `nb-line-chart`, `nb-bar-chart` and `nb-pie-chart` take labels and series instead, with inputs
for the legend, grid, axes and points; their `options` are Chart.js's too, over the ones the inputs give.

### Installation

Install [`chart.js`](https://www.npmjs.com/package/chart.js), which draws the charts, and import `NbChartComponent`
from `@liquid-js/lyr-extras/chart`:

```bash
npm install chart.js
```

### Inputs

- `aria-label`: `string | undefined` — Names the chart, or tells what it shows, for assistive technologies.
- `data`: `ChartData<TType>` — The chart's labels and datasets.
- `options`: `ChartOptions<TType>` — chart.js options, over the theme's.
- `palette`: `ReadonlyArray<NbChartColor | ReadonlyArray<NbChartColor>>` — The colours datasets without their own take, in order: statuses, or CSS colours (`NbChartColor`); for a dataset of bars, a colour per value too, e.g. one bar that stands out.
- `plugins`: `Plugin<TType, AnyObject>[]` — chart.js plugins of this chart only. Another array makes the chart anew, as chart.js takes them only then.
- `type`: `ChartType` — The chart's type, e.g. `line`, `bar` or `pie`.

### Properties

- `chart`: `Signal<Chart<TType> | undefined>` — The chart.js chart, once it's drawn.

### Theme variables

- `chart-text-color`: `#222b45`, following `text-basic-color`
- `chart-text-font-family`: `Inter, sans-serif`, following `font-family-primary`
- `chart-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `chart-text-font-weight`: `400`, following `text-caption-font-weight`
- `chart-axis-text-color`: `#8f9bb3`, following `text-hint-color`
- `chart-axis-line-width`: `1px`
- `chart-grid-color`: `#edf1f7`, following `divider-color`
- `chart-grid-width`: `1px`
- `chart-line-width`: `3px`
- `chart-point-radius`: `3px`
- `chart-bar-border-radius`: `0`
- `chart-slice-border-width`: `2px`
- `chart-tooltip-background-color`: `#151a30`, following `tooltip-background-color`
- `chart-tooltip-text-color`: `#ffffff`, following `tooltip-text-color`

## NbLineChartComponent

A line chart of series over labels, in the theme's colours; register `NB_LINE_CHART_PARTS`.

```html
<nb-line-chart [labels]="months" [series]="[{ name: 'Visits', data: visits() }]" aria-label="Visits per month" />
```

A series is `{ name, data }`, a value per label, with a `status` whose colour it takes or a `color` of its own, a
CSS colour or a theme variable, e.g. `var(--color-info-300)`, which the chart reads where it is; in a line chart,
`area: false` leaves the area under it empty, e.g. a target's, and `dashed: true` draws it dashed without points.
Its `options` are Chart.js's, over the ones its inputs give, for anything else Chart.js draws, e.g. a title, and its
`plugins` Chart.js's for this chart, e.g. one that draws a marker line; for more, `nb-chart` takes Chart.js's data
too.

### Inputs

- `area`: `boolean` — Fills the area under each line.
- `aria-label`: `string | undefined` — Names the chart, or tells what it shows, for assistive technologies.
- `axes`: `boolean` — Draws the axes, with their labels; without, e.g. a sparkline.
- `grid`: `boolean` — Draws grid lines across the chart.
- `labels`: `ReadonlyArray<string | number>` — The labels along the x axis, e.g. months.
- `legend`: `NbChartLegend` — Where the legend is; by default at the top, where there's more than one series.
- `options`: `ChartOptions<'line'>` — chart.js options of a line chart, over the ones the inputs give, for anything else chart.js draws.
- `plugins`: `Plugin<"line", AnyObject>[]` — chart.js plugins of this chart only, e.g. one that draws a marker line.
- `points`: `boolean` — Draws the values' points; without, a point shows as it's hovered.
- `series`: `ReadonlyArray<NbChartSeries>` — The lines: each a name and a value per label.
- `smooth`: `boolean` — Curves the lines between points.

## NbBarChartComponent

A bar chart of series over labels, in the theme's colours; register `NB_BAR_CHART_PARTS`.

```html
<nb-bar-chart [labels]="months" [series]="[{ name: 'Orders', data: orders() }]" aria-label="Orders per month" />
```

A series' `colors` give bars colours of their own, over its own, e.g. the current month's: `colors: [undefined,
undefined, 'var(--color-warning-500)']`. Its `options` are Chart.js's, over the ones its inputs give, for anything
else Chart.js draws, e.g. a title, and its `plugins` Chart.js's for this chart, e.g. one that draws a marker line or
a label on a bar; for more, `nb-chart` takes Chart.js's data too.

### Inputs

- `aria-label`: `string | undefined` — Names the chart, or tells what it shows, for assistive technologies.
- `axes`: `boolean` — Draws the axes, with their labels.
- `grid`: `boolean` — Draws grid lines across the chart.
- `horizontal`: `boolean` — Bars across, with the labels down the side.
- `labels`: `ReadonlyArray<string | number>` — The labels along the axis the bars stand on, e.g. months.
- `legend`: `NbChartLegend` — Where the legend is; by default at the top, where there's more than one series.
- `options`: `ChartOptions<'bar'>` — chart.js options of a bar chart, over the ones the inputs give, for anything else chart.js draws.
- `plugins`: `Plugin<"bar", AnyObject>[]` — chart.js plugins of this chart only, e.g. one that draws a marker line.
- `series`: `ReadonlyArray<NbChartSeries>` — The bars: each series a name and a value per label.
- `stacked`: `boolean` — The series' bars on top of each other.

## NbPieChartComponent

A pie, or with `doughnut` a doughnut, of slices in the theme's colours; register `NB_PIE_CHART_PARTS`.

```html
<nb-pie-chart doughnut [slices]="[{ label: 'Paid', value: 42 }, { label: 'Due', value: 8 }]" aria-label="Invoices" />
```

Its `options` are Chart.js's, over the ones its inputs give, for anything else Chart.js draws, e.g. a title, and its
`plugins` Chart.js's for this chart, e.g. one that draws a marker line; for more, `nb-chart` takes Chart.js's data
too.

### Inputs

- `aria-label`: `string | undefined` — Names the chart, or tells what it shows, for assistive technologies.
- `doughnut`: `boolean` — A ring rather than a pie.
- `legend`: `NbChartLegend` — Where the legend is; by default beside the pie.
- `options`: `ChartOptions<'pie' | 'doughnut'>` — chart.js options of a pie or doughnut, over the ones the inputs give, for anything else chart.js draws.
- `plugins`: `Plugin<"pie" | "doughnut", AnyObject>[]` — chart.js plugins of this chart only, e.g. one that writes the total in a doughnut's middle.
- `slices`: `ReadonlyArray<NbChartSlice>` — The slices: each a label and a value.

This page on the web: https://liquid-js.github.io/lyra/extras/components/chart/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
