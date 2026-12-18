import { Component } from '@angular/core'

import { kit } from './specimen'

/** The statuses a chart's series take, as `nb-chart` draws them: basic in the hint colour, as a line shows in it. */
const SERIES = ['basic', 'primary', 'success', 'info', 'warning', 'danger'] as const

/**
 * The marks a chart is drawn with, as `nb-chart` draws them with the theme's `chart-*` variables: a series' line, a
 * dashed one, the area under it, a bar, a point and a slice in each status, and the grid, an axis, the axes' labels and
 * the legend's text. A design draws its own charts with their styles: a line's is a border, for a path of any shape.
 */
@Component({
    template: `
        <div class="specimens">
            @for (status of series; track status) {
            <div class="row">
                <div class="mark line"
                    [style.--kit-series]="colourOf(status)"
                    [attr.data-kit]="kit('chart-mark', { mark: 'line', status })"></div>
                <div class="mark dashed"
                    [style.--kit-series]="colourOf(status)"
                    [attr.data-kit]="kit('chart-mark', { mark: 'dashed', status })"></div>
                <div class="mark area"
                    [style.--kit-series]="tintOf(status)"
                    [attr.data-kit]="kit('chart-mark', { mark: 'area', status })"></div>
                <div class="mark bar"
                    [style.--kit-series]="colourOf(status)"
                    [attr.data-kit]="kit('chart-mark', { mark: 'bar', status })"></div>
                <div class="mark point"
                    [style.--kit-series]="colourOf(status)"
                    [attr.data-kit]="kit('chart-mark', { mark: 'point', status })"></div>
                <div class="mark slice"
                    [style.--kit-series]="colourOf(status)"
                    [attr.data-kit]="kit('chart-mark', { mark: 'slice', status })"></div>
            </div>
            }
            <div class="row">
                <div class="mark grid"
                    [attr.data-kit]="kit('chart-mark', { mark: 'grid', status: 'basic' })"></div>
                <div class="mark axis"
                    [attr.data-kit]="kit('chart-mark', { mark: 'axis', status: 'basic' })"></div>
                <span class="mark tick"
                    [attr.data-kit]="kit('chart-mark', { mark: 'label', status: 'basic' })">Jan</span>
                <span class="mark text"
                    [attr.data-kit]="kit('chart-mark', { mark: 'text', status: 'basic' })">Visits</span>
            </div>
        </div>
    `,
    styles: `
        .row {
            display: flex;
            align-items: center;
            gap: 2rem;
        }

        .mark {
            display: block;
        }

        /* A border all round, as a design gives a path, straight or curved, the line's style. */
        .line {
            width: 6rem;
            height: 2rem;
            border: var(--chart-line-width) solid var(--kit-series);
            border-radius: 1rem;
        }

        /* A series drawn dashed, e.g. a target, as a series' dashed option draws it: 2px wide, whatever the theme's line. */
        .dashed {
            width: 6rem;
            height: 2rem;
            border: 2px dashed var(--kit-series);
            border-radius: 1rem;
        }

        .area {
            width: 6rem;
            height: 3rem;
            background-color: var(--kit-series);
        }

        .bar {
            width: 1.5rem;
            height: 4rem;
            background-color: var(--kit-series);
            border-radius: var(--chart-bar-border-radius);
        }

        .point {
            width: calc(2 * var(--chart-point-radius));
            height: calc(2 * var(--chart-point-radius));
            background-color: var(--kit-series);
            border-radius: 50%;
        }

        .slice {
            width: 4rem;
            height: 4rem;
            background-color: var(--kit-series);
            border: var(--chart-slice-border-width) solid var(--background-basic-color-1);
            border-radius: 50%;
        }

        .grid {
            width: 6rem;
            height: var(--chart-grid-width);
            background-color: var(--chart-grid-color);
        }

        .axis {
            width: 6rem;
            height: var(--chart-axis-line-width);
            background-color: var(--chart-grid-color);
        }

        /* Not .label, the label's global typography class, which a chart's text doesn't take. */
        .tick,
        .text {
            display: inline-block;
            font-family: var(--chart-text-font-family);
            font-size: var(--chart-text-font-size);
            font-weight: var(--chart-text-font-weight);
            line-height: 1.2;
        }

        .tick {
            color: var(--chart-axis-text-color);
        }

        .text {
            color: var(--chart-text-color);
        }
    `
})
export class ChartMarkSpecimenComponent {
    readonly kit = kit
    readonly series = SERIES
    readonly colourOf = (status: string) => (status === 'basic' ? 'var(--text-hint-color)' : `var(--color-${status}-default)`)
    readonly tintOf = (status: string) => `var(--color-${status}-transparent-200)`
}
