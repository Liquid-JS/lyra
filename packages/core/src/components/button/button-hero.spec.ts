import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbTagComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // Each theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <button nbButton appearance="hero" status="primary">Default</button>
      <nb-tag appearance="hero" status="primary" text="Default" />
    </div>
    <div class="nb-theme-hero-angled">
      <button nbButton appearance="hero" status="primary">Angled</button>
      <nb-tag appearance="hero" status="primary" text="Angled" />
    </div>
  `,
    styleUrl: './button-hero.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbTagComponent]
})
class HeroHostComponent {}

describe('Hero gradient', () => {
    let element: HTMLElement

    const backgroundImage = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).backgroundImage

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(HeroHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    it('should run to the right by default, the colours mixed halfway', () => {
        for (const selector of ['.nb-theme-default [nbButton]', '.nb-theme-default nb-tag']) {
            const image = backgroundImage(selector)
            expect(image).toMatch(/^linear-gradient\(to right, rgb\([^)]+\), 50%, rgb\([^)]+\)\)$/)
        }
    })

    it('should follow the theme\'s direction and midpoint, on buttons and tags', () => {
        for (const selector of ['.nb-theme-hero-angled [nbButton]', '.nb-theme-hero-angled nb-tag']) {
            const image = backgroundImage(selector)
            expect(image).toMatch(/^linear-gradient\(300deg, rgb\([^)]+\), 70%, rgb\([^)]+\)\)$/)
        }
        // The colours are the status's, as in the default theme.
        expect(backgroundImage('.nb-theme-hero-angled [nbButton]').replace('300deg', '').replace('70%', ''))
            .toBe(backgroundImage('.nb-theme-default [nbButton]').replace('to right', '').replace('50%', ''))
    })
})
