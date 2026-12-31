import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

// iOS draws a group of toggles as its segmented control, smaller than its buttons on purpose.
const LOOKS = ['default', 'android', 'gnome', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's groups of toggles in every size, beside a button of the size.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          <div [attr.data-size]="size" style="display: flex; align-items: flex-start; gap: 0.5rem">
            <button nbButton [size]="size">Today</button>
            <nb-button-group [size]="size">
              <button nbButtonToggle>Day</button>
              <button nbButtonToggle [pressed]="true">Week</button>
            </nb-button-group>
          </div>
        }
      </div>
    }
  `,
    styleUrl: './toggle-groups.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
class ToggleGroupsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A group of toggles in each look', () => {
    it('should be as tall as a button of its size, drawn as a toggle group or segmented control too', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(ToggleGroupsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const look of LOOKS) {
            for (const size of SIZES) {
                const row = element.querySelector(`[data-look="${look}"] [data-size="${size}"]`) as HTMLElement
                const button = (row.querySelector('[nbButton]') as HTMLElement).getBoundingClientRect()
                const group = (row.querySelector('nb-button-group') as HTMLElement).getBoundingClientRect()
                expect(group.height, `${look} ${size}`).toBeCloseTo(button.height, 0)
            }
        }
        fixture.destroy()
        element.remove()
    })
})

// iOS's segmented control in every size, beside a button a size below it (tiny beside tiny).
const IOS_STEPS = { tiny: 'tiny', small: 'tiny', medium: 'small', large: 'medium', giant: 'large' } as const

@Component({
    template: `
    <div class="nb-theme-ios" dir="ltr">
      @for (size of sizes; track size) {
        <div [attr.data-size]="size" style="display: flex; align-items: flex-start; gap: 0.5rem">
          <button nbButton [size]="steps[size]">Today</button>
          <nb-button-group [size]="size">
            <button nbButtonToggle>Day</button>
            <button nbButtonToggle [pressed]="true">Week</button>
          </nb-button-group>
          <nb-button-group [size]="size" segmented>
            <button nbButtonToggle>Day</button>
            <button nbButtonToggle [pressed]="true">Week</button>
          </nb-button-group>
        </div>
      }
    </div>
  `,
    styleUrl: './toggle-groups.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
class IosToggleGroupsComponent {
    readonly sizes = SIZES
    readonly steps = IOS_STEPS
}

describe('A group of toggles in the iOS look', () => {
    it('should be a segmented control a step below a button of its size, as tall as a button a size below', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(IosToggleGroupsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const size of SIZES) {
            const row = element.querySelector(`[data-size="${size}"]`) as HTMLElement
            const button = (row.querySelector('[nbButton]') as HTMLElement).getBoundingClientRect()
            const group = (row.querySelector('nb-button-group:not(.segmented)') as HTMLElement).getBoundingClientRect()
            expect(group.height, size).toBeCloseTo(button.height, 0)
            // A segmented group, the same control with a sliding thumb, as tall.
            const segmented = (row.querySelector('nb-button-group.segmented') as HTMLElement).getBoundingClientRect()
            expect(segmented.height, `${size} segmented`).toBeCloseTo(button.height, 0)
            // The pressed segment's thumb is a capsule, round at the group's inner side too.
            const pressed = getComputedStyle(row.querySelector('nb-button-group:not(.segmented) [aria-pressed=true]') as HTMLElement)
            expect(pressed.borderTopLeftRadius, `${size} thumb`).toBe(pressed.borderTopRightRadius)
            expect(pressed.borderBottomLeftRadius, `${size} thumb`).toBe(pressed.borderBottomRightRadius)
        }
        fixture.destroy()
        element.remove()
    })
})

// A `segmented` group and a group of toggles across a phone, with four segments and with labels of unequal length.
@Component({
    template: `
    <div class="nb-theme-ios" dir="ltr" style="width: 370px">
      <nb-button-group id="segmented" segmented>
        <button nbButtonToggle>Day</button>
        <button nbButtonToggle [pressed]="true">Week</button>
      </nb-button-group>
      <nb-button-group id="four" segmented>
        <button nbButtonToggle>Morning</button>
        <button nbButtonToggle [pressed]="true">Midday</button>
        <button nbButtonToggle>Evening</button>
        <button nbButtonToggle>Bedtime</button>
      </nb-button-group>
      @for (segmented of [true, false]; track segmented) {
        <nb-button-group class="full" fullWidth [segmented]="segmented">
          <button nbButtonToggle>Day</button>
          <button nbButtonToggle [pressed]="true">Month</button>
          <button nbButtonToggle>Year</button>
        </nb-button-group>
      }
    </div>
  `,
    styleUrl: './toggle-groups.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
class IosSegmentedComponent {}

describe('A segmented control in the iOS look', () => {
    it('should keep its labels in the text colour, the pressed one semibold, and fit a phone with equal segments', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(IosSegmentedComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        const text = getComputedStyle(element.querySelector('#segmented [aria-pressed=false]') as HTMLElement)
        const pressed = getComputedStyle(element.querySelector('#segmented [aria-pressed=true]') as HTMLElement)
        expect(pressed.color).toBe(text.color)
        expect([text.fontWeight, pressed.fontWeight]).toEqual(['500', '600'])

        // Four segments fit across a phone: the track and the segments' padding leave the labels the 250px that four
        // like these take in SF, whatever font draws them here.
        const row = element.firstElementChild as HTMLElement
        const four = element.querySelector('#four') as HTMLElement
        const labels = Array.from(four.querySelectorAll('[nbButtonToggle]'), (toggle) => {
            const range = document.createRange()
            range.selectNodeContents(toggle)
            return range.getBoundingClientRect().width
        }).reduce((sum, width) => sum + width)
        expect(four.getBoundingClientRect().width - labels).toBeLessThanOrEqual(row.getBoundingClientRect().width - 250)

        for (const group of Array.from(element.querySelectorAll('.full'))) {
            const widths = Array.from(group.querySelectorAll('[nbButtonToggle]'), (toggle) => toggle.getBoundingClientRect().width)
            for (const width of widths) {
                expect(width, group.className).toBeCloseTo(widths[0], 0)
            }
        }
        fixture.destroy()
        element.remove()
    })
})
