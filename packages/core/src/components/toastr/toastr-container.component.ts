import { AnimationCallbackEvent, Component, inject, input, viewChildren } from '@angular/core'

import { NbLayoutDirectionService } from '../../services/direction.service'
import { NbGlobalPosition, NbPositionHelper } from '../cdk/overlay/position-helper'
import { prefersReducedMotion, themeMotion } from '../shared/theme-motion'
import { NbToastComponent } from './toast.component'
import { NbToast } from './model'

@Component({
    selector: 'nb-toastr-container',
    template: `@for (toast of content(); track toast) {
    <nb-toast [toast]="toast" (animate.enter)="slideIn($event)" (animate.leave)="slideOut($event)" />
  }`,
    imports: [NbToastComponent]
})
export class NbToastrContainerComponent {
    protected readonly layoutDirection = inject(NbLayoutDirectionService)
    protected readonly positionHelper = inject(NbPositionHelper)

    readonly content = input<NbToast[]>([])

    readonly context = input<object>()

    readonly position = input.required<NbGlobalPosition>()

    readonly toasts = viewChildren(NbToastComponent)

    // Toasts slide in from the edge of the screen they're at: a corner's side, which depends on the layout direction, or
    // a centred position's top or bottom, by the toast's height, as its box opens from none.
    protected slideTransform(height: string) {
        const position = this.position()
        if (this.positionHelper.isCenterPosition(position)) {
            return `translateY(calc(${this.positionHelper.isTopPosition(position) ? '-' : ''}1.1 * ${height}))`
        }
        return `translateX(${this.positionHelper.isRightPosition(position) ? '' : '-'}110%)`
    }

    // A toast slides in while its height and margins open, and out while they close, so the others move smoothly.
    protected slideIn(event: AnimationCallbackEvent) {
        this.slide(event, false)
    }

    protected slideOut(event: AnimationCallbackEvent) {
        this.slide(event, true)
    }

    private slide(event: AnimationCallbackEvent, leaving: boolean) {
        const toast = event.target as HTMLElement
        if (typeof toast.animate !== 'function' || prefersReducedMotion()) {
            event.animationComplete()
            return
        }

        const style = getComputedStyle(toast)
        // The theme's `toastr-enter-animation-*` and `toastr-leave-animation-*`; a duration of 0 shows or hides it at once.
        const { duration, easing } = themeMotion(toast, 'toastr', leaving ? 'leave' : 'enter', { duration: '100ms', easing: 'linear' }, style)
        if (!duration) {
            event.animationComplete()
            return
        }
        const shown: Keyframe = {
            transform: 'none',
            height: style.height,
            marginTop: style.marginTop,
            marginRight: style.marginRight,
            marginBottom: style.marginBottom,
            marginLeft: style.marginLeft
        }
        const hidden: Keyframe = {
            transform: this.slideTransform(style.height),
            height: '0',
            marginTop: '0',
            marginRight: '0',
            marginBottom: '0',
            marginLeft: '0'
        }
        const animation = toast.animate(leaving ? [shown, hidden] : [hidden, shown], {
            duration,
            easing,
            // A leaving toast stays hidden until it's removed.
            fill: leaving ? 'forwards' : 'none'
        })
        animation.finished.then(() => event.animationComplete(), () => event.animationComplete())
    }
}
