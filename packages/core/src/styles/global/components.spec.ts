import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbInputDirective, NbCardComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <button nbButton>Send</button>
      <input nbInput placeholder="Message" />
      <nb-card>Card</nb-card>
      <p>Text</p>
    </div>
  `,
    styleUrl: './components.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbInputDirective, NbCardComponent]
})
class ComponentsHostComponent {}

describe('nb-theme-global with a list of components', () => {
    let element: HTMLElement

    const style = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement)

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(ComponentsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    it('should write the styles of the components named and of the ones they show', () => {
        // The chat's buttons and its message field.
        expect(style('[nbButton]').display).toBe('inline-flex')
        expect(style('[nbInput]').borderTopStyle).toBe('solid')
        expect(style('[nbInput]').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })

    it('should leave out the others\' styles, but not the typography', () => {
        expect(style('nb-card').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        expect(style('nb-card').borderTopStyle).toBe('none')
        // The theme's text, from the typography every list keeps.
        expect(style('p').fontSize).toBe('15px')
    })
})
