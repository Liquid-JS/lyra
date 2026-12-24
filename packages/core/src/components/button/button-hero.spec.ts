import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbSelectComponent, NbTagComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // Each theme applies in an element with its class.
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme">
        <button nbButton appearance="hero" status="primary">Hero</button>
        <nb-select appearance="hero" status="primary" placeholder="Hero" />
        <nb-tag appearance="hero" status="primary" text="Hero" />
      </div>
    }
  `,
    styleUrl: './button-hero.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbSelectComponent, NbTagComponent]
})
class HeroHostComponent {
    readonly themes = ['default', 'hero-angled', 'hero-branded', 'hero-unshadowed']
}

describe('Hero gradient', () => {
    let element: HTMLElement

    const style = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement)
    const backgroundImage = (selector: string) => style(selector).backgroundImage
    // The hero button, select and tag of a theme.
    const heroes = (theme: string) => ['[nbButton]', 'nb-select .select-button', 'nb-tag'].map((part) => `.nb-theme-${theme} ${part}`)

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(HeroHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    it('should run to the right by default, the colours mixed halfway', () => {
        for (const selector of heroes('default')) {
            const image = backgroundImage(selector)
            expect(image).toMatch(/^linear-gradient\(to right, rgb\([^)]+\), 50%, rgb\([^)]+\)\)$/)
        }
    })

    it('should follow the theme\'s direction and midpoint, on buttons, selects and tags', () => {
        for (const selector of heroes('hero-angled')) {
            const image = backgroundImage(selector)
            expect(image).toMatch(/^linear-gradient\(300deg, rgb\([^)]+\), 70%, rgb\([^)]+\)\)$/)
        }
        // The colours are the status's, as in the default theme.
        expect(backgroundImage('.nb-theme-hero-angled [nbButton]').replace('300deg', '').replace('70%', ''))
            .toBe(backgroundImage('.nb-theme-default [nbButton]').replace('to right', '').replace('50%', ''))
    })

    it('should give selects and tags the hero button\'s colours, text shadow, bevel, glow and shadow', () => {
        const [button, ...others] = heroes('hero-branded').map(style)
        expect(button.backgroundImage).toContain('rgb(124, 58, 237)')
        expect(button.boxShadow).toContain('12px')
        for (const other of others) {
            expect(other.backgroundImage).toBe(button.backgroundImage)
            expect(other.boxShadow).toBe(button.boxShadow)
            expect(other.textShadow).toBe(button.textShadow)
            expect(other.color).toBe(button.color)
        }
    })

    it('should keep the glow where the theme sets the hero shadow to none', () => {
        for (const selector of heroes('hero-unshadowed')) {
            expect(style(selector).boxShadow).toContain('12px')
        }
    })
})
