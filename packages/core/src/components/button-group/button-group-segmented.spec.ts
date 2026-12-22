import { assert } from 'vitest'
import { Component, input, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
        <div class="nb-theme-default" [attr.dir]="dir()">
            <nb-button-group [segmented]="segmented()" appearance="outline" [(value)]="value">
                <button nbButtonToggle value="low">Low</button>
                <button nbButtonToggle value="medium">Medium</button>
                <button nbButtonToggle value="high">High</button>
            </nb-button-group>
        </div>
    `,
    styleUrl: './button-group-segmented.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
class SegmentedHostComponent {
    readonly dir = input('ltr')
    readonly segmented = input(true)
    readonly value = signal('low')
}

// The script animations of a toggle's thumb, its `::after`, rather than its colour's transitions.
const thumbAnimations = (toggle: HTMLElement) =>
    toggle.getAnimations({ subtree: true }).filter((animation) =>
        !(animation instanceof CSSTransition) && (animation.effect as KeyframeEffect | null)?.pseudoElement === '::after')

describe('A segmented button group', () => {
    async function render(inputs: { dir?: string, segmented?: boolean } = {}) {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(SegmentedHostComponent)
        fixture.componentRef.setInput('dir', inputs.dir ?? 'ltr')
        fixture.componentRef.setInput('segmented', inputs.segmented ?? true)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        // Transitions start a moment after the first render.
        await new Promise((resolve) => setTimeout(resolve))
        const group = fixture.nativeElement.querySelector('nb-button-group') as HTMLElement
        const [low, medium, high] = Array.from(group.querySelectorAll('button')) as HTMLElement[]
        return { fixture, group, low, medium, high }
    }

    it('should put ghost toggles on a track, the pressed one on a thumb, as tall as a field', async () => {
        const { fixture, group, low, medium } = await render()
        expect(group.classList).toContain('segmented')
        expect(low.classList).toContain('appearance-ghost')
        expect(getComputedStyle(group).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
        expect(getComputedStyle(low, '::after').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
        expect(getComputedStyle(medium, '::after').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        // The default theme's medium fields are 2.5rem tall.
        expect(group.getBoundingClientRect().height).toBe(40)
        fixture.destroy()
    })

    it('should slide the thumb from the toggle pressed before to the one pressed', async () => {
        const { fixture, low, high } = await render()
        high.click()
        fixture.detectChanges()
        await fixture.whenStable()

        const [slide] = thumbAnimations(high)
        assert(slide?.effect instanceof KeyframeEffect)
        const [from, to] = slide.effect.getKeyframes()
        // From over the toggle pressed before, its border too, to over this one.
        expect(parseFloat(String(from['left'])) - parseFloat(String(to['left'])))
            .toBeCloseTo(low.getBoundingClientRect().left - high.getBoundingClientRect().left, 1)
        expect(parseFloat(String(from['width']))).toBeCloseTo(low.getBoundingClientRect().width, 2)
        expect(parseFloat(String(to['width']))).toBeCloseTo(high.getBoundingClientRect().width, 2)
        // The one pressed before hides its thumb as its colour fades, so one thumb moves.
        expect(thumbAnimations(low).length).toBe(1)
        expect(getComputedStyle(low, '::after').visibility).toBe('hidden')
        fixture.destroy()
    })

    it('should slide it over the theme\'s time', async () => {
        const { fixture, group, high } = await render({ dir: 'rtl' })
        group.style.setProperty('--button-group-segmented-thumb-animation-duration', '400ms')
        high.click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(thumbAnimations(high)[0]?.effect?.getTiming().duration).toBe(400)
        fixture.destroy()
    })

    it('should not slide it with reduced motion', async () => {
        const matchMedia = window.matchMedia.bind(window)
        vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
            query === '(prefers-reduced-motion: reduce)' ? { ...matchMedia(query), matches: true } : matchMedia(query)
        )
        const { fixture, high } = await render()
        high.click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(thumbAnimations(high)).toEqual([])
        fixture.destroy()
    })

    it('should keep a group that isn\'t segmented as it was', async () => {
        const { fixture, group, low, high } = await render({ segmented: false })
        expect(group.classList).not.toContain('segmented')
        expect(low.classList).toContain('appearance-outline')
        high.click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(thumbAnimations(high)).toEqual([])
        fixture.destroy()
    })
})
