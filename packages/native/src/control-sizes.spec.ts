import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbCheckboxComponent, NbInputDirective, NbRadioComponent, NbRadioGroupComponent, NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const
// The looks whose sizes are Lyra's, with the platform's regular controls at the size they match.
const DESKTOP = ['gnome', 'kde', 'macos', 'windows'] as const

// Lyra's own and each look's checkbox, radio, switch, input and button in every size.
@Component({
    template: `
    @for (look of themes; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          <div [attr.data-size]="size">
            <nb-checkbox [size]="size">Done</nb-checkbox>
            <nb-radio-group [size]="size" [name]="look + size"><nb-radio value="on">On</nb-radio></nb-radio-group>
            <nb-toggle [size]="size">On</nb-toggle>
            <input nbInput [fieldSize]="size" value="Text">
            <button nbButton [size]="size">Save</button>
          </div>
        }
      </div>
    }
  `,
    styleUrl: './control-sizes.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbCheckboxComponent, NbInputDirective, NbRadioComponent, NbRadioGroupComponent, NbToggleComponent]
})
class ControlSizesComponent {
    readonly themes = ['default', ...LOOKS]
    readonly sizes = SIZES
}

describe('Checkboxes, radios and switches in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(ControlSizesComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const row = (look: string, size: string) => element.querySelector(`[data-look="${look}"] [data-size="${size}"]`) as HTMLElement
    const fontSize = (target: Element | null) => parseFloat(getComputedStyle(target as Element).fontSize)
    const height = (target: Element | null) => (target as Element).getBoundingClientRect().height
    // A height less its borders, which a look may add around a switch's track, as GNOME's 3px trough.
    const inner = (target: Element | null) => {
        const style = getComputedStyle(target as Element)
        return height(target) - parseFloat(style.borderTopWidth) - parseFloat(style.borderBottomWidth)
    }
    // Each control's box and its label's text size, in one size, and the input's and button's height and text.
    const measure = (look: string, size: string) => {
        const at = row(look, size)
        return {
            input: fontSize(at.querySelector('input[nbInput]')),
            inputHeight: height(at.querySelector('input[nbInput]')),
            button: { height: height(at.querySelector('[nbButton]')), text: fontSize(at.querySelector('[nbButton]')) },
            checkbox: { box: height(at.querySelector('.custom-checkbox')), text: fontSize(at.querySelector('nb-checkbox .text')) },
            radio: { box: height(at.querySelector('.outer-circle')), text: fontSize(at.querySelector('nb-radio .text')) },
            toggle: { box: inner(at.querySelector('.toggle')), text: fontSize(at.querySelector('nb-toggle .text')) }
        }
    }

    it('should label them in the text of the inputs of their size', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                const { input, checkbox, radio, toggle } = measure(look, size)
                expect([checkbox.text, radio.text, toggle.text], `${look} ${size}`).toEqual([input, input, input])
            }
        }
    })

    it('should grow with every size', () => {
        for (const look of LOOKS) {
            const sizes = SIZES.map((size) => measure(look, size))
            for (let i = 1; i < sizes.length; i++) {
                for (const control of ['checkbox', 'radio', 'toggle'] as const) {
                    expect(sizes[i][control].box, `${look} ${control} ${SIZES[i]}`).toBeGreaterThan(sizes[i - 1][control].box)
                }
            }
        }
    })

    it('should step from the medium ones as Lyra\'s own do, to a pixel', () => {
        const lyraMedium = measure('default', 'medium')
        for (const look of LOOKS) {
            const medium = measure(look, 'medium')
            for (const size of SIZES) {
                const lyra = measure('default', size)
                const at = measure(look, size)
                for (const control of ['checkbox', 'radio', 'toggle'] as const) {
                    const stepped = medium[control].box * lyra[control].box / lyraMedium[control].box
                    expect(Math.abs(at[control].box - stepped), `${look} ${control} ${size}`).toBeLessThanOrEqual(1)
                }
            }
        }
    })

    it('should make inputs and buttons as tall as Lyra\'s in the desktop looks, and their text grow with the size', () => {
        for (const look of DESKTOP) {
            const sizes = SIZES.map((size) => measure(look, size))
            SIZES.forEach((size, i) => {
                const lyra = measure('default', size)
                // GNOME's are 2px taller, as libadwaita's.
                expect(Math.abs(sizes[i].inputHeight - lyra.inputHeight), `${look} input ${size}`).toBeLessThanOrEqual(2)
                expect(Math.abs(sizes[i].button.height - lyra.button.height), `${look} button ${size}`).toBeLessThanOrEqual(2)
                if (i > 0) {
                    expect(sizes[i].input, `${look} input text ${size}`).toBeGreaterThanOrEqual(sizes[i - 1].input)
                    expect(sizes[i].button.text, `${look} button text ${size}`).toBeGreaterThanOrEqual(sizes[i - 1].button.text)
                }
            })
            expect(sizes[4].input, `${look} giant text`).toBeGreaterThan(sizes[0].input)
        }
    })
})
