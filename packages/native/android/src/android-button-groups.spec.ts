import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbSplitButtonComponent,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

// Connected button groups and split buttons in the Android look, pill-shaped as the look's defaults make them, at each
// of Material's button sizes, with the first, a middle and no button pressed.
@Component({
    template: `
    <div class="nb-theme-android" dir="ltr">
      @for (size of sizes; track size) {
        @for (value of ['a', 'b', 'none']; track value) {
          <nb-button-group class="connected" shape="round" [size]="size" [value]="value" aria-label="Show">
            <button nbButtonToggle value="a">Stamps</button>
            <button nbButtonToggle value="b">Sheets</button>
            <button nbButtonToggle value="c">Covers</button>
          </nb-button-group>
        }
        <nb-split-button class="split" shape="round" status="primary" [size]="size" [items]="[{ title: 'Save as' }]">
          <button nbButton>Save</button>
        </nb-split-button>
      }
    </div>
  `,
    styleUrl: './android-button-groups.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective, NbButtonComponent, NbSplitButtonComponent]
})
class ButtonGroupsHostComponent {
    readonly sizes = ['small', 'medium', 'large'] as const
}

// The corners a button is drawn with: its radii, scaled down together as CSS does when two on one side don't fit it.
function drawnCorners(button: HTMLElement) {
    const style = getComputedStyle(button)
    const { width, height } = button.getBoundingClientRect()
    const [topLeft, topRight, bottomRight, bottomLeft] = [
        style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius
    ].map((radius) => Number.parseFloat(radius))
    const scale = Math.min(1, width / (topLeft + topRight), width / (bottomLeft + bottomRight), height / (topLeft + bottomLeft),
        height / (topRight + bottomRight))
    return { start: topLeft * scale, end: topRight * scale, height }
}

describe('The Android look\'s connected button groups and split buttons', () => {
    function render() {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu()] })
        const fixture = TestBed.createComponent(ButtonGroupsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        return fixture.nativeElement as HTMLElement
    }

    it('should draw pill ends and small inner corners, which neither shrinks, whichever button is pressed', () => {
        const host = render()
        for (const group of Array.from(host.querySelectorAll<HTMLElement>('nb-button-group.connected'))) {
            const buttons = Array.from(group.querySelectorAll<HTMLElement>('[nbButtonToggle]'))
            buttons.forEach((button, index) => {
                const { start, end, height } = drawnCorners(button)
                const label = `${group.className} ${button.textContent}`
                expect(start, label).toBeCloseTo(index === 0 ? height / 2 : 8, 0)
                expect(end, label).toBeCloseTo(index === buttons.length - 1 ? height / 2 : 8, 0)
            })
        }
    })

    it('should part the buttons by their 2dp gap alone, without a divider line', () => {
        const host = render()
        const group = host.querySelector<HTMLElement>('nb-button-group.connected') as HTMLElement
        const [first, second, third] = Array.from(group.querySelectorAll<HTMLElement>('[nbButtonToggle]'))
        expect(second.getBoundingClientRect().left - first.getBoundingClientRect().right).toBeCloseTo(2, 0)
        for (const button of [first, second, third]) {
            const style = getComputedStyle(button)
            for (const color of [style.borderLeftColor, style.borderRightColor]) {
                expect([style.backgroundColor, 'rgba(0, 0, 0, 0)'], `${button.textContent} ${color}`).toContain(color)
            }
        }
    })

    it('should draw a split button\'s outer ends as a pill and its inner corners small', () => {
        const host = render()
        for (const split of Array.from(host.querySelectorAll<HTMLElement>('nb-split-button'))) {
            const [main, menu] = Array.from(split.querySelectorAll<HTMLElement>('[nbButton]'))
            const mainCorners = drawnCorners(main)
            const menuCorners = drawnCorners(menu)
            expect(mainCorners.start).toBeCloseTo(mainCorners.height / 2, 0)
            expect(mainCorners.end).toBeCloseTo(4, 0)
            expect(menuCorners.start).toBeCloseTo(4, 0)
            expect(menuCorners.end).toBeCloseTo(menuCorners.height / 2, 0)
        }
    })
})
