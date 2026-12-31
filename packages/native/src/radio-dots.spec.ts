import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbRadioComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's checked radios in every size, left to right and right to left.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div [attr.dir]="dir">
        @for (look of looks; track look) {
          <div [class]="'nb-theme-' + look" [attr.data-look]="look">
            @for (size of sizes; track size) {
              <nb-radio [size]="size" [attr.data-size]="size" [checked]="true" [name]="dir + look + size">On</nb-radio>
            }
          </div>
        }
      </div>
    }
  `,
    styleUrl: './radio-dots.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRadioComponent]
})
class RadioDotsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A checked radio\'s dot in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(RadioDotsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const parts = (dir: string, look: string, size: string) => {
        const radio = element.querySelector(`[dir="${dir}"] [data-look="${look}"] nb-radio[data-size="${size}"]`) as HTMLElement
        return {
            circle: (radio.querySelector('.outer-circle') as HTMLElement).getBoundingClientRect(),
            dot: (radio.querySelector('.inner-circle') as HTMLElement).getBoundingClientRect()
        }
    }

    it('should sit in the middle of its circle, in every size and direction', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const size of SIZES) {
                    const { circle, dot } = parts(dir, look, size)
                    expect(dot.left - circle.left, `${dir} ${look} ${size}`).toBeCloseTo(circle.right - dot.right, 1)
                    expect(dot.top - circle.top, `${dir} ${look} ${size}`).toBeCloseTo(circle.bottom - dot.bottom, 1)
                }
            }
        }
    })

    it('should be Material\'s 10dp dot in a 20dp circle under the Android look', () => {
        const { circle, dot } = parts('ltr', 'android', 'medium')
        expect([circle.width, dot.width]).toEqual([20, 10])
    })
})
