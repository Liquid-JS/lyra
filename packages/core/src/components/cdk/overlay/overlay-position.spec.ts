import { assert } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { Component, Service } from '@angular/core'
import { OverlayRef } from '@angular/cdk/overlay'
import { RouterModule } from '@angular/router'
import {
    NbPositionBuilderService,
    NbOverlayService,
    NbComponentPortal,
    NbLayoutComponent,
    NbAdjustableConnectedPositionStrategy,
    NbPosition,
    NbAdjustment,
    NbViewportRulerAdapter,
    NbLayoutDirectionService,
    provideNbTheme,
    provideNbCdkAdapters
} from '@liquid-js/lyr-core'

@Service({ autoProvided: false })
export class MockViewportRulerAdapter extends NbViewportRulerAdapter {
    override getViewportScrollPosition(): { left: number, top: number } {
        return { top: 0, left: 0 }
    }
}

@Component({
    template: 'portal-component',
    imports: []
})
export class PortalComponent {}

describe('NbAdjustableConnectedPositionStrategy', () => {
    let strategy: NbAdjustableConnectedPositionStrategy
    let overlayHostElement: HTMLDivElement
    let overlayRef: OverlayRef | undefined

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [RouterModule.forRoot([])],
            providers: [provideNbTheme(), provideNbCdkAdapters(), { provide: NbViewportRulerAdapter, useClass: MockViewportRulerAdapter }]
        })

        // Have to create layout component as it's required for scroll service to work properly.
        // Also it registers overlay container so we don't have to create it manually.
        TestBed.createComponent(NbLayoutComponent).detectChanges()

        overlayHostElement = document.createElement('div')
        overlayHostElement.style.width = '10px'
        overlayHostElement.style.height = '10px'
        overlayHostElement.style.backgroundColor = 'red'
        document.body.appendChild(overlayHostElement)

        const positionBuilderService: NbPositionBuilderService = TestBed.inject(NbPositionBuilderService)
        strategy = positionBuilderService.connectedTo({ nativeElement: overlayHostElement })
        overlayRef = undefined
    })

    afterEach(() => {
        assert(overlayRef, 'the test did not create an overlay')
        overlayRef.detach()
        overlayHostElement.remove()
    })

    it('should give the element it places the overlay against', () => {
        expect(strategy.originElement).toBe(overlayHostElement)
        strategy.setOrigin({ x: 10, y: 20 })
        expect(strategy.originElement).toBeUndefined()

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy.setOrigin({ nativeElement: overlayHostElement }) })
        expect(strategy.originElement).toBe(overlayHostElement)
    })

    it('should keep the overlay hidden until it is placed', () => {
        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))
        expect(getComputedStyle(overlayRef.hostElement).visibility).toBe('hidden')

        overlayRef.updatePosition()
        expect(getComputedStyle(overlayRef.hostElement).visibility).toBe('visible')
    })

    it('should create strategy with position start and adjustment noop', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.START).adjustment(NbAdjustment.NOOP)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledTimes(1)
        expect(withPositionsSpy).toHaveBeenCalledWith(
            expect.objectContaining([
                {
                    originX: 'start',
                    originY: 'center',
                    overlayX: 'end',
                    overlayY: 'center',
                    offsetX: -15
                }
            ])
        )
    })

    it('should create strategy with position end and adjustment noop', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.END).adjustment(NbAdjustment.NOOP)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledTimes(1)
        expect(withPositionsSpy).toHaveBeenCalledWith(
            expect.objectContaining([
                {
                    originX: 'end',
                    originY: 'center',
                    overlayX: 'start',
                    overlayY: 'center',
                    offsetX: 15
                }
            ])
        )
    })

    it('should apply center positions first', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.START).adjustment(NbAdjustment.CLOCKWISE)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith(
            expect.objectContaining([
                { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -15 },
                { originX: 'start', originY: 'top', overlayX: 'end', overlayY: 'top', offsetX: -15 },
                { originX: 'start', originY: 'bottom', overlayX: 'end', overlayY: 'bottom', offsetX: -15 },
                { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -15 },
                { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -15 },
                { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -15 },
                { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 15 },
                { originX: 'end', originY: 'bottom', overlayX: 'start', overlayY: 'bottom', offsetX: 15 },
                { originX: 'end', originY: 'top', overlayX: 'start', overlayY: 'top', offsetX: 15 },
                { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 15 },
                { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 15 },
                { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 15 }
            ])
        )
    })

    it('should map left position to start', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')
        const directionChangeService: NbLayoutDirectionService = TestBed.inject(NbLayoutDirectionService)

        strategy
            .position(NbPosition.LEFT)
            .adjustment(NbAdjustment.HORIZONTAL)
            .direction(directionChangeService.getDirection())

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith(
            expect.objectContaining([
                { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -15 },
                { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 15 }
            ])
        )
    })

    it('should map right position to end', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')
        const directionChangeService: NbLayoutDirectionService = TestBed.inject(NbLayoutDirectionService)

        strategy
            .position(NbPosition.RIGHT)
            .adjustment(NbAdjustment.HORIZONTAL)
            .direction(directionChangeService.getDirection())

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith(
            expect.objectContaining([
                { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 15 },
                { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -15 }
            ])
        )
    })
    it('should open a bottom-start corner below the host, lined up with its start', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.BOTTOM_START).adjustment(NbAdjustment.NOOP)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith([
            { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 15 }
        ])
    })

    it('should flip a corner vertically and keep the side it lines up with', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.BOTTOM_END).adjustment(NbAdjustment.VERTICAL)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith([
            { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 15 },
            { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -15 },
            // Then lined up with the other edge, for an overlay that doesn't fit lined up with the end.
            { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 15 },
            { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -15 }
        ])
    })

    it('should flip a side-beside corner vertically to its mirror image only', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.END_TOP).adjustment(NbAdjustment.VERTICAL)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith([
            { originX: 'end', originY: 'top', overlayX: 'start', overlayY: 'top', offsetX: 15 },
            { originX: 'end', originY: 'bottom', overlayX: 'start', overlayY: 'bottom', offsetX: 15 }
        ])
    })

    it('should flip a corner horizontally to its mirror image', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.END_TOP).adjustment(NbAdjustment.HORIZONTAL)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith([
            { originX: 'end', originY: 'top', overlayX: 'start', overlayY: 'top', offsetX: 15 },
            { originX: 'start', originY: 'top', overlayX: 'end', overlayY: 'top', offsetX: -15 }
        ])
    })

    it('should flip a side vertically to the other side', () => {
        const withPositionsSpy = vi.spyOn(strategy, 'withPositions')

        strategy.position(NbPosition.TOP).adjustment(NbAdjustment.VERTICAL)

        const overlayService: NbOverlayService = TestBed.inject(NbOverlayService)
        overlayRef = overlayService.create({ positionStrategy: strategy })
        overlayRef.attach(new NbComponentPortal(PortalComponent))

        expect(withPositionsSpy).toHaveBeenCalledWith([
            { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -15 },
            // The side's corners before the other side, so it stays above the host where it fits there.
            { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -15 },
            { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -15 },
            { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 15 },
            { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 15 },
            { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 15 }
        ])
    })
})
