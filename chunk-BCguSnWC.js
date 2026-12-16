import{t as w}from"./chunk-BfsQJGqH.js";import{t as h}from"./chunk-0n2HSsDv.js";import{t as C}from"./chunk-zBzPw9_Z.js";import{t as p$1}from"./chunk-DaikQ3hV.js";import"./chunk-BPnPiumV.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function O(e,a){e&1&&bv(0,`nb-chart-showcase`)}function M(e,a){e&1&&bv(0,`nb-chart-chartjs`)}function I(e,a){e&1&&bv(0,`nb-chart-styled`)}function L(e,a){if(e&1&&(Fd(0),hS(1,O,1,0,`nb-chart-showcase`)(2,M,1,0,`nb-chart-chartjs`)(3,I,1,0,`nb-chart-styled`),Ia()),e&2){let t,n=SS();iC(),mS((t=n.id())===`chart/chart-showcase.component`?1:t===`chart/chart-chartjs.component`?2:t===`chart/chart-styled.component`?3:-1)}}var p=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=p$1[0].providers??[]}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-chart-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,n){t&1&&av(0,L,4,1,`ng-container`,0),t&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,w,h,C],encapsulation:2})}};var T={type:`tabs`,name:`Chart`,slag:`components_chart`,description:`## NbChartComponent

A [Chart.js](https://www.chartjs.org/docs/latest/) chart in the theme's colours, font and lines, which follows the
theme and the content size as they change:`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var P=[{kind:`component`,name:`NbChartComponent`,selector:`nb-chart`,module:`@liquid-js/lyr-extras/chart`,providers:`provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS, ...NB_PIE_CHART_PARTS)`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`chart-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`chart-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`font-family-primary`},{name:`chart-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`chart-text-font-weight`,description:``,value:`400`,parent:`text-caption-font-weight`},{name:`chart-axis-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`chart-axis-line-width`,description:``,value:`1px`},{name:`chart-grid-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`chart-grid-width`,description:``,value:`1px`},{name:`chart-line-width`,description:``,value:`3px`},{name:`chart-point-radius`,description:``,value:`3px`},{name:`chart-bar-border-radius`,description:``,value:`0`},{name:`chart-slice-border-width`,description:``,value:`2px`},{name:`chart-tooltip-background-color`,description:``,value:`#151a30`,parent:`tooltip-background-color`},{name:`chart-tooltip-text-color`,description:``,value:`#ffffff`,parent:`tooltip-text-color`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`chart/chart-showcase.component`,files:[`chart/chart-showcase.component.ts`,`chart/chart-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Chart.js options and plugins`,id:`chart/chart-chartjs.component`,files:[`chart/chart-chartjs.component.ts`]}},{type:`stacked-example`,content:{name:`Styled`,id:`chart/chart-styled.component`,files:[`chart/chart-styled.component.ts`]}}],props:[{name:`aria-label`,shortDescription:`Names the chart, or tells what it shows, for assistive technologies.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`chart`,shortDescription:`The chart.js chart, once it's drawn.`,kind:`property`,type:`Signal<Chart<TType> | undefined>`,isStatic:!1,required:null},{name:`data`,isDocsPrivate:!1,shortDescription:`The chart's labels and datasets.`,kind:`input`,type:`ChartData<TType>`,isStatic:!1,required:!0,control:{kind:`json`},sample:{labels:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],datasets:[{label:`Visits`,data:[120,190,150,220,260,240]},{label:`Sign-ups`,data:[40,62,55,80,96,90]}]}},{name:`options`,shortDescription:`chart.js options, over the theme's.`,kind:`input`,type:`ChartOptions<TType>`,isStatic:!1,required:null},{name:`palette`,shortDescription:"The colours datasets without their own take, in order: statuses, or CSS colours (`NbChartColor`); for a dataset\nof bars, a colour per value too, e.g. one bar that stands out.",kind:`input`,type:`ReadonlyArray<NbChartColor | ReadonlyArray<NbChartColor>>`,isStatic:!1,required:null},{name:`plugins`,shortDescription:`chart.js plugins of this chart only. Another array makes the chart anew, as chart.js takes them only then.`,kind:`input`,type:`Plugin<TType, AnyObject>[]`,isStatic:!1,required:null},{name:`type`,isDocsPrivate:!1,shortDescription:"The chart's type, e.g. `line`, `bar` or `pie`.",kind:`input`,type:`ChartType`,isStatic:!1,required:!0,control:{kind:`select`,options:[`line`,`bar`,`pie`,`doughnut`]}}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbChartComponent`],isStatic:!1,params:[]}],slag:`nbchartcomponent`,overview:[{type:`text`,content:[{source:`## NbChartComponent

A [Chart.js](https://www.chartjs.org/docs/latest/) chart in the theme's colours, font and lines, which follows the
theme and the content size as they change:`,title:`NbChartComponent`,fragment:`nbchartcomponent`}]},{type:`text`,content:[{source:'```html\n<nb-chart type="bar" [data]="{ labels: months, datasets: [{ label: \'Orders\', data: orders() }] }"\n  aria-label="Orders per month" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`chart/chart-showcase.component`,files:[`chart/chart-showcase.component.ts`,`chart/chart-showcase.component.html`]}},{type:`text`,content:[{source:"It's all of Chart.js: `type`, `data`, `options` and `plugins` are Chart.js's, with its types, so every chart type,\nscale, interaction, animation and plugin Chart.js has, or one of the app's own, draws here, and the chart updates\nwhen they change. `chart()` is the Chart.js chart, e.g. to export it as an image. A data visualisation needn't fit\nthe common charts: mix datasets, add scales, write a plugin. A plugin draws in the theme with `nbReadChartTheme`, the\ntheme where the chart is, as the chart draws with it, e.g. `nbReadChartTheme(chart.canvas).colorOf('success').tint`:\na canvas can't read CSS variables itself. The chart draws again as the theme or its fonts load or change, and its\nplugins with it.",title:`It's all`,fragment:`it-s-all`}]},{type:`stacked-example`,content:{name:`Chart.js options and plugins`,id:`chart/chart-chartjs.component`,files:[`chart/chart-chartjs.component.ts`]}},{type:`text`,content:[{source:"Datasets get the colours of the statuses in `palette` (primary, success, info, warning, danger), in the datasets'\norder, whichever Chart.js `order` draws them in; slices of a pie or doughnut each get one. A colour a dataset gives\nstays, and only the ones it leaves out come from the palette: a line with a gradient area of its own, a scriptable\n`backgroundColor`, still takes its line's colour from it. Text, axes, grid lines, lines, points, bars, slices,\ntooltips and the font come from the theme's `chart-*` variables, under the chart's own options: a theme sets them for\nall of an app's charts, and CSS variables on an element for the charts in it.",title:`Datasets get`,fragment:`datasets-get`}]},{type:`stacked-example`,content:{name:`Styled`,id:`chart/chart-styled.component`,files:[`chart/chart-styled.component.ts`]}},{type:`text`,content:[{source:"Two things Chart.js does that surprise: a legend with `usePointStyle` draws each marker as the dataset's points, so\n`pointStyle: 'line'` is as thick as `pointBorderWidth`, and none where the points have no border; and a scale's\n`stepSize` gives way where `max` isn't a whole number of steps from `min`, e.g. ticks every 315 for a `max` of 1260\nand a `stepSize` of 300: ticks at values of your own are the scale's `afterBuildTicks`. Chart.js also animates a\nchart as it's drawn and as its data or size change, for about a second, so a screenshot taken at once has its bars\nflat or its lines low: `options: { animation: false }` draws it at once.\n\nRegister the Chart.js parts the app's charts use with `provideNbCharts`, e.g. `NB_LINE_CHART_PARTS`, or Chart.js's\nown, e.g. `ScatterController` or `RadialLinearScale`, in the app's providers or a route's:\n```ts\nbootstrapApplication(AppComponent, {\n  providers: [provideNbCharts(...NB_LINE_CHART_PARTS, ...NB_BAR_CHART_PARTS)],\n});\n```\n\nA chart is drawn on a canvas, which assistive technologies see as an image: name it, or describe what it shows,\nwith `aria-label`.\n\nIt's as wide as its element, and as tall as CSS makes it, e.g. `height: 12rem` on `nb-chart` or `nb-bar-chart`, or\na grid row it stretches in; without a height, its width over Chart.js's `aspectRatio`, 2, or 1 for a pie, doughnut,\npolar area or radar chart.\n\nFor common charts, `nb-line-chart`, `nb-bar-chart` and `nb-pie-chart` take labels and series instead, with inputs\nfor the legend, grid, axes and points; their `options` are Chart.js's too, over the ones the inputs give.\n\n### Installation\n\nInstall [`chart.js`](https://www.npmjs.com/package/chart.js), which draws the charts, and import `NbChartComponent`\nfrom `@liquid-js/lyr-extras/chart`:\n\n```bash\nnpm install chart.js\n```",title:`Two things`,fragment:`two-things`}]}]},{kind:`component`,name:`NbLineChartComponent`,selector:`nb-line-chart`,module:`@liquid-js/lyr-extras/chart`,playground:[{title:`Line chart`,markup:`<nb-line-chart aria-label="Visits and sign-ups per month" />`}],providers:`provideNbCharts(...NB_LINE_CHART_PARTS)`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`area`,shortDescription:`Fills the area under each line.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`aria-label`,shortDescription:`Names the chart, or tells what it shows, for assistive technologies.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`axes`,shortDescription:`Draws the axes, with their labels; without, e.g. a sparkline.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`grid`,shortDescription:`Draws grid lines across the chart.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`labels`,isDocsPrivate:!1,shortDescription:`The labels along the x axis, e.g. months.`,kind:`input`,type:`ReadonlyArray<string | number>`,isStatic:!1,required:null,control:{kind:`json`},sample:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`]},{name:`legend`,shortDescription:`Where the legend is; by default at the top, where there's more than one series.`,kind:`input`,type:`NbChartLegend`,isStatic:!1,required:null,control:{kind:`select`,options:[`auto`,`top`,`bottom`,`left`,`right`,`none`]},default:`auto`},{name:`options`,shortDescription:`chart.js options of a line chart, over the ones the inputs give, for anything else chart.js draws.`,kind:`input`,type:`ChartOptions<'line'>`,isStatic:!1,required:null},{name:`plugins`,shortDescription:`chart.js plugins of this chart only, e.g. one that draws a marker line.`,kind:`input`,type:`Plugin<"line", AnyObject>[]`,isStatic:!1,required:null},{name:`points`,shortDescription:`Draws the values' points; without, a point shows as it's hovered.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`series`,isDocsPrivate:!1,shortDescription:`The lines: each a name and a value per label.`,kind:`input`,type:`ReadonlyArray<NbChartSeries>`,isStatic:!1,required:null,control:{kind:`json`},sample:[{name:`Visits`,data:[120,190,150,220,260,240]},{name:`Sign-ups`,data:[40,62,55,80,96,90]}]},{name:`smooth`,shortDescription:`Curves the lines between points.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[],slag:`nblinechartcomponent`,overview:[{type:`text`,content:[{source:`## NbLineChartComponent

A line chart of series over labels, in the theme's colours; register \`NB_LINE_CHART_PARTS\`.`,title:`NbLineChartComponent`,fragment:`nblinechartcomponent`}]},{type:`text`,content:[{source:"```html\n<nb-line-chart [labels]=\"months\" [series]=\"[{ name: 'Visits', data: visits() }]\" aria-label=\"Visits per month\" />\n```\n\nA series is `{ name, data }`, a value per label, with a `status` whose colour it takes or a `color` of its own, a\nCSS colour or a theme variable, e.g. `var(--color-info-300)`, which the chart reads where it is; in a line chart,\n`area: false` leaves the area under it empty, e.g. a target's, and `dashed: true` draws it dashed without points.\nIts `options` are Chart.js's, over the ones its inputs give, for anything else Chart.js draws, e.g. a title, and its\n`plugins` Chart.js's for this chart, e.g. one that draws a marker line; for more, `nb-chart` takes Chart.js's data\ntoo.",title:`html A`,fragment:`html-a`}]}]},{kind:`component`,name:`NbBarChartComponent`,selector:`nb-bar-chart`,module:`@liquid-js/lyr-extras/chart`,playground:[{title:`Bar chart`,markup:`<nb-bar-chart aria-label="Orders and returns per month" />`}],providers:`provideNbCharts(...NB_BAR_CHART_PARTS)`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`aria-label`,shortDescription:`Names the chart, or tells what it shows, for assistive technologies.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`axes`,shortDescription:`Draws the axes, with their labels.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`grid`,shortDescription:`Draws grid lines across the chart.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`horizontal`,shortDescription:`Bars across, with the labels down the side.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`labels`,isDocsPrivate:!1,shortDescription:`The labels along the axis the bars stand on, e.g. months.`,kind:`input`,type:`ReadonlyArray<string | number>`,isStatic:!1,required:null,control:{kind:`json`},sample:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`]},{name:`legend`,shortDescription:`Where the legend is; by default at the top, where there's more than one series.`,kind:`input`,type:`NbChartLegend`,isStatic:!1,required:null,control:{kind:`select`,options:[`auto`,`top`,`bottom`,`left`,`right`,`none`]},default:`auto`},{name:`options`,shortDescription:`chart.js options of a bar chart, over the ones the inputs give, for anything else chart.js draws.`,kind:`input`,type:`ChartOptions<'bar'>`,isStatic:!1,required:null},{name:`plugins`,shortDescription:`chart.js plugins of this chart only, e.g. one that draws a marker line.`,kind:`input`,type:`Plugin<"bar", AnyObject>[]`,isStatic:!1,required:null},{name:`series`,isDocsPrivate:!1,shortDescription:`The bars: each series a name and a value per label.`,kind:`input`,type:`ReadonlyArray<NbChartSeries>`,isStatic:!1,required:null,control:{kind:`json`},sample:[{name:`Orders`,data:[48,62,55,71,80,76]},{name:`Returns`,data:[6,9,4,8,7,5]}]},{name:`stacked`,shortDescription:`The series' bars on top of each other.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1}],methods:[],slag:`nbbarchartcomponent`,overview:[{type:`text`,content:[{source:`## NbBarChartComponent

A bar chart of series over labels, in the theme's colours; register \`NB_BAR_CHART_PARTS\`.`,title:`NbBarChartComponent`,fragment:`nbbarchartcomponent`}]},{type:`text`,content:[{source:"```html\n<nb-bar-chart [labels]=\"months\" [series]=\"[{ name: 'Orders', data: orders() }]\" aria-label=\"Orders per month\" />\n```\n\nA series' `colors` give bars colours of their own, over its own, e.g. the current month's: `colors: [undefined,\nundefined, 'var(--color-warning-500)']`. Its `options` are Chart.js's, over the ones its inputs give, for anything\nelse Chart.js draws, e.g. a title, and its `plugins` Chart.js's for this chart, e.g. one that draws a marker line or\na label on a bar; for more, `nb-chart` takes Chart.js's data too.",title:`html A`,fragment:`html-a`}]}]},{kind:`component`,name:`NbPieChartComponent`,selector:`nb-pie-chart`,module:`@liquid-js/lyr-extras/chart`,playground:[{title:`Pie chart`,markup:`<nb-pie-chart aria-label="Traffic by source" />`}],providers:`provideNbCharts(...NB_PIE_CHART_PARTS)`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`aria-label`,shortDescription:`Names the chart, or tells what it shows, for assistive technologies.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`doughnut`,shortDescription:`A ring rather than a pie.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`legend`,shortDescription:`Where the legend is; by default beside the pie.`,kind:`input`,type:`NbChartLegend`,isStatic:!1,required:null,control:{kind:`select`,options:[`auto`,`top`,`bottom`,`left`,`right`,`none`]},default:`auto`},{name:`options`,shortDescription:`chart.js options of a pie or doughnut, over the ones the inputs give, for anything else chart.js draws.`,kind:`input`,type:`ChartOptions<'pie' | 'doughnut'>`,isStatic:!1,required:null},{name:`plugins`,shortDescription:`chart.js plugins of this chart only, e.g. one that writes the total in a doughnut's middle.`,kind:`input`,type:`Plugin<"pie" | "doughnut", AnyObject>[]`,isStatic:!1,required:null},{name:`slices`,isDocsPrivate:!1,shortDescription:`The slices: each a label and a value.`,kind:`input`,type:`ReadonlyArray<NbChartSlice>`,isStatic:!1,required:null,control:{kind:`json`},sample:[{label:`Search`,value:46},{label:`Direct`,value:28},{label:`Social`,value:16},{label:`Email`,value:10}]}],methods:[],slag:`nbpiechartcomponent`,overview:[{type:`text`,content:[{source:"## NbPieChartComponent\n\nA pie, or with `doughnut` a doughnut, of slices in the theme's colours; register `NB_PIE_CHART_PARTS`.",title:`NbPieChartComponent`,fragment:`nbpiechartcomponent`}]},{type:`text`,content:[{source:"```html\n<nb-pie-chart doughnut [slices]=\"[{ label: 'Paid', value: 42 }, { label: 'Due', value: 8 }]\" aria-label=\"Invoices\" />\n```\n\nIts `options` are Chart.js's, over the ones its inputs give, for anything else Chart.js draws, e.g. a title, and its\n`plugins` Chart.js's for this chart, e.g. one that draws a marker line; for more, `nb-chart` takes Chart.js's data\ntoo.",title:`html Its`,fragment:`html-its`}]}]}];var R={"chart/chart-showcase.component.ts":`import { Component, computed, signal } from '@angular/core'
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
    styles: \`
    .charts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
      gap: 1.5rem;
    }

  \`,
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
`,"chart/chart-showcase.component.html":`<div class="charts">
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
`,"chart/chart-chartjs.component.ts":`import { Component } from '@angular/core'
import { Chart, ChartData, ChartOptions, Plugin } from 'chart.js'
import { NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'
import { NbChartComponent, nbReadChartTheme } from '@liquid-js/lyr-extras/chart'

/** The temperatures most people find comfortable, as a band behind the chart. */
const COMFORT = { from: 15, to: 22 }

/**
 * A plugin of the app's own: paints a band on the temperature scale, under the datasets, in a colour of the theme, which
 * \`nbReadChartTheme\` reads where the chart is, as a canvas can't read CSS variables itself.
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
    template: \`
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
  \`,
    styles: \`
    /* On a phone, taller than its width over Chart.js's aspect ratio, so the months and the legend have room. */
    nb-chart {
      min-height: 16rem;
    }
  \`,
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
            { type: 'line', label: 'Temperature (\xB0C)', data: [5, 6, 8, 11, 14, 17, 19, 19, 16, 12, 8, 6], yAxisID: 'temperature', order: 1 }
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
                ticks: { callback: (value) => \`\${value}\xB0\` }
            }
        },
        plugins: { legend: { position: 'bottom' } }
    }

    readonly plugins = [comfortBand]
}
`,"chart/chart-styled.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent } from '@liquid-js/lyr-core'
import { NbChartSeries, NbLineChartComponent } from '@liquid-js/lyr-extras/chart'

@Component({
    selector: 'nb-chart-styled',
    template: \`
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
  \`,
    // The theme's chart variables, for the charts in this card: a theme sets them for every chart of the app.
    styles: \`
    .quiet {
      --chart-line-width: 2px;
      --chart-grid-width: 0;
      --chart-axis-line-width: 0;
      --chart-axis-text-color: var(--text-disabled-color);
    }
  \`,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent, NbLineChartComponent]
})
export class ChartStyledComponent {
    readonly weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
    readonly users: NbChartSeries[] = [
        { name: 'This quarter', data: [820, 880, 910, 990, 1050, 1110, 1170, 1240] },
        { name: 'Last quarter', data: [760, 790, 800, 850, 870, 900, 930, 960], status: 'basic', area: false, dashed: true }
    ]
}
`};function H(e,a){if(e&1&&bv(0,`ngd-chart-examples`,3),e&2){let t=SS(),n=t.$implicit,q=t.host;wv(`id`,n)(`host`,q)}}function F(e,a){if(e&1&&hS(0,H,1,2,`ngd-chart-examples`,3),e&2){let n=a.$implicit;mS(n.split(`/`)[0]===`chart`?0:-1)}}var u=class e{constructor(){this.frame=T;this.components=P;this.tab=kt()}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-extras-components-chart-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(R)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,n){t&1&&(av(0,F,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),t&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G,p],encapsulation:2})}};export{u as default};