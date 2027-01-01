import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core'

import { NB_BUTTON_GROUP, NbButtonGroupContext } from '../button/button-group-injection-tokens'
import { NbButtonComponent } from '../button/button.component'
import { NbButtonProperties } from '../button/base-button'
import { type NbButtonAppearance } from '../component-appearance'
import { injectNbDefaults } from '../component-defaults'
import { NbComponentShape } from '../component-shape'
import { NbComponentSize } from '../component-size'
import { NbComponentOrCustomStatus } from '../component-status'
import { NbAdjustmentValues, NbPositionValues } from '../cdk/overlay/overlay-position'
import { NbContextMenuDirective } from '../context-menu/context-menu.directive'
import { NB_SPINNER_CONTAINER } from '../spinner/spinner-container'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbIconComponent } from '../icon/icon.component'
import { NbMenuItem } from '../menu/menu.service'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbStatusService } from '../../services/status.service'

/** @internal */
declare const $localize: NbLocalize

/**
 * A button with a menu of related actions beside it, e.g. Save, with Save as and Save a copy in its menu. The main
 * button is the app's own, so it keeps its `type`, `routerLink`, `loading` and click; the split button adds the menu
 * button after it, with a chevron, which opens the items as a context menu:
 *
 * ```html
 * <nb-split-button [items]="saveItems" tag="save" status="primary">
 *   <button nbButton type="submit">Save</button>
 * </nb-split-button>
 * ```
 *
 * @stacked-example(Split button, split-button/split-button-showcase.component)
 *
 * The two are joined as in a button group, which the split button is to them: its `appearance`, `status`, `size` and
 * `shape` replace the buttons' own, and its `disabled` disables both; the main button's own `disabled` disables it
 * alone.
 *
 * The menu is an `nbContextMenu`: item clicks come through `NbMenuService` with the split button's `tag`, and it needs
 * `provideNbMenu()` in the app's providers. It opens below the split button, lined up with its end (`placement`,
 * `bottom-end` by default), and moves above it where there's no room below (`adjustment`, `vertical` by default). The
 * menu button is named for screen readers by `menuLabel`, e.g. "More ways to save", or else "More options", the
 * `splitButton` texts of `provideNbTexts`, and says whether the menu is open.
 * @stacked-example(Split button appearances, split-button/split-button-appearances.component)
 *
 * Import `NbSplitButtonComponent` from `@liquid-js/lyr-core/split-button`, beside `NbButtonComponent`.
 */
@Component({
    selector: 'nb-split-button',
    template: `
    <ng-content />
    <button nbButton
      type="button"
      class="split-button-menu"
      [attr.aria-label]="menuLabel() ?? texts().more"
      [nbContextMenu]="items()"
      [nbContextMenuTag]="tag()"
      [nbContextMenuPlacement]="placement()"
      [nbContextMenuAdjustment]="adjustment()">
      <nb-icon pack="essentials" icon="chevron-down-outline" />
    </button>
  `,
    imports: [NbButtonComponent, NbContextMenuDirective, NbIconComponent],
    providers: [
        { provide: NB_BUTTON_GROUP, useExisting: NbSplitButtonComponent },
        // A spinner on the split button fits it.
        { provide: NB_SPINNER_CONTAINER, useExisting: NbSplitButtonComponent }
    ],
    host: {
        'role': 'group',
        '[class]': 'hostClasses()'
    }
})
export class NbSplitButtonComponent implements NbButtonGroupContext {
    // The app's defaults for buttons, which the inputs below start from.
    protected readonly nbDefaults = injectNbDefaults('button')
    protected readonly statusService = inject(NbStatusService)
    protected readonly texts = injectNbTexts('splitButton', () => ({
        more: $localize`:@@nb.splitButton.more:More options`
    }))

    /**
     * The items of the menu, as `nbContextMenu`'s. Without any, the menu button doesn't open a menu.
     *
     * @sample [{ "title": "Save as" }, { "title": "Save a copy" }]
     */
    readonly items = input<NbMenuItem[], NbMenuItem[] | null | undefined>([], { transform: (items) => items ?? [] })

    /** The tag of the menu, which tells its item clicks apart in `NbMenuService`, as `nbContextMenuTag`. */
    readonly tag = input<string>()

    /**
     * The menu button's name for screen readers, e.g. "More ways to save". Unset, it's the `splitButton` texts'
     * `more`, "More options".
     */
    readonly menuLabel = input<string>()

    /**
     * Where the menu opens, as `nbContextMenuPlacement`: below the split button and lined up with its end,
     * `bottom-end`, by default.
     */
    readonly placement = input<NbPositionValues>('bottom-end')

    /**
     * Where the menu moves when it doesn't fit the viewport, as `nbContextMenuAdjustment`: above the split button,
     * `vertical`, by default.
     */
    readonly adjustment = input<NbAdjustmentValues>('vertical')

    /**
     * Size of the buttons: `tiny`, `small`, `medium`, `large` or `giant`. Unset, it follows the app's default for
     * buttons, or `medium`.
     */
    readonly sizeInput = input<NbComponentSize | undefined>(undefined, { alias: 'size' })
    /** The size in use: the input's, the app's default, or 'medium'. */
    readonly size = linkedSignal<NbComponentSize>(() => this.sizeInput() ?? this.nbDefaults().size ?? 'medium')

    /**
     * Status of the buttons: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a
     * custom one.
     */
    readonly status = input<NbComponentOrCustomStatus>('basic')

    /**
     * Shape of the buttons: `rectangle`, `semi-round` or `round`. Unset, it follows the app's default for buttons, or
     * `rectangle`.
     */
    readonly shapeInput = input<NbComponentShape | undefined>(undefined, { alias: 'shape' })
    /** The shape in use: the input's, the app's default, or 'rectangle'. */
    readonly shape = linkedSignal<NbComponentShape>(() => this.shapeInput() ?? this.nbDefaults().shape ?? 'rectangle')

    /**
     * Appearance of the buttons: `filled`, `outline`, `ghost` or `hero`. Hero draws them as one call to action: one
     * gradient and glow across both, which either one's hover, focus or press changes as a whole. Unset, it follows the
     * app's default for buttons, or `filled`.
     */
    readonly appearanceInput = input<NbButtonAppearance | undefined>(undefined, { alias: 'appearance' })
    /** The appearance in use: the input's, the app's default, or 'filled'. */
    readonly appearance = linkedSignal<NbButtonAppearance>(() => this.appearanceInput() ?? this.nbDefaults().appearance ?? 'filled')

    /** Sets the `hero` appearance, over `appearance` and the other boolean appearances. */
    readonly hero = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Sets the `filled` appearance, over `appearance`. */
    readonly filled = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Sets the `outline` appearance, over `appearance` and `filled`. */
    readonly outline = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Sets the `ghost` appearance, over `appearance`, `filled` and `outline`. */
    readonly ghost = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Disables both buttons. */
    readonly disabled = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** The properties the two buttons render with. */
    readonly buttonProperties = computed<NbButtonProperties>(() => ({
        appearance: (this.hero() && 'hero') || (this.ghost() && 'ghost') || (this.outline() && 'outline') ||
            (this.filled() && 'filled') || this.appearance(),
        size: this.size(),
        shape: this.shape(),
        status: this.status(),
        disabled: this.disabled()
    }))

    /** A split button holds no toggles. */
    readonly multiple = signal(false).asReadonly()

    // The appearance, size and shape, for looks that draw the split button as a whole, and a custom status's class.
    protected readonly hostClasses = computed(() => {
        const { appearance, size, shape, status } = this.buttonProperties()
        return [
            `appearance-${appearance}`,
            `size-${size}`,
            `shape-${shape}`,
            ...(this.buttonProperties().disabled ? ['disabled'] : []),
            ...(this.statusService.isCustomStatus(status) ? [this.statusService.getStatusClass(status)] : [`status-${status}`])
        ]
    })
}
