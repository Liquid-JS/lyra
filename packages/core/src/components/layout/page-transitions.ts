import { DOCUMENT, inject } from '@angular/core'
import { ActivatedRouteSnapshot, ViewTransitionInfo, ViewTransitionsFeature, withViewTransitions } from '@angular/router'

/**
 * How one page gives way to the next: `none`; `fade`, a cross-fade; `slide`, the new page sliding in from the end over
 * the one under it, which moves back by a parallax; `rise`, the new page rising and fading in over the one under it;
 * or `zoom`, the new page growing into place as the old one fades out. Going back plays it the other way.
 */
export type NbPageTransition = 'none' | 'fade' | 'slide' | 'rise' | 'zoom'

/**
 * Which way a navigation goes: `forward`, to a page under the current one; `back`, to a page above it; `switch`, to
 * another section, e.g. from a tab bar; or `none`, not animated.
 */
export type NbPageNavigation = 'forward' | 'back' | 'switch' | 'none'

/** The page transitions' options. */
export interface NbPageTransitionsConfig {
    /** The transition between pages; by default the theme's `page-transition`. */
    transition?: NbPageTransition
    /** Between sections, e.g. the tabs of a tab bar: `none`, the default, or `fade`. They never slide. */
    switch?: 'fade' | 'none'
    /**
     * Which way a navigation goes, where the URLs don't tell, e.g. a details page that isn't under its list's path.
     * Returns `undefined` to leave it to the URLs.
     */
    direction?: (from: ActivatedRouteSnapshot, to: ActivatedRouteSnapshot) => NbPageNavigation | undefined
}

/** The class on the root while a page transition plays, and the one that marks going back. */
const PLAYING = 'nb-page-transition'
/** The class on the root that names the layout's parts for the browser to capture, from the first transition on. */
const CAPTURE = 'nb-page-capture'
const BACK = 'nb-page-transition-back'
const INSTANT = 'nb-page-transition-instant'

/** A page's path, as its segments. */
function segments(route: ActivatedRouteSnapshot): string[] {
    let leaf = route
    while (leaf.firstChild) {
        leaf = leaf.firstChild
    }
    return leaf.pathFromRoot.flatMap((part) => part.url.map((segment) => segment.path))
}

/**
 * Which way a navigation goes by the URLs: to a path under the current one is `forward`, to one above it `back`, to
 * the same path, e.g. another query, `none`, and anywhere else, e.g. another top-level section, `switch`.
 */
export function nbPageNavigation(from: ActivatedRouteSnapshot, to: ActivatedRouteSnapshot): NbPageNavigation {
    const before = segments(from)
    const after = segments(to)
    const under = (path: string[], parent: string[]) => parent.every((segment, index) => path[index] === segment)
    if (before.length === after.length && under(after, before)) {
        return 'none'
    }
    // Another top-level section, e.g. from the home page, is a switch even where its path is under the other's.
    if (before[0] !== after[0]) {
        return 'switch'
    }
    if (under(after, before)) {
        return 'forward'
    }
    return under(before, after) ? 'back' : 'switch'
}

/** A length a theme gives as a bare 0, which `calc()` doesn't take, as `0px`. */
function length(value: string): string {
    return /^[-+]?0*\.?0*$/.test(value) ? '0px' : value
}

/** The theme's values for the transitions, as the layout has them. */
function themeValues(layout: Element) {
    const style = getComputedStyle(layout)
    const value = (name: string, fallback: string) => style.getPropertyValue(`--nb-page-transition-${name}`).trim() || fallback
    return {
        transition: value('preset', 'slide') as NbPageTransition,
        duration: value('duration', '300ms'),
        easing: value('easing', 'ease-out'),
        fadeDuration: value('fade-duration', '150ms'),
        slideOffset: length(value('slide-offset', '100%')),
        slideParallax: length(value('slide-parallax', '0px')),
        slideShade: length(value('slide-shade', '0%')),
        slideOpacity: value('slide-opacity', '1'),
        riseOffset: length(value('rise-offset', '50%')),
        zoomScale: parseFloat(value('zoom-scale', '0.94')),
        rtl: style.direction === 'rtl'
    }
}

/** Milliseconds of a CSS time. */
function milliseconds(time: string): number {
    const value = parseFloat(time)
    return time.trim().endsWith('ms') ? value : value * 1000
}

/** A page's look at one end of a transition. */
type NbPageFrame = Keyframe & {
    transform?: string
    opacity?: number | string
    filter?: string
}

/** Where a page comes in from, going forward, and where the page under it goes: the two ends of a transition. */
interface NbPageMotion {
    enter: NbPageFrame
    leave: NbPageFrame
    duration: string
    easing: string
}

function motion(transition: NbPageTransition, values: ReturnType<typeof themeValues>): NbPageMotion {
    const end = values.rtl ? -1 : 1
    switch (transition) {
        case 'slide':
            return {
                enter: { transform: `translateX(calc(${end} * ${values.slideOffset}))`, opacity: values.slideOpacity },
                leave: { transform: `translateX(calc(${-end} * ${values.slideParallax}))`, filter: `brightness(calc(100% - ${values.slideShade}))` },
                duration: values.duration,
                easing: values.easing
            }
        case 'rise':
            return {
                enter: { transform: `translateY(${values.riseOffset})`, opacity: 0 },
                leave: {},
                duration: values.duration,
                easing: values.easing
            }
        case 'zoom':
            return {
                enter: { transform: `scale(${values.zoomScale})`, opacity: 0 },
                leave: { transform: `scale(${2 - values.zoomScale})`, opacity: 0 },
                duration: values.duration,
                easing: values.easing
            }
        default:
            return { enter: { opacity: 0 }, leave: { opacity: 0 }, duration: values.fadeDuration, easing: 'linear' }
    }
}

/**
 * Animates the router's navigations between pages, as a phone's or a desktop app's pages give way to each other, with
 * the browser's View Transitions. Add it to the router:
 *
 * ```ts
 * provideRouter(routes, withNbPageTransitions({ transition: 'slide' }))
 * ```
 *
 * The layout's columns move, with their page; the header, the footer and the sidebars stay, what changes in the header
 * and the footer cross-fading. Going to a page under the current one's path, e.g. `/projects/12` from `/projects`, plays
 * the transition forward, and going up plays it back; another section, e.g. from a tab bar, switches without moving,
 * by `switch`, as does a navigation that changes the query alone. A right-to-left page mirrors it. With reduced motion,
 * the first page, and where the browser has no View Transitions, pages change at once.
 */
export function withNbPageTransitions(config: NbPageTransitionsConfig = {}): ViewTransitionsFeature {
    return withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: (info: ViewTransitionInfo) => playPageTransition(info, config, inject(DOCUMENT))
    })
}

/**
 * When a transition has ended, however it ended. Its promises reject where the browser skips it, e.g. as the next
 * navigation starts before it plays, or gives up on it; the router reports those in development, and here they mustn't
 * reach the console again as unhandled rejections.
 */
function settled(transition: ViewTransition): Promise<void> {
    const ignore = () => undefined
    void transition.ready.catch(ignore)
    return transition.finished.then(ignore, ignore)
}

function playPageTransition({ transition, from, to }: ViewTransitionInfo, config: NbPageTransitionsConfig, document: Document) {
    const root = document.documentElement
    const layout = document.querySelector('nb-layout')
    const page = layout?.querySelector(':scope > .scrollable-container > .layout > .layout-container > .content > .columns')
    let navigation = config.direction?.(from, to) ?? nbPageNavigation(from, to)
    if (navigation === 'switch' && config.switch !== 'fade') {
        navigation = 'none'
    }
    const reduced = document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const moves = navigation !== 'none' && !reduced && !root.classList.contains(PLAYING)
    const values = moves && layout && page ? themeValues(layout) : undefined
    const kind = navigation === 'switch' ? 'fade' : (config.transition ?? values?.transition)
    if (!values || !page || !kind || kind === 'none') {
        // Changes at once. Not skipped, which the router reports as an error in development, but without animations,
        // which ends the transition as soon as the browser has the new page.
        root.classList.add(INSTANT)
        void settled(transition).then(() => root.classList.remove(INSTANT))
        return
    }

    // Names the page, the header and the footer for the browser to capture (see the layout's styles), from the old page
    // on, and keeps them named after; going back, the old page is the one on top.
    root.classList.add(CAPTURE, PLAYING)
    root.classList.toggle(BACK, navigation === 'back')
    root.style.setProperty('--nb-page-transition-fade-duration', values.fadeDuration)
    const before = page.getBoundingClientRect().top

    void transition.ready
        .then(() => {
            const { enter, leave, duration, easing } = motion(kind, values)
            // The old page stays where it was, though the new one, scrolled to its top, starts elsewhere.
            const shift = `translateY(${before - page.getBoundingClientRect().top}px)`
            const shifted = (frame: NbPageFrame): NbPageFrame => ({
                ...frame,
                transform: frame.transform && frame.transform !== 'none' ? `${shift} ${frame.transform}` : shift
            })
            const rest: NbPageFrame = { transform: 'none', opacity: 1, filter: 'none' }
            const timing = { duration: milliseconds(duration), easing, fill: 'both' as const }
            const play = (image: 'old' | 'new', keyframes: NbPageFrame[]) =>
                root.animate(keyframes, { ...timing, pseudoElement: `::view-transition-${image}(nb-page)` })
            if (navigation === 'back') {
                play('old', [shifted(rest), shifted(enter)])
                play('new', [leave, rest])
            } else {
                play('old', [shifted(rest), shifted(leave)])
                play('new', [enter, rest])
            }
        })
        .catch(() => undefined)

    void settled(transition).then(() => {
        root.classList.remove(PLAYING, BACK)
        root.style.removeProperty('--nb-page-transition-fade-duration')
    })
}
