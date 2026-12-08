import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbRadioComponent, NbRadioGroupComponent } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-radio-group status="primary" name="plan">
      <nb-radio class="plain" value="monthly">Monthly</nb-radio>
      <nb-radio class="highlighted" value="yearly" status="control">Yearly</nb-radio>
    </nb-radio-group>
    <nb-radio class="alone" value="once">Once</nb-radio>
  `,
    imports: [NbRadioGroupComponent, NbRadioComponent]
})
class PlansComponent {}

describe('A radio\'s status', () => {
    it('should be the group\'s, its own where it\'s set, and basic on its own', async () => {
        const fixture = TestBed.createComponent(PlansComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement
        const host = (selector: string) => element.querySelector(selector) as HTMLElement

        expect(host('.plain').classList.contains('status-primary')).toBe(true)
        expect(host('.highlighted').classList.contains('status-control')).toBe(true)
        expect(host('.highlighted').classList.contains('status-primary')).toBe(false)
        expect(host('.alone').classList.contains('status-basic')).toBe(true)
        fixture.destroy()
    })
})
