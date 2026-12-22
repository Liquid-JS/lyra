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

// The classes of a class input, e.g. 'menu wide' or ['menu', 'wide large'], one each, as the overlay adds them one at
// a time; undefined stays undefined, so the overlay's own default applies.
function splitClasses(classes?: string | Array<string | undefined>): string[] | undefined {
    if (classes === undefined) {
        return undefined
    }
    return (Array.isArray(classes) ? classes : [classes]).flatMap((c) => c?.split(/\s+/) ?? []).filter(Boolean)
}

@Service()
export class NbOverlayService {
    protected readonly overlay = inject(NbOverlay)
    protected readonly layoutDirection = inject(NbLayoutDirectionService)

    get scrollStrategies(): NbScrollStrategyOptions {
        return this.overlay.scrollStrategies
    }

    /** Creates an overlay; its `panelClass` and `backdropClass` may each hold several classes in one string. */
    create(config?: NbOverlayConfig): NbOverlayRef {
        const overlayRef = this.overlay.create(config && {
            ...config,
            panelClass: splitClasses(config.panelClass),
            backdropClass: splitClasses(config.backdropClass)
        })
        const direction = this.layoutDirection
            .onDirectionChange()
            .subscribe((dir) => overlayRef.setDirection(dir))
        // detachments() completes when the overlay is disposed; stop following the direction then, so disposed
        // overlays aren't kept alive until the next direction change.
        overlayRef.detachments().subscribe({ complete: () => direction.unsubscribe() })
        return overlayRef
    }
}
