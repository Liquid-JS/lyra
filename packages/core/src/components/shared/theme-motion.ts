/** Whether the user asked for less motion, so Lyra's animations are skipped. */
export function prefersReducedMotion(): boolean {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * A CSS time, e.g. `120ms`, `0.12s` or `0`, in milliseconds; `undefined` for `auto` or anything that isn't a time.
 */
export function cssTime(value: string): number | undefined {
    const match = /^(\d*\.?\d+)(ms|s)?$/.exec(value.trim())
    if (!match) {
        return undefined
    }
    const amount = Number(match[1])
    return match[2] === 's' ? amount * 1000 : amount
}

/** A theme variable's value in `style`, or `fallback` where no theme sets it. */
export function themeValue(style: CSSStyleDeclaration, variable: string, fallback: string): string {
    return style.getPropertyValue(`--${variable}`).trim() || fallback
}

/** How an element enters or leaves: in milliseconds, `undefined` for `auto`, and with an easing. */
export interface NbThemeMotion {
    duration?: number
    easing: string
}

/**
 * The motion a theme sets for `<name>-<phase>`, or for `<name>` without a phase: its `<name>-<phase>-animation-duration`
 * and `<name>-<phase>-animation-timing-function` variables, read from the element, so an app can set them for one
 * element too. Each falls back to its default where no theme sets it, and an easing CSS doesn't take to its default.
 */
export function themeMotion(
    element: Element,
    name: string,
    phase: 'enter' | 'leave' | undefined,
    defaults: { duration: string, easing: string },
    style = getComputedStyle(element)
): NbThemeMotion {
    const prefix = phase ? `${name}-${phase}` : name
    const duration = cssTime(themeValue(style, `${prefix}-animation-duration`, defaults.duration))
    const easing = themeValue(style, `${prefix}-animation-timing-function`, defaults.easing)
    const supported = typeof CSS === 'undefined' || CSS.supports('animation-timing-function', easing)
    return { duration, easing: supported ? easing : defaults.easing }
}

const overlayDefaults = {
    enter: { duration: '120ms', easing: 'ease-out' },
    transform: 'translateY(-0.25rem)'
}

/**
 * Fades an overlay in as it opens, from the theme's `<name>-hidden-transform`, e.g. a list, a picker, a popover or a
 * context menu (`overlay`), or a tooltip, over `themeMotion`'s `enter` timing; a duration of 0 shows it at once. It's a
 * script animation, so an app's own CSS `animation` on the element runs on, neither replaced nor restarted, as a class
 * would do. Closing is a class's CSS animation, `leaveClass`, as the element goes anyway; Angular then removes it at
 * once where animations are off, e.g. in tests.
 */
export function animateOverlayIn(element: HTMLElement, leaveClass: string, name = 'overlay', defaults = overlayDefaults): void {
    if (typeof element.animate !== 'function' || prefersReducedMotion()) {
        return
    }
    const style = getComputedStyle(element)
    const { duration, easing } = themeMotion(element, name, 'enter', defaults.enter, style)
    if (!duration) {
        return
    }
    // To the element's own styles, as a CSS keyframe that gives only where it starts.
    const hidden: Keyframe = { opacity: 0, transform: themeValue(style, `${name}-hidden-transform`, defaults.transform), offset: 0 }
    const animation = element.animate([hidden], { duration, easing })

    // Closed while it opens, it fades out from where it is: Angular waits for the longest animation on it as it closes,
    // which the opening one mustn't be.
    if (typeof MutationObserver === 'function') {
        const observer = new MutationObserver(() => {
            if (element.classList.contains(leaveClass)) {
                animation.cancel()
            }
        })
        observer.observe(element, { attributes: true, attributeFilter: ['class'] })
        animation.onfinish = animation.oncancel = () => observer.disconnect()
    }
}

/** Resolves when the animation ends, is cancelled, or a little after it should have ended. */
export function finished(animation: Animation, duration: number): Promise<void> {
    return new Promise((resolve) => {
        const done = () => resolve()
        animation.finished.then(done, done)
        // A timer too, for clocks an animation doesn't follow, e.g. a test's fake timers.
        setTimeout(done, duration + 50)
    })
}
