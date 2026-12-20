import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, provideNbTheme } from '@liquid-js/lyr-core'

const APPEARANCES = ['filled', 'outline', 'ghost', 'hero'] as const

@Component({
    // Each theme applies in an element with its class.
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme">
        @for (appearance of appearances; track appearance) {
          <button nbButton [appearance]="appearance" [class]="appearance">Save</button>
        }
      </div>
    }
  `,
    styleUrl: './button-text-case.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent]
})
class TextCaseHostComponent {
    protected readonly themes = ['default', 'sentence-case', 'sentence-case-ghost']
    protected readonly appearances = APPEARANCES
}

describe('Button text case', () => {
    let element: HTMLElement

    const textTransform = (theme: string, appearance: string) =>
        getComputedStyle(element.querySelector(`.nb-theme-${theme} .${appearance}`) as HTMLElement).textTransform

    beforeEach(async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(TextCaseHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    it('should be upper case in every appearance by default', () => {
        for (const appearance of APPEARANCES) {
            expect(textTransform('default', appearance)).toBe('uppercase')
        }
    })

    it('should follow button-text-transform in every appearance', () => {
        for (const appearance of APPEARANCES) {
            expect(textTransform('sentence-case', appearance)).toBe('none')
        }
    })

    it('should take an appearance\'s own text transform over the general one', () => {
        expect(textTransform('sentence-case-ghost', 'ghost')).toBe('uppercase')
        expect(textTransform('sentence-case-ghost', 'filled')).toBe('none')
    })
})
