import { assert } from 'vitest'
import { Component, ViewEncapsulation, viewChild } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { RouterModule } from '@angular/router'
import { NbLayoutComponent, NbLayoutColumnComponent } from '../../layout/layout.component'
import { NbPopoverDirective } from '../../popover/popover.directive'
import { provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-overlay-animation-test',
    template: `
    <nb-layout>
      <nb-layout-column>
        <button nbPopover="A popover" nbPopoverTrigger="noop">Open</button>
      </nb-layout-column>
    </nb-layout>
  `,
    styleUrl: './overlay-animation.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbPopoverDirective, RouterModule]
})
class NbOverlayAnimationTestComponent {
    readonly popover = viewChild.required(NbPopoverDirective)
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

describe('overlay animation', () => {
    let popover: () => HTMLElement | null

    async function open() {
        TestBed.configureTestingModule({ imports: [RouterModule.forRoot([])], providers: [provideNbTheme()], animationsEnabled: true })
        const fixture = TestBed.createComponent(NbOverlayAnimationTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        popover = () => document.querySelector('nb-popover')
        fixture.componentInstance.popover().show()
        fixture.detectChanges()
        await fixture.whenStable()
        return fixture
    }

    // Lyra's own motion on the popover: the script animations, not the app's CSS one.
    const lyraAnimations = () => (popover()?.getAnimations() ?? []).filter((animation) => !(animation instanceof CSSAnimation))

    afterEach(() => {
        document.body.classList.remove('app-motion')
        document.body.style.cssText = ''
    })

    it('should fade an overlay in and out as the theme sets by default', async () => {
        const fixture = await open()
        const [enter] = lyraAnimations()
        assert(enter?.effect instanceof KeyframeEffect)
        expect(enter.effect.getTiming().duration).toBe(120)
        expect(enter.effect.getTiming().easing).toBe('ease-out')
        expect(enter.effect.getKeyframes().map((frame) => [frame['opacity'], frame['transform']])).toEqual([['0', 'translateY(-0.25rem)']])

        fixture.componentInstance.popover().hide()
        fixture.detectChanges()
        await wait(20)
        const leave = popover()?.getAnimations().find((animation) => animation instanceof CSSAnimation)
        assert(leave?.effect instanceof KeyframeEffect)
        expect(leave.effect.getComputedTiming().duration).toBe(100)
        expect(leave.effect.getComputedTiming().fill).toBe('forwards')
        expect(leave.effect.getKeyframes().at(-1)?.['transform']).toBe('translateY(-4px)')
        await wait(200)
        expect(popover()).toBeNull()
    })

    it('should keep an app\'s own animation on the overlay running, rather than replace and restart it', async () => {
        document.body.classList.add('app-motion')
        await open()
        const own = () => popover()?.getAnimations().find((animation) => animation instanceof CSSAnimation && animation.animationName === 'app-motion-fade')
        const first = own()
        expect(first).toBeDefined()

        await wait(300)
        expect(own()).toBe(first)
        expect(Number(own()?.currentTime)).toBeGreaterThanOrEqual(250)
    })

    it('should follow the theme\'s overlay motion variables', async () => {
        document.body.style.setProperty('--overlay-enter-animation-duration', '0.3s')
        document.body.style.setProperty('--overlay-enter-animation-timing-function', 'cubic-bezier(0, 0, 0, 1)')
        document.body.style.setProperty('--overlay-hidden-transform', 'scale(0.9)')
        document.body.style.setProperty('--overlay-leave-animation-duration', '0s')
        const fixture = await open()
        const [enter] = lyraAnimations()
        assert(enter?.effect instanceof KeyframeEffect)
        expect(enter.effect.getTiming().duration).toBe(300)
        expect(enter.effect.getTiming().easing).toBe('cubic-bezier(0, 0, 0, 1)')
        expect(enter.effect.getKeyframes()[0]['transform']).toBe('scale(0.9)')

        // With no time to fade out, it's removed at once.
        fixture.componentInstance.popover().hide()
        fixture.detectChanges()
        await wait(50)
        expect(popover()).toBeNull()
    })

    it('should show an overlay at once with a duration of 0', async () => {
        document.body.style.setProperty('--overlay-enter-animation-duration', '0')
        await open()
        expect(popover()).not.toBeNull()
        expect(lyraAnimations()).toEqual([])
    })

    it('should not move an overlay with reduced motion', async () => {
        const matchMedia = window.matchMedia.bind(window)
        vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
            query === '(prefers-reduced-motion: reduce)' ? { ...matchMedia(query), matches: true } : matchMedia(query)
        )
        await open()
        expect(popover()).not.toBeNull()
        expect(lyraAnimations()).toEqual([])
    })
})
