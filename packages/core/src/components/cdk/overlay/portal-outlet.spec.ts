import { assert } from 'vitest'
import { Component, OnDestroy, signal, viewChild, ViewContainerRef } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { NbComponentPortal, NbPortalOutletDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-portal-outlet-test-content',
    template: 'Content'
})
class NbPortalOutletTestContentComponent implements OnDestroy {
    destroyed = false

    ngOnDestroy() {
        this.destroyed = true
    }
}

@Component({
    template: `
    <ng-container #elsewhere />
    @if (shown()) {
      <div class="frame"><ng-template nbPortalOutlet /></div>
    }
  `,
    imports: [NbPortalOutletDirective]
})
class NbPortalOutletTestComponent {
    readonly shown = signal(true)
    readonly outlet = viewChild(NbPortalOutletDirective)
    readonly elsewhere = viewChild.required('elsewhere', { read: ViewContainerRef })
}

describe('NbPortalOutletDirective', () => {
    function setUp() {
        const fixture = TestBed.createComponent(NbPortalOutletTestComponent)
        fixture.detectChanges()
        const outlet = fixture.componentInstance.outlet()
        assert(outlet, 'outlet not rendered')
        return { fixture, outlet }
    }

    it('should leave what it shows in its own container in the element around it as it goes, destroyed', () => {
        const { fixture, outlet } = setUp()
        const ref = outlet.attachComponentPortal(new NbComponentPortal(NbPortalOutletTestContentComponent))
        const frame = (fixture.nativeElement as HTMLElement).querySelector('.frame')
        assert(frame, 'frame not rendered')

        fixture.componentInstance.shown.set(false)
        fixture.detectChanges()

        expect(ref.instance.destroyed).toBe(true)
        // The content goes with the frame, e.g. as an overlay fades out, rather than before it.
        expect(frame.querySelector('nb-portal-outlet-test-content')).not.toBeNull()
    })

    it('should remove what it shows in another container', () => {
        const { fixture, outlet } = setUp()
        const portal = new NbComponentPortal(NbPortalOutletTestContentComponent, fixture.componentInstance.elsewhere())
        const ref = outlet.attachComponentPortal(portal)
        expect((fixture.nativeElement as HTMLElement).querySelector('nb-portal-outlet-test-content')).not.toBeNull()

        fixture.componentInstance.shown.set(false)
        fixture.detectChanges()

        expect(ref.instance.destroyed).toBe(true)
        expect((fixture.nativeElement as HTMLElement).querySelector('nb-portal-outlet-test-content')).toBeNull()
    })
})
