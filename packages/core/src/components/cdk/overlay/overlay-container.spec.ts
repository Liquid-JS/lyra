import { Component, OnInit, viewChild } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { OverlayModule } from '@angular/cdk/overlay'
import { PortalModule } from '@angular/cdk/portal'
import { NbOverlayContainerComponent as NbOverlayContainerComponent_1 } from './overlay-container'
import { NbComponentPortal, NbOverlayContainerComponent, provideNbCdkAdapters } from '@liquid-js/lyr-core'

@Component({
    template: ' <nb-overlay-container /> ',
    imports: [NbOverlayContainerComponent_1, OverlayModule, PortalModule, NbOverlayContainerComponent]
})
export class NbOverlayContainerTestComponent {
    readonly overlayContainer = viewChild.required(NbOverlayContainerComponent)
}

@Component({
    template: '{{ contextProperty }}',
    imports: [OverlayModule, PortalModule]
})
export class NbOverlayTestComponent implements OnInit {
    contextProperty?: string

    isFirstOnChangesCall = true
    contextPropertyValueOnFirstCdRun?: string
    ngOnInit() {
        if (this.isFirstOnChangesCall) {
            this.contextPropertyValueOnFirstCdRun = this.contextProperty
            this.isFirstOnChangesCall = false
        }
    }
}

describe('NbOverlayContainerComponent', () => {
    let fixture: ComponentFixture<NbOverlayContainerTestComponent>
    let overlayContainer: NbOverlayContainerComponent

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideNbCdkAdapters()] })

        fixture = TestBed.createComponent(NbOverlayContainerTestComponent)
        fixture.detectChanges()
        overlayContainer = fixture.componentInstance.overlayContainer()
    })

    it('should set context before change detection run', () => {
        const context = { contextProperty: 'contextProperty' }
        const portal: NbComponentPortal<NbOverlayTestComponent> = new NbComponentPortal(NbOverlayTestComponent)
        const portalRef = overlayContainer.attachComponentPortal(portal, context)

        expect(portalRef.instance.contextPropertyValueOnFirstCdRun).toEqual(context.contextProperty)
    })
})
