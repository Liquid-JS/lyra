import { AnimationCallbackEvent, Directive } from '@angular/core'

import { animateOverlayIn } from '../../shared/theme-motion'

/**
 * Fades an overlay in as it opens and out as it closes, e.g. a list, a picker, a popover or a context menu, as the
 * theme's `overlay-enter-animation-*`, `overlay-leave-animation-*` and `overlay-hidden-transform` set; a duration of 0
 * shows or hides it at once, and with reduced motion it doesn't move. Opening runs as a script animation, so an app's
 * own CSS `animation` on the element runs on, neither replaced nor restarted.
 */
@Directive({
    selector: '[nbOverlayAnimation]',
    host: {
        '(animate.enter)': 'enter($event)',
        'animate.leave': 'nb-overlay-leave'
    }
})
export class NbOverlayAnimationDirective {
    protected enter(event: AnimationCallbackEvent) {
        animateOverlayIn(event.target as HTMLElement, 'nb-overlay-leave')
    }
}
