import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, NbRadioComponent, NbRadioGroupComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
    <span id="row">Morning</span>
    <nb-radio-group name="slot">
      <nb-radio value="morning" aria-labelledby="row" />
    </nb-radio-group>
    <nb-checkbox aria-labelledby="row" />
    </div>
  `,
    styleUrl: './radio-without-text.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRadioGroupComponent, NbRadioComponent, NbCheckboxComponent]
})
class LabelledByRowComponent {}

describe('A radio without text', () => {
    it('should be as wide as its circle, as a checkbox without text is as wide as its box', async () => {
        TestBed.configureTestingModule({ imports: [LabelledByRowComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(LabelledByRowComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement

        for (const [selector, control] of [['nb-radio', '.outer-circle'], ['nb-checkbox', '.custom-checkbox']]) {
            const label = element.querySelector(`${selector} label`) as HTMLElement
            const drawn = element.querySelector(`${selector} ${control}`) as HTMLElement
            const style = getComputedStyle(label)
            const inner = label.getBoundingClientRect().width - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd)
            expect(inner, selector).toBeCloseTo(drawn.getBoundingClientRect().width, 0)
            expect(parseFloat(style.paddingInlineEnd), selector).toBe(0)
        }
        fixture.destroy()
    })
})
