import type { Signal } from '@angular/core'
import type { NbComponentStatus } from './component-status'

/**
 * The `nbValidation` on a control's element, as the control reads it: the status and ARIA attributes the validation
 * gives it. Injecting this instead of `NbValidationDirective` keeps the validation code, and the forms packages it
 * uses, out of a page whose controls have no validation.
 */
export abstract class NbValidationRef {
    /** `danger` with errors shown, `success` when enabled and the control is valid and changed, else `undefined`. */
    abstract readonly status: Signal<NbComponentStatus | undefined>
    abstract readonly ariaInvalid: Signal<'true' | null>
    abstract readonly ariaRequired: Signal<'true' | null>
    abstract readonly describedBy: Signal<string | null>
    abstract readonly labelledBy: Signal<string | null>
    /** Adds an element describing the control, such as its `nb-validation-errors`, to `aria-describedby`. */
    abstract addDescription(id: string): void
    abstract removeDescription(id: string): void
    /**
     * For controls whose focusable element is inside them: they bind the ARIA attributes to that element instead of the
     * host. `focus` focuses that element, where it isn't the first focusable element in the control.
     */
    abstract delegateAria(focus?: () => void): void
}
