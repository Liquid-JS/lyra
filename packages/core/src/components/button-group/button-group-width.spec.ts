import { Component, input, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
        <div class="nb-theme-default" style="width: 40rem">
            <nb-button-group fullWidth [separate]="separate()">
                <a nbButtonToggle href="#link">Link</a>
                <a nbButtonToggle href="#wifi" [pressed]="true">Wi-Fi</a>
                <a nbButtonToggle href="#event">Event and more</a>
            </nb-button-group>
        </div>
    `,
    styleUrl: './button-group-dividers.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
class FullWidthHostComponent {
    readonly separate = input(false)
}

describe('A full-width button group', () => {
    async function render(separate: boolean) {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FullWidthHostComponent)
        fixture.componentRef.setInput('separate', separate)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const group = fixture.nativeElement.querySelector('nb-button-group') as HTMLElement
        const widths = Array.from(group.querySelectorAll('a')).map((a) => Math.round(a.getBoundingClientRect().width))
        return { fixture, group, widths }
    }

    it('should take its container\'s width, its buttons sharing it whatever their labels', async () => {
        const { fixture, group, widths } = await render(false)
        expect(group.getBoundingClientRect().width).toBe(640)
        // Joined, each overlaps the one before by its border.
        expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1)
        expect(widths.reduce((sum, width) => sum + width, 0)).toBeGreaterThanOrEqual(640)
        fixture.destroy()
    })

    it('should share it between separate buttons too, less the gaps', async () => {
        const { fixture, widths } = await render(true)
        expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1)
        expect(widths.reduce((sum, width) => sum + width, 0)).toBe(640 - 2 * 8)
        fixture.destroy()
    })
})
