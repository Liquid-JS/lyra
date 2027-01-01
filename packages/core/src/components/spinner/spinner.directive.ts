import {
    ComponentRef,
    Directive,
    ElementRef,
    Renderer2,
    ViewContainerRef,
    afterNextRender,
    effect,
    inject,
    input,
    signal,
    untracked
} from '@angular/core'

import { NbComponentSize } from '../component-size'
import { NbComponentOrCustomStatus } from '../component-status'
import { setComponentContext } from '../component-context'
import { NbSpinnerComponent } from './spinner.component'

/**
 * Covers its host with a spinner while something loads; the host is `aria-busy` meanwhile.
 *
 * @stacked-example(Spinner Showcase, spinner/spinner-card.component)
 *
 * ```html
 * <nb-card [nbSpinner]="loading" nbSpinnerStatus="danger">
 *   <nb-card-body>Card Content</nb-card-body>
 * </nb-card>
 * ```
 *
 * ### Installation
 *
 * Import `NbSpinnerDirective` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbSpinnerDirective],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * `nbSpinnerStatus` colours it:
 * @stacked-example(Spinner Colors, spinner/spinner-colors.component)
 *
 * `nbSpinnerSize` sizes it. Unset, a spinner on a button, a button toggle, a split button or an action takes that
 * control's size, so it fits it; elsewhere it takes the app's default size (`provideNbComponentDefaults`), as a
 * platform look sets it:
 * @stacked-example(Spinner Sizes, spinner/spinner-sizes.component)
 *
 * On a button:
 * @stacked-example(Buttons with spinner, spinner/spinner-button.component)
 *
 * Or in tabs:
 * @stacked-example(Spinner in tabs, spinner/spinner-tabs.component)
 * @playground
 * ```html
 * <nb-card size="tiny" nbSpinner>
 *   <nb-card-body>Your orders show here once they've loaded.</nb-card-body>
 * </nb-card>
 * ```
 */
@Directive({
    selector: '[nbSpinner]',
    host: {
        '[class.nb-spinner-container]': 'nbSpinner()',
        // What the spinner covers is loading.
        '[attr.aria-busy]': 'nbSpinner() || null'
    }
})
export class NbSpinnerDirective {
    private readonly directiveView = inject(ViewContainerRef)
    private readonly renderer = inject(Renderer2)
    private readonly directiveElement = inject(ElementRef)

    private spinner?: ComponentRef<NbSpinnerComponent>

    /** A message beside the spinner; none by default, unlike `nb-spinner` on its own. */
    readonly spinnerMessage = input<string>(undefined, { alias: 'nbSpinnerMessage' })

    /** `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`. */
    readonly spinnerStatus = input<NbComponentOrCustomStatus>('basic', { alias: 'nbSpinnerStatus' })

    /**
     * `tiny`, `small`, `medium`, `large` or `giant`. Unset, the size of the control it's on, e.g. a button, or the
     * app's default.
     */
    readonly spinnerSize = input<NbComponentSize | undefined>(undefined, { alias: 'nbSpinnerSize' })

    /** Whether the spinner shows. */
    readonly nbSpinner = input<boolean, unknown>(false, { transform: Boolean })

    /**
     * In the browser, once the page has rendered. The spinner is moved into the element it covers, where a page rendered
     * on the server, which the browser hydrates, has nothing of its own: it shows in the browser only, as the page does.
     */
    private readonly rendered = signal(false)

    constructor() {
        afterNextRender(() => this.rendered.set(true))
        effect(() => {
            // Without a message, the directive's spinner shows none.
            const context = { message: this.spinnerMessage() ?? '', status: this.spinnerStatus(), size: this.spinnerSize() }
            if (!this.nbSpinner() || !this.rendered()) {
                untracked(() => this.hide())
                return
            }
            untracked(() => {
                setComponentContext(this.show(), context)
            })
        })
    }

    private show(): ComponentRef<NbSpinnerComponent> {
        if (!this.spinner) {
            // In the element's own injector, so a spinner on a control finds it, and fits it.
            this.spinner = this.directiveView.createComponent(NbSpinnerComponent, {
                injector: this.directiveView.injector
            })
            this.renderer.appendChild(this.directiveElement.nativeElement, this.spinner.location.nativeElement)
        }
        return this.spinner
    }

    private hide() {
        if (this.spinner) {
            this.directiveView.clear()
            this.spinner = undefined
        }
    }
}
