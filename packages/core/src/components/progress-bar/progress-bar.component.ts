import { NgTemplateOutlet } from '@angular/common'
import { Component, input, computed, linkedSignal } from '@angular/core'

import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbComponentSize } from '../component-size'
import { NbComponentOrCustomStatus } from '../component-status'
import { injectNbDefaults } from '../component-defaults'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'

/**
 * A progress bar's shape: `bar`, a bar its value or text fits in; `line`, a thin line with its value or text after it;
 * or `ring`, a circle that fills clockwise from the top, its value or text in the middle.
 */
export type NbProgressBarShape = 'bar' | 'line' | 'ring'

/** @internal */
declare const $localize: NbLocalize

/**
 * Shows how far something has progressed, as a bar, a thin line or a ring.
 *
 * ```html
 * <nb-progress-bar [value]="50"></nb-progress-bar>
 * ```
 * ### Installation
 *
 * Import `NbProgressBarComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbProgressBarComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * `value` is a percentage, 0 to 100. It's a `progressbar` for assistive technologies, with its value; name it with
 * `aria-label` or `aria-labelledby`. Bind a changing name as `[aria-label]`: the progress bar writes the attribute
 * itself, over one set with `[attr.aria-label]`.
 *
 * ```html
 * <nb-progress-bar [value]="uploaded" aria-label="Upload" />
 * ```
 *
 * @stacked-example(Progress bar, progress-bar/progress-bar-showcase.component)
 *
 * `status` colours it:
 * @stacked-example(Progress bar status, progress-bar/progress-bar-status.component)
 *
 * `size` sets its height and font size. Unset, it's the app's default size (`provideNbComponentDefaults`), as for the
 * controls, so a progress bar sits with the buttons and fields beside it, e.g. `small` in the Windows look:
 * @stacked-example(Progress bar size, progress-bar/progress-bar-size.component)
 *
 * `displayValue` shows the value in the bar; content shows custom text instead:
 * @stacked-example(Progress bar value, progress-bar/progress-bar-value.component)
 *
 * `shape="ring"` draws the progress as a ring, filling clockwise from the top, with the value or custom text in its
 * middle. A `tiny` ring fits its value only in 7px text: show the value in a label beside it or in a tooltip
 * instead, or leave it out:
 * @stacked-example(Progress ring, progress-bar/progress-bar-ring.component)
 *
 * The ring's value ends square across it. A theme's `progress-bar-ring-line-cap: round` rounds both ends, as many
 * platforms draw their rings; at 0 the ring shows no ends. In CSS, set it on the rings it's for, e.g.
 * `nb-progress-bar { --progress-bar-ring-line-cap: round; }`.
 *
 * `shape="line"` draws a thin line, as each platform's linear progress indicator is, `progress-bar-<size>-line-thickness`
 * thick. The value or custom text goes after it, at its end, in the size's type and `progress-bar-ring-text-color`,
 * with figures of one width and room for "100%", so the line keeps its length as the value changes. Unset, `shape` is
 * the app's `progressBar.shape` default (`provideNbComponentDefaults`), which each platform look sets to `line`:
 * @stacked-example(Progress line, progress-bar/progress-bar-line.component)
 *
 * The filled part animates as the value and the status change:
 * @stacked-example(Progress bar interactive, progress-bar/progress-bar-interactive.component)
 *
 * `indeterminate` shows that something is in progress when how far isn't known, as each platform's indeterminate
 * indicator does: a segment runs along a bar or a line, and an arc turns round a ring. Assistive technologies hear no
 * value. Use it where content is refreshing in place, e.g. along a table's top while it reloads, and keep the content
 * shown. A bar shows no text meanwhile; a line shows its custom text after it, and a ring in its middle. When the user
 * prefers reduced motion, the whole bar, line or ring fades in and out instead:
 * @stacked-example(Indeterminate progress, progress-bar/progress-bar-indeterminate.component)
 * @playground
 * ```html
 * <nb-progress-bar value="40" />
 * ```
 * @playground Line
 * ```html
 * <nb-progress-bar shape="line" value="40" displayValue />
 * ```
 * @styles
 *
 * progress-bar-animation-duration:
 * progress-bar-border-radius:
 * progress-bar-text-font-family:
 * progress-bar-tiny-height:
 * progress-bar-tiny-text-font-size:
 * progress-bar-tiny-text-font-weight:
 * progress-bar-tiny-text-line-height:
 * progress-bar-small-height:
 * progress-bar-small-text-font-size:
 * progress-bar-small-text-font-weight:
 * progress-bar-small-text-line-height:
 * progress-bar-medium-height:
 * progress-bar-medium-text-font-size:
 * progress-bar-medium-text-font-weight:
 * progress-bar-medium-text-line-height:
 * progress-bar-large-height:
 * progress-bar-large-text-font-size:
 * progress-bar-large-text-font-weight:
 * progress-bar-large-text-line-height:
 * progress-bar-giant-height:
 * progress-bar-giant-text-font-size:
 * progress-bar-giant-text-font-weight:
 * progress-bar-giant-text-line-height:
 * progress-bar-basic-background-color:
 * progress-bar-basic-filled-background-color:
 * progress-bar-basic-text-color:
 * progress-bar-primary-background-color:
 * progress-bar-primary-filled-background-color:
 * progress-bar-primary-text-color:
 * progress-bar-success-background-color:
 * progress-bar-success-filled-background-color:
 * progress-bar-success-text-color:
 * progress-bar-info-background-color:
 * progress-bar-info-filled-background-color:
 * progress-bar-info-text-color:
 * progress-bar-warning-background-color:
 * progress-bar-warning-filled-background-color:
 * progress-bar-warning-text-color:
 * progress-bar-danger-background-color:
 * progress-bar-danger-filled-background-color:
 * progress-bar-danger-text-color:
 * progress-bar-control-background-color:
 * progress-bar-control-ring-text-color:
 * progress-bar-control-filled-background-color:
 * progress-bar-control-text-color:
 * progress-bar-ring-text-color:
 * progress-bar-ring-line-cap:
 * progress-bar-tiny-ring-size:
 * progress-bar-tiny-ring-thickness:
 * progress-bar-tiny-ring-text-font-size:
 * progress-bar-small-ring-size:
 * progress-bar-small-ring-thickness:
 * progress-bar-small-ring-text-font-size:
 * progress-bar-medium-ring-size:
 * progress-bar-medium-ring-thickness:
 * progress-bar-medium-ring-text-font-size:
 * progress-bar-large-ring-size:
 * progress-bar-large-ring-thickness:
 * progress-bar-large-ring-text-font-size:
 * progress-bar-giant-ring-size:
 * progress-bar-giant-ring-thickness:
 * progress-bar-giant-ring-text-font-size:
 * progress-bar-tiny-line-thickness:
 * progress-bar-small-line-thickness:
 * progress-bar-medium-line-thickness:
 * progress-bar-large-line-thickness:
 * progress-bar-giant-line-thickness:
 */
@Component({
    selector: 'nb-progress-bar',
    styleUrls: ['./progress-bar.component.scss'],
    templateUrl: './progress-bar.component.html',
    imports: [NgTemplateOutlet],
    host: {
        '[class]': 'hostClasses()',
        'role': 'progressbar',
        'aria-valuemin': '0',
        'aria-valuemax': '100',
        '[attr.aria-valuenow]': 'indeterminate() ? null : shownValue()',
        // Named as a progress bar must be: by `aria-label`, or "Progress", as a spinner is "Loading...".
        '[attr.aria-label]': 'ariaLabel() ?? texts().label'
    }
})
export class NbProgressBarComponent {
    protected readonly texts = injectNbTexts('progressBar', () => ({
        label: $localize`:@@nb.progressBar.label:Progress`
    }))

    /** Names the progress bar, e.g. "Upload"; "Progress" by default. An `aria-labelledby` names it instead. */
    readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' })

    /** The progress in percent, 0 to 100. */
    readonly value = input<number>(0)

    /** `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`. */
    readonly status = input<NbComponentOrCustomStatus>('basic')

    /**
     * `tiny`, `small`, `medium`, `large` or `giant`: the height, a line's or a ring's thickness, a ring's size, and the
     * font size. Unset, it follows the app's default for progress bars, then the controls' size, as a platform look sets
     * it, or `medium`.
     */
    readonly sizeInput = input<NbComponentSize | undefined>(undefined, { alias: 'size' })

    /**
     * Shows the value, as a percentage, in the bar, after the line or in the ring's middle; on its own, `displayValue`
     * does.
     */
    readonly displayValue = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Shows that something is in progress without saying how far, e.g. while content refreshes in place: a segment runs
     * along the bar or the line, or an arc turns round the ring. `value` and `displayValue` don't show meanwhile.
     */
    readonly indeterminate = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    protected readonly nbDefaults = injectNbDefaults('progressBar')

    /**
     * The progress bar's shape: `bar`, a bar the value fits in; `line`, a thin line with the value after it; or `ring`,
     * a circle that fills clockwise from the top. Unset, it follows the app's default for progress bars, or `bar`.
     */
    readonly shapeInput = input<NbProgressBarShape | undefined>(undefined, { alias: 'shape' })
    /** The shape in use: the input's, the app's default, or 'bar'. */
    readonly shape = linkedSignal<NbProgressBarShape>(() => this.shapeInput() ?? this.nbDefaults().shape ?? 'bar')

    /** The size in use: the input's, the app's default for progress bars, the controls' size, or 'medium'. */
    readonly size = linkedSignal<NbComponentSize>(() => this.sizeInput() ?? this.nbDefaults().size ?? 'medium')

    /** The value for assistive technologies, within 0 and 100. */
    protected readonly shownValue = computed(() => Math.min(100, Math.max(0, Number(this.value()) || 0)))

    protected readonly hostClasses = computed(() =>
        [
            this.size() && `size-${this.size()}`,
            this.status() && `status-${this.status()}`,
            `shape-${this.shape()}`,
            this.indeterminate() && 'indeterminate'
        ].filter(Boolean)
    )
}
