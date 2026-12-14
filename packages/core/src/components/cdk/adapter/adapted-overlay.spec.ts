import { Overlay, OverlayContainer, OverlayRef } from '@angular/cdk/overlay'
import { TestBed } from '@angular/core/testing'
import {
    NbBlockScrollStrategyAdapter,
    NbOverlayContainerAdapter,
    NbOverlayHosts,
    NbOverlayService,
    NbScrollStrategyOptions,
    provideNbCdkAdapters,
    provideNbTheme
} from '@liquid-js/lyr-core'

describe('Lyra overlays with the CDK left as it is', () => {
    let layout: HTMLElement
    const refs = new Array<OverlayRef>()

    function setUp(providers = [provideNbTheme()]) {
        TestBed.configureTestingModule({ providers })
        layout = document.body.appendChild(document.createElement('div'))
        TestBed.inject(NbOverlayHosts).add(layout)
    }

    afterEach(() => {
        refs.splice(0).forEach((ref) => ref.dispose())
        TestBed.inject(NbOverlayHosts).remove()
        layout.remove()
        document.querySelectorAll('body > .cdk-overlay-container').forEach((container) => container.remove())
    })

    it('should put Lyra\'s overlays in the layout, with its block scroll strategy', () => {
        setUp()
        const overlays = TestBed.inject(NbOverlayService)
        const ref = overlays.create()
        refs.push(ref)

        expect(layout.contains(ref.hostElement)).toBe(true)
        expect(overlays.scrollStrategies).toBeInstanceOf(NbScrollStrategyOptions)
        expect(overlays.scrollStrategies.block()).toBeInstanceOf(NbBlockScrollStrategyAdapter)
    })

    it('should leave an app\'s own CDK overlays to the CDK, in the document body', () => {
        setUp()
        const ref = TestBed.inject(Overlay).create()
        refs.push(ref)

        expect(TestBed.inject(OverlayContainer)).not.toBeInstanceOf(NbOverlayContainerAdapter)
        expect(layout.contains(ref.hostElement)).toBe(false)
        expect(document.body.contains(ref.hostElement)).toBe(true)
    })

    it('should put an app\'s own CDK overlays in the layout too with provideNbCdkAdapters', () => {
        setUp([provideNbTheme(), provideNbCdkAdapters()])
        const ref = TestBed.inject(Overlay).create()
        refs.push(ref)

        expect(TestBed.inject(OverlayContainer)).toBe(TestBed.inject(NbOverlayContainerAdapter))
        expect(layout.contains(ref.hostElement)).toBe(true)
        const lyraRef = TestBed.inject(NbOverlayService).create()
        refs.push(lyraRef)
        expect(layout.contains(lyraRef.hostElement)).toBe(true)
    })
})
