import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import { NbStepperComponent, NbStepComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 350px">
      <nb-stepper [compact]="false">
        <nb-step label="Photo">One</nb-step>
        <nb-step label="Place">Two</nb-step>
        <nb-step label="Read">Three</nb-step>
        <nb-step label="Send">Four</nb-step>
      </nb-stepper>
    </div>
  `,
    styleUrl: './stepper-compact.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbStepperComponent, NbStepComponent]
})
class NarrowHostComponent {}

describe('A stepper that shows every label on a phone', () => {
    afterEach(() => page.viewport(1280, 800))

    it('should keep its connectors, within its width', async () => {
        await page.viewport(390, 844)
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(NarrowHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const connectors = Array.from(element.querySelectorAll<HTMLElement>('.header .connector'))
        const header = element.querySelector('.header') as HTMLElement

        expect(connectors.length).toBe(3)
        connectors.forEach((connector) => expect(connector.getBoundingClientRect().width).toBeGreaterThanOrEqual(8))
        expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth)
        fixture.destroy()
    })
})

@Component({
    // The theme applies in an element with its class; as narrow as a phone's card.
    template: `
    <div class="nb-theme-default" style="width: 274px">
      <nb-stepper>
        <nb-step label="Photo">One</nb-step>
        <nb-step label="Place">Two</nb-step>
        <nb-step label="Read">Three</nb-step>
        <nb-step label="Send">Four</nb-step>
      </nb-stepper>
    </div>
  `,
    styleUrl: './stepper-compact.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbStepperComponent, NbStepComponent]
})
class CompactCardHostComponent {}

describe('A compact stepper in a phone\'s card', () => {
    afterEach(() => page.viewport(1280, 800))

    it('should fit four steps across', async () => {
        await page.viewport(390, 844)
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(CompactCardHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const header = (fixture.nativeElement as HTMLElement).querySelector('.header') as HTMLElement

        expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth)
        fixture.destroy()
    })
})
