import { expandDuration } from './expand-animation'
import { cssTime, prefersReducedMotion, themeMotion } from './theme-motion'

/** Where the selection indicator is, among a container's items, and how it moves. */
export interface NbSlidingIndicator {
    /** The selected item, e.g. `.tab.selected`; one at a time slides, none when more are. */
    selected: string
    /** The element of a selected item that draws the indicator, e.g. its link; the item itself if not given. */
    indicator?: string
    /** The absolutely positioned pseudo-element that is the indicator, e.g. `::before`. */
    pseudoElement: string
    /** The theme's prefix of its timing, e.g. `tabset-tab-underline` for `tabset-tab-underline-animation-duration`. */
    name: string
    /** The timing where no theme sets it: `auto` suits the distance. */
    defaults: { duration: string, easing: string }
}

/**
 * Slides a selection indicator from one item to the next as the selection moves, e.g. a tab's underline or a
 * segmented control's thumb, rather than fading one out and the other in. Each item draws its own in an absolutely
 * positioned pseudo-element, which a selected item shows at once (without a transition, in the component's styles):
 * as the selection moves, the new one starts where the old one was, and the old one is hidden while its colour fades.
 * Selections the app or the page makes are followed too, as it watches the items' classes and states. Nothing moves
 * with reduced motion. Returns what stops it.
 */
export function slideIndicator(container: HTMLElement, options: NbSlidingIndicator): () => void {
    if (typeof MutationObserver !== 'function') {
        return () => {}
    }
    let current = selected(container, options)
    const observer = new MutationObserver(() => {
        const next = selected(container, options)
        if (next !== current) {
            if (current?.isConnected && next) {
                slide(indicatorOf(current, options), indicatorOf(next, options), options)
            }
            current = next
        }
    })
    observer.observe(container, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-pressed', 'aria-current', 'aria-selected'] })
    return () => observer.disconnect()
}

// The one selected item, or none with none or more.
function selected(container: HTMLElement, options: NbSlidingIndicator): HTMLElement | undefined {
    const items = container.querySelectorAll<HTMLElement>(options.selected)
    return items.length === 1 ? items[0] : undefined
}

function indicatorOf(item: HTMLElement, options: NbSlidingIndicator): HTMLElement {
    return (options.indicator && item.querySelector<HTMLElement>(options.indicator)) || item
}

function slide(from: HTMLElement, to: HTMLElement, options: NbSlidingIndicator) {
    if (from === to || typeof to.animate !== 'function' || prefersReducedMotion()) {
        return
    }
    const fromRect = from.getBoundingClientRect()
    const toRect = to.getBoundingClientRect()
    if (!fromRect.width || !toRect.width) {
        return
    }
    const { pseudoElement } = options
    const fromStyle = getComputedStyle(from, pseudoElement)
    const toStyle = getComputedStyle(to, pseudoElement)
    const dx = fromRect.left - toRect.left
    const dy = fromRect.top - toRect.top
    const motion = themeMotion(to, options.name, undefined, options.defaults)
    const duration = motion.duration ?? expandDuration(Math.hypot(dx, dy))
    if (!duration) {
        return
    }
    const box = (style: CSSStyleDeclaration, x: number, y: number): Keyframe => ({
        left: `${parseFloat(style.left) + x}px`,
        top: `${parseFloat(style.top) + y}px`,
        width: style.width,
        height: style.height,
        right: 'auto',
        bottom: 'auto'
    })
    to.animate([box(fromStyle, dx, dy), box(toStyle, 0, 0)], { duration, easing: motion.easing, pseudoElement })
    // The old one fades its colour out as it's no longer selected: hidden meanwhile, so only one moves.
    const fading = Math.max(0, ...fromStyle.transitionDuration.split(',').map((time) => cssTime(time) ?? 0))
    if (fading) {
        // By visibility rather than opacity, which the browser would draw apart from the page, over the labels.
        from.animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: fading, pseudoElement })
    }
}
