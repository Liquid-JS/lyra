import { Service } from '@angular/core'

/** The class a layout that scrolls in its own container puts on the document while its scrolling is blocked. */
export const NB_LAYOUT_SCROLL_BLOCK_CLASS = 'nb-global-scrollblock'

/**
 * The elements that hold the overlays: each `nb-layout` adds itself, and removes itself when it's destroyed. Overlays
 * go into the last one added, unless it is inside another one: a layout nested in another layout (e.g. in a tab)
 * doesn't take them, so they don't go away with it.
 *
 * It holds the elements only, so a layout registers without loading the overlay code; `NbOverlayContainerAdapter`
 * puts the overlays in them. `nbOverlayHost` has one of its own.
 */
@Service()
export class NbOverlayHosts {
    protected elements = new Array<HTMLElement>()

    /** The element the overlays go into, or none, for the document body. */
    get element(): HTMLElement | undefined {
        return [...this.elements]
            .reverse()
            .find((element) => !this.elements.some((other) => other !== element && other.contains(element)))
    }

    add(element: HTMLElement) {
        this.elements = [...this.elements.filter((e) => e !== element), element]
    }

    /** Removes the given element, or all of them. */
    remove(element?: HTMLElement) {
        this.elements = element ? this.elements.filter((e) => e !== element) : []
    }

    /** Whether one of the elements holds `node`. */
    holds(node: Node): boolean {
        return this.elements.some((element) => element.contains(node))
    }
}
