import { assert } from 'vitest'
import { Component, input, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import {
    NbRouteTab,
    NbTabsetComponent,
    NbTabComponent,
    NbRouteTabsetComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({ template: '' })
class PageComponent {}

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <nb-tabset [slidingUnderline]="sliding()">
        <nb-tab tabTitle="Overview">Overview</nb-tab>
        <nb-tab tabTitle="Reviews">Reviews</nb-tab>
        <nb-tab tabTitle="Shipping and returns">Shipping</nb-tab>
      </nb-tabset>
      <nb-route-tabset [tabs]="tabs" outlet="false" [slidingUnderline]="sliding()" />
    </div>
  `,
    styleUrl: './tabset-underline.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTabsetComponent, NbTabComponent, NbRouteTabsetComponent]
})
class SlidingHostComponent {
    readonly sliding = input(true)
    readonly tabs: NbRouteTab[] = [
        { title: 'Overview', route: '/overview' },
        { title: 'Reviews', route: '/reviews' },
        { title: 'Shipping and returns', route: '/shipping' }
    ]
}

// The script animations of an element's underline, its `::before`, rather than its colour's transitions.
const underlineAnimations = (link: Element) =>
    link.getAnimations({ subtree: true }).filter((animation) =>
        !(animation instanceof CSSTransition) && (animation.effect as KeyframeEffect | null)?.pseudoElement === '::before')

describe('A sliding underline', () => {
    async function render(sliding = true) {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideRouter(['overview', 'reviews', 'shipping'].map((path) => ({ path, component: PageComponent })))]
        })
        const fixture = TestBed.createComponent(SlidingHostComponent)
        fixture.componentRef.setInput('sliding', sliding)
        document.body.appendChild(fixture.nativeElement)
        await TestBed.inject(Router).navigateByUrl('/overview')
        fixture.detectChanges()
        await fixture.whenStable()
        // Transitions start a moment after the first render, as the first tab is selected.
        await new Promise((resolve) => setTimeout(resolve))
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        return { fixture, element }
    }

    it('should slide a tabset\'s underline from the tab selected before', async () => {
        const { fixture, element } = await render()
        const [overview, , shipping] = Array.from(element.querySelectorAll('nb-tabset .tab-link'))
        ;(element.querySelectorAll('nb-tabset .tab')[2] as HTMLElement).click()
        fixture.detectChanges()
        await fixture.whenStable()

        const [slide] = underlineAnimations(shipping)
        assert(slide?.effect instanceof KeyframeEffect)
        const [from, to] = slide.effect.getKeyframes()
        expect(parseFloat(String(from['left'])) - parseFloat(String(to['left'])))
            .toBeCloseTo(overview.getBoundingClientRect().left - shipping.getBoundingClientRect().left, 1)
        expect(parseFloat(String(from['width']))).toBeCloseTo(overview.getBoundingClientRect().width, 1)
        expect(underlineAnimations(overview).length).toBe(1)
        fixture.destroy()
    })

    it('should slide a route tabset\'s underline as the page changes', async () => {
        const { fixture, element } = await render()
        await TestBed.inject(Router).navigateByUrl('/reviews')
        fixture.detectChanges()
        await fixture.whenStable()
        const reviews = element.querySelectorAll('nb-route-tabset .tab-link')[1]
        expect(underlineAnimations(reviews).length).toBe(1)
        fixture.destroy()
    })

    it('should fade the underline as before without it', async () => {
        const { fixture, element } = await render(false)
        ;(element.querySelectorAll('nb-tabset .tab')[1] as HTMLElement).click()
        await TestBed.inject(Router).navigateByUrl('/reviews')
        fixture.detectChanges()
        await fixture.whenStable()
        for (const link of Array.from(element.querySelectorAll('.tab-link'))) {
            expect(underlineAnimations(link)).toEqual([])
        }
        fixture.destroy()
    })
})
