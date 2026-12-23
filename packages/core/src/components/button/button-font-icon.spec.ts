import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbIconComponent, provideNbTheme } from '@liquid-js/lyr-core'

const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

@Component({
    template: `
    <div class="nb-theme-default">
      @for (size of sizes; track size) {
        <button nbButton [size]="size" [class]="size"><nb-icon icon="plus-outline" pack="essentials" />Add</button>
      }
    </div>
  `,
    styleUrl: './button-font-icon.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbIconComponent]
})
class FontIconButtonsComponent {
    readonly sizes = SIZES
}

describe('A button\'s icon', () => {
    it('should have the icon size as its font size, as a font icon, e.g. a ligature\'s, draws at it', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FontIconButtonsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        for (const size of SIZES) {
            const style = getComputedStyle(element.querySelector(`.${size} nb-icon`) as HTMLElement)

            expect(parseFloat(style.width), size).toBeGreaterThan(0)
            expect(style.fontSize, size).toBe(style.width)
        }
        fixture.destroy()
    })
})
