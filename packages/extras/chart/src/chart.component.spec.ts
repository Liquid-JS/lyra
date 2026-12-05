import { Component, signal } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ChartData, ChartType, Plugin } from 'chart.js'

import { NbThemeModule, NbThemeService } from '@liquid-js/lyr-core'
import {
    NB_BAR_CHART_PARTS,
    NB_LINE_CHART_PARTS,
    NB_PIE_CHART_PARTS,
    NbBarChartComponent,
    NbChartComponent,
    NbChartSeries,
    NbChartSlice,
    NbLineChartComponent,
    NbPieChartComponent,
    provideNbCharts
} from '@liquid-js/lyr-extras/chart'

@Component({
    template: `
    <div [style.width]="width()">
      <nb-chart class="plain" [type]="type()" [data]="data()" [plugins]="plainPlugins()" aria-label="Orders per month" />
      <nb-line-chart class="line" area [labels]="['Jan', 'Feb']" [series]="series()" aria-label="Visits" />
      <nb-line-chart class="target" area [labels]="['Jan', 'Feb']" [series]="targetSeries" />
      <nb-bar-chart class="bar" horizontal stacked [labels]="['Jan', 'Feb']" [series]="series()" />
      <nb-pie-chart class="pie" doughnut [slices]="[{ label: 'Paid', value: 3, status: 'success' }, { label: 'Due', value: 1 }]" />
      <nb-pie-chart class="colours" style="--test-teal: #0e7490" [slices]="colourSlices" />
      <nb-bar-chart class="spot" style="--test-spot: #e4572e" [labels]="['Oct', 'Nov', 'Dec']" [series]="spotSeries" />
      <nb-pie-chart class="custom" style="--color-tertiary-default: rgb(10, 20, 30)" [slices]="customSlices" />
      <nb-line-chart class="spark" legend="bottom" [points]="false" [grid]="false" [axes]="false"
        [options]="{ plugins: { tooltip: { enabled: false } } }" [plugins]="[marker]" [labels]="['Jan', 'Feb']" [series]="series()" />
      <nb-pie-chart class="legendless" legend="none" [slices]="customSlices" />
      <nb-chart class="scales" type="bar" [data]="scaledData" [options]="{ scales: { amount: { position: 'left' } } }" />
      <nb-chart class="tall" style="height: 12rem" type="bar" [data]="scaledData" />
      <nb-bar-chart class="short" style="height: 6rem" [labels]="['Jan', 'Feb']" [series]="series()" />
      <nb-line-chart class="block" style="display: block; height: 5rem" [labels]="['Jan', 'Feb']" [series]="series()" />
      <nb-chart class="wide" type="bar" [data]="scaledData" [options]="{ aspectRatio: 3 }" />
    </div>
  `,
    imports: [NbChartComponent, NbLineChartComponent, NbBarChartComponent, NbPieChartComponent]
})
class ChartHostComponent {
    // A plugin of one chart's own, e.g. one that draws a marker line.
    readonly marker = { id: 'marker', afterDraw: vi.fn() }
    // More slices than statuses: two with colours of their own, one a CSS variable where the chart is.
    readonly colourSlices: NbChartSlice[] = [
        { label: 'Groceries', value: 5, status: 'primary' },
        { label: 'Dining', value: 4, color: '#7c3aed' },
        { label: 'Transport', value: 3, color: 'var(--test-teal)' },
        { label: 'Utilities', value: 2 }
    ]
    // One bar in a colour of its own, e.g. the current month's.
    readonly spotSeries: NbChartSeries[] = [{ name: 'Sales', data: [3, 4, 2], colors: [undefined, undefined, 'var(--test-spot)'] }]
    // A custom status, whose colour the app's theme has.
    readonly customSlices: NbChartSlice[] = [{ label: 'Other', value: 1, status: 'tertiary' }]
    // A target to reach, as a dashed line without an area in a chart that has areas.
    readonly targetSeries: NbChartSeries[] = [
        { name: 'Visits', data: [10, 20] },
        { name: 'Target', data: [15, 15], status: 'basic', area: false, dashed: true }
    ]
    // A dataset on a scale of the chart's own.
    readonly scaledData: ChartData = { labels: ['Jan'], datasets: [{ label: 'Amount', data: [1], yAxisID: 'amount' }] }
    readonly plainPlugins = signal<Plugin[]>([])
    readonly width = signal('30rem')
    readonly type = signal<ChartType>('bar')
    readonly data = signal<ChartData>({
        labels: ['Jan', 'Feb'],
        datasets: [
            { label: 'Online', data: [4, 5] },
            { label: 'In store', data: [2, 3] },
            { label: 'Own colour', data: [1, 1], backgroundColor: '#123456' }
        ]
    })
    readonly series = signal<NbChartSeries[]>([
        { name: 'Visits', data: [10, 20] },
        { name: 'Sign-ups', data: [1, 2], status: 'danger' }
    ])
}

describe('nb-chart', () => {
    let fixture: ComponentFixture<ChartHostComponent>
    let host: ChartHostComponent

    const chartOf = (selector: string) => {
        const element = fixture.nativeElement.querySelector(`${selector} nb-chart, nb-chart${selector}`) as HTMLElement
        return (window as unknown as { ng: { getComponent: (el: Element) => NbChartComponent } }).ng
            .getComponent(element)
            .chart()
    }
    const typeOf = (selector: string) => (chartOf(selector)?.config as { type?: string } | undefined)?.type
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [NbThemeModule.forRoot({ name: 'default' }), ChartHostComponent],
            providers: [provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS, ...NB_PIE_CHART_PARTS)]
        })
        fixture = TestBed.createComponent(ChartHostComponent)
        host = fixture.componentInstance
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => fixture.destroy())

    it('should draw on a canvas named for assistive technologies', () => {
        const canvas = fixture.nativeElement.querySelector('nb-chart.plain canvas') as HTMLCanvasElement
        expect(canvas.getAttribute('role')).toBe('img')
        expect(canvas.getAttribute('aria-label')).toBe('Orders per month')
        expect(typeOf('.plain')).toBe('bar')
    })

    it('should give datasets without colours the theme\'s status colours, and keep their own', () => {
        const datasets = chartOf('.plain')?.data.datasets ?? []
        // The default theme's primary and success, here from its JS theme.
        expect(datasets[0].backgroundColor).toBe('#3469d1')
        expect(datasets[1].backgroundColor).toBe('#03ce86')
        expect(datasets[2].backgroundColor).toBe('#123456')
        const options = chartOf('.plain')?.options as { plugins: { legend: { labels: { color: string } } } }
        expect(options.plugins.legend.labels.color).toBe('#1a2138')
    })

    it('should update with its data, and draw a new chart for a new type', async () => {
        const first = chartOf('.plain')
        host.data.update((data) => ({ ...data, datasets: [{ label: 'Online', data: [9, 9] }] }))
        await render()
        expect(chartOf('.plain')).toBe(first)
        expect(chartOf('.plain')?.data.datasets[0].data).toEqual([9, 9])

        host.type.set('line')
        await render()
        expect(chartOf('.plain')).not.toBe(first)
        expect(typeOf('.plain')).toBe('line')
        // A line takes the colour, with a tint under it.
        expect(chartOf('.plain')?.data.datasets[0].borderColor).toBe('#3469d1')
        expect(chartOf('.plain')?.data.datasets[0].backgroundColor).toBe('rgba(52, 105, 209, 0.16)')
    })

    it('should draw a new chart for new plugins, which chart.js takes only as it makes one', async () => {
        const first = chartOf('.plain')
        const line = { id: 'line', afterDraw: () => undefined }
        host.plainPlugins.set([line])
        await render()
        expect(chartOf('.plain')).not.toBe(first)
        expect(chartOf('.plain')?.config.plugins).toContain(line)

        const second = chartOf('.plain')
        host.data.update((data) => ({ ...data, labels: ['Mar', 'Apr'] }))
        await render()
        expect(chartOf('.plain')).toBe(second)
    })

    it('should fill in only the colours a dataset leaves out', async () => {
        const area = () => 'rgba(1, 2, 3, 0.5)'
        host.type.set('line')
        host.data.set({ labels: ['Jan', 'Feb'], datasets: [{ label: 'Gradient', data: [1, 2], backgroundColor: area }, { label: 'Own line', data: [2, 3], borderColor: '#123456' }] })
        await render()
        const [gradient, line] = (chartOf('.plain')?.data.datasets ?? []) as unknown as Array<Record<string, unknown>>
        // Its own area stays, and its line and points take the palette's first colour.
        expect(gradient['backgroundColor']).toBe(area)
        expect(gradient['borderColor']).toBe('#3469d1')
        expect(gradient['pointBackgroundColor']).toBe('#3469d1')
        // A line of its own colour has points of that colour, and no tint of another under it.
        expect(line['borderColor']).toBe('#123456')
        expect(line['pointBackgroundColor']).toBe('#123456')
        expect(line['backgroundColor']).toBeUndefined()
    })

    it('should write its ticks and legend in the theme\'s font, not Chart.js\'s default', () => {
        const chart = chartOf('.line')
        const family = (chart?.options as { font: { family: string } }).font.family
        expect(family).not.toContain('Helvetica Neue')
        const ticks = (chart?.scales['x']?.options as unknown as { ticks: { font: { family: string } } }).ticks
        expect(ticks.font.family).toBe(family)
        const legend = chart?.legend?.options.labels as unknown as { font: { family: string } }
        expect(legend.font.family).toBe(family)
    })

    it('should grow and shrink with its container', async () => {
        const width = () =>
            (fixture.nativeElement.querySelector('nb-chart.plain canvas') as HTMLCanvasElement).getBoundingClientRect().width
        const narrow = width()
        host.width.set('40rem')
        await render()
        await expect.poll(width).toBeCloseTo((narrow * 40) / 30, -1)
        host.width.set('30rem')
        await render()
        await expect.poll(width).toBeCloseTo(narrow, -1)
    })

    it('should be as tall as its CSS makes it, or its width over the aspect ratio, 1 for a pie', async () => {
        const height = (selector: string) => {
            const element = fixture.nativeElement.querySelector(selector) as HTMLElement
            const canvas = element.querySelector('canvas') as HTMLCanvasElement
            return [element.getBoundingClientRect().height, canvas.getBoundingClientRect().height]
        }
        const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        await frames()
        const width = (fixture.nativeElement.querySelector('nb-chart.plain') as HTMLElement).getBoundingClientRect().width
        expect(height('nb-chart.tall')).toEqual([192, 192])
        expect(height('nb-bar-chart.short')).toEqual([96, 96])
        // Also where the app makes it a block.
        expect(height('nb-line-chart.block')).toEqual([80, 80])
        expect(height('nb-chart.plain')[1]).toBeCloseTo(width / 2, 0)
        expect(height('nb-chart.wide')[1]).toBeCloseTo(width / 3, 0)
        expect(height('nb-pie-chart.pie')[1]).toBeCloseTo(width / 2, 0)
        host.type.set('pie')
        await render()
        await frames()
        expect(height('nb-chart.plain')[1]).toBeCloseTo(width, 0)
    })

    it('should draw series and slices in colours of their own, a CSS variable as its value where the chart is', () => {
        const pie = chartOf('.colours')
        // The first free status after the ones taken, primary here, is success.
        expect(pie?.data.datasets[0].backgroundColor).toEqual(['#3469d1', '#7c3aed', '#0e7490', '#03ce86'])
        // A bar of its own colour, the others the series'.
        expect(chartOf('.spot')?.data.datasets[0].backgroundColor).toEqual(['#3469d1', '#3469d1', '#e4572e'])
    })

    it('should follow the theme as it changes', async () => {
        TestBed.inject(NbThemeService).changeTheme('dark')
        await render()
        const options = chartOf('.plain')?.options as { plugins: { legend: { labels: { color: string } } } }
        // The dark theme's text.
        expect(options.plugins.legend.labels.color).toBe('#ffffff')
    })

    it('should follow the theme\'s variables as an app changes them, and draw tooltips as the theme\'s', async () => {
        const tooltip = () =>
            (chartOf('.plain')?.options as { plugins: { tooltip: { backgroundColor: string, bodyColor: string } } }).plugins
                .tooltip
        document.body.style.setProperty('--text-basic-color', 'rgb(1, 2, 3)')
        document.body.style.setProperty('--tooltip-background-color', 'rgb(4, 5, 6)')
        document.body.style.setProperty('--tooltip-text-color', 'rgb(7, 8, 9)')
        try {
            await expect
                .poll(async () => {
                    await render()
                    return (chartOf('.plain')?.options as { plugins: { legend: { labels: { color: string } } } }).plugins.legend
                        .labels.color
                })
                .toBe('rgb(1, 2, 3)')
            expect(tooltip().backgroundColor).toBe('rgb(4, 5, 6)')
            expect(tooltip().bodyColor).toBe('rgb(7, 8, 9)')
        } finally {
            ['--text-basic-color', '--tooltip-background-color', '--tooltip-text-color'].forEach((name) =>
                document.body.style.removeProperty(name)
            )
        }
    })

    it('should draw a custom status in its theme colour', () => {
        expect(chartOf('.custom')?.data.datasets[0].backgroundColor).toEqual(['rgb(10, 20, 30)'])
    })

    it('should make line, bar and pie charts of series and slices, in their statuses\' colours', () => {
        const line = chartOf('.line')
        expect(typeOf('.line')).toBe('line')
        expect(line?.data.labels).toEqual(['Jan', 'Feb'])
        expect(line?.data.datasets.map((dataset) => [dataset.label, dataset.borderColor])).toEqual([
            ['Visits', '#3469d1'],
            ['Sign-ups', '#ff3d71']
        ])
        expect((line?.data.datasets[0] as { fill?: unknown }).fill).toBe('origin')

        // A series without an area of its own, in basic's colour: the hint's, as a line can be seen in it.
        const target = chartOf('.target')?.data.datasets ?? []
        expect(target.map((dataset) => (dataset as { fill?: unknown }).fill)).toEqual(['origin', false])
        expect(target[1].borderColor).toBe('#8f9bb3')
        expect(target[1]).toEqual(expect.objectContaining({ borderDash: [6, 4], pointRadius: 0 }))

        const bar = chartOf('.bar')
        expect(bar?.options.indexAxis).toBe('y')
        expect((bar?.options.scales?.['x'] as { stacked?: boolean }).stacked).toBe(true)

        const pie = chartOf('.pie')
        expect(typeOf('.pie')).toBe('doughnut')
        // Each slice in its status's colour: its own, or the next of the palette that no other slice has.
        expect(pie?.data.datasets[0].backgroundColor).toEqual(['#03ce86', '#3469d1'])
    })

    it('should draw lines, points, bars, slices, grid and axes as the theme\'s chart variables say', async () => {
        const options = () => chartOf('.plain')?.options as unknown as {
            elements: { line: { borderWidth: number }, point: { radius: number }, bar: { borderRadius: number }, arc: { borderWidth: number } }
            scales: { x: { grid: { display: boolean, lineWidth: number }, border: { display: boolean } } }
            font: { weight: string }
        }
        // chart.js's own, by default.
        expect(options().elements).toEqual(
            expect.objectContaining({ line: expect.objectContaining({ borderWidth: 3 }), point: expect.objectContaining({ radius: 3 }) })
        )
        expect(options().scales.x.grid).toEqual(expect.objectContaining({ display: true, lineWidth: 1 }))
        const own = { '--chart-line-width': '1px', '--chart-point-radius': '0', '--chart-bar-border-radius': '0.25rem', '--chart-slice-border-width': '0', '--chart-grid-width': '0', '--chart-axis-line-width': '0', '--chart-text-font-weight': '600' }
        Object.entries(own).forEach(([name, value]) => document.body.style.setProperty(name, value))
        try {
            await expect
                .poll(async () => {
                    await render()
                    return options().elements.line.borderWidth
                })
                .toBe(1)
            expect(options().elements.point.radius).toBe(0)
            expect(options().elements.bar.borderRadius).toBe(4)
            expect(options().elements.arc.borderWidth).toBe(0)
            // A line 0 wide isn't drawn at all.
            expect(options().scales.x.grid.display).toBe(false)
            expect(options().scales.x.border.display).toBe(false)
            expect(options().font.weight).toBe('600')
        } finally {
            Object.keys(own).forEach((name) => document.body.style.removeProperty(name))
        }
    })

    it('should place or hide a chart\'s legend, grid, axes and points, with chart.js options over them', () => {
        const spark = chartOf('.spark')?.options as unknown as {
            plugins: { legend: { display: boolean, position: string }, tooltip: { enabled: boolean } }
            scales: { x: { display: boolean, grid: { display: boolean } } }
            elements: { point: { radius: number } }
        }
        expect(spark.plugins.legend).toEqual(expect.objectContaining({ display: true, position: 'bottom' }))
        expect(spark.scales.x.display).toBe(false)
        expect(spark.scales.x.grid.display).toBe(false)
        expect(spark.elements.point.radius).toBe(0)
        expect(spark.plugins.tooltip.enabled).toBe(false)
        expect((chartOf('.legendless')?.options.plugins?.legend as { display: boolean }).display).toBe(false)
        expect((chartOf('.pie')?.options.plugins?.legend as { position: string }).position).toBe('right')
    })

    it('should run a basic chart\'s own chart.js plugins', () => {
        const { marker } = fixture.componentInstance
        expect(chartOf('.spark')?.config.plugins).toContain(marker)
        expect(chartOf('.line')?.config.plugins).not.toContain(marker)
    })

    it('should draw the scales a chart has in the theme\'s colours, without chart.js\'s own beside them', () => {
        const chart = chartOf('.scales')
        expect(Object.keys(chart?.scales ?? {}).sort()).toEqual(['amount', 'x'])
        expect((chart?.options.scales?.['amount'] as { ticks: { color: string } }).ticks.color).toBe('#8f9bb3')
    })
})
