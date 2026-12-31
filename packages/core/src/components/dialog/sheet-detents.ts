import { signal } from '@angular/core'

import { expandDuration } from '../shared/expand-animation'
import { prefersReducedMotion, themeMotion } from '../shared/theme-motion'
import { NbSheetDetent } from './dialog-config'

/** What a sheet's detents work on, and what they tell the dialog. */
export interface NbSheetDetentsOptions {
    /** The overlay pane, which moves down as the sheet is swiped away. */
    pane: HTMLElement
    /** The dialog's container, which takes each detent's height. */
    container: HTMLElement
    /** The backdrop, if the sheet has one, which `backdropFrom` fades. */
    backdrop?: HTMLElement | null
    detents: ReadonlyArray<NbSheetDetent>
    initial?: NbSheetDetent
    backdropFrom?: NbSheetDetent
    expandsOnScroll: boolean
    /** Whether a swipe below the smallest detent closes the sheet. */
    dismissible: boolean
    close: () => void
    /** Tells the dialog whether it's modal at its height, with `backdropFrom`. */
    modal?: (modal: boolean) => void
}

interface NbResolvedDetent {
    detent: NbSheetDetent
    height: number
}

// A drag starts past this many pixels, more along than across. Past this share of the smallest detent below it, or
// with a flick down faster than this, in pixels a millisecond, a swipe closes the sheet.
const SLOP = 8
const DISMISS = 0.3
const FLICK = 0.5
// How far ahead a release's speed carries the sheet, in milliseconds, before the nearest detent is chosen.
const PROJECTION = 150
// How much of a drag past the largest detent moves the sheet.
const RUBBER_BAND = 0.25

const sheetDefaults = { duration: 'auto', easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }

/**
 * A sheet's detents: sizes the sheet to the one it's at, drags it between them by its handle and by its content, steps
 * through them from the keyboard, and publishes the room the sheet takes as `--nb-sheet-height` on the document's root.
 *
 * @internal
 */
export class NbSheetDetents {
    /** The detent the sheet is at, as `sheetDetents` gives it. */
    readonly detent = signal<NbSheetDetent | undefined>(undefined)

    protected resolved = new Array<NbResolvedDetent>()
    protected max = 0
    protected height = 0
    protected modal?: boolean
    protected animation?: Animation
    protected frame?: number
    protected readonly root: HTMLElement
    protected readonly view: Window | null
    protected readonly cleanups = new Array<() => void>()

    constructor(protected readonly options: NbSheetDetentsOptions) {
        const { container, pane } = options
        this.root = container.ownerDocument.documentElement
        this.view = container.ownerDocument.defaultView
        container.classList.add('detents')
        this.measure()
        const initial = this.resolved.find(({ detent }) => detent === options.initial) ?? this.resolved[0]
        if (initial) {
            this.apply(initial.height)
            this.detent.set(initial.detent)
        }
        this.listen(pane, 'touchstart', (event) => this.onTouchStart(event as TouchEvent), { passive: true })
        this.listen(pane, 'touchmove', (event) => this.onTouchMove(event as TouchEvent), { passive: false })
        this.listen(pane, 'touchend', () => this.onRelease())
        this.listen(pane, 'touchcancel', () => this.onRelease())
        if (this.view) {
            this.listen(this.view, 'resize', () => this.remeasure())
        }
        // The pane slides up as it opens: the page follows its top.
        this.track()
    }

    /** Stops following the sheet and takes `--nb-sheet-height` off the page. */
    destroy() {
        this.cleanups.forEach((cleanup) => cleanup())
        if (this.frame !== undefined) {
            this.view?.cancelAnimationFrame(this.frame)
        }
        this.root.style.removeProperty('--nb-sheet-height')
    }

    /** Moves the sheet to a detent, one of its `sheetDetents`. */
    moveTo(detent: NbSheetDetent) {
        const target = this.resolved.find((resolved) => resolved.detent === detent)
        if (target) {
            this.settle(target)
        }
    }

    /** The handle's action: the next larger detent, or the smallest from the largest; closing with only one. */
    cycle() {
        const index = this.index()
        if (this.resolved.length < 2) {
            if (this.options.dismissible) {
                this.options.close()
            }
            return
        }
        this.settle(this.resolved[index + 1] ?? this.resolved[0])
    }

    /** Whether the handle's action grows the sheet. */
    cycleExpands(): boolean {
        return this.index() < this.resolved.length - 1
    }

    /** A step from the keyboard: `1` to the next larger detent, `-1` to the next smaller, `Infinity` to the largest. */
    step(by: number) {
        const target = this.resolved[Math.min(Math.max(this.index() + by, 0), this.resolved.length - 1)]
        if (target) {
            this.settle(target)
        }
    }

    /** Lets a pointer on the handle drag the sheet: a mouse's or a pen's too, as the handle is there to be dragged. */
    dragFrom(event: PointerEvent) {
        if (event.button !== 0 || event.pointerType === 'touch') {
            // A touch drags the sheet anywhere on it, the handle included.
            return
        }
        const handle = event.currentTarget as HTMLElement
        const start = { y: event.clientY, height: this.height }
        let moved = false
        const move = (moveEvent: PointerEvent) => {
            const distance = moveEvent.clientY - start.y
            if (!moved && Math.abs(distance) < SLOP) {
                return
            }
            if (!moved) {
                moved = true
                this.begin()
            }
            this.follow(start.height - distance, moveEvent.timeStamp)
        }
        const up = () => {
            handle.removeEventListener('pointermove', move)
            handle.removeEventListener('pointerup', up)
            handle.removeEventListener('pointercancel', up)
            if (moved) {
                // A drag isn't a click: the click that follows it doesn't cycle the detents.
                handle.addEventListener('click', (click) => click.stopImmediatePropagation(), { capture: true, once: true })
                this.onRelease()
            }
        }
        try {
            handle.setPointerCapture(event.pointerId)
        } catch {
            // A pointer the browser doesn't track, e.g. a script's; it's followed while it's over the handle.
        }
        handle.addEventListener('pointermove', move)
        handle.addEventListener('pointerup', up)
        handle.addEventListener('pointercancel', up)
    }

    // ---- Sizes ----

    /** The detents' heights, smallest first, each at most the sheet's room; detents of the same height count once. */
    protected measure() {
        const { container, detents } = this.options
        // The most it can be: the overlay's height, less a phone's status bar and the theme's space above a sheet.
        const room = container.parentElement?.parentElement?.clientHeight ?? this.view?.innerHeight ?? 0
        this.max = room - this.resolve('calc(var(--nb-safe-area-top, env(safe-area-inset-top, 0px)) + var(--dialog-sheet-top-margin, 0px))')
        const resolved = detents
            .map((detent) => ({ detent, height: Math.min(this.resolve(detent), this.max) }))
            .sort((a, b) => a.height - b.height)
        this.resolved = resolved.filter((item, index) => !index || item.height - resolved[index - 1].height > 1)
    }

    protected remeasure() {
        const current = this.detent()
        this.measure()
        const target = this.resolved.find(({ detent }) => detent === current) ?? this.nearest(this.height)
        this.apply(target.height)
        this.detent.set(target.detent)
    }

    /** A detent's height in pixels: the content's own, a share of the room, or a length. */
    protected resolve(detent: NbSheetDetent): number {
        const { container } = this.options
        if (detent === 'content') {
            const set = container.style.height
            container.style.height = ''
            const natural = container.offsetHeight
            container.style.height = set
            return natural
        }
        const percent = /^\s*(\d*\.?\d+)%\s*$/.exec(detent)
        if (percent) {
            return (this.max * Number(percent[1])) / 100
        }
        const probe = container.ownerDocument.createElement('div')
        // Bare of the sheet's own rules for its content, e.g. the handle's room above it, so it's only the length.
        probe.style.cssText = `position: absolute; visibility: hidden; box-sizing: content-box; padding: 0; border: 0; height: ${detent}`
        container.appendChild(probe)
        const height = probe.offsetHeight
        probe.remove()
        return height
    }

    protected index(): number {
        return Math.max(0, this.resolved.findIndex(({ detent }) => detent === this.detent()))
    }

    protected nearest(height: number): NbResolvedDetent {
        return this.resolved.reduce((best, item) => (Math.abs(item.height - height) < Math.abs(best.height - height) ? item : best))
    }

    /** Sizes the sheet, marks it full height when it is, and fades the backdrop with `backdropFrom`. */
    protected apply(height: number) {
        const { container } = this.options
        this.height = height
        container.style.height = `${height}px`
        container.classList.toggle('full-height', height >= this.max - 0.5)
        this.updateBackdrop(height)
        this.publish()
    }

    protected updateBackdrop(height: number) {
        const { backdrop, backdropFrom } = this.options
        const from = this.resolved.findIndex(({ detent }) => detent === backdropFrom)
        if (from < 0) {
            return
        }
        const full = this.resolved[from].height
        const below = from ? this.resolved[from - 1].height : 0
        const fraction = Math.min(1, Math.max(0, (height - below) / (full - below || 1)))
        const modal = height >= full - 0.5
        if (backdrop) {
            backdrop.style.opacity = String(fraction)
            backdrop.style.pointerEvents = modal ? '' : 'none'
        }
        if (modal !== this.modal) {
            this.modal = modal
            this.options.modal?.(modal)
        }
    }

    /** `--nb-sheet-height`: how much of the screen's bottom the sheet covers, from its top to the overlay's bottom. */
    protected publish() {
        const { container, pane } = this.options
        const bottom = pane.parentElement?.getBoundingClientRect().bottom ?? this.view?.innerHeight ?? 0
        const covered = Math.max(0, Math.round(bottom - container.getBoundingClientRect().top))
        this.root.style.setProperty('--nb-sheet-height', `${covered}px`)
    }

    /** Publishes the sheet's height on every frame while it moves, e.g. as it opens, settles or closes. */
    track() {
        if (!this.view || this.frame !== undefined) {
            return
        }
        const tick = () => {
            this.publish()
            const moving = this.options.pane.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running')
            this.frame = moving || this.drag ? this.view?.requestAnimationFrame(tick) : undefined
        }
        this.frame = this.view.requestAnimationFrame(tick)
    }

    // ---- Drags ----

    protected touch?: { x: number, y: number, scroller?: HTMLElement }
    protected drag?: { startY: number, startHeight: number, offset: number, sample: { value: number, time: number }, velocity: number }

    protected onTouchStart(event: TouchEvent) {
        const touch = event.touches.length === 1 ? event.touches[0] : undefined
        this.touch = touch ? { x: touch.clientX, y: touch.clientY, scroller: this.scroller(event.target) } : undefined
        this.drag = undefined
    }

    protected onTouchMove(event: TouchEvent) {
        const touch = event.touches[0]
        const start = this.touch
        if (!start || !touch) {
            return
        }
        const distance = touch.clientY - start.y
        if (!this.drag) {
            if (Math.abs(touch.clientX - start.x) > Math.abs(distance)) {
                this.touch = undefined
                return
            }
            if (!this.claims(distance, start.scroller)) {
                // The content scrolls, e.g. at the largest detent, or scrolled down already.
                if (Math.abs(distance) > SLOP) {
                    this.touch = undefined
                }
                return
            }
            event.preventDefault()
            if (Math.abs(distance) <= SLOP) {
                return
            }
            this.begin(touch.clientY - distance)
        }
        event.preventDefault()
        this.follow((this.drag?.startHeight ?? this.height) - (touch.clientY - (this.drag?.startY ?? start.y)), event.timeStamp)
    }

    /** Whether a touch moving this way drags the sheet rather than scrolling its content. */
    protected claims(distance: number, scroller?: HTMLElement): boolean {
        const atLargest = this.height >= this.resolved[this.resolved.length - 1].height - 0.5
        if (distance < 0) {
            // Up: the sheet grows first, while it can and the content lets it.
            return !atLargest && (!scroller || this.options.expandsOnScroll)
        }
        // Down: the content scrolls back to its top first.
        return !scroller || scroller.scrollTop <= 0
    }

    /** What scrolls under the finger, between it and the sheet, if anything does. */
    protected scroller(target: EventTarget | null): HTMLElement | undefined {
        const { pane } = this.options
        for (let element = target instanceof HTMLElement ? target : null; element && element !== pane; element = element.parentElement) {
            const overflow = getComputedStyle(element).overflowY
            if ((overflow === 'auto' || overflow === 'scroll') && element.scrollHeight > element.clientHeight + 1) {
                return element
            }
        }
        return undefined
    }

    protected begin(startY = 0) {
        // A drag during a settle takes the sheet from where it is.
        if (this.animation) {
            this.animation.commitStyles()
            this.animation.cancel()
            this.animation = undefined
            this.height = this.options.container.getBoundingClientRect().height
        }
        this.drag = { startY, startHeight: this.height, offset: 0, sample: { value: this.height, time: 0 }, velocity: 0 }
        this.options.container.classList.add('dragging')
        this.track()
    }

    /** Follows the finger or the pointer to `height`: stretching a little past the largest, sliding down below the smallest. */
    protected follow(height: number, time: number) {
        const drag = this.drag
        if (!drag) {
            return
        }
        const smallest = this.resolved[0].height
        const largest = this.resolved[this.resolved.length - 1].height
        let sheet = height
        let offset = 0
        if (height > largest) {
            sheet = Math.min(this.max, largest + (height - largest) * RUBBER_BAND)
        } else if (height < smallest) {
            sheet = smallest
            offset = this.options.dismissible ? smallest - height : (smallest - height) * RUBBER_BAND
        }
        this.apply(sheet)
        drag.offset = offset
        this.options.pane.style.transform = offset ? `translateY(${offset}px)` : ''
        if (this.options.backdrop && this.options.dismissible && !this.options.backdropFrom) {
            this.options.backdrop.style.opacity = offset ? String(1 - Math.min(1, offset / smallest)) : ''
        }
        const value = sheet - offset
        const elapsed = time - drag.sample.time
        if (elapsed > 0 && drag.sample.time) {
            drag.velocity = (value - drag.sample.value) / elapsed
        }
        drag.sample = { value, time }
    }

    protected onRelease() {
        const drag = this.drag
        this.touch = undefined
        this.drag = undefined
        this.options.container.classList.remove('dragging')
        if (!drag) {
            return
        }
        const smallest = this.resolved[0]
        if (this.options.dismissible && (drag.offset > smallest.height * DISMISS || (drag.offset > 0 && drag.velocity < -FLICK))) {
            // Swiped away, from where it's dragged to: the dialog closes as a swiped sheet does.
            this.options.close()
            return
        }
        const projected = this.height - drag.offset + drag.velocity * PROJECTION
        this.settle(this.nearest(projected))
    }

    /** Animates the sheet to a detent, from where it is, at the speed of the theme's sheet; at once with reduced motion. */
    protected settle(target: NbResolvedDetent) {
        const { container, pane } = this.options
        const fromHeight = container.getBoundingClientRect().height
        const fromOffset = pane.style.transform
        this.detent.set(target.detent)
        this.apply(target.height)
        pane.style.transform = ''
        if (this.options.backdrop && !this.options.backdropFrom) {
            this.options.backdrop.style.opacity = ''
        }
        if (typeof container.animate !== 'function' || prefersReducedMotion()) {
            this.publish()
            return
        }
        const motion = themeMotion(pane, 'dialog-sheet', 'enter', sheetDefaults)
        const duration = motion.duration ?? expandDuration(Math.abs(target.height - fromHeight))
        if (!duration) {
            return
        }
        this.animation = container.animate([{ height: `${fromHeight}px` }, { height: `${target.height}px` }], { duration, easing: motion.easing })
        if (fromOffset) {
            pane.animate([{ transform: fromOffset }, { transform: 'none' }], { duration, easing: motion.easing })
        }
        this.track()
    }

    protected listen(target: EventTarget, type: string, listener: (event: Event) => void, options?: AddEventListenerOptions) {
        target.addEventListener(type, listener, options)
        this.cleanups.push(() => target.removeEventListener(type, listener, options))
    }
}
