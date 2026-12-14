import { NbComponentOrCustomStatus, NbComponentStatus, NbJSThemeOptions } from '@liquid-js/lyr-core/base'

/**
 * A colour a chart draws a series or slice in: a status's, a custom status included, or a CSS colour of its own, e.g.
 * `#8f9bb3`, `rgb(143 155 179)` or a theme variable, `var(--color-info-300)`.
 */
export type NbChartColor =
    | NbComponentOrCustomStatus
    | `#${string}`
    | `rgb${string}`
    | `hsl${string}`
    | `oklch${string}`
    | `var(--${string})`

/** The theme's colours, font and lines, as a chart draws with them: its `chart-*` variables. */
export interface NbChartTheme {
    /** Each status's colour, and a light tint of it for areas. */
    status: Record<NbComponentStatus, { color: string, tint: string }>
    /** A colour of the series' or slices' own, as the chart draws it, with a light tint of it for areas. */
    colorOf(color: NbChartColor): { color: string, tint: string }
    text: string
    /** The axes' labels. */
    hint: string
    grid: string
    /** What slices are separated by: the background the chart is on, e.g. a card's. */
    surface: string
    tooltipBackground: string
    tooltipText: string
    fontFamily: string
    /** In pixels, which follows the content size: the theme's caption size by default. */
    fontSize: number
    fontWeight: string
    /** Widths and sizes in pixels; a grid or axis line 0 wide isn't drawn. */
    gridWidth: number
    axisLineWidth: number
    lineWidth: number
    pointRadius: number
    barBorderRadius: number
    sliceBorderWidth: number
}

const STATUSES: NbComponentStatus[] = ['basic', 'primary', 'success', 'info', 'warning', 'danger', 'control']

/** A colour with some transparency, from a hex or rgb colour; other colours as they are. */
function tint(color: string, alpha: number) {
    const hex = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color)
    if (hex) {
        const [r, g, b] = hex.slice(1).map((channel) => parseInt(channel, 16))
        return `rgba(${r}, ${g}, ${b}, ${alpha})`
    }
    const rgb = /^rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(color)
    return rgb ? `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${alpha})` : color
}

/** The background an element shows on: its own, or its nearest ancestor's that has one. */
function surfaceOf(element: HTMLElement) {
    for (let current: Element | null = element; current; current = current.parentElement) {
        const background = getComputedStyle(current).backgroundColor
        if (background && background !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(background)) {
            return background
        }
    }
    return ''
}

/** A length such as `0.75rem` or `12px` in pixels. */
function pixels(length: string, rootFontSize: number) {
    const value = parseFloat(length)
    return length.trim().endsWith('rem') ? value * rootFontSize : value
}

/** A theme variable's length in pixels, or chart.js's own where the theme has none. */
function lengthOr(length: string, fallback: number, rootFontSize: number) {
    const value = pixels(length, rootFontSize)
    return length && Number.isFinite(value) ? Math.max(0, value) : fallback
}

/**
 * Reads the theme where an element is, as a chart draws with it: its CSS custom properties, or with a theme built
 * without them, the theme's JS variables. A plugin of the app's own draws in the theme with it, as a canvas can't read
 * CSS variables itself, e.g. `nbReadChartTheme(chart.canvas).colorOf('success').tint` for a band, `colorOf` also
 * taking a CSS colour or a theme variable, e.g. `var(--color-info-300)`, or `.hint` and `.fontFamily` for a label.
 */
export function nbReadChartTheme(element: HTMLElement, jsTheme?: NbJSThemeOptions): NbChartTheme {
    const style = getComputedStyle(element)
    const rootFontSize = parseFloat(getComputedStyle(element.ownerDocument.documentElement).fontSize) || 16
    const variable = (name: string) => style.getPropertyValue(`--${name}`).trim()
    const js = (jsTheme?.variables ?? {}) as Record<string, string>

    const status = Object.fromEntries(
        STATUSES.map((name) => {
            // Basic in the hint colour, as its fill colour is too faint for a line or a slice.
            const color =
                (name === 'basic' ? variable('text-hint-color') || js['fg'] : variable(`color-${name}-default`) || js[name]) ||
        js['fgText'] ||
        '#808080'
            return [name, { color, tint: variable(`color-${name}-transparent-200`) || tint(color, 0.16) }]
        })
    ) as NbChartTheme['status']

    // A colour the canvas can draw: a status's, or a CSS variable's value where the chart is, which it can't read itself.
    const colorOf = (value: NbChartColor) => {
        if (value in status) {
            return status[value as NbComponentStatus]
        }
        let color: string = value
        // A custom status: its colour, as the theme defines it; otherwise a CSS colour name.
        if (/^[a-z][\w-]*$/i.test(value)) {
            const custom = variable(`color-${value}-default`)
            if (custom) {
                return { color: custom, tint: variable(`color-${value}-transparent-200`) || tint(custom, 0.16) }
            }
        }
        if (value.startsWith('var(')) {
            element.style.setProperty('--nb-chart-color', value)
            color = getComputedStyle(element).getPropertyValue('--nb-chart-color').trim() || value
            element.style.removeProperty('--nb-chart-color')
        }
        return { color, tint: tint(color, 0.16) }
    }

    // A theme built without the chart's own variables, e.g. an older one, gives the ones they follow.
    const caption = variable('chart-text-font-size') || variable('text-caption-font-size')
    const length = (name: string, fallback: number) => lengthOr(variable(name), fallback, rootFontSize)
    return {
        status,
        colorOf,
        text: variable('chart-text-color') || variable('text-basic-color') || js['fgText'] || style.color,
        hint: variable('chart-axis-text-color') || variable('text-hint-color') || js['fg'] || style.color,
        grid: variable('chart-grid-color') || variable('divider-color') || js['separator'] || 'rgba(128, 128, 128, 0.24)',
        surface: surfaceOf(element) || variable('background-basic-color-1') || js['bg'] || '#ffffff',
        // As the theme's tooltips are.
        tooltipBackground:
            variable('chart-tooltip-background-color') ||
            variable('tooltip-background-color') ||
            variable('background-alternative-color-3') ||
            js['fgText'] ||
            '#222b45',
        tooltipText: variable('chart-tooltip-text-color') || variable('tooltip-text-color') || variable('text-alternate-color') || js['bg'] || '#ffffff',
        fontFamily: variable('chart-text-font-family') || variable('font-family-primary') || js['fontMain'] || style.fontFamily,
        fontSize: caption ? pixels(caption, rootFontSize) : 0.75 * rootFontSize,
        fontWeight: variable('chart-text-font-weight') || 'normal',
        // chart.js's own, where the theme has none.
        gridWidth: length('chart-grid-width', 1),
        axisLineWidth: length('chart-axis-line-width', 1),
        lineWidth: length('chart-line-width', 3),
        pointRadius: length('chart-point-radius', 3),
        barBorderRadius: length('chart-bar-border-radius', 0),
        sliceBorderWidth: length('chart-slice-border-width', 2)
    }
}
