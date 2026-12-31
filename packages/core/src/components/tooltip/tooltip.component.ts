import { NgTemplateOutlet } from '@angular/common'
import { AnimationCallbackEvent, Component, computed, inject, input, TemplateRef } from '@angular/core'

import { NbStatusService } from '../../services/status.service'
import { NbComponentOrCustomStatus } from '../component-status'
import { NbRenderableContainer } from '../cdk/overlay/overlay-container'
import { NbPosition } from '../cdk/overlay/overlay-position'
import { NbIconConfig, NbIconComponent } from '../icon/icon.component'
import { animateOverlayIn } from '../shared/theme-motion'

// A tooltip fades in and out in place, unless the theme gives it a transform.
const tooltipMotion = {
    enter: { duration: '100ms', easing: 'linear' },
    transform: 'none'
}

/**
 * The bubble `nbTooltip` opens, with the directive's text or template and an optional icon. A text ends with its host's
 * keyboard shortcut in parentheses, hidden from assistive tech, which reads the host's `aria-keyshortcuts`. The
 * shortcut has the text's type and colour, in every status, unless the `tooltip-shortcut-text-*` variables set others.
 *
 * @styles
 *
 * tooltip-background-color:
 * tooltip-border-color:
 * tooltip-border-style:
 * tooltip-border-width:
 * tooltip-border-radius:
 * tooltip-padding:
 * tooltip-text-color:
 * tooltip-text-font-family:
 * tooltip-text-font-size:
 * tooltip-text-font-weight:
 * tooltip-text-line-height:
 * tooltip-shortcut-text-color:
 * tooltip-shortcut-text-font-size:
 * tooltip-shortcut-text-font-weight:
 * tooltip-shortcut-text-font-style:
 * tooltip-icon-height:
 * tooltip-icon-width:
 * tooltip-max-width:
 * tooltip-arrow-size:
 * tooltip-basic-background-color:
 * tooltip-basic-border-color:
 * tooltip-basic-text-color:
 * tooltip-primary-background-color:
 * tooltip-primary-border-color:
 * tooltip-primary-text-color:
 * tooltip-info-background-color:
 * tooltip-info-border-color:
 * tooltip-info-text-color:
 * tooltip-success-background-color:
 * tooltip-success-border-color:
 * tooltip-success-text-color:
 * tooltip-warning-background-color:
 * tooltip-warning-border-color:
 * tooltip-warning-text-color:
 * tooltip-danger-background-color:
 * tooltip-danger-border-color:
 * tooltip-danger-text-color:
 * tooltip-control-background-color:
 * tooltip-control-border-color:
 * tooltip-control-text-color:
 * tooltip-shadow:
 * tooltip-enter-animation-duration:
 * tooltip-enter-animation-timing-function:
 * tooltip-leave-animation-duration:
 * tooltip-leave-animation-timing-function:
 * tooltip-hidden-transform:
 */
@Component({
    selector: 'nb-tooltip',
    styleUrls: ['./tooltip.component.scss'],
    templateUrl: './tooltip.component.html',
    imports: [NgTemplateOutlet, NbIconComponent],
    host: {
        'role': 'tooltip',
        '[id]': 'context()?.id',
        '[class]': 'binding()',
        '(animate.enter)': 'enter($event)',
        'animate.leave': 'nb-tooltip-leave'
    }
})
export class NbTooltipComponent implements NbRenderableContainer {
    protected readonly statusService = inject(NbStatusService)

    /**
     * What the tooltip shows: a text or a template.
     *
     * @docs-private
     */
    readonly content = input<string | TemplateRef<unknown>>()

    protected readonly text = computed(() => {
        const content = this.content()
        return typeof content === 'string' ? content : undefined
    })

    protected readonly template = computed(() => {
        const content = this.content()
        return content instanceof TemplateRef ? content : undefined
    })

    /** The side of the host the tooltip is on, which places its arrow. */
    readonly position = input<NbPosition>(NbPosition.TOP)

    /**
     * The directive's icon, status and template context, its host's shortcut as the platform writes it, and the id its
     * host is described by.
     */
    readonly context = input<{
        icon?: string | NbIconConfig
        status?: NbComponentOrCustomStatus
        templateContext?: unknown
        keys?: string
        id?: string
    }>({})

    readonly statusClass = computed(() => {
        const status = this.context()?.status
        return status ? this.statusService.getStatusClass(status) : ''
    })

    protected readonly binding = computed(() => `${this.position()} ${this.statusClass()}`)

    renderContent() {}

    // A script animation, as an overlay's, so an app's own CSS animation on the tooltip runs on.
    protected enter(event: AnimationCallbackEvent) {
        animateOverlayIn(event.target as HTMLElement, 'nb-tooltip-leave', 'tooltip', tooltipMotion)
    }
}
