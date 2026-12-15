import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbCheckboxComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbToggleComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="padding: 2rem">
    <nb-checkbox>Lanes</nb-checkbox>
    <nb-radio-group name="kind"><nb-radio value="walls">Walls</nb-radio></nb-radio-group>
    <nb-toggle>Reminders</nb-toggle>
    <nb-toggle labelPosition="start">Reminders</nb-toggle>
    </div>
  `,
    styleUrl: './native-input-hit.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCheckboxComponent, NbRadioComponent, NbRadioGroupComponent, NbToggleComponent]
})
class NativeInputHostComponent {}

describe('A checkbox\'s, radio button\'s and switch\'s native input', () => {
    it('should take a click at its own middle, as a test clicking it by its role does', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NativeInputHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const inputs = [...(fixture.nativeElement as HTMLElement).querySelectorAll('input')]
        expect(inputs.length).toBe(4)
        for (const input of inputs) {
            // Hidden from sight, as the global styles hide it.
            expect(getComputedStyle(input).opacity === '0' || getComputedStyle(input).clipPath !== 'none').toBe(true)
            const box = input.getBoundingClientRect()
            expect(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)).toBe(input)
        }
        fixture.destroy()
    })
})
