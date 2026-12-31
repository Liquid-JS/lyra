import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's switches, off and on, in every size, left to right and right to left.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div [attr.dir]="dir">
        @for (look of looks; track look) {
          <div [class]="'nb-theme-' + look" [attr.data-look]="look">
            @for (size of sizes; track size) {
              <nb-toggle [size]="size" [attr.data-size]="size" class="off">Off</nb-toggle>
              <nb-toggle [size]="size" [attr.data-size]="size" class="on" [checked]="true">On</nb-toggle>
            }
          </div>
        }
      </div>
    }
  `,
    styleUrl: './toggle-knobs.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbToggleComponent]
})
class ToggleKnobsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A switch\'s knob in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(ToggleKnobsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    // The knob's gaps to the track's edges, as drawn (a scaled knob as scaled), from the track's outer edge.
    const gaps = (dir: string, look: string, size: string, state: 'off' | 'on') => {
        const toggle = element.querySelector(`[dir="${dir}"] [data-look="${look}"] nb-toggle.${state}[data-size="${size}"]`)
        const track = (toggle?.querySelector('.toggle') as HTMLElement).getBoundingClientRect()
        const knob = (toggle?.querySelector('.toggle-switcher') as HTMLElement).getBoundingClientRect()
        const [start, end] = dir === 'ltr' ? [knob.left - track.left, track.right - knob.right] : [track.right - knob.right, knob.left - track.left]
        return { top: knob.top - track.top, bottom: track.bottom - knob.bottom, start, end, width: track.width, height: track.height }
    }

    it('should sit in the middle of the track\'s height, off and on, in every size and direction', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const size of SIZES) {
                    for (const state of ['off', 'on'] as const) {
                        const { top, bottom } = gaps(dir, look, size, state)
                        expect(top, `${dir} ${look} ${size} ${state}`).toBeCloseTo(bottom, 0)
                    }
                }
            }
        }
    })

    it('should stop as far from the track\'s end when on as from its start when off', () => {
        // Android's knob is smaller while off, so its middle, not its edge, is as far from either end.
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS.filter((name) => name !== 'android')) {
                for (const size of SIZES) {
                    expect(gaps(dir, look, size, 'on').end, `${dir} ${look} ${size}`).toBeCloseTo(gaps(dir, look, size, 'off').start, 0)
                }
            }
            for (const size of SIZES) {
                const off = gaps(dir, 'android', size, 'off')
                const on = gaps(dir, 'android', size, 'on')
                const middle = (gap: { start: number, end: number, width: number }) => gap.start + (gap.width - gap.start - gap.end) / 2
                expect(middle(off), `${dir} android ${size}`).toBeCloseTo(on.width - middle(on), 0)
            }
        }
    })

    it('should keep its gap to the ends the same as to the top and bottom, where the platform does', () => {
        // KDE's knob is larger than its track and reaches its ends, as Breeze's.
        for (const look of LOOKS.filter((name) => name !== 'kde' && name !== 'android')) {
            const { top, start } = gaps('ltr', look, 'medium', 'off')
            expect(start, look).toBeCloseTo(top, 0)
        }
        expect(gaps('ltr', 'kde', 'medium', 'off').start).toBeCloseTo(0, 0)
    })

    it('should be the platform\'s size at its regular size: GNOME 46×26, Windows 40×20 at small, Android 52×32, iOS 64×28 at medium', () => {
        const size = (look: string, at: string) => {
            const { width, height } = gaps('ltr', look, at, 'off')
            return [width, height]
        }
        expect(size('gnome', 'small')).toEqual([46, 26])
        expect(size('windows', 'small')).toEqual([40, 20])
        expect(size('android', 'medium')).toEqual([52, 32])
        expect(size('ios', 'medium')).toEqual([64, 28])
        // Windows' knob, drawn 12px in its 16px box, is 4px inside the track's edge.
        const { top } = gaps('ltr', 'windows', 'small', 'off')
        expect(top + 2).toBe(4)
    })
})
