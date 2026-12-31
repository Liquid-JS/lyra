import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbButtonComponent, NbIconComponent, NbSplitButtonComponent, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const
const APPEARANCES = ['filled', 'outline', 'ghost', 'hero'] as const

// Each look's icon buttons in every size and appearance, one at the start edge of its row, and split buttons.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          @for (appearance of appearances; track appearance) {
            <div class="row" [attr.data-size]="size" [attr.data-appearance]="appearance" style="padding: 0 1rem">
              <button nbButton [size]="size" [appearance]="appearance" edge="start" aria-label="Add">
                <nb-icon icon="plus-outline" pack="essentials" />
              </button>
            </div>
          }
          <nb-split-button [size]="size" [attr.data-size]="size" [items]="[{ title: 'Save as' }]">
            <button nbButton>Save</button>
          </nb-split-button>
          <button nbButton class="labelled" [size]="size" [attr.data-size]="size"><nb-icon icon="plus-outline" pack="essentials" />Add</button>
        }
      </div>
    }
  `,
    styleUrl: './icon-buttons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbIconComponent, NbSplitButtonComponent]
})
class IconButtonsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
    readonly appearances = APPEARANCES
}

describe('Icon buttons in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        const fixture = TestBed.createComponent(IconButtonsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const row = (look: string, size: string, appearance: string) =>
        element.querySelector(`[data-look="${look}"] .row[data-size="${size}"][data-appearance="${appearance}"]`) as HTMLElement

    it('should be square in every size and appearance', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                for (const appearance of APPEARANCES) {
                    const { width, height } = (row(look, size, appearance).querySelector('button') as HTMLElement).getBoundingClientRect()
                    expect(width, `${look} ${size} ${appearance}`).toBeCloseTo(height, 0)
                }
                const arrow = (element.querySelectorAll(`[data-look="${look}"] nb-split-button[data-size="${size}"] button`)[1] as HTMLElement).getBoundingClientRect()
                expect(arrow.width, `${look} ${size} split button's arrow`).toBeCloseTo(arrow.height, 0)
            }
        }
    })

    it('should line its icon up with the content\'s edge at the start edge', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                for (const appearance of APPEARANCES) {
                    const content = row(look, size, appearance)
                    const start = content.getBoundingClientRect().left + parseFloat(getComputedStyle(content).paddingLeft)
                    const icon = (content.querySelector('nb-icon') as HTMLElement).getBoundingClientRect()
                    expect(icon.left, `${look} ${size} ${appearance}`).toBeCloseTo(start, 0)
                }
            }
        }
    })

    it('should draw Material\'s icon buttons\' icons on Android: 20dp at small, 24dp at medium, a labelled button\'s 16 and 18dp', () => {
        const icon = (selector: string) => (element.querySelector(`[data-look="android"] ${selector} nb-icon`) as HTMLElement).getBoundingClientRect().width
        const iconButton = (size: string) => icon(`.row[data-size="${size}"][data-appearance="ghost"]`)
        expect([iconButton('small'), iconButton('medium'), iconButton('large')]).toEqual([20, 24, 24])
        expect([icon('.labelled[data-size="small"]'), icon('.labelled[data-size="medium"]')]).toEqual([16, 18])
    })
})
