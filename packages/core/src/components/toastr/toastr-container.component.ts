import { AnimationCallbackEvent, Component, computed, inject, input, viewChildren } from '@angular/core'

import { NbLayoutDirectionService } from '../../services/direction.service'
import { NbGlobalPosition, NbPositionHelper } from '../cdk/overlay/position-helper'
import { prefersReducedMotion, themeMotion, themeValue } from '../shared/theme-motion'
import { NbToastComponent } from './toast.component'
import { NbToast } from './model'

@Component({
    selector: 'nb-toastr-container',
    template: `@for (toast of content(); track toast) {
    <nb-toast [toast]="toast" (animate.enter)="slideIn($event)" (animate.leave)="slideOut($event)" />
  }`,
    imports: [NbToastComponent],
    host: {
        '[class]': 'alignment()'
    }
})
export class NbToastrContainerComponent {
    protected readonly layoutDirection = inject(NbLayoutDirectionService)
    protected readonly positionHelper = inject(NbPositionHelper)

    readonly content = input<NbToast[]>([])

    readonly context = input<object>()

    readonly position = input.required<NbGlobalPosition>()

    readonly toasts = viewChildren(NbToastComponent)

    // The side the toasts keep to, where they're narrower than the container, e.g. as wide as their text: the screen's
    // side they're at, which depends on the layout direction, or its centre.
    protected readonly alignment = computed(() => {
        this.layoutDirection.direction()
        const position = this.position()
        if (this.positionHelper.isCenterPosition(position)) {
            return 'align-center'
        }
        return this.positionHelper.isRightPosition(position) ? 'align-right' : 'align-left'
    })

    // How a toast is hidden as it comes and goes, by the theme's `toastr-animation`: `slide`, in from the edge of the
    // screen it's at, a corner's side or a centred position's top or bottom; `rise`, a little from the top or the bottom
    // edge, and fade; or `fade`. Its box opens from none meanwhile, so a vertical move is by its height.
    protected hiddenStyle(style: CSSStyleDeclaration): Keyframe {
        const position = this.position()
        const top = this.positionHelper.isTopPosition(position)
        switch (themeValue(style, 'toastr-animation', 'slide')) {
            case 'fade':
                return { opacity: 0 }
            case 'rise':
                return { opacity: 0, transform: `translateY(calc(${top ? '-' : ''}0.5 * ${style.height}))` }
        }
        if (this.positionHelper.isCenterPosition(position)) {
            return { transform: `translateY(calc(${top ? '-' : ''}1.1 * ${style.height}))` }
        }
        return { transform: `translateX(${this.positionHelper.isRightPosition(position) ? '' : '-'}110%)` }
    }

    // A toast comes in while its height and margins open, and goes while they close, so the others move smoothly.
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
        const hiddenStyle = this.hiddenStyle(style)
        const shown: Keyframe = {
            transform: 'none',
            ...('opacity' in hiddenStyle ? { opacity: 1 } : {}),
            height: style.height,
            marginTop: style.marginTop,
            marginRight: style.marginRight,
            marginBottom: style.marginBottom,
            marginLeft: style.marginLeft
        }
        // Its side margins stay: where it keeps to a side of a wider container, one of them is what's left over.
        const hidden: Keyframe = {
            transform: 'none',
            ...hiddenStyle,
            height: '0',
            marginTop: '0',
            marginRight: style.marginRight,
            marginBottom: '0',
            marginLeft: style.marginLeft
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
