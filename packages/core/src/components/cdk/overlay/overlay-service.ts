import {
    ComponentRef,
    Injector,
    TemplateRef,
    Type,
    inject,
    Service
} from '@angular/core'

import { NbScrollStrategyOptions } from '../adapter/block-scroll-strategy-adapter'
import { NbOverlay } from '../adapter/adapted-overlay'
import { NbComponentContext, setComponentContext } from '../../component-context'
import { NbLayoutDirectionService } from '../../../services/direction.service'
import { NbComponentPortal, NbComponentType, NbOverlayConfig, NbOverlayRef } from './mapping'

export type NbOverlayContent = Type<unknown> | TemplateRef<unknown> | string

export function patch<T>(container: ComponentRef<T>, containerContext: NbComponentContext<T>): ComponentRef<T> {
    setComponentContext(container, containerContext)
    container.changeDetectorRef.detectChanges()
    return container
}

/**
 * Attaches `container` to the overlay. Pass the injector of the module that opens the overlay, so the container and
 * everything rendered inside it can use that module's providers; overlays are otherwise created from the root.
 */
export function createContainer<T>(
    ref: NbOverlayRef,
    container: NbComponentType<T>,
    context: NbComponentContext<T>,
    injector?: Injector
): ComponentRef<T> {
    const containerRef = ref.attach(new NbComponentPortal(container, null, injector ?? null))
    patch(containerRef, context)
    return containerRef
}

@Service()
export class NbOverlayService {
    protected readonly overlay = inject(NbOverlay)
    protected readonly layoutDirection = inject(NbLayoutDirectionService)

    get scrollStrategies(): NbScrollStrategyOptions {
        return this.overlay.scrollStrategies
    }

    create(config?: NbOverlayConfig): NbOverlayRef {
        const overlayRef = this.overlay.create(config)
        const direction = this.layoutDirection
            .onDirectionChange()
            .subscribe((dir) => overlayRef.setDirection(dir))
        // detachments() completes when the overlay is disposed; stop following the direction then, so disposed
        // overlays aren't kept alive until the next direction change.
        overlayRef.detachments().subscribe({ complete: () => direction.unsubscribe() })
        return overlayRef
    }
}
