import { afterRenderEffect, signal, Signal } from '@angular/core'

/** Where a row that scrolls sideways is cut off, and a way to scroll it, for buttons at the cut edges. */
export interface NbScrollEdges {
    /** Whether there's more of it before what shows, by the page's direction. */
    readonly start: Signal<boolean>
    /** Whether there's more of it after what shows. */
    readonly end: Signal<boolean>
    /** Scrolls most of its width toward its start or its end, smoothly unless motion is reduced. */
    scroll(toward: 'start' | 'end'): void
}

/**
 * Follows where a row that scrolls sideways, e.g. tabs on one line, is cut off: as it scrolls, as it or its items
 * change size, and as its items change. Neither edge on the server, where nothing is measured.
 */
export function scrollEdges(row: () => HTMLElement | undefined): NbScrollEdges {
    const start = signal(false)
    const end = signal(false)
    let current: HTMLElement | undefined

    const measure = () => {
        const element = current
        // Negative in a right-to-left row.
        const scrolled = element ? Math.abs(element.scrollLeft) : 0
        start.set(!!element && scrolled > 1)
        end.set(!!element && scrolled + element.clientWidth < element.scrollWidth - 1)
    }

    afterRenderEffect((onCleanup) => {
        const element = row()
        current = element
        measure()
        if (!element || typeof ResizeObserver === 'undefined') {
            return
        }
        const sizes = new ResizeObserver(measure)
        const observeItems = () => {
            sizes.disconnect()
            sizes.observe(element)
            Array.from(element.children).forEach((item) => sizes.observe(item))
        }
        observeItems()
        const items = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(() => {
            observeItems()
            measure()
        })
        items?.observe(element, { childList: true })
        element.addEventListener('scroll', measure, { passive: true })
        onCleanup(() => {
            sizes.disconnect()
            items?.disconnect()
            element.removeEventListener('scroll', measure)
            current = undefined
        })
    })

    return {
        start,
        end,
        scroll: (toward) => {
            const element = current
            if (!element) {
                return
            }
            const view = element.ownerDocument.defaultView
            const forward = (toward === 'end') === (view?.getComputedStyle(element).direction !== 'rtl')
            element.scrollBy({
                left: (forward ? 1 : -1) * element.clientWidth * 0.8,
                behavior: view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            })
        }
    }
}

/**
 * Scrolls a row sideways just enough to show one of its items, as `scrollIntoView` with `nearest` would, but only the
 * row: the page and whatever else it's in stay where they are.
 */
export function scrollIntoRow(row: HTMLElement, item: Element) {
    // A server's document, which a page prerenders in, measures nothing.
    if (typeof item.getBoundingClientRect !== 'function') {
        return
    }
    const box = item.getBoundingClientRect()
    const start = row.getBoundingClientRect().left + row.clientLeft
    const end = start + row.clientWidth
    if (box.left < start) {
        row.scrollLeft += box.left - start
    } else if (box.right > end) {
        row.scrollLeft += box.right - end
    }
}
