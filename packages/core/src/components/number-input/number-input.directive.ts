import {
    computed,
    DestroyRef,
    Directive,
    effect,
    ElementRef,
    forwardRef,
    inject,
    Injector,
    input,
    numberAttribute,
    OnInit,
    signal,
    untracked
} from '@angular/core'
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, ValidationErrors, Validator } from '@angular/forms'

import { NbNumberInputRef } from '../number-input-ref'
import { NbFormFieldControl } from '../form-field/form-field-control'
import { injectNbValidationMessage } from '../validation/validation-messages'
import { nbValidationError } from '../validation/validation-texts'

// Clears floating point noise, e.g. 0.07 * 100 = 7.000000000000001.
const round = (value: number) => Number(value.toPrecision(12))

// Text the browser couldn't read as a number, e.g. `1e`. The server's DOM has no validity, and nothing is typed there.
const isBadInput = (element: HTMLInputElement) => !!(element.validity as ValidityState | undefined)?.badInput
// The number inputs by their elements, for spin buttons given an element.
const numberInputs = new WeakMap<HTMLInputElement, NbNumberInputDirective>()

/**
 * The `nbNumberInput` of an input element, if it has one.
 *
 * @internal
 */
export const nbNumberInputOf = (element: HTMLInputElement) => numberInputs.get(element)

const optionalNumber = (value: unknown) => (value == null || value === '' ? undefined : numberAttribute(value))

/**
 * A number input whose value is scaled for display, e.g. a fraction shown as a percent, or radians shown in degrees.
 * Use it on an `nbInput`, and show the unit in a form field suffix:
 *
 * ```html
 * <nb-form-field>
 *   <input nbInput nbNumberInput [scale]="100" min="0" max="100" [(ngModel)]="opacity" />
 *   <span nbSuffix>%</span>
 * </nb-form-field>
 * ```
 *
 * With `scale` at 100 the input shows 50 for a value of 0.5. `min`, `max` and `step` are in the units it shows,
 * as on any number input, and so are the `min` and `max` errors it gives forms. While the text isn't a number, e.g.
 * `1e`, the value stays the last one and the field has the `nbNumberInputParse` error. Its errors are
 * `{ kind, message, …data }`, with the messages of `nb-validation-errors`, in reactive, template-driven and signal
 * forms alike.
 *
 * @stacked-example(Number input, input/input-number.component)
 *
 * The arrow keys step the value, as on any number input, and Page Up and Page Down by ten steps. `stepUp()` and
 * `stepDown()` step it from code, and `canStepUp` and `canStepDown` say whether a step is possible: not at a limit,
 * nor while the input is disabled or read-only.
 *
 * `nb-spin-buttons` adds buttons that step it, see `NbSpinButtonsComponent`.
 *
 * It's in an entry point of its own, as it brings `@angular/forms` with it: import `NbNumberInputDirective` from `@liquid-js/lyr-core/number-input` beside `NbInputDirective`.
 *
 * It sets the input's type; leave the `type` attribute out, as Angular's own `min` and `max` validators apply to
 * inputs with it, and they compare the value without its scale.
 */
@Directive({
    selector: 'input[nbNumberInput]',
    exportAs: 'nbNumberInput',
    providers: [
        { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => NbNumberInputDirective), multi: true },
        { provide: NG_VALIDATORS, useExisting: forwardRef(() => NbNumberInputDirective), multi: true },
        { provide: NbNumberInputRef, useExisting: forwardRef(() => NbNumberInputDirective) }
    ],
    host: {
        'type': 'number',
        '[attr.min]': 'min() ?? null',
        '[attr.max]': 'max() ?? null',
        '[attr.step]': 'step() ?? null',
        // The spin buttons replace the browser's own.
        '[class.with-spin-buttons]': 'spinButtons() > 0',
        '(input)': 'onInput()',
        '(keydown)': 'onKeydown($event)',
        '(blur)': 'onTouched()'
    }
})
export class NbNumberInputDirective implements ControlValueAccessor, Validator, OnInit {
    protected readonly elementRef = inject<ElementRef<HTMLInputElement>>(ElementRef)
    protected readonly message = injectNbValidationMessage()

    /**
     * The input element.
     *
     * @docs-private
     */
    readonly element = this.elementRef.nativeElement

    protected readonly injector = inject(Injector)

    /**
     * The field the input is, e.g. `nbInput`, whose size spin buttons take. Looked up when it's read, as `nbInput`
     * injects this directive.
     *
     * @docs-private
     */
    get fieldControl(): NbFormFieldControl | null {
        return this.injector.get(NbFormFieldControl, null, { self: true, optional: true })
    }

    /**
     * How many of the units it shows make up one of the value's, e.g. 100 for a fraction shown as a percent.
     */
    readonly scale = input<number, unknown>(1, { transform: (value) => numberAttribute(value, 1) || 1 })

    /**
     * The least number it accepts, in the units it shows.
     */
    readonly min = input<number | undefined, unknown>(undefined, { transform: optionalNumber })

    /**
     * The greatest number it accepts, in the units it shows.
     */
    readonly max = input<number | undefined, unknown>(undefined, { transform: optionalNumber })

    /**
     * How far the arrow keys and the spin buttons move it, in the units it shows; `any` for no steps, which steps by 1.
     * 1 by default, as on any number input.
     */
    readonly step = input<number | 'any' | undefined, unknown>(undefined, {
        transform: (value) => (value === 'any' ? value : optionalNumber(value))
    })

    // The value the form has: null for an empty field, as forms hold it.
    protected value: number | null = null
    protected onChange: (value: number | null) => void = () => {}
    protected onTouched: () => void = () => {}
    protected onValidatorChange: () => void = () => {}

    // The number it shows, which steps start from: the last one while the text isn't a number, null while it's empty.
    protected readonly shown = signal<number | null>(null)
    // The element's disabled and read-only states, which forms, bindings and attributes set.
    protected readonly isDisabled = signal(false)
    protected readonly isReadOnly = signal(false)
    // How many spin buttons step it.
    protected readonly spinButtons = signal(0)

    /** Whether a step up is possible now: below `max`, and the input neither disabled nor read-only. */
    readonly canStepUp = computed(() => this.stepsTo(1) !== undefined)

    /** Whether a step down is possible now: above `min`, and the input neither disabled nor read-only. */
    readonly canStepDown = computed(() => this.stepsTo(-1) !== undefined)

    constructor() {
    // Shows the value at a new scale.
        effect(() => {
            this.scale()
            untracked(() => this.render())
        })
        effect(() => {
            this.min()
            this.max()
            this.scale()
            untracked(() => this.onValidatorChange())
        })

        numberInputs.set(this.element, this)

        // Bindings and the app set the states on the element, after the directive's checks have run.
        if (typeof MutationObserver !== 'undefined') {
            const observer = new MutationObserver(() => this.readStates())
            observer.observe(this.elementRef.nativeElement, { attributes: true, attributeFilter: ['disabled', 'readonly'] })
            inject(DestroyRef).onDestroy(() => observer.disconnect())
        }
    }

    ngOnInit() {
        this.readStates()
    }

    /**
     * Steps the value up by `count` steps, as the arrow key does: onto the next step from `min`, at most to `max`. The
     * form control updates and the input fires `input` and `change`, as when it's typed. Nothing changes at the limit, or
     * while the input is disabled or read-only.
     */
    stepUp(count = 1) {
        this.stepBy(count)
    }

    /**
     * Steps the value down by `count` steps, as the arrow key does: onto the next step from `min`, at least to `min`.
     * The form control updates and the input fires `input` and `change`, as when it's typed. Nothing changes at the
     * limit, or while the input is disabled or read-only.
     */
    stepDown(count = 1) {
        this.stepBy(-count)
    }

    /**
     * Counts spin buttons that step the input, which then hides the browser's own, until the returned function is called.
     *
     * @docs-private
     */
    attachSpinButtons(): () => void {
        this.spinButtons.update((count) => count + 1)
        let attached = true
        return () => {
            if (attached) {
                attached = false
                this.spinButtons.update((count) => count - 1)
            }
        }
    }

    /**
     * Marks the form control touched, as leaving the input does, for steps from spin buttons while it hasn't the focus.
     *
     * @docs-private
     */
    markAsTouched() {
        this.onTouched()
    }

    // Untracked, as forms write values from wherever the app sets them, e.g. an effect that mustn't come to depend
    // on the control.
    writeValue(value: unknown) {
        untracked(() => {
            this.value = typeof value === 'number' && !isNaN(value) ? value : null
            this.render()
        })
    }

    registerOnChange(fn: (value: number | null) => void) {
        this.onChange = fn
    }

    registerOnTouched(fn: () => void) {
        this.onTouched = fn
    }

    registerOnValidatorChange(fn: () => void) {
        this.onValidatorChange = fn
    }

    setDisabledState(isDisabled: boolean) {
        this.elementRef.nativeElement.disabled = isDisabled
        this.isDisabled.set(isDisabled)
    }

    validate(control: AbstractControl): ValidationErrors | null {
    // The browser leaves the value empty for text that isn't a number, e.g. `1e`.
        if (isBadInput(this.elementRef.nativeElement)) {
            return { nbNumberInputParse: nbValidationError(this.message, 'nbNumberInputParse', {}) }
        }
        if (typeof control.value !== 'number') {
            return null
        }
        const actual = round(control.value * this.scale())
        const min = this.min()
        const max = this.max()
        if (min !== undefined && actual < min) {
            return { min: nbValidationError(this.message, 'min', { min, actual }) }
        }
        if (max !== undefined && actual > max) {
            return { max: nbValidationError(this.message, 'max', { max, actual }) }
        }
        return null
    }

    protected onInput() {
        const element = this.elementRef.nativeElement
        // While the text isn't a number, the value stays and the field has the parse error.
        if (isBadInput(element)) {
            this.onValidatorChange()
            return
        }
        const shown = element.valueAsNumber
        this.value = isNaN(shown) ? null : round(shown / this.scale())
        this.shown.set(isNaN(shown) ? null : shown)
        this.onChange(this.value)
        // The parse check reads the text, which signal forms don't see change, e.g. from `50e` back to `50`.
        this.onValidatorChange()
    }

    // Page Up and Page Down step by ten, as in a slider; the browser steps by one with the arrow keys.
    protected onKeydown(event: KeyboardEvent) {
        if (event.key !== 'PageUp' && event.key !== 'PageDown') {
            return
        }
        event.preventDefault()
        this.stepBy(event.key === 'PageUp' ? 10 : -10)
    }

    protected render() {
        const element = this.elementRef.nativeElement
        const shown = this.value === null ? null : round(this.value * this.scale())
        // Leaves text that already shows the value, e.g. `0.50` while it's typed, and clears text that isn't a number.
        const current = isBadInput(element) ? NaN : element.value === '' ? null : element.valueAsNumber
        if (current !== shown) {
            element.value = shown === null ? '' : String(shown)
        }
        this.shown.set(shown)
    }

    protected readStates() {
        const element = this.elementRef.nativeElement
        this.isDisabled.set(element.disabled)
        this.isReadOnly.set(element.readOnly)
    }

    protected stepBy(count: number) {
        const next = untracked(() => this.stepsTo(count))
        if (next === undefined) {
            return
        }
        const element = this.elementRef.nativeElement
        element.value = String(next)
        this.shown.set(next)
        // As the browser's own steps do: forms and the app's listeners see it as typed.
        element.dispatchEvent(new Event('input', { bubbles: true }))
        element.dispatchEvent(new Event('change', { bubbles: true }))
    }

    /**
     * The number `count` steps (down for a negative count) give, in the units it shows, as the HTML spec steps a number
     * input: from 0 while it's empty, onto a step counted from `min`, within the limits; undefined when it can't move
     * that way.
     */
    protected stepsTo(count: number): number | undefined {
        if (this.isDisabled() || this.isReadOnly()) {
            return undefined
        }
        const min = this.min()
        const max = this.max()
        if (min !== undefined && max !== undefined && min > max) {
            return undefined
        }
        const given = this.step()
        const step = typeof given === 'number' && given > 0 ? given : 1
        const aligned = given !== 'any'
        const shown = this.shown()
        const before = shown ?? 0
        const base = min ?? 0
        const offset = round((before - base) / step)
        let next: number
        if (aligned && !Number.isInteger(offset)) {
            // Off its steps, e.g. typed: onto the next one that way.
            next = base + (count > 0 ? Math.ceil(offset) : Math.floor(offset)) * step
        } else {
            next = before + count * step
        }
        if (min !== undefined && next < min) {
            next = min
        }
        if (max !== undefined && next > max) {
            next = aligned ? base + Math.floor(round((max - base) / step)) * step : max
        }
        next = round(next)
        if ((count > 0 && next < before) || (count < 0 && next > before) || (shown !== null && next === shown)) {
            return undefined
        }
        return next
    }
}
