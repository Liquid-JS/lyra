import { Component, computed, input, linkedSignal, output } from '@angular/core'
import { NbButtonComponent } from '../button/button.component'
import { NbIconComponent, NbIconConfig } from '../icon/icon.component'

import { injectNbCloseIcon, injectNbDefaults } from '../component-defaults'
import { NbComponentSize } from '../component-size'
import { NbComponentOrCustomStatus } from '../component-status'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { type NbAlertAppearance } from '../component-appearance'

/** @internal */
declare const $localize: NbLocalize

/**
 * A message that stands out from the page, coloured by its status.
 *
 * Basic alert example:
 *
 * @stacked-example(Showcase, alert/alert-showcase.component)
 *
 * Alert configuration:
 *
 * ```html
 * <nb-alert status="success">
 *   You have been successfully authenticated!
 * </nb-alert>
 * ```
 * ### Installation
 *
 * Import `NbAlertComponent`, and `NbAlertTitleComponent` and `NbAlertActionsComponent` for its parts, into your
 * standalone component:
 * ```ts
 * @Component({
 *   imports: [NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * Alert could additionally have a `close` button when `closable` property is set, its icon the components' defaults'
 * `closeIcon`, e.g. a platform look's:
 * ```html
 * <nb-alert status="success" closable (close)="onClose()">
 *   You have been successfully authenticated!
 * </nb-alert>
 * ```
 *
 * An alert can have an `icon` at its start, a title above its message, `nb-alert-title`, and actions,
 * `nb-alert-actions`, such as buttons. In a closable alert, the actions go on a row of their own under the message, at
 * the end, clear of the close button; otherwise they sit beside the text, centred on it, while they fit beside it, and
 * go under it, at the end, when they don't, so a long message keeps the alert's width:
 *
 * ```html
 * <nb-alert status="warning" icon="alert-triangle-outline">
 *   <nb-alert-title>Storage almost full</nb-alert-title>
 *   Free up space or upgrade your plan.
 *   <nb-alert-actions>
 *     <button nbButton size="small" status="control" (click)="manage()">Manage</button>
 *   </nb-alert-actions>
 * </nb-alert>
 * ```
 * @stacked-example(Icon and parts, alert/alert-parts.component)
 *
 * The icon lines up with the first line of the text, the title's or the message's, in the theme's colour for the
 * status and appearance, or its own `status`'s. Without an `icon`, an alert shows its status's icon from the app's
 * defaults, `alert.statusIcons` in `provideNbComponentDefaults`, if they give one, as some platform looks do; `icon=""`
 * shows none:
 *
 * ```ts
 * provideNbComponentDefaults({
 *   alert: { statusIcons: { info: 'info-outline', warning: 'alert-triangle-outline', danger: 'alert-circle-outline' } },
 * })
 * ```
 *
 * ### Banner
 *
 * A banner, as GNOME's and Android's are, is an alert across the page under its header, about the whole app or the
 * page, e.g. that it's offline, with an action or two. Put it first in the column, and, in the app's global styles,
 * give the column's padding to the page under it, so the banner reaches the column's edges:
 *
 * ```html
 * <nb-layout-column>
 *   <nb-alert class="banner" status="warning" icon="wifi-off-outline">
 *     You're offline. Changes are saved on this device.
 *     <nb-alert-actions><button nbButton size="small" status="control">Retry</button></nb-alert-actions>
 *   </nb-alert>
 *   <div class="page">…</div>
 * </nb-layout-column>
 * ```
 *
 * ```scss
 * // The column's padding goes to the page, under the banner, which runs from edge to edge, square.
 * nb-layout:has(nb-alert.banner) {
 *   --nb-layout-column-padding: 0;
 * }
 *
 * nb-layout-column > nb-alert.banner {
 *   border-radius: 0;
 * }
 *
 * nb-layout-column > .page {
 *   padding: var(--nb-layout-padding);
 * }
 * ```
 *
 * Colored alerts could be simply configured by providing a `status` property:
 * @stacked-example(Alert status, alert/alert-colors.component)
 *
 * The `appearance` shows the status in other ways: `accent` with a coloured top border, for a slight highlight,
 * set with `appearance="accent"` or the `accent` attribute:
 * @stacked-example(Alert accent, alert/alert-accents.component)
 *
 * And `outline`, tinted with a border in the status' colour:
 * @stacked-example(Outline Alert, alert/alert-outline.component)
 * @additional-example(Multiple Sizes, alert/alert-sizes.component)
 *
 * An alert has no margin of its own: space it with the layout around it, e.g. a `gap`, or the theme's
 * `alert-bottom-margin` for alerts stacked without one.
 * @playground
 * ```html
 * <nb-alert status="info" icon="info-outline">
 *   <nb-alert-title>{{title: Sync is paused}}</nb-alert-title>
 *   {{content: Your changes stay on this device until you're back online.}}
 *   <nb-alert-actions><button nbButton size="small" status="control">{{action: Retry}}</button></nb-alert-actions>
 * </nb-alert>
 * ```
 * @styles
 *
 * alert-border-radius:
 * alert-bottom-margin:
 * alert-padding:
 * alert-scrollbar-color:
 * alert-scrollbar-background-color:
 * alert-scrollbar-width:
 * alert-shadow:
 * alert-text-font-family:
 * alert-text-font-size:
 * alert-text-font-weight:
 * alert-text-line-height:
 * alert-closable-start-padding:
 * alert-icon-size:
 * alert-icon-gap:
 * alert-actions-gap:
 * alert-title-text-font-family:
 * alert-title-text-font-size:
 * alert-title-text-font-weight:
 * alert-title-text-line-height:
 * alert-tiny-height:
 * alert-small-height:
 * alert-medium-height:
 * alert-large-height:
 * alert-giant-height:
 * alert-basic-background-color:
 * alert-basic-text-color:
 * alert-basic-icon-color:
 * alert-primary-background-color:
 * alert-primary-text-color:
 * alert-primary-icon-color:
 * alert-success-background-color:
 * alert-success-text-color:
 * alert-success-icon-color:
 * alert-info-background-color:
 * alert-info-text-color:
 * alert-info-icon-color:
 * alert-warning-background-color:
 * alert-warning-text-color:
 * alert-warning-icon-color:
 * alert-danger-background-color:
 * alert-danger-text-color:
 * alert-danger-icon-color:
 * alert-control-background-color:
 * alert-control-text-color:
 * alert-control-icon-color:
 * alert-accent-basic-color:
 * alert-accent-primary-color:
 * alert-accent-info-color:
 * alert-accent-success-color:
 * alert-accent-warning-color:
 * alert-accent-danger-color:
 * alert-accent-control-color:
 * alert-accent-basic-icon-color:
 * alert-accent-primary-icon-color:
 * alert-accent-info-icon-color:
 * alert-accent-success-icon-color:
 * alert-accent-warning-icon-color:
 * alert-accent-danger-icon-color:
 * alert-accent-control-icon-color:
 * alert-outline-width:
 * alert-outline-basic-color:
 * alert-outline-primary-color:
 * alert-outline-info-color:
 * alert-outline-success-color:
 * alert-outline-warning-color:
 * alert-outline-danger-color:
 * alert-outline-control-color:
 * alert-outline-basic-background-color:
 * alert-outline-primary-background-color:
 * alert-outline-info-background-color:
 * alert-outline-success-background-color:
 * alert-outline-warning-background-color:
 * alert-outline-danger-background-color:
 * alert-outline-control-background-color:
 * alert-outline-basic-text-color:
 * alert-outline-primary-text-color:
 * alert-outline-info-text-color:
 * alert-outline-success-text-color:
 * alert-outline-warning-text-color:
 * alert-outline-danger-text-color:
 * alert-outline-control-text-color:
 * alert-outline-basic-icon-color:
 * alert-outline-primary-icon-color:
 * alert-outline-info-icon-color:
 * alert-outline-success-icon-color:
 * alert-outline-warning-icon-color:
 * alert-outline-danger-icon-color:
 * alert-outline-control-icon-color:
 */
@Component({
    selector: 'nb-alert',
    styleUrls: ['./alert.component.scss'],
    templateUrl: './alert.component.html',
    imports: [NbButtonComponent, NbIconComponent],
    host: {
        '[class]': 'hostClasses()',
        '[class.closable]': 'closable()',
        '[class.has-icon]': 'hasIcon()'
    }
})
export class NbAlertComponent {
    // The app's defaults for this type, which the inputs below start from.
    protected readonly nbDefaults = injectNbDefaults('alert')

    // A look's close icon, if it gives one.
    protected readonly closeIcon = injectNbCloseIcon()
    protected readonly texts = injectNbTexts('alert', () => ({
        close: $localize`:@@nb.alert.close:Close`
    }))

    // The close button is in the alert's text colour, which the theme sets: control on a filled alert, basic otherwise.
    protected readonly closeStatus = computed<NbComponentOrCustomStatus>(() => {
        const status = this.status()
        return this.resolvedAppearance() === 'filled' && status !== 'basic' && status !== 'control' ? 'control' : 'basic'
    })

    /**
     * A fixed height: `tiny`, `small`, `medium`, `large` or `giant`. Unset by default, so the alert is as tall as its
     * content.
     */
    readonly size = input<'' | NbComponentSize>('')

    /**
     * Alert status: `basic` (default), `primary`, `success`, `info`, `warning`, `danger`, `control` or a custom one.
     */
    readonly status = input<NbComponentOrCustomStatus>('basic')

    /**
     * How the alert shows its status: `filled`, `outline` or `accent`. Unset, it follows the app's default, or
     * `filled`.
     */
    readonly appearanceInput = input<NbAlertAppearance | undefined>(undefined, { alias: 'appearance' })
    /** The appearance in use: the input's, the app's default, or 'filled'. */
    readonly appearance = linkedSignal<NbAlertAppearance>(() => this.appearanceInput() ?? this.nbDefaults().appearance ?? 'filled')

    /**
     * Sets the `filled` appearance, over `appearance`.
     */
    readonly filled = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Sets the `outline` appearance, tinted with a border in the status' colour, over `appearance` and the other
     * boolean appearances.
     */
    readonly outline = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Sets the `accent` appearance, a top border in the status' colour, over `appearance` and `filled`.
     */
    readonly accent = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * An icon at the start, by name or config, e.g. the status's, lined up with the first line of the text: the title's,
     * or the message's. Unset, the status's icon from the app's defaults (`alert.statusIcons`, e.g. a platform look's),
     * or none; `''` for none.
     */
    readonly iconInput = input<string | NbIconConfig | undefined>(undefined, { alias: 'icon' })
    /** The icon in use: the input's, or the status's from the app's defaults. */
    readonly icon = linkedSignal<string | NbIconConfig | undefined>(() => {
        // A custom status has no icon of its own.
        const statusIcons: Partial<Record<string, string | NbIconConfig>> | undefined = this.nbDefaults().statusIcons
        return this.iconInput() ?? statusIcons?.[this.status()]
    })

    /** Whether the alert shows an icon: unless it has none, or its icon is `''` or a config without a name. */
    readonly hasIcon = computed(() => {
        const icon = this.icon()
        return !!(typeof icon === 'string' ? icon : icon?.icon)
    })

    /**
     * Shows a close button, which emits `close`.
     */
    readonly closable = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Emits when the close button is clicked. The alert stays until the app removes it.
     */
    readonly close = output()

    /**
     * The close button's click handler; emits `close`.
     */
    onClose() {
        this.close.emit()
    }

    /** The appearance, from the boolean inputs first: outline, then accent, then filled. */
    protected readonly resolvedAppearance = computed<NbAlertAppearance>(() => {
        if (this.outline()) {
            return 'outline'
        }
        if (this.accent()) {
            return 'accent'
        }
        if (this.filled()) {
            return 'filled'
        }
        return this.appearance()
    })

    protected readonly hostClasses = computed(() =>
        [
            this.size() && `size-${this.size()}`,
            this.status() && `status-${this.status()}`,
            `appearance-${this.resolvedAppearance()}`
        ].filter(Boolean)
    )
}

/** The title of a `nb-alert`: a line above its message, in the alert's title type. */
@Component({
    selector: 'nb-alert-title',
    template: '<ng-content />'
})
export class NbAlertTitleComponent {}

/**
 * The actions of a `nb-alert`, such as buttons: beside the message while they fit, or else under it, at the end; on a
 * row of their own under the message, at the end, in a closable alert.
 */
@Component({
    selector: 'nb-alert-actions',
    template: '<ng-content />'
})
export class NbAlertActionsComponent {}
