import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, NbRadioComponent, NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's checkboxes, radios and switches, off and on, in every size, left to right and right to left. An edge on a
// half pixel is drawn as two half-strength lines, so a ring or a gap looks thinner on one side than the other.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div [attr.dir]="dir">
        @for (look of looks; track look) {
          <div [class]="'nb-theme-' + look" [attr.data-look]="look">
            @for (size of sizes; track size) {
              @for (state of ['off', 'on']; track state) {
                <div [attr.data-size]="size" [attr.data-state]="state">
                  <nb-checkbox [size]="size" [checked]="state === 'on'">Label</nb-checkbox>
                  <nb-radio [size]="size" [checked]="state === 'on'" [name]="dir + look + size + state">Label</nb-radio>
                  <nb-toggle [size]="size" [checked]="state === 'on'">Label</nb-toggle>
                </div>
              }
            }
          </div>
        }
      </div>
    }
  `,
    styleUrl: './whole-pixel-indicators.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCheckboxComponent, NbRadioComponent, NbToggleComponent]
})
class IndicatorsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('Checkboxes, radios and switches in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(IndicatorsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const each = (check: (row: HTMLElement, at: string) => void) => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const size of SIZES) {
                    for (const state of ['off', 'on']) {
                        const row = element.querySelector<HTMLElement>(
                            `[dir="${dir}"] [data-look="${look}"] [data-size="${size}"][data-state="${state}"]`
                        )
                        expect(row, `${dir} ${look} ${size} ${state}`).toBeTruthy()
                        if (row) {
                            check(row, `${dir} ${look} ${size} ${state}`)
                        }
                    }
                }
            }
        }
    }

    const rect = (row: HTMLElement, selector: string) => row.querySelector<HTMLElement>(selector)?.getBoundingClientRect()

    const expectWhole = (box: DOMRect | undefined, at: string) => {
        expect(box, at).toBeTruthy()
        for (const edge of [box?.left, box?.top, box?.right, box?.bottom]) {
            expect(Number.isInteger(edge), `${at}: ${JSON.stringify(box)}`).toBe(true)
        }
    }

    // The inner part's gaps to its container's edges, start against end and top against bottom.
    const expectCentred = (outer: DOMRect | undefined, inner: DOMRect | undefined, at: string) => {
        if (outer && inner) {
            expect(inner.left - outer.left, at).toBe(outer.right - inner.right)
            expect(inner.top - outer.top, at).toBe(outer.bottom - inner.bottom)
        }
    }

    it('should draw a checkbox\'s box on whole pixels beside its label', () => {
        each((row, at) => expectWhole(rect(row, 'nb-checkbox .custom-checkbox'), `checkbox ${at}`))
    })

    it('should draw a radio\'s circle and its dot on whole pixels, the dot in the circle\'s middle', () => {
        each((row, at) => {
            const circle = rect(row, 'nb-radio .outer-circle')
            const dot = rect(row, 'nb-radio .inner-circle')
            expectWhole(circle, `radio ${at}`)
            expectWhole(dot, `radio dot ${at}`)
            expectCentred(circle, dot, `radio dot ${at}`)
        })
    })

    it('should draw a switch\'s track, knob and check mark on whole pixels, the knob as far from the top as the bottom', () => {
        each((row, at) => {
            const track = rect(row, 'nb-toggle .toggle')
            const knob = rect(row, 'nb-toggle .toggle-switcher')
            expectWhole(track, `switch ${at}`)
            expectWhole(knob, `switch knob ${at}`)
            if (track && knob) {
                expect(knob.top - track.top, `switch knob ${at}`).toBe(track.bottom - knob.bottom)
            }
            const check = rect(row, 'nb-toggle nb-icon')
            if (check && check.width > 0) {
                expectWhole(check, `switch check ${at}`)
                expectCentred(knob, check, `switch check ${at}`)
            }
        })
    })
})
