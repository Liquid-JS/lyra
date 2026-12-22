import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <button nbButton class="default">Save</button>
      <button nbButton class="slow" style="--state-transition-duration: 0.3s; --state-transition-timing-function: ease-out">Save</button>
    </div>
  `,
    styleUrl: './button-edge.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent]
})
class MotionHostComponent {}

describe('A button\'s change of state', () => {
    it('should take the theme\'s state transition time and curve', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(MotionHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        // Transitions start a moment after the first render.
        await new Promise((resolve) => setTimeout(resolve))

        const style = (selector: string) => getComputedStyle(fixture.nativeElement.querySelector(selector))
        expect(style('.default').transitionDuration).toBe('0.15s')
        expect(style('.default').transitionTimingFunction).toBe('ease-in')
        expect(style('.slow').transitionDuration).toBe('0.3s')
        expect(style('.slow').transitionTimingFunction).toBe('ease-out')
        fixture.destroy()
    })
})
