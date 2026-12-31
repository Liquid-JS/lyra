import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const
// The share of a box its check mark and dash span: Lyra's half, Android's nearer Material's, which fill most of it.
const SHARE: Record<string, number> = { android: 0.75 }

// Each look's checked and partly checked checkbox in every size.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          <div [attr.data-size]="size">
            <nb-checkbox [size]="size" [checked]="true" class="checked">Done</nb-checkbox>
            <nb-checkbox [size]="size" [indeterminate]="true" class="some">Some</nb-checkbox>
          </div>
        }
      </div>
    }
  `,
    styleUrl: './check-marks.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCheckboxComponent]
})
class CheckMarksComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A checkbox\'s check mark in each look', () => {
    it('should span half its box inside its border, or Android\'s three quarters, checked or partly', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(CheckMarksComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const look of LOOKS) {
            for (const size of SIZES) {
                for (const kind of ['checked', 'some']) {
                    const checkbox = element.querySelector(`[data-look="${look}"] [data-size="${size}"] nb-checkbox.${kind}`) as HTMLElement
                    // Inside its border, which the mark is placed in.
                    const box = (checkbox.querySelector('.custom-checkbox') as HTMLElement).clientWidth
                    const mark = (checkbox.querySelector('.custom-checkbox-icon') as HTMLElement).getBoundingClientRect().width
                    expect(mark / box, `${look} ${size} ${kind}`).toBeCloseTo(SHARE[look] ?? 0.5, 1)
                }
            }
        }
        fixture.destroy()
        element.remove()
    })
})
