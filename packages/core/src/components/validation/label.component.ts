import { Component, computed, effect, inject, input } from '@angular/core'

import { NbValidationDirective } from './validation.directive'
import { NB_VALIDATION_OPTIONS } from './validation-options'

let lastLabelId = 0

/** Elements a `<label for>` labels, and focuses when it's clicked. */
const LABELABLE = 'input, select, textarea, button, meter, output, progress'

/**
 * Labels a control with `nbValidation`, styled as Lyra's labels, and marks it when it's required:
 *
 * ```html
 * <label nbLabel [for]="email">Email</label>
 * <input nbInput formControlName="email" nbValidation #email="nbValidation" />
 * <nb-validation-errors [for]="email" />
 * ```
 *
 * `for` takes the control's `nbValidation`, not an id (`for="email"` is a type error): through it the label reaches a
 * field inside a control, such as `nb-select`'s, and knows when the control is required. `nbValidation` needs no
 * validators, and works outside a form too, e.g. on a select bound to a signal,
 * `<nb-select nbValidation #teamField="nbValidation" [selected]="team()">`. A native field labelled by its id, without
 * `nbValidation`, takes a plain label in the same text style, `<label class="label" for="email">`, laid out by the
 * form's own CSS and with no required marker.
 *
 * It labels a native field with `for`, giving the field an id when it has none, and a control whose field is inside
 * it, such as `nb-select`, with `aria-labelledby`; clicking the label focuses the field either way. A required
 * control, in any kind of form, gets a `*` after the label, which assistive technologies skip, as the field is
 * `aria-required`; `provideNbValidation({ requiredMarker: false })` leaves it out.
 *
 * It sits above its control, `label-margin` from it, as the control's errors are `validation-errors-margin` below it.
 * `nb-form-layout` can put labels beside their controls, in a column of their own; elsewhere, a label beside its
 * control is the form's own CSS, `display: inline` or a grid. Its text is the theme's label style, `text-label-*`, in
 * `text-label-color`.
 *
 * @styles
 *
 * label-required-text-color:
 * label-margin:
 */
@Component({
    selector: 'label[nbLabel]',
    template: '<ng-content />@if (marker && target().required()) {<span class="label-required" aria-hidden="true">*</span>}',
    host: {
        'class': 'label',
        '[id]': 'id',
        '[attr.for]': 'fieldId()',
        '(click)': 'onClick($event)'
    }
})
export class NbLabelComponent {
    protected readonly id = `nb-label-${lastLabelId++}`
    protected readonly marker = inject(NB_VALIDATION_OPTIONS).requiredMarker

    /** The control it labels: its `nbValidation` directive. */
    readonly target = input.required<NbValidationDirective>({ alias: 'for' })

    /** Whether `for` labels the control: a native field. */
    protected readonly labelable = computed(() => this.target().element.matches(LABELABLE))

    protected readonly fieldId = computed(() => {
        if (!this.labelable()) {
            return null
        }
        const element = this.target().element
        element.id ||= `${this.id}-field`
        return element.id
    })

    constructor() {
        effect((onCleanup) => {
            const target = this.target()
            if (!this.labelable()) {
                target.addLabel(this.id)
                onCleanup(() => target.removeLabel(this.id))
            }
        })
    }

    /** @internal */
    onClick(event: MouseEvent) {
    // A native field gets focus from `for`; another control from its own field.
        if (!this.labelable()) {
            event.preventDefault()
            this.target().focus()
        }
    }
}
