import { Component } from '@angular/core'

/**
 * Lays out a form's rows: each a label, its control and the control's errors, written as outside a layout, with
 * `nbLabel` and `nb-validation-errors`. Its theme puts labels above their controls, as they are outside it, or beside
 * them in a column of their own, and sets the gaps between rows and the form's width.
 *
 * ```html
 * <nb-form-layout>
 *   <label nbLabel [for]="email">Email</label>
 *   <input nbInput formControlName="email" nbValidation #email="nbValidation" />
 *   <nb-validation-errors [for]="email" />
 *
 *   <nb-checkbox formControlName="terms">I accept the terms</nb-checkbox>
 * </nb-form-layout>
 * ```
 *
 * @stacked-example(Showcase, form-layout/form-layout-showcase.component)
 *
 * A row starts with a `label.label` (`nbLabel`'s class, or a plain label's) or with a control that has no label,
 * such as a checkbox with its own text. A control and its errors go in the controls' column; a heading (`h1`–`h6`), an
 * `hr` or an `nb-divider` takes the whole row. A `div`, `form` or `section` around a row or around rows, as forms
 * often have, is left out of the layout, two deep: its children lay out as the layout's own. It's told by a label or
 * `nb-validation-errors` in it or in its children; another `div`, e.g. of buttons, is a control. Controls keep their
 * width unless they're full-width or blocks, such as a radio group, which fill the column.
 *
 * With `form-layout-label-position: start`, labels are beside their controls, `form-layout-label-width` wide, by
 * default as wide as the longest, and aligned to `form-layout-label-text-align`, `start` or `end`. A label lines up
 * with its control's first line of text. Where the layout is narrower than `form-layout-stack-width`, labels go back
 * above their controls, e.g. on a phone:
 * @stacked-example(Labels beside controls, form-layout/form-layout-start.component)
 *
 * `form-layout-max-width` limits the form's width, and `form-layout-margin-inline: auto` centres it. The layout takes
 * its width from where it's placed, so its rows can lay out by it: in a dialog or a popover, which take their
 * content's width, give it a `width`.
 *
 * Labels still name their controls, and the order of a row's parts, which keyboard focus and screen readers follow,
 * is the markup's. In a right-to-left page the labels' column is on the right.
 *
 * Rows of a list, such as a settings group with a toggle or a select at each row's end, are an `nb-list` with the
 * label in an `nb-list-item-title` and the control after it, rather than a form layout.
 * @stacked-example(Rows of a list, form-layout/form-layout-list.component)
 * @playground
 * ```html
 * <nb-form-layout>
 *   <label class="label" for="name">Name</label>
 *   <input nbInput id="name" />
 *   <label class="label" for="email">Email</label>
 *   <input nbInput id="email" type="email" />
 *   <nb-checkbox>Keep me signed in</nb-checkbox>
 * </nb-form-layout>
 * ```
 * @styles
 *
 * form-layout-label-position:
 * form-layout-label-text-align:
 * form-layout-label-width:
 * form-layout-max-width:
 * form-layout-margin-inline:
 * form-layout-row-gap:
 * form-layout-column-gap:
 * form-layout-stack-width:
 */
@Component({
    selector: 'nb-form-layout',
    template: '<div class="form-layout-fit"><div class="form-layout-rows"><ng-content /></div></div>'
})
export class NbFormLayoutComponent {}
