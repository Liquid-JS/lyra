import {
    ComponentRef,
    Directive,
    EmbeddedViewRef,
    inject,
    ModuleWithProviders,
    NgModule,
    Service,
    TemplateRef,
    ViewContainerRef
} from '@angular/core'
import {
    CdkPortal,
    CdkPortalOutlet,
    ComponentPortal,
    Portal,
    PortalModule,
    TemplatePortal
} from '@angular/cdk/portal'
import {
    ComponentType,
    ConnectedOverlayPositionChange,
    ConnectedPosition,
    ConnectionPositionPair,
    FlexibleConnectedPositionStrategy,
    Overlay,
    OverlayConfig,
    OverlayContainer,
    OverlayModule,
    OverlayPositionBuilder,
    OverlayRef,
    PositionStrategy,
    ScrollStrategy
} from '@angular/cdk/overlay'
import { NbScrollStrategyOptions } from '../adapter/block-scroll-strategy-adapter'

@Directive({ selector: '[nbPortal]' })
export class NbPortalDirective extends CdkPortal {}

/**
 * The CDK's portal outlet, but what it shows in its own view container stays while the view around it leaves, e.g. an
 * overlay's content while the overlay fades out: destroying the outlet's view destroyed it already, and its elements
 * go with the outlet's. What it shows in another view container is removed, as the CDK's outlet does.
 */
@Directive({ selector: '[nbPortalOutlet]' })
export class NbPortalOutletDirective extends CdkPortalOutlet {
    private readonly ownContainer = inject(ViewContainerRef)

    override ngOnDestroy() {
        const ref = this.attachedRef
        const view = ref instanceof ComponentRef ? ref.hostView : ref instanceof EmbeddedViewRef ? ref : undefined
        if (view && this.ownContainer.indexOf(view) >= 0) {
            return
        }
        super.ngOnDestroy()
    }
}

export class NbComponentPortal<T = unknown> extends ComponentPortal<T> {}

@Service()
export class NbOverlay extends Overlay {
    declare scrollStrategies: NbScrollStrategyOptions
}

@Service()
export class NbOverlayPositionBuilder extends OverlayPositionBuilder {}

export class NbTemplatePortal<T = unknown> extends TemplatePortal<T> {
    constructor(template: TemplateRef<T>, viewContainerRef?: ViewContainerRef, context?: T) {
    // The CDK types it as required, but the overlay containers' portal outlets stamp the template into their own
    // view container when there's none.
        super(template, viewContainerRef as ViewContainerRef, context)
    }
}

@Service({ autoProvided: false })
export class NbOverlayContainer extends OverlayContainer {}

export class NbFlexibleConnectedPositionStrategy extends FlexibleConnectedPositionStrategy {}

export type NbPortal<T = unknown> = Portal<T>
export type NbOverlayRef = OverlayRef
export type NbComponentType<T = unknown> = ComponentType<T>
export type NbPositionStrategy = PositionStrategy
export type NbConnectedPosition = ConnectedPosition
export type NbConnectedOverlayPositionChange = ConnectedOverlayPositionChange
export type NbConnectionPositionPair = ConnectionPositionPair
export type NbOverlayConfig = OverlayConfig
export type NbScrollStrategy = ScrollStrategy

const CDK_MODULES = [OverlayModule, PortalModule]

/**
 * The CDK's overlay and portal modules under Lyra's names, so the rest of the library doesn't import `@angular/cdk`
 * directly.
 */
@NgModule({
    imports: [...CDK_MODULES, NbPortalDirective, NbPortalOutletDirective],
    exports: [...CDK_MODULES, NbPortalDirective, NbPortalOutletDirective]
})
export class NbCdkMappingModule {
    static forRoot(): Required<ModuleWithProviders<NbCdkMappingModule>> {
        return {
            ngModule: NbCdkMappingModule,
            providers: [NbOverlay, NbOverlayPositionBuilder]
        }
    }
}
