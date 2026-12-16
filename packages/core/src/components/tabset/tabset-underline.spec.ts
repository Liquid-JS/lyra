import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbRouteTab,
    NbTabsetComponent,
    NbTabComponent,
    NbRouteTabsetComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <nb-tabset class="wrapping" overflow="wrap">
        <nb-tab tabTitle="Days">Days</nb-tab>
        <nb-tab tabTitle="Nights">Nights</nb-tab>
      </nb-tabset>
      <nb-tabset class="scrolling">
        <nb-tab tabTitle="Days">Days</nb-tab>
        <nb-tab tabTitle="Nights">Nights</nb-tab>
      </nb-tabset>
      <nb-route-tabset class="wrapping" [tabs]="tabs" outlet="false" overflow="wrap" />
      <nb-route-tabset class="scrolling" [tabs]="tabs" outlet="false" />
    </div>
  `,
    styleUrl: './tabset-underline.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTabsetComponent, NbTabComponent, NbRouteTabsetComponent]
})
class TabsetUnderlineHostComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Days', route: '/' },
        { title: 'Nights', route: '/nights' }
    ]
}

describe('A tabset\'s underline on one scrolling line', () => {
    for (const [tabset, list, tab] of [['nb-tabset', '.tabset', '.tab'], ['nb-route-tabset', '.route-tabset', '.route-tab']]) {
        it(`should show whole, over the divider where a wrapping ${tabset}'s is, at the same height`, async () => {
            TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
            const fixture = TestBed.createComponent(TabsetUnderlineHostComponent)
            document.body.appendChild(fixture.nativeElement)
            fixture.detectChanges()
            await fixture.whenStable()

            const element = fixture.nativeElement as HTMLElement
            const box = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()
            const wrapping = box(`${tabset}.wrapping`)
            const scrolling = box(`${tabset}.scrolling`)
            expect(scrolling.height).toBe(wrapping.height)
            // The underline runs 2px past its tab's bottom: the scrolling list, which clips, reaches that far.
            const first = (name: string) => box(`${tabset}.${name} ${tab}`).bottom - box(`${tabset}.${name}`).top
            expect(first('scrolling')).toBe(first('wrapping'))
            const scroller = element.querySelector(`${tabset}.scrolling ${list}`) as HTMLElement
            expect(box(`${tabset}.scrolling ${tab}`).bottom + 2).toBeLessThanOrEqual(scroller.getBoundingClientRect().top + scroller.clientHeight + scroller.clientTop)
            fixture.destroy()
        })
    }
})
