import { Component, input, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
        <div class="nb-theme-default" [attr.dir]="dir()">
            <nb-button-group>
                <button nbButtonToggle>One</button>
                <button nbButtonToggle [pressed]="true">Two</button>
                <button nbButtonToggle>Three</button>
            </nb-button-group>
        </div>
    `,
    styleUrl: './button-group-dividers.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
class GroupHostComponent {
    readonly dir = input('ltr')
}

describe('A button group\'s dividers', () => {
    async function render(dir: string) {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(GroupHostComponent)
        fixture.componentRef.setInput('dir', dir)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const [first, pressed, next] = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLElement[]
        return { fixture, first, pressed, next }
    }

    it('should show a pressed toggle\'s colour on both its sides', async () => {
        const { fixture, first, pressed, next } = await render('ltr')
        const style = getComputedStyle(pressed)
        expect(style.borderLeftColor).not.toBe(getComputedStyle(next).borderLeftColor)
        expect(style.borderRightColor).toBe(style.borderLeftColor)
        // The line it shares with the next toggle is its own, over the next one's start border; the one before is its
        // start border, over the first toggle.
        const box = next.getBoundingClientRect()
        expect(document.elementFromPoint(box.left + 0.5, box.top + box.height / 2)).toBe(pressed)
        expect(document.elementFromPoint(first.getBoundingClientRect().right - 0.5, box.top + box.height / 2)).toBe(pressed)
        fixture.destroy()
    })

    it('should show it on both sides from right to left', async () => {
        const { fixture, pressed, next } = await render('rtl')
        const style = getComputedStyle(pressed)
        expect(style.borderLeftColor).toBe(style.borderRightColor)
        const box = next.getBoundingClientRect()
        expect(document.elementFromPoint(box.right - 0.5, box.top + box.height / 2)).toBe(pressed)
        fixture.destroy()
    })
})
