import { booleanAttribute, Component, computed, input, InputSignal, Signal } from '@angular/core'
import { ChartData, ChartOptions, Plugin } from 'chart.js'
import { merge } from 'chart.js/helpers'
import { NbComponentOrCustomStatus } from '@liquid-js/lyr-core/base'

import { NB_CHART_PALETTE, NbChartComponent } from './chart.component'
import { NbChartColor } from './chart-theme'

/**
 * A series of a line or bar chart: its name, a value per label, and optionally the status whose colour it takes, or a
 * colour of its own.
 */
export interface NbChartSeries {
    name: string
    /** A value per label; `null` leaves a gap, as Chart.js draws it. */
    data: ReadonlyArray<number | null>
    status?: NbComponentOrCustomStatus
    /** A colour of its own, over its status's, e.g. for more series than there are statuses. */
    color?: NbChartColor
    /**
     * In a bar chart, a colour per value, over the series' own, e.g. the current month's bar in another; a value
     * without one, `undefined`, takes the series'.
     */
    colors?: ReadonlyArray<NbChartColor | undefined>
    /** In a line chart, whether the area under this line is filled, over the chart's `area`, e.g. not for a target. */
    area?: boolean
    /** In a line chart, draws this line dashed and without points, e.g. for a target or a budget. */
    dashed?: boolean
}

/**
 * A slice of a pie chart: its label, value, and optionally the status whose colour it takes, or a colour of its own,
 * e.g. a theme variable, `var(--color-info-300)`.
 */
export interface NbChartSlice {
    label: string
    value: number
    status?: NbComponentOrCustomStatus
    /** A colour of its own, over its status's, e.g. for more slices than there are statuses. */
    color?: NbChartColor
}

/** Where a chart's legend is: `auto` shows it where it tells series apart, `none` hides it. */
export type NbChartLegend = 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'none'

// A height of the shortcut's own, from CSS, is the chart's, also where the app makes the shortcut a block; a
// max-height too, where it's the flex column it is by default.
const SHORTCUT_STYLES = `
:host {
  display: flex;
  flex-direction: column;
}

nb-chart {
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
}
`

/** The legend's options: at its position, or by default, where there's more than one series. */
function legendOf(legend: NbChartLegend, auto: 'top' | 'right' | 'none') {
    const position = legend === 'auto' ? auto : legend
    return position === 'none' ? { display: false } : { display: true, position }
}

/** The axes' options: without grid lines, or without the axes at all, e.g. for a sparkline. */
function axesOf(grid: boolean, axes: boolean, stacked = false) {
    const axis = { stacked, ...(axes ? {} : { display: false }), ...(grid ? {} : { grid: { display: false } }) }
    return { x: axis, y: axis }
}

/** A chart's own options, with the app's chart.js options over them. */
function withOwn<T extends object>(base: T, own: object | undefined): T {
    return own ? (merge({}, [base, own]) as T) : base
}

/** The items' colours: their own, their status's, or the next of the palette that no other item has. */
function colorsOf(items: ReadonlyArray<{ status?: NbComponentOrCustomStatus, color?: NbChartColor }>): NbChartColor[] {
    const taken = new Set(items.map((item) => item.color ?? item.status).filter((color) => color !== undefined))
    const free = NB_CHART_PALETTE.filter((color) => !taken.has(color))
    const palette = free.length ? free : NB_CHART_PALETTE
    let next = 0
    return items.map((item) => item.color ?? item.status ?? palette[next++ % palette.length])
}

/**
 * A line chart of series over labels, in the theme's colours; register `NB_LINE_CHART_PARTS`.
 *
 * ```html
 * <nb-line-chart [labels]="months" [series]="[{ name: 'Visits', data: visits() }]" aria-label="Visits per month" />
 * ```
 *
 * A series is `{ name, data }`, a value per label, with a `status` whose colour it takes or a `color` of its own, a
 * CSS colour or a theme variable, e.g. `var(--color-info-300)`, which the chart reads where it is; in a line chart,
 * `area: false` leaves the area under it empty, e.g. a target's, and `dashed: true` draws it dashed without points.
 * Its `options` are Chart.js's, over the ones its inputs give, for anything else Chart.js draws, e.g. a title, and its
 * `plugins` Chart.js's for this chart, e.g. one that draws a marker line; for more, `nb-chart` takes Chart.js's data
 * too.
 *
 * @playground Line chart
 * ```html
 * <nb-line-chart aria-label="Visits and sign-ups per month" />
 * ```
 * @providers provideNbCharts(...NB_LINE_CHART_PARTS)
 */
@Component({
    selector: 'nb-line-chart',
    template: '<nb-chart type="line" [data]="data()" [options]="chartOptions()" [plugins]="plugins()" [palette]="palette()" [aria-label]="ariaLabel()" />',
    styles: SHORTCUT_STYLES,
    imports: [NbChartComponent]
})
export class NbLineChartComponent {
    /**
     * The labels along the x axis, e.g. months.
     *
     * @sample ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
     */
    readonly labels = input<ReadonlyArray<string | number>>([])

    /**
     * The lines: each a name and a value per label.
     *
     * @sample [{ "name": "Visits", "data": [120, 190, 150, 220, 260, 240] }, { "name": "Sign-ups", "data": [40, 62, 55, 80, 96, 90] }]
     */
    readonly series = input<ReadonlyArray<NbChartSeries>>([])

    /** Fills the area under each line. */
    readonly area = input(false, { transform: booleanAttribute })

    /** Curves the lines between points. */
    readonly smooth = input(false, { transform: booleanAttribute })

    /** Draws the values' points; without, a point shows as it's hovered. */
    readonly points = input(true, { transform: booleanAttribute })

    /** Where the legend is; by default at the top, where there's more than one series. */
    readonly legend = input<NbChartLegend>('auto')

    /** Draws grid lines across the chart. */
    readonly grid = input(true, { transform: booleanAttribute })

    /** Draws the axes, with their labels; without, e.g. a sparkline. */
    readonly axes = input(true, { transform: booleanAttribute })

    /** chart.js options of a line chart, over the ones the inputs give, for anything else chart.js draws. */
    readonly options: InputSignal<ChartOptions<'line'> | undefined> = input<ChartOptions<'line'>>()

    /** chart.js plugins of this chart only, e.g. one that draws a marker line. */
    readonly plugins: InputSignal<Array<Plugin<'line'>>> = input(new Array<Plugin<'line'>>())

    /** Names the chart, or tells what it shows, for assistive technologies. */
    readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' })

    protected readonly palette = computed(() => colorsOf(this.series()))

    protected readonly data: Signal<ChartData<'line'>> = computed(() => ({
        labels: [...this.labels()],
        datasets: this.series().map((series) => ({
            label: series.name,
            data: [...series.data],
            fill: (series.area ?? this.area()) ? 'origin' : false,
            tension: this.smooth() ? 0.4 : 0,
            ...(series.dashed ? { borderDash: [6, 4], borderWidth: 2, pointRadius: 0, pointHoverRadius: 0 } : {})
        }))
    }))

    protected readonly chartOptions: Signal<ChartOptions<'line'>> = computed(() =>
        withOwn<ChartOptions<'line'>>(
            {
                scales: axesOf(this.grid(), this.axes()),
                ...(this.points() ? {} : { elements: { point: { radius: 0 } } }),
                plugins: { legend: legendOf(this.legend(), this.series().length > 1 ? 'top' : 'none') }
            },
            this.options()
        )
    )
}

/**
 * A bar chart of series over labels, in the theme's colours; register `NB_BAR_CHART_PARTS`.
 *
 * ```html
 * <nb-bar-chart [labels]="months" [series]="[{ name: 'Orders', data: orders() }]" aria-label="Orders per month" />
 * ```
 *
 * A series' `colors` give bars colours of their own, over its own, e.g. the current month's: `colors: [undefined,
 * undefined, 'var(--color-warning-500)']`. Its `options` are Chart.js's, over the ones its inputs give, for anything
 * else Chart.js draws, e.g. a title, and its `plugins` Chart.js's for this chart, e.g. one that draws a marker line or
 * a label on a bar; for more, `nb-chart` takes Chart.js's data too.
 *
 * @playground Bar chart
 * ```html
 * <nb-bar-chart aria-label="Orders and returns per month" />
 * ```
 * @providers provideNbCharts(...NB_BAR_CHART_PARTS)
 */
@Component({
    selector: 'nb-bar-chart',
    template: '<nb-chart type="bar" [data]="data()" [options]="chartOptions()" [plugins]="plugins()" [palette]="palette()" [aria-label]="ariaLabel()" />',
    styles: SHORTCUT_STYLES,
    imports: [NbChartComponent]
})
export class NbBarChartComponent {
    /**
     * The labels along the axis the bars stand on, e.g. months.
     *
     * @sample ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
     */
    readonly labels = input<ReadonlyArray<string | number>>([])

    /**
     * The bars: each series a name and a value per label.
     *
     * @sample [{ "name": "Orders", "data": [48, 62, 55, 71, 80, 76] }, { "name": "Returns", "data": [6, 9, 4, 8, 7, 5] }]
     */
    readonly series = input<ReadonlyArray<NbChartSeries>>([])

    /** Bars across, with the labels down the side. */
    readonly horizontal = input(false, { transform: booleanAttribute })

    /** The series' bars on top of each other. */
    readonly stacked = input(false, { transform: booleanAttribute })

    /** Where the legend is; by default at the top, where there's more than one series. */
    readonly legend = input<NbChartLegend>('auto')

    /** Draws grid lines across the chart. */
    readonly grid = input(true, { transform: booleanAttribute })

    /** Draws the axes, with their labels. */
    readonly axes = input(true, { transform: booleanAttribute })

    /** chart.js options of a bar chart, over the ones the inputs give, for anything else chart.js draws. */
    readonly options: InputSignal<ChartOptions<'bar'> | undefined> = input<ChartOptions<'bar'>>()

    /** chart.js plugins of this chart only, e.g. one that draws a marker line. */
    readonly plugins: InputSignal<Array<Plugin<'bar'>>> = input(new Array<Plugin<'bar'>>())

    /** Names the chart, or tells what it shows, for assistive technologies. */
    readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' })

    // A series with a colour per bar has its own where it gives none.
    protected readonly palette = computed(() => {
        const series = this.series()
        return colorsOf(series).map((color, index) => {
            const colors = series[index]?.colors
            return colors ? series[index].data.map((_, value) => colors[value] ?? color) : color
        })
    })

    protected readonly data: Signal<ChartData<'bar'>> = computed(() => ({
        labels: [...this.labels()],
        datasets: this.series().map((series) => ({ label: series.name, data: [...series.data] }))
    }))

    protected readonly chartOptions: Signal<ChartOptions<'bar'>> = computed(() =>
        withOwn<ChartOptions<'bar'>>(
            {
                indexAxis: this.horizontal() ? 'y' : 'x',
                scales: axesOf(this.grid(), this.axes(), this.stacked()),
                plugins: { legend: legendOf(this.legend(), this.series().length > 1 ? 'top' : 'none') }
            },
            this.options()
        )
    )
}

/**
 * A pie, or with `doughnut` a doughnut, of slices in the theme's colours; register `NB_PIE_CHART_PARTS`.
 *
 * ```html
 * <nb-pie-chart doughnut [slices]="[{ label: 'Paid', value: 42 }, { label: 'Due', value: 8 }]" aria-label="Invoices" />
 * ```
 *
 * Its `options` are Chart.js's, over the ones its inputs give, for anything else Chart.js draws, e.g. a title, and its
 * `plugins` Chart.js's for this chart, e.g. one that draws a marker line; for more, `nb-chart` takes Chart.js's data
 * too.
 *
 * @playground Pie chart
 * ```html
 * <nb-pie-chart aria-label="Traffic by source" />
 * ```
 * @providers provideNbCharts(...NB_PIE_CHART_PARTS)
 */
@Component({
    selector: 'nb-pie-chart',
    template: `
    <nb-chart
      [type]="doughnut() ? 'doughnut' : 'pie'"
      [data]="data()"
      [options]="chartOptions()"
      [plugins]="plugins()"
      [palette]="palette()"
      [aria-label]="ariaLabel()"
    />
  `,
    styles: SHORTCUT_STYLES,
    imports: [NbChartComponent]
})
export class NbPieChartComponent {
    /**
     * The slices: each a label and a value.
     *
     * @sample [{ "label": "Search", "value": 46 }, { "label": "Direct", "value": 28 }, { "label": "Social", "value": 16 }, { "label": "Email", "value": 10 }]
     */
    readonly slices = input<ReadonlyArray<NbChartSlice>>([])

    /** A ring rather than a pie. */
    readonly doughnut = input(false, { transform: booleanAttribute })

    /** Where the legend is; by default beside the pie. */
    readonly legend = input<NbChartLegend>('auto')

    /** chart.js options of a pie or doughnut, over the ones the inputs give, for anything else chart.js draws. */
    readonly options: InputSignal<ChartOptions<'pie' | 'doughnut'> | undefined> = input<ChartOptions<'pie' | 'doughnut'>>()

    /** chart.js plugins of this chart only, e.g. one that writes the total in a doughnut's middle. */
    readonly plugins: InputSignal<Array<Plugin<'pie' | 'doughnut'>>> = input(new Array<Plugin<'pie' | 'doughnut'>>())

    /** Names the chart, or tells what it shows, for assistive technologies. */
    readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' })

    protected readonly palette = computed(() => colorsOf(this.slices()))

    // Wider than tall, with the legend beside it, so it sits in a card as the other charts do.
    protected readonly chartOptions: Signal<ChartOptions<'pie' | 'doughnut'>> = computed(() =>
        withOwn<ChartOptions<'pie' | 'doughnut'>>({ aspectRatio: 2, plugins: { legend: legendOf(this.legend(), 'right') } }, this.options())
    )

    protected readonly data: Signal<ChartData<'pie' | 'doughnut'>> = computed(() => ({
        labels: this.slices().map((slice) => slice.label),
        datasets: [{ data: this.slices().map((slice) => slice.value) }]
    }))
}
