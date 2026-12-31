import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbInputDirective, NbProgressBarComponent, NbThemeService, provideNbTheme } from '@liquid-js/lyr-core'
import { nbAndroidLook } from '@liquid-js/lyr-native/android'
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome'
import { nbIosLook } from '@liquid-js/lyr-native/ios'
import { nbKdeLook } from '@liquid-js/lyr-native/kde'
import { provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'
import { nbMacosLook } from '@liquid-js/lyr-native/macos'
import { nbWindowsLook } from '@liquid-js/lyr-native/windows'

// Each look's size for controls that set none, and its platform's progress line at that size, in px.
const LOOKS = {
    macos: { size: 'tiny', line: 6 },
    windows: { size: 'small', line: 3 },
    gnome: { size: 'small', line: 8 },
    kde: { size: 'small', line: 6 },
    ios: { size: 'medium', line: 4 },
    android: { size: 'medium', line: 4 }
} as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// A progress bar, an input and a button that set no size, as an app built on a look places them, and lines in each size.
@Component({
    template: `
    <div [class]="'nb-theme-' + look">
      <nb-progress-bar class="unset" [value]="40" displayValue />
      <input nbInput value="Text" />
      <button nbButton>Save</button>
      @for (size of sizes; track size) {
        <nb-progress-bar [attr.data-size]="size" [size]="size" [value]="40" />
        <nb-progress-bar [attr.data-ring]="size" shape="ring" [size]="size" [value]="100" displayValue />
      }
    </div>
  `,
    styleUrl: './progress-lines.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbProgressBarComponent, NbInputDirective, NbButtonComponent]
})
class ProgressLinesComponent {
    look = 'default'
    readonly sizes = SIZES
}

describe('Progress bars in each look', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbPlatformLooks(nbMacosLook, nbWindowsLook, nbGnomeLook, nbKdeLook, nbIosLook, nbAndroidLook)
            ]
        })
    })

    const render = async (look: string) => {
        TestBed.inject(NbThemeService).changeTheme(look)
        const fixture = TestBed.createComponent(ProgressLinesComponent)
        fixture.componentInstance.look = look
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const thickness = (bar: Element | null) => (bar?.querySelector('.progress-container') as HTMLElement).getBoundingClientRect().height
        return {
            element,
            unset: element.querySelector('.unset') as HTMLElement,
            thickness,
            sized: (size: string) => element.querySelector(`[data-size="${size}"]`),
            ring: (size: string) => element.querySelector(`[data-ring="${size}"] .progress-ring`) as HTMLElement,
            done: () => {
                fixture.destroy()
                element.remove()
            }
        }
    }

    for (const [look, { size, line }] of Object.entries(LOOKS)) {
        it(`should draw a progress bar that sets no size in ${look} as the platform's ${line}px line, at the look's size`, async () => {
            const { element, unset, thickness, sized, done } = await render(look)
            expect(unset.classList).toContain(`size-${size}`)
            expect(unset.classList).toContain('shape-line')
            expect(thickness(unset)).toBeCloseTo(line, 1)
            // Its value is in the text of the fields and buttons beside it.
            const fontSize = (target: Element | null) => parseFloat(getComputedStyle(target as Element).fontSize)
            expect(fontSize(unset.querySelector('.progress-line-text'))).toBeCloseTo(fontSize(element.querySelector('input')), 1)
            // Each size's line is thicker than the one before.
            for (let i = 1; i < SIZES.length; i++) {
                expect(thickness(sized(SIZES[i])), `${look} ${SIZES[i]}`).toBeGreaterThan(thickness(sized(SIZES[i - 1])))
            }
            done()
        })

        it(`should fit "100%" inside a ${look} ring, clear of its line, in each size`, async () => {
            const { ring, done } = await render(look)
            const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
            for (const step of SIZES) {
                const style = getComputedStyle(ring(step))
                const inner = ring(step).getBoundingClientRect().width - 2 * parseFloat(style.getPropertyValue('--nb-progress-thickness')) * rem
                const text = (ring(step).querySelector('.progress-ring-content span') as HTMLElement).getBoundingClientRect().width
                // Inside the line in whatever font renders it; and, as "100%" is at most 2.9em wide in the platforms' UI
                // fonts, 1.5px clear of it on each side.
                expect(text, `${look} ${step}`).toBeLessThanOrEqual(inner)
                expect(parseFloat(style.fontSize) * 2.9 + 3, `${look} ${step}`).toBeLessThanOrEqual(inner + 0.01)
            }
            done()
        })
    }
})
