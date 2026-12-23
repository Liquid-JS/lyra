import { Component, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonComponent, NbIconComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default" [attr.dir]="dir()">
      <button nbButton class="start"><nb-icon icon="plus-outline" pack="essentials" />Add</button>
      <button nbButton class="end">Next<nb-icon icon="arrow-forward-outline" pack="essentials" /></button>
      <button nbButton size="large" class="fab"><nb-icon icon="plus-outline" pack="essentials" />Add</button>
    </div>
  `,
    styleUrl: './button-icon-offset.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbIconComponent]
})
class IconButtonsComponent {
    readonly dir = signal<'ltr' | 'rtl'>('ltr')
}

describe('A button\'s icon', () => {
    for (const dir of ['ltr', 'rtl'] as const) {
        it(`should keep the theme's offset from the label, unless an app's rule on it says otherwise (${dir})`, async () => {
            TestBed.configureTestingModule({ providers: [provideNbTheme()] })
            const fixture = TestBed.createComponent(IconButtonsComponent)
            fixture.componentInstance.dir.set(dir)
            document.body.appendChild(fixture.nativeElement)
            fixture.detectChanges()
            await fixture.whenStable()
            const element = fixture.nativeElement as HTMLElement
            const margins = (button: string) => {
                const style = getComputedStyle(element.querySelector(`.${button} nb-icon`) as HTMLElement)
                return { start: parseFloat(style.marginInlineStart), end: parseFloat(style.marginInlineEnd) }
            }
            const offset = parseFloat(getComputedStyle(element.querySelector('.start') as HTMLElement).getPropertyValue('--button-medium-icon-offset')) * 16

            expect(offset).toBeGreaterThan(0)
            expect(margins('start'), 'start').toEqual({ start: 0, end: offset })
            expect(margins('end'), 'end').toEqual({ start: offset, end: 0 })
            expect(margins('fab'), 'fab').toEqual({ start: 0, end: 0 })
            fixture.destroy()
        })
    }
})
