import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, NbRadioComponent, NbToggleComponent } from '@liquid-js/lyr-core'

@Component({
    template: `
    <h2 id="extras">Extras</h2>
    <nb-toggle class="named" aria-label="Extra bag" />
    <nb-checkbox class="named" aria-label="Window seat" />
    <nb-radio class="named" aria-label="Economy" value="economy" />
    <nb-toggle class="by-heading" aria-labelledby="extras" />
    <nb-checkbox class="by-heading" aria-labelledby="extras" />
    <nb-radio class="by-heading" aria-labelledby="extras" value="flex" />
  `,
    imports: [NbToggleComponent, NbCheckboxComponent, NbRadioComponent]
})
class ControlsComponent {}

describe('A toggle, a checkbox or a radio without text of its own', () => {
    it('should give its native input the name set on it, and keep the host unnamed', async () => {
        const fixture = TestBed.createComponent(ControlsComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement
        const named = [...element.querySelectorAll<HTMLElement>('.named')]
        const byHeading = [...element.querySelectorAll<HTMLElement>('.by-heading')]

        expect(named.map((host) => host.querySelector('input')?.getAttribute('aria-label'))).toEqual(['Extra bag', 'Window seat', 'Economy'])
        expect(byHeading.map((host) => host.querySelector('input')?.getAttribute('aria-labelledby'))).toEqual(['extras', 'extras', 'extras'])
        expect(byHeading.map((host) => host.querySelector('input')?.hasAttribute('aria-label'))).toEqual([false, false, false])
        expect([...named, ...byHeading].some((host) => host.hasAttribute('aria-label') || host.hasAttribute('aria-labelledby'))).toBe(false)
        fixture.destroy()
    })
})
