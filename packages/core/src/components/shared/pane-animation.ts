import { expandDuration } from './expand-animation'
import { finished, prefersReducedMotion, themeMotion, themeValue } from './theme-motion'

const shown: Keyframe = { opacity: 1, transform: 'none' }
// A sheet slides up from below the screen, without fading, so a see-through sheet's backdrop blur shows throughout:
// the browser blurs nothing behind an element whose ancestor is partly transparent.
const below: Keyframe = { transform: 'translateY(100%)' }
const inPlace: Keyframe = { transform: 'none' }

const defaults = {
    enter: { duration: '150ms', easing: 'ease-out' },
    leave: { duration: '100ms', easing: 'ease-in' },
    sheetEnter: { duration: 'auto', easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    sheetLeave: { duration: 'auto', easing: 'cubic-bezier(0.4, 0, 1, 1)' },
    transform: 'scale(0.96)'
}

/**
 * Fades and scales a pane, a dialog's or a window's, in as it opens, or out before it's removed; a `sheet` slides up
 * from the bottom and back down. The timing and the hidden transform are the theme's `<name>-*` variables, e.g.
 * `dialog-enter-animation-duration` and `dialog-hidden-transform`, or `dialog-sheet-*` for a sheet, whose `auto`
 * duration suits its height; a duration of 0 shows or hides it at once. The overlay fades the backdrop itself. Resolves
 * when the animation ends, or right away with reduced motion or where elements don't animate (the server).
 */
export function animatePane(pane: HTMLElement, opening: boolean, sheet = false, name = 'dialog'): Promise<void> {
    if (typeof pane.animate !== 'function' || prefersReducedMotion()) {
        return Promise.resolve()
    }
    const style = getComputedStyle(pane)
    const phase = opening ? 'enter' : 'leave'
    const motion = sheet
        ? themeMotion(pane, `${name}-sheet`, phase, opening ? defaults.sheetEnter : defaults.sheetLeave, style)
        : themeMotion(pane, name, phase, opening ? defaults.enter : defaults.leave, style)
    let duration = motion.duration
    if (duration === undefined) {
        const slide = expandDuration(pane.getBoundingClientRect().height)
        duration = opening ? slide : Math.round(slide * 0.75)
    }
    if (!duration) {
        return Promise.resolve()
    }
    const hidden: Keyframe = { opacity: 0, transform: themeValue(style, `${name}-hidden-transform`, defaults.transform) }
    const [from, to] = sheet ? [below, inPlace] : [hidden, shown]
    // A sheet swiped partway down goes on from there.
    const swiped: Keyframe | undefined = sheet && !opening && pane.style.transform ? { transform: pane.style.transform } : undefined
    const animation = pane.animate(opening ? [from, to] : [swiped ?? to, from], {
        duration,
        easing: motion.easing,
        // Closing holds the end, so the pane doesn't flash back before it's removed.
        fill: opening ? 'none' : 'forwards'
    })
    return finished(animation, duration)
}
