import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbButtonComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbPrefixDirective,
    NbSpinButtonsComponent,
    NbSuffixDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's fields in every size: one with an icon before and a button after it, one with spin buttons.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          <nb-form-field class="addons" [attr.data-size]="size">
            <nb-icon nbPrefix icon="search-outline" pack="essentials" />
            <input nbInput [fieldSize]="size" aria-label="Search" />
            <button nbSuffix nbButton ghost [size]="size" aria-label="Clear"><nb-icon icon="close-outline" pack="essentials" /></button>
          </nb-form-field>
          <nb-form-field class="spin" [attr.data-size]="size">
            <input nbInput nbNumberInput [fieldSize]="size" min="0" max="10" value="5" aria-label="Guests" />
            <nb-spin-buttons nbSuffix layout="stacked" />
          </nb-form-field>
        }
      </div>
    }
  `,
    styleUrl: './field-addons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbButtonComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbInputDirective,
        NbNumberInputDirective,
        NbPrefixDirective,
        NbSpinButtonsComponent,
        NbSuffixDirective
    ]
})
class FieldAddonsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A field\'s prefix, suffix and spin buttons in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FieldAddonsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const middle = (part: Element | null) => {
        const { top, bottom } = (part as HTMLElement).getBoundingClientRect()
        return (top + bottom) / 2
    }

    // Short controls, e.g. macOS' mini and small ones and Windows' tiny one, are shorter than the field's line.
    it('should be as tall as its control, in every size', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                for (const field of element.querySelectorAll(`[data-look="${look}"] nb-form-field[data-size="${size}"]`)) {
                    const input = (field.querySelector('input') as HTMLElement).getBoundingClientRect()
                    expect(field.getBoundingClientRect().height, `${look} ${size} ${field.className}`).toBeCloseTo(input.height, 1)
                }
            }
        }
    })

    it('should centre its icon, button and spin buttons on its control', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                const addons = element.querySelector(`[data-look="${look}"] nb-form-field.addons[data-size="${size}"]`) as HTMLElement
                const input = middle(addons.querySelector('input'))
                expect(middle(addons.querySelector('[nbPrefix]')), `${look} ${size} prefix`).toBeCloseTo(input, 1)
                expect(middle(addons.querySelector('[nbSuffix]')), `${look} ${size} suffix`).toBeCloseTo(input, 1)
                const spin = element.querySelector(`[data-look="${look}"] nb-form-field.spin[data-size="${size}"]`) as HTMLElement
                expect(middle(spin.querySelector('nb-spin-buttons')), `${look} ${size} spin buttons`).toBeCloseTo(middle(spin.querySelector('input')), 1)
            }
        }
    })
})
