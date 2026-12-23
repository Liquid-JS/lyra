import { Component, computed, DestroyRef, effect, ElementRef, inject, input, linkedSignal, NgZone } from '@angular/core'

import { injectNbDefaults, NbSpinButtonsLayout } from '../component-defaults'
import { NbFormFieldComponent } from '../form-field/form-field.component'
import { NbIconComponent } from '../icon/icon.component'
import { enableTransitionsAfterRender } from '../shared/transition'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NB_WINDOW } from '../../theme.options'
import { NbNumberInputDirective, nbNumberInputOf } from './number-input.directive'

/** @internal */
declare const $localize: NbLocalize

// A held button steps once, then again after this delay, then at the rate below, as a key held down repeats.
const REPEAT_DELAY = 400
const REPEAT_INTERVAL = 50

/**
 * Buttons that step a number input up and down, beside it, e.g. for a quantity. Put them in the field's suffix, where
 * they step its `nbNumberInput`:
 *
 * ```html
 * <nb-form-field>
 *   <input nbInput nbNumberInput min="1" max="20" [(ngModel)]="guests" />
 *   <nb-spin-buttons nbSuffix />
 * </nb-form-field>
 * ```
 *
 * Elsewhere, `for` names the input: its `nbNumberInput`, e.g. `#guests="nbNumberInput"`, or its element.
 *
 * @stacked-example(Spin buttons, input/input-spin-buttons.component)
 *
 * A button steps the value as the arrow keys do, within `min` and `max` and by `step`, and the form control updates as
 * when it's typed. Held down, it steps again after 0.4 seconds, then 20 times a second, until it's released, the
 * pointer leaves it or the window loses the focus. Each button is disabled at its limit, and both while the input is
 * disabled or read-only.
 *
 * The buttons don't take the focus: keyboard users step with the arrow keys and Page Up and Page Down in the input
 * itself, so the buttons are skipped by Tab, and a mouse press on one puts the focus in the input, as the browser's
 * own spin buttons do; a touch doesn't, so it doesn't open the on-screen keyboard. Screen readers name them
 * "Increase" and "Decrease", the `numberInput` texts of `provideNbTexts`. With them, the browser's own spin buttons
 * are hidden.
 *
 * `layout` is `stacked` (the default), two small arrows one above the other at the field's end, as on macOS and in
 * KDE, or `inline`, a decrease and an increase button side by side, as on Windows, in GNOME and on phones. The app's
 * default is `spinButtons.layout` in `provideNbComponentDefaults`, which each platform look sets to its own.
 * @stacked-example(Spin button layouts, input/input-spin-buttons-layouts.component)
 *
 * They take the size of the field. In a right-to-left page they're at the field's left end, and in the `inline` layout
 * the increase button is the leftmost; the arrows still point up and down.
 *
 * It's in the number input's entry point: import `NbSpinButtonsComponent` from `@liquid-js/lyr-core/number-input`.
 * @styles
 *
 * spin-buttons-padding:
 * spin-buttons-gap:
 * spin-buttons-border-radius:
 * spin-buttons-background-color:
 * spin-buttons-text-color:
 * spin-buttons-hover-background-color:
 * spin-buttons-hover-text-color:
 * spin-buttons-active-background-color:
 * spin-buttons-active-text-color:
 * spin-buttons-disabled-background-color:
 * spin-buttons-disabled-text-color:
 * spin-buttons-stacked-tiny-width:
 * spin-buttons-stacked-small-width:
 * spin-buttons-stacked-medium-width:
 * spin-buttons-stacked-large-width:
 * spin-buttons-stacked-giant-width:
 * spin-buttons-stacked-tiny-icon-size:
 * spin-buttons-stacked-small-icon-size:
 * spin-buttons-stacked-medium-icon-size:
 * spin-buttons-stacked-large-icon-size:
 * spin-buttons-stacked-giant-icon-size:
 * spin-buttons-inline-tiny-width:
 * spin-buttons-inline-small-width:
 * spin-buttons-inline-medium-width:
 * spin-buttons-inline-large-width:
 * spin-buttons-inline-giant-width:
 * spin-buttons-inline-tiny-icon-size:
 * spin-buttons-inline-small-icon-size:
 * spin-buttons-inline-medium-icon-size:
 * spin-buttons-inline-large-icon-size:
 * spin-buttons-inline-giant-icon-size:
 */
@Component({
    selector: 'nb-spin-buttons',
    template: `
    @for (direction of directions(); track direction) {
      <button type="button"
        tabindex="-1"
        class="spin-button"
        [class.spin-button-increase]="direction > 0"
        [class.spin-button-decrease]="direction < 0"
        [attr.aria-label]="direction > 0 ? texts().increase : texts().decrease"
        [disabled]="direction > 0 ? !canStepUp() : !canStepDown()"
        (pointerdown)="press($event, direction)"
        (pointerleave)="release()"
        (click)="activate($event, direction)">
        <nb-icon pack="essentials" [icon]="icon(direction)" />
      </button>
    }
  `,
    imports: [NbIconComponent],
    host: {
        '[class]': 'hostClasses()',
        // A press doesn't take the focus from the input, nor a long one open the browser's menu.
        '(mousedown)': '$event.preventDefault()',
        '(contextmenu)': '$event.preventDefault()'
    }
})
export class NbSpinButtonsComponent {
    // The app's defaults for this type, which the inputs below start from.
    protected readonly nbDefaults = injectNbDefaults('spinButtons')
    protected readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef)
    protected readonly formField = inject(NbFormFieldComponent, { optional: true })
    protected readonly window = inject(NB_WINDOW)
    protected readonly zone = inject(NgZone)
    protected readonly texts = injectNbTexts('numberInput', () => ({
        increase: $localize`:@@nb.numberInput.increase:Increase`,
        decrease: $localize`:@@nb.numberInput.decrease:Decrease`
    }))

    /**
     * The number input the buttons step: its `nbNumberInput`, e.g. `#guests="nbNumberInput"`, or its element. In an
     * `nb-form-field`, its number input by default.
     */
    readonly for = input<NbNumberInputDirective | HTMLInputElement>()

    /**
     * `stacked`, two small arrows one above the other, or `inline`, a decrease and an increase button side by side.
     * Unset, it follows the app's default, or `stacked`.
     */
    readonly layoutInput = input<NbSpinButtonsLayout | undefined>(undefined, { alias: 'layout' })
    /** The layout in use: the input's, the app's default, or 'stacked'. */
    readonly layout = linkedSignal<NbSpinButtonsLayout>(() => this.layoutInput() ?? this.nbDefaults().layout ?? 'stacked')

    /** The number input the buttons step: the one `for` names, or the form field's. */
    readonly target = computed(() => {
        const given = this.for()
        if (given instanceof NbNumberInputDirective) {
            return given
        }
        if (given) {
            return nbNumberInputOf(given)
        }
        const own = this.formField?.numberInput()
        return own instanceof NbNumberInputDirective ? own : undefined
    })

    // Top to bottom, or start to end: − then + side by side, ⌃ over ⌄ stacked.
    protected readonly directions = computed<ReadonlyArray<1 | -1>>(() => (this.layout() === 'inline' ? [-1, 1] : [1, -1]))

    protected readonly canStepUp = computed(() => !!this.target()?.canStepUp())
    protected readonly canStepDown = computed(() => !!this.target()?.canStepDown())

    protected readonly hostClasses = computed(() => [
        `layout-${this.layout()}`,
        `size-${this.target()?.fieldControl?.controlState().size ?? 'medium'}`
    ])

    // The timer of a held button, and what stops it.
    protected timer?: ReturnType<typeof setTimeout>
    protected stopHold?: () => void

    constructor() {
        enableTransitionsAfterRender(this.hostElement.nativeElement)

        effect((onCleanup) => {
            const target = this.target()
            if (target) {
                onCleanup(target.attachSpinButtons())
            }
        })

        inject(DestroyRef).onDestroy(() => this.release())
    }

    protected icon(direction: 1 | -1) {
        if (this.layout() === 'inline') {
            return direction > 0 ? 'plus-outline' : 'minus-outline'
        }
        return direction > 0 ? 'chevron-up-outline' : 'chevron-down-outline'
    }

    // A press steps at once and, held, again and again.
    protected press(event: PointerEvent, direction: 1 | -1) {
        const target = this.target()
        if (!target || event.button !== 0) {
            return
        }
        this.release()
        const field = target.element
        // As the browser's own spin buttons do; a touch leaves the on-screen keyboard closed.
        if (event.pointerType !== 'touch' && field.ownerDocument.activeElement !== field) {
            field.focus({ preventScroll: true })
        }
        if (!this.step(direction)) {
            return
        }
        this.zone.runOutsideAngular(() => {
            const repeat = (delay: number) => {
                this.timer = setTimeout(() => {
                    if (this.step(direction)) {
                        repeat(REPEAT_INTERVAL)
                    } else {
                        this.release()
                    }
                }, delay)
            }
            repeat(REPEAT_DELAY)
            const window = this.window
            const stop = () => this.release()
            const events = ['pointerup', 'pointercancel', 'blur']
            events.forEach((name) => window?.addEventListener(name, stop))
            field.addEventListener('blur', stop)
            this.stopHold = () => {
                events.forEach((name) => window?.removeEventListener(name, stop))
                field.removeEventListener('blur', stop)
            }
        })
    }

    // A click without a press, from a screen reader or another assistive technology, steps once.
    protected activate(event: MouseEvent, direction: 1 | -1) {
        if (event.detail === 0) {
            this.step(direction)
            this.touchIfLeft()
        }
    }

    // Stops a held button.
    protected release() {
        if (this.timer === undefined && !this.stopHold) {
            return
        }
        clearTimeout(this.timer)
        this.timer = undefined
        this.stopHold?.()
        this.stopHold = undefined
        this.touchIfLeft()
    }

    // Steps once; false when it can't.
    protected step(direction: 1 | -1): boolean {
        const target = this.target()
        if (!target || !(direction > 0 ? target.canStepUp() : target.canStepDown())) {
            return false
        }
        if (direction > 0) {
            target.stepUp()
        } else {
            target.stepDown()
        }
        return true
    }

    // A step without the focus in the input, e.g. by touch, touches its control, as leaving it would.
    protected touchIfLeft() {
        const target = this.target()
        const field = target?.element
        if (target && field && field.ownerDocument.activeElement !== field) {
            target.markAsTouched()
        }
    }
}
