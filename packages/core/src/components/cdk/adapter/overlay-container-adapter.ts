import { inject, Service } from '@angular/core'
import { OverlayContainer } from '@angular/cdk/overlay'

import { NbOverlayHosts } from '@liquid-js/lyr-core/base'

/** The CDK's overlay container under Lyra's name. */
@Service({ autoProvided: false })
export class NbOverlayContainer extends OverlayContainer {}

/**
 * Puts the overlays in `nb-layout`, or in the document body without a layout (overlays aren't themed then): in the
 * element `NbOverlayHosts` names.
 *
 * Overlays opened before there was a layout stay in the document body, and new ones go to the layout; when the
 * layout holding the overlays goes, new ones go to the layout that remains, if any.
 */
@Service()
export class NbOverlayContainerAdapter extends NbOverlayContainer {
    protected readonly hosts = inject(NbOverlayHosts)

    /** Adds an element to put the overlays in; see `NbOverlayHosts`. */
    setContainer(container: HTMLElement) {
        this.hosts.add(container)
    }

    /** Removes the given element, or all of them. */
    clearContainer(container?: HTMLElement) {
        this.hosts.remove(container)
    }

    override getContainerElement(): HTMLElement {
        const containerElement = this._containerElement
        // A container that isn't where overlays go now, in a host or else in the document body, is left to its
        // overlays; a new one is created for the next.
        if (containerElement && !(this.hosts.element
            ? this.hosts.holds(containerElement)
            : containerElement.parentElement === this._document.body)) {
            this._containerElement = undefined
        }
        return super.getContainerElement()
    }

    protected override _createContainer() {
        const container = this._document.createElement('div')
        container.classList.add('cdk-overlay-container');
        (this.hosts.element ?? this._document.body).appendChild(container)
        this._containerElement = container
    }
}
