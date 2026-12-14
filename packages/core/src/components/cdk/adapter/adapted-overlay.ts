import {
    createEnvironmentInjector,
    EnvironmentInjector,
    EnvironmentProviders,
    inject,
    Injectable,
    InjectionToken,
    makeEnvironmentProviders,
    Provider
} from '@angular/core'
import {
    Overlay,
    OverlayContainer,
    OverlayPositionBuilder,
    ScrollDispatcher,
    ScrollStrategyOptions,
    ViewportRuler
} from '@angular/cdk/overlay'

import { NbScrollStrategyOptions } from './block-scroll-strategy-adapter'
import { NbOverlayContainer, NbOverlayContainerAdapter } from './overlay-container-adapter'
import { NbScrollDispatcherAdapter } from './scroll-dispatcher-adapter'
import { NbViewportRulerAdapter } from './viewport-ruler-adapter'

// Created in an injector with the CDK's services adapted, as is NbOverlayPositionBuilder.
const adaptedOverlayInjector = new InjectionToken<EnvironmentInjector>('Lyra overlay injector', {
    factory: () => createEnvironmentInjector(nbAdaptedOverlayProviders(), inject(EnvironmentInjector), 'Lyra overlays')
})

/**
 * The CDK's overlay service, creating the overlays in the layout and following its scroll, without changing the
 * CDK's own services for the app; `provideNbCdkAdapters` changes those too.
 */
@Injectable({ providedIn: 'root', useFactory: () => inject(adaptedOverlayInjector).get(NbOverlay) })
export class NbOverlay extends Overlay {
    declare scrollStrategies: NbScrollStrategyOptions
}

/** The CDK's overlay position builder, measuring the layout as the viewport; see `NbOverlay`. */
@Injectable({ providedIn: 'root', useFactory: () => inject(adaptedOverlayInjector).get(NbOverlayPositionBuilder) })
export class NbOverlayPositionBuilder extends OverlayPositionBuilder {}

/** The CDK's overlay services as Lyra's adapters, for the injector these are provided in. */
export function nbCdkAdapterProviders(): Provider[] {
    return [
        NbScrollStrategyOptions,
        { provide: OverlayContainer, useExisting: NbOverlayContainerAdapter },
        { provide: NbOverlayContainer, useExisting: NbOverlayContainerAdapter },
        { provide: ScrollDispatcher, useExisting: NbScrollDispatcherAdapter },
        { provide: ViewportRuler, useExisting: NbViewportRulerAdapter },
        { provide: ScrollStrategyOptions, useExisting: NbScrollStrategyOptions },
        { provide: OverlayPositionBuilder, useExisting: NbOverlayPositionBuilder }
    ]
}

/**
 * `NbOverlay` and `NbOverlayPositionBuilder` created where these are provided, with the CDK's services adapted
 * there: an element or an injector of its own, such as `nbOverlayHost`, provides them with its own
 * `NbOverlayHosts` and `NbOverlayContainerAdapter` to hold its overlays.
 */
export function nbAdaptedOverlayProviders(): Provider[] {
    return [
        ...nbCdkAdapterProviders(),
        { provide: NbOverlay, useFactory: () => new NbOverlay() },
        { provide: NbOverlayPositionBuilder, useFactory: () => new NbOverlayPositionBuilder() }
    ]
}

/**
 * Makes the CDK's own overlay services Lyra's adapters for the whole app, as Lyra's overlays use: overlays an app or
 * a library opens with the CDK's `Overlay` then go in the layout and follow its scroll too. Lyra's components don't
 * need it.
 */
export function provideNbCdkAdapters(): EnvironmentProviders {
    return makeEnvironmentProviders(nbCdkAdapterProviders())
}
