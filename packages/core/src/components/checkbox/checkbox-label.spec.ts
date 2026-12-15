import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <p class="label">Kit</p>
    <nb-checkbox>Waders</nb-checkbox>
  `,
    // The label typography's class, as a theme with spaced capitals for labels writes it.
    styles: '.label { text-transform: uppercase; letter-spacing: 3px; }',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCheckboxComponent]
})
class FormComponent {}

describe('A checkbox\'s text', () => {
    it('should keep its own case and spacing, not the label typography\'s', async () => {
        TestBed.configureTestingModule({ imports: [FormComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FormComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement

        expect(getComputedStyle(element.querySelector('p.label') as HTMLElement).textTransform).toBe('uppercase')
        const text = getComputedStyle(element.querySelector('nb-checkbox .text') as HTMLElement)
        expect(text.textTransform).toBe('none')
        expect(text.letterSpacing).toBe('normal')
        fixture.destroy()
    })
})
