import {
    afterNextRender,
    afterRenderEffect,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    EnvironmentProviders,
    inject,
    input,
    InputSignal,
    makeEnvironmentProviders,
    provideEnvironmentInitializer,
    signal,
    untracked,
    viewChild,
    Signal,
    WritableSignal
} from '@angular/core'
import {
    ArcElement,
    BarController,
    BarElement,
    CategoryScale,
    Chart,
    ChartComponentLike,
    ChartConfiguration,
    ChartData,
    ChartOptions,
    ChartType,
    DoughnutController,
    Filler,
    Legend,
    LinearScale,
    LineController,
    LineElement,
    PieController,
    Plugin,
    PointElement,
    Tooltip
} from 'chart.js'
import { merge } from 'chart.js/helpers'
import { NbJSThemesRegistry, NbThemeService, NbThemeStyleChanges } from '@liquid-js/lyr-core/base'

import { NbChartColor, NbChartTheme, nbReadChartTheme } from './chart-theme'

/** What line charts need from chart.js, for `provideNbCharts`. */
export const NB_LINE_CHART_PARTS: ChartComponentLike[] = [
    LineController,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Filler,
    Legend,
    Tooltip
]

/** What bar charts need from chart.js, for `provideNbCharts`. */
export const NB_BAR_CHART_PARTS: ChartComponentLike[] = [
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
    Legend,
    Tooltip
]

/** What pie and doughnut charts need from chart.js, for `provideNbCharts`. */
export const NB_PIE_CHART_PARTS: ChartComponentLike[] = [
    PieController,
    DoughnutController,
    ArcElement,
    Legend,
    Tooltip
]

/**
 * Registers the chart.js controllers, elements, scales and plugins an app's charts use, so the rest stays out of its
 * bundle; `provideNbCharts(...registerables)` registers all of them. In the `providers` of a route in a routes file
 * that `loadChildren` loads, rather than the app's, chart.js loads with that route alone, e.g. a reports page, and
 * stays out of the app's first load.
 *
 * ```ts
 * bootstrapApplication(AppComponent, {
 *   providers: [provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS)],
 * });
 * ```
 */
export function provideNbCharts(...parts: ChartComponentLike[]): EnvironmentProviders {
    return makeEnvironmentProviders([provideEnvironmentInitializer(() => Chart.register(...parts))])
}

/** The statuses whose colours datasets without their own take, in order. */
export const NB_CHART_PALETTE: NbChartColor[] = ['primary', 'success', 'info', 'warning', 'danger']

const SLICED = new Set<string>(['pie', 'doughnut', 'polarArea'])
const LINED = new Set<string>(['line', 'radar'])
const CARTESIAN = new Set<string>(['line', 'bar', 'scatter', 'bubble'])

type Writable = Record<string, unknown>

/**
 * The data, with the theme's colours where a dataset has none of its own: a line's or bar's colour, its area or fill,
 * and its points' fill. One it gives, e.g. a gradient area, stays, and the others follow its own where they'd match it,
 * e.g. a line's points its line.
 */
function themedData(type: string, data: ChartData, theme: NbChartTheme, palette: ReadonlyArray<NbChartColor | ReadonlyArray<NbChartColor>>): ChartData {
    // A dataset's colour; one given a colour per value, e.g. a bar's, has its first as its own, e.g. for a line.
    const entry = (index: number) => palette[index % palette.length] ?? 'primary'
    const color = (index: number) => {
        const own = entry(index)
        return theme.colorOf(typeof own === 'string' ? own : (own[0] ?? 'primary'))
    }
    const datasets = data.datasets.map((dataset, index) => {
        const own = dataset as unknown as Writable
        const themed: Writable = {}
        if (SLICED.has(type)) {
            themed['backgroundColor'] = dataset.data.map((_, slice) => color(slice).color)
            themed['borderColor'] = theme.surface
        } else if (LINED.has(type)) {
            const { color: main, tint } = color(index)
            themed['borderColor'] = main
            // A line in a colour of its own has Chart.js's area under it, as a tint of the palette's would clash.
            if (own['borderColor'] === undefined) {
                themed['backgroundColor'] = tint
            }
            themed['pointBackgroundColor'] = own['borderColor'] ?? main
        } else {
            const given = entry(index)
            // A colour per value, e.g. a month that stands out among the bars.
            const main = typeof given === 'string' ? color(index).color : given.map((value) => theme.colorOf(value).color)
            themed['borderColor'] = own['backgroundColor'] ?? main
            themed['backgroundColor'] = own['borderColor'] ?? main
        }
        const missing = Object.entries(themed).filter(([key]) => own[key] === undefined)
        return missing.length ? { ...dataset, ...Object.fromEntries(missing) } : dataset
    })
    return { ...data, datasets } as ChartData
}

/** The theme's text, grid, lines, tooltip and font, under the chart's own options. */
function themedOptions(type: string, options: ChartOptions | undefined, theme: NbChartTheme): ChartOptions {
    // The theme's font on each part that writes text: Chart.js takes a chart's own `font` for none of them, but its
    // global default, e.g. for an axis's ticks, the legend and the tooltip.
    const font = { family: theme.fontFamily, size: theme.fontSize, weight: theme.fontWeight }
    // A line 0 wide isn't drawn, as a canvas would keep its last width.
    const axis = {
        ticks: { color: theme.hint, font },
        title: { font },
        grid: { color: theme.grid, lineWidth: theme.gridWidth, display: theme.gridWidth > 0 },
        border: { color: theme.grid, width: theme.axisLineWidth, display: theme.axisLineWidth > 0 }
    }
    const defaults: Writable = {
        // The chart fills its element, whose height is its width over the aspect ratio unless CSS gives it one.
        maintainAspectRatio: false,
        color: theme.text,
        borderColor: theme.grid,
        font,
        elements: {
            line: { borderWidth: theme.lineWidth },
            point: { radius: theme.pointRadius },
            bar: { borderRadius: theme.barBorderRadius },
            arc: { borderWidth: theme.sliceBorderWidth }
        },
        plugins: {
            legend: { labels: { color: theme.text, font }, title: { font } },
            title: { font },
            subtitle: { font },
            tooltip: {
                titleFont: { family: theme.fontFamily },
                bodyFont: { family: theme.fontFamily },
                footerFont: { family: theme.fontFamily },
                backgroundColor: theme.tooltipBackground,
                titleColor: theme.tooltipText,
                bodyColor: theme.tooltipText,
                footerColor: theme.tooltipText
            }
        }
    }
    if (CARTESIAN.has(type)) {
        // Every scale the chart has, e.g. a second y axis of its own, and chart.js's x and y where it has none of its own
        // on that axis, as a scale given options is drawn.
        const own = Object.entries((options?.scales as Record<string, Writable | undefined> | undefined) ?? {})
        const axisOf = ([id, scale]: [string, Writable | undefined]) =>
            scale?.['axis'] ?? (['left', 'right'].includes(String(scale?.['position'])) ? 'y' : ['top', 'bottom'].includes(String(scale?.['position'])) ? 'x' : id[0])
        const ids = new Set([
            ...own.map(([id]) => id),
            ...['x', 'y'].filter((axisName) => !own.some((entry) => entry[0] !== axisName && axisOf(entry) === axisName))
        ])
        defaults['scales'] = Object.fromEntries([...ids].map((id) => [id, axis]))
    } else if (type === 'radar' || type === 'polarArea') {
        defaults['scales'] = { r: { ...axis, angleLines: { color: theme.grid }, pointLabels: { color: theme.text, font } } }
    }
    return merge({}, [defaults, options ?? {}]) as ChartOptions
}

/**
 * A [Chart.js](https://www.chartjs.org/docs/latest/) chart in the theme's colours, font and lines, which follows the
 * theme and the content size as they change:
 *
 * ```html
 * <nb-chart type="bar" [data]="{ labels: months, datasets: [{ label: 'Orders', data: orders() }] }"
 *   aria-label="Orders per month" />
 * ```
 *
 * @stacked-example(Showcase, chart/chart-showcase.component)
 *
 * It's all of Chart.js: `type`, `data`, `options` and `plugins` are Chart.js's, with its types, so every chart type,
 * scale, interaction, animation and plugin Chart.js has, or one of the app's own, draws here, and the chart updates
 * when they change. `chart()` is the Chart.js chart, e.g. to export it as an image. A data visualisation needn't fit
 * the common charts: mix datasets, add scales, write a plugin. A plugin draws in the theme with `nbReadChartTheme`, the
 * theme where the chart is, as the chart draws with it, e.g. `nbReadChartTheme(chart.canvas).colorOf('success').tint`:
 * a canvas can't read CSS variables itself. The chart draws again as the theme or its fonts load or change, and its
 * plugins with it.
 * @stacked-example(Chart.js options and plugins, chart/chart-chartjs.component)
 *
 * Datasets get the colours of the statuses in `palette` (primary, success, info, warning, danger), in the datasets'
 * order, whichever Chart.js `order` draws them in; slices of a pie or doughnut each get one. A colour a dataset gives
 * stays, and only the ones it leaves out come from the palette: a line with a gradient area of its own, a scriptable
 * `backgroundColor`, still takes its line's colour from it. Text, axes, grid lines, lines, points, bars, slices,
 * tooltips and the font come from the theme's `chart-*` variables, under the chart's own options: a theme sets them for
 * all of an app's charts, and CSS variables on an element for the charts in it.
 * @stacked-example(Styled, chart/chart-styled.component)
 *
 * Two things Chart.js does that surprise: a legend with `usePointStyle` draws each marker as the dataset's points, so
 * `pointStyle: 'line'` is as thick as `pointBorderWidth`, and none where the points have no border; and a scale's
 * `stepSize` gives way where `max` isn't a whole number of steps from `min`, e.g. ticks every 315 for a `max` of 1260
 * and a `stepSize` of 300: ticks at values of your own are the scale's `afterBuildTicks`. Chart.js also animates a
 * chart as it's drawn and as its data or size change, for about a second, so a screenshot taken at once has its bars
 * flat or its lines low: `options: { animation: false }` draws it at once.
 *
 * Register the Chart.js parts the app's charts use with `provideNbCharts`, e.g. `NB_LINE_CHART_PARTS`, or Chart.js's
 * own, e.g. `ScatterController` or `RadialLinearScale`, in the app's providers or a route's:
 * ```ts
 * bootstrapApplication(AppComponent, {
 *   providers: [provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS)],
 * });
 * ```
 *
 * A chart is drawn on a canvas, which assistive technologies see as an image: name it, or describe what it shows,
 * with `aria-label`.
 *
 * It's as wide as its element, and as tall as CSS makes it, e.g. `height: 12rem` on `nb-chart` or `nb-bar-chart`, or
 * a grid row it stretches in; without a height, its width over Chart.js's `aspectRatio`, 2, or 1 for a pie, doughnut,
 * polar area or radar chart.
 *
 * For common charts, `nb-line-chart`, `nb-bar-chart` and `nb-pie-chart` take labels and series instead, with inputs
 * for the legend, grid, axes and points; their `options` are Chart.js's too, over the ones the inputs give.
 *
 * ### Installation
 *
 * Install [`chart.js`](https://www.npmjs.com/package/chart.js), which draws the charts, and import `NbChartComponent`
 * from `@liquid-js/lyr-extras/chart`:
 *
 * ```bash
 * npm install chart.js
 * ```
 * @providers provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS, ...NB_PIE_CHART_PARTS)
 * @styles
 *
 * chart-text-color:
 * chart-text-font-family:
 * chart-text-font-size:
 * chart-text-font-weight:
 * chart-axis-text-color:
 * chart-axis-line-width:
 * chart-grid-color:
 * chart-grid-width:
 * chart-line-width:
 * chart-point-radius:
 * chart-bar-border-radius:
 * chart-slice-border-width:
 * chart-tooltip-background-color:
 * chart-tooltip-text-color:
 */
@Component({
    selector: 'nb-chart',
    template: '<canvas #canvas role="img" [attr.aria-label]="ariaLabel() ?? null"></canvas>',
    host: {
        '[style.--nb-chart-aspect-ratio]': 'aspectRatio()'
    },
    styles: `
    :host {
      display: block;
      position: relative;
    }

    /* The height a chart has without one of its own: its width over the aspect ratio. */
    :host::before {
      content: '';
      display: block;
      aspect-ratio: var(--nb-chart-aspect-ratio);
      max-height: 100%;
    }

    canvas {
      position: absolute;
      inset: 0;
    }
  `
})
export class NbChartComponent<TType extends ChartType = ChartType> {
    /**
     * The chart's type, e.g. `line`, `bar` or `pie`.
     *
     * @control select line, bar, pie, doughnut
     */
    readonly type: InputSignal<TType> = input.required<TType>()

    /**
     * The chart's labels and datasets.
     *
     * @sample { "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], "datasets": [{ "label": "Visits", "data": [120, 190, 150, 220, 260, 240] }, { "label": "Sign-ups", "data": [40, 62, 55, 80, 96, 90] }] }
     */
    readonly data: InputSignal<ChartData<TType>> = input.required<ChartData<TType>>()

    /** chart.js options, over the theme's. */
    readonly options: InputSignal<ChartOptions<TType> | undefined> = input<ChartOptions<TType>>()

    /** chart.js plugins of this chart only. Another array makes the chart anew, as chart.js takes them only then. */
    readonly plugins: InputSignal<Array<Plugin<TType>>> = input(new Array<Plugin<TType>>())

    /**
     * The colours datasets without their own take, in order: statuses, or CSS colours (`NbChartColor`); for a dataset
     * of bars, a colour per value too, e.g. one bar that stands out.
     */
    readonly palette = input<ReadonlyArray<NbChartColor | ReadonlyArray<NbChartColor>>>(NB_CHART_PALETTE)

    /** Names the chart, or tells what it shows, for assistive technologies. */
    readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' })

    protected readonly drawn: WritableSignal<Chart<TType> | undefined> = signal<Chart<TType> | undefined>(undefined)
    /** The chart.js chart, once it's drawn. */
    readonly chart: Signal<Chart<TType> | undefined> = this.drawn.asReadonly()

    protected readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas')

    /** Width over height, without a height of its own: the options', or Chart.js's for the type, 1 for a pie, else 2. */
    protected readonly aspectRatio: Signal<number> = computed(() => {
        const type: string = this.type()
        const overrides = Chart.overrides as Record<string, { aspectRatio?: number } | undefined>
        return (this.options() as ChartOptions | undefined)?.aspectRatio ?? overrides[type]?.aspectRatio ?? 2
    })

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        const themeService = inject(NbThemeService, { optional: true })
        const jsThemes = inject(NbJSThemesRegistry, { optional: true })
        // The theme's variables, which may change without another theme, e.g. as an app sets one.
        const themeStyle = inject(NbThemeStyleChanges).changes
        const destroyRef = inject(DestroyRef)

        // Text drawn before the theme's fonts load is in a fallback font, which a canvas keeps: it's drawn again as they
        // load.
        const fontsLoaded = signal(0)
        afterNextRender(() => {
            const fonts = host.ownerDocument.fonts as FontFaceSet | undefined
            if (!fonts) {
                return
            }
            const loaded = () => fontsLoaded.update((count) => count + 1)
            fonts.addEventListener('loadingdone', loaded)
            void fonts.ready.then(loaded)
            destroyRef.onDestroy(() => fonts.removeEventListener('loadingdone', loaded))
        })

        // The plugins the chart was made with: chart.js takes them only as it makes a chart.
        let drawnPlugins: Plugin[] | undefined
        // Drawn in the browser only, once rendered with the theme in place, and again as the theme changes.
        afterRenderEffect(() => {
            fontsLoaded()
            const themeName = themeService?.theme()
            themeService?.contentSize()
            themeStyle()
            const type: string = this.type()
            const data = this.data() as ChartData
            const options = this.options() as ChartOptions | undefined
            const plugins = this.plugins() as Plugin[]
            const palette = this.palette()

            const theme = nbReadChartTheme(host, themeName && jsThemes?.has(themeName) ? jsThemes.get(themeName) : undefined)
            const config = {
                type,
                data: themedData(type, data, theme, palette),
                options: themedOptions(type, options, theme),
                plugins
            } as ChartConfiguration

            untracked(() => {
                let chart = this.chart() as Chart | undefined
                // chart.js can't change a chart's type or plugins in place.
                if (chart && ((chart.config as ChartConfiguration).type !== type || plugins !== drawnPlugins)) {
                    chart.destroy()
                    chart = undefined
                }
                if (chart) {
                    chart.data = config.data
                    chart.options = config.options ?? {}
                    chart.update()
                } else {
                    drawnPlugins = plugins
                    this.drawn.set(new Chart(this.canvas().nativeElement, config) as unknown as Chart<TType>)
                }
            })
        })

        destroyRef.onDestroy(() => this.chart()?.destroy())
    }
}
