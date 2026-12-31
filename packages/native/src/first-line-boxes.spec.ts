import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, NbRadioComponent, NbRadioGroupComponent, NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const
// The looks that put a box by a wrapped label's first line, as their platforms do.
const FIRST_LINE = ['macos', 'windows']

// Each look's checkbox, radio and switch with a label that wraps, in every size.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look" style="width: 8rem">
        @for (size of sizes; track size) {
          <div [attr.data-size]="size">
            <nb-checkbox [size]="size">Send me a summary of the week's tasks every Monday</nb-checkbox>
            <nb-radio-group [size]="size" [name]="look + size"><nb-radio value="on">Only notify me about projects I own or follow</nb-radio></nb-radio-group>
            <nb-toggle [size]="size">Show completed tasks in the project list</nb-toggle>
          </div>
        }
      </div>
    }
  `,
    styleUrl: './first-line-boxes.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCheckboxComponent, NbRadioComponent, NbRadioGroupComponent, NbToggleComponent]
})
class FirstLineBoxesComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A checkbox, radio or switch beside a label that wraps, in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FirstLineBoxesComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    // The middle of the box, of its label's first line and of the whole label.
    const middles = (look: string, size: string, control: string, box: string) => {
        const host = element.querySelector(`[data-look="${look}"] [data-size="${size}"] ${control}`) as HTMLElement
        const rect = (host.querySelector(box) as HTMLElement).getBoundingClientRect()
        const text = host.querySelector('.text') as HTMLElement
        const label = text.getBoundingClientRect()
        const line = parseFloat(getComputedStyle(text).lineHeight)
        expect(label.height, `${look} ${size} ${control} wraps`).toBeGreaterThan(line * 1.5)
        return { box: rect.top + rect.height / 2, firstLine: label.top + line / 2, label: label.top + label.height / 2 }
    }

    it('should sit by the first line in the looks whose platforms do, else in the middle of the label', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                for (const [control, box] of [['nb-checkbox', '.custom-checkbox'], ['nb-radio', '.outer-circle']]) {
                    const at = middles(look, size, control, box)
                    const expected = FIRST_LINE.includes(look) ? at.firstLine : at.label
                    expect(Math.abs(at.box - expected), `${look} ${size} ${control}`).toBeLessThanOrEqual(0.5)
                }
            }
        }
    })

    it('should keep a switch in the middle of its label in every look, as platforms do beside a two-line setting', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                const at = middles(look, size, 'nb-toggle', '.toggle')
                expect(Math.abs(at.box - at.label), `${look} ${size}`).toBeLessThanOrEqual(0.5)
            }
        }
    })
})
