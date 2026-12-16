import { afterRenderEffect, signal, Signal } from '@angular/core'

/** The class of the items that don't fit, which stay measurable, out of the row's flow and hidden. */
export const NB_OVERFLOWED_CLASS = 'overflowed'

/**
 * Which of a row's items don't fit it, for a "More" menu: by their own widths, with room for the button that opens the
 * menu, `more`, once any don't; the `active` item stays in the row, in place of the last that would, as long as at
 * least half of it fits, its title (a `.tab-text`) then cut short. Follows the row's size, its items' sizes and which
 * is active. None on the server, where nothing is measured.
 *
 * The row is the list, whose children are the items, in a box as wide as the row may be, which also holds the
 * button. Items that don't fit take `NB_OVERFLOWED_CLASS`, which keeps them their width: absolutely positioned and
 * hidden.
 */
export function overflowMore(
    row: () => HTMLElement | undefined,
    more: () => HTMLElement | undefined,
    active: () => number
): Signal<ReadonlySet<number>> {
    const hidden = signal<ReadonlySet<number>>(new Set())

    const fit = (list: HTMLElement, button: HTMLElement | undefined, current: number) => {
        const box = list.parentElement
        if (!box) {
            return
        }
        // As wide as it'd be with its whole title, which is cut short when it alone doesn't fit beside the button.
        const widths = Array.from(list.children).map((item) => {
            const title = item.querySelector('.tab-text')
            const cut = title ? Math.max(0, title.scrollWidth - title.clientWidth) : 0
            return item.getBoundingClientRect().width + cut
        })
        const room = box.clientWidth
        const total = widths.reduce((sum, width) => sum + width, 0)
        const next = new Set<number>()
        if (total > room + 0.5) {
            const left = room - (button?.getBoundingClientRect().width ?? 0)
            const shown: number[] = []
            let used = 0
            for (const [index, width] of widths.entries()) {
                if (used + width > left + 0.5) {
                    break
                }
                shown.push(index)
                used += width
            }
            // The active item in place of the last ones that would show, if it isn't among them, as long as at least
            // half of it fits.
            if (current >= 0 && current < widths.length && !shown.includes(current) && widths[current] / 2 <= left) {
                while (shown.length && used + widths[current] > left + 0.5) {
                    used -= widths[shown.pop() ?? 0]
                }
                shown.push(current)
            }
            widths.forEach((_, index) => !shown.includes(index) && next.add(index))
        }
        const previous = hidden()
        if (next.size !== previous.size || [...next].some((index) => !previous.has(index))) {
            hidden.set(next)
        }
    }

    afterRenderEffect((onCleanup) => {
        const list = row()
        const button = more()
        const current = active()
        if (!list) {
            hidden.set(new Set())
            return
        }
        fit(list, button, current)
        if (typeof ResizeObserver === 'undefined') {
            return
        }
        const sizes = new ResizeObserver(() => fit(list, button, current))
        const observe = () => {
            sizes.disconnect()
            if (list.parentElement) {
                sizes.observe(list.parentElement)
            }
            Array.from(list.children).forEach((item) => sizes.observe(item))
        }
        observe()
        const items = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(() => {
            observe()
            fit(list, button, current)
        })
        items?.observe(list, { childList: true })
        onCleanup(() => {
            sizes.disconnect()
            items?.disconnect()
        })
    })

    return hidden
}
