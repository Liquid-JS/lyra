import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { userEvent } from 'vitest/browser'

import { NbButtonComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // Each theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <button nbButton appearance="outline" class="default-outline">Save</button>
    </div>
    <div class="nb-theme-focus-untinted">
      <button nbButton appearance="outline" class="outline">Save</button>
      <button nbButton appearance="ghost" class="ghost">Save</button>
    </div>
  `,
    styleUrl: './button-focus-tint.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent]
})
class FocusTintHostComponent {}

describe('Button focus tint', () => {
    let element: HTMLElement

    // The box shadow of a button focused from the keyboard.
    const focusShadow = async (selector: string) => {
        const button = element.querySelector(selector) as HTMLElement
        // Hovered, a button drops its tint; the pointer may be anywhere another spec left it.
        await userEvent.unhover(button)
        expect(button.matches(':hover')).toBe(false)
        await userEvent.keyboard('{Shift}')
        button.focus()
        expect(button.matches(':focus-visible')).toBe(true)
        for (const animation of button.getAnimations()) {
            animation.finish()
        }
        return getComputedStyle(button).boxShadow
    }

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(FocusTintHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    it('should tint a focused outline button in the focus ring\'s colour by default', async () => {
        const [ring, tint] = (await focusShadow('.default-outline')).split(/,(?![^(]*\))/)
        const color = (shadow: string) => /rgba?\([^)]*\)/.exec(shadow)?.[0]
        expect(tint.trim().endsWith('inset')).toBe(true)
        expect(color(tint)).toBe(color(ring))
    })

    it('should tint focused outline and ghost buttons in their own colour, under the ring\'s', async () => {
        expect(await focusShadow('.outline')).toMatch(/^rgb\(255, 0, 0\) 0px 0px 0px [\d.]+px, rgba\(0, 0, 0, 0\) 0px 0px 0px [\d.]+px inset$/)
        expect(await focusShadow('.ghost')).toMatch(/^rgb\(255, 0, 0\) 0px 0px 0px [\d.]+px, rgb\(0, 0, 255\) 0px 0px 0px [\d.]+px inset$/)
    })
})
