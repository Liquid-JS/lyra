import { DOCUMENT } from '@angular/common'
import { inject, Injectable } from '@angular/core'
import { GlobalPositionStrategy } from '@angular/cdk/overlay'
import { NbOverlayConfig, NbOverlayRef, NbOverlayService } from '@liquid-js/lyr-core'
import { NGD_EXAMPLE_HOST } from './example-theme'

/** The class of the element an example's dialogs, windows and toasts are in. */
export const NGD_EXAMPLE_OVERLAYS_CLASS = 'ngd-example-overlays'

/**
 * An example's overlays as a page of its own would have them: one placed on the screen rather than by an element, e.g.
 * a dialog, a window, a toast or a search's field, is in the example, over it alone, with a backdrop covering it
 * alone; one that blocks scrolling blocks the page's, as the example is in it. Those an element places, e.g. a
 * select's options, are where the screen puts them, in the element around the example (see
 * `NgdExampleEnvironmentDirective`).
 */
@Injectable()
export class NgdExampleOverlayService extends NbOverlayService {
    private readonly host = inject(NGD_EXAMPLE_HOST)
    private readonly document = inject(DOCUMENT)

    override create(config?: NbOverlayConfig): NbOverlayRef {
        // Without a position, e.g. a search's field, it covers the screen.
        if (config?.positionStrategy && !(config.positionStrategy instanceof GlobalPositionStrategy)) {
            return super.create(config)
        }
        // Not a popover of the browser's, which would be over the whole page rather than in the example.
        const overlayRef = super.create({ ...config, usePopover: false })
        // Moved before it's attached, so its backdrop goes beside it.
        this.container().appendChild(overlayRef.hostElement)
        return overlayRef
    }

    /** The element in the example's box, which holds what it fixes to the screen, so they fill it. */
    private container(): HTMLElement {
        const box = this.host.querySelector<HTMLElement>('.ngd-examples') ?? this.host
        const existing = box.querySelector<HTMLElement>(`:scope > .${NGD_EXAMPLE_OVERLAYS_CLASS}`)
        if (existing) {
            return existing
        }
        const container = this.document.createElement('div')
        container.classList.add('cdk-overlay-container', NGD_EXAMPLE_OVERLAYS_CLASS)
        box.appendChild(container)
        return container
    }
}
