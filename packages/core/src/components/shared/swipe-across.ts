/** What a sideways swipe does: toward the page's end, e.g. the next tab, and toward its start. */
export interface NbSwipeAcrossOptions {
    /** A swipe that moves the content toward the page's start, as it reads: right to left in a left to right page. */
    next: () => void
    /** A swipe the other way. */
    previous: () => void
    /** Whether a touch that starts at this target can't swipe, e.g. on tabs that scroll sideways themselves. */
    ignore?: (target: Element) => boolean
}

// A swipe goes this far sideways, or this fast in pixels a millisecond, and mostly sideways.
const DISTANCE = 50
const FLICK = 0.5

/**
 * Lets a touch swipe across `element` sideways, e.g. a tabset's content to the next tab: once it's lifted, a swipe
 * mostly sideways and far or fast enough calls `next` or `previous`, by the page's direction. A touch that starts in
 * what scrolls sideways, e.g. a table, scrolls it instead, and mice and pens don't swipe. Returns a function that stops
 * it.
 *
 * @internal
 */
export function nbSwipeAcross(element: HTMLElement, options: NbSwipeAcrossOptions): () => void {
    let start: { x: number, y: number, time: number } | undefined

    // Whether what's under the finger scrolls sideways, so the touch scrolls it.
    const scrolls = (target: EventTarget | null) => {
        for (let node = target instanceof Element ? target : null; node && node !== element; node = node.parentElement) {
            if (node.scrollWidth > node.clientWidth && !['hidden', 'visible', 'clip'].includes(getComputedStyle(node).overflowX)) {
                return true
            }
        }
        return false
    }

    const onStart = (event: TouchEvent) => {
        const touch = event.touches.length === 1 ? event.touches[0] : undefined
        const ignored = event.target instanceof Element && !!options.ignore?.(event.target)
        start = touch && !ignored && !scrolls(event.target) ? { x: touch.clientX, y: touch.clientY, time: event.timeStamp } : undefined
    }

    const onEnd = (event: TouchEvent) => {
        const touch = event.changedTouches[0]
        const from = start
        start = undefined
        if (!from || !touch) {
            return
        }
        const dx = touch.clientX - from.x
        const dy = touch.clientY - from.y
        const fast = Math.abs(dx) / Math.max(1, event.timeStamp - from.time) > FLICK && Math.abs(dx) > DISTANCE / 2
        if (Math.abs(dx) < Math.abs(dy) * 2 || (Math.abs(dx) < DISTANCE && !fast)) {
            return
        }
        const rtl = getComputedStyle(element).direction === 'rtl'
        // Content dragged toward the start brings the next in, as a page turns.
        if (dx < 0 !== rtl) {
            options.next()
        } else {
            options.previous()
        }
    }

    const cancel = () => (start = undefined)

    element.addEventListener('touchstart', onStart, { passive: true })
    element.addEventListener('touchend', onEnd, { passive: true })
    element.addEventListener('touchcancel', cancel, { passive: true })
    return () => {
        element.removeEventListener('touchstart', onStart)
        element.removeEventListener('touchend', onEnd)
        element.removeEventListener('touchcancel', cancel)
    }
}

/**
 * Lets a touch that starts at the screen's `edge` and swipes inward call `open`, e.g. a collapsed drawer's, once it's
 * gone far enough, mostly sideways. Returns a function that stops it.
 *
 * @internal
 */
export function nbSwipeFromEdge(doc: Document, edge: () => 'left' | 'right', open: () => void): () => void {
    // A touch starts this close to the edge, and opens once it's this far in.
    const ZONE = 20
    const IN = 40
    let start: { x: number, y: number, edge: 'left' | 'right' } | undefined

    const onStart = (event: TouchEvent) => {
        const touch = event.touches.length === 1 ? event.touches[0] : undefined
        const width = doc.defaultView?.innerWidth ?? 0
        const side = edge()
        start = touch && (side === 'left' ? touch.clientX <= ZONE : touch.clientX >= width - ZONE) ? { x: touch.clientX, y: touch.clientY, edge: side } : undefined
    }

    const onMove = (event: TouchEvent) => {
        const touch = event.touches[0]
        if (!start || !touch) {
            return
        }
        const inward = start.edge === 'left' ? touch.clientX - start.x : start.x - touch.clientX
        const across = Math.abs(touch.clientY - start.y)
        if (across > Math.max(inward, 10)) {
            start = undefined
        } else if (inward >= IN) {
            start = undefined
            open()
        }
    }

    const cancel = () => (start = undefined)

    doc.addEventListener('touchstart', onStart, { passive: true })
    doc.addEventListener('touchmove', onMove, { passive: true })
    doc.addEventListener('touchend', cancel, { passive: true })
    doc.addEventListener('touchcancel', cancel, { passive: true })
    return () => {
        doc.removeEventListener('touchstart', onStart)
        doc.removeEventListener('touchmove', onMove)
        doc.removeEventListener('touchend', cancel)
        doc.removeEventListener('touchcancel', cancel)
    }
}
