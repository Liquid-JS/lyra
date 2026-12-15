import { Component, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout>
        <nb-layout-column><p>Page</p></nb-layout-column>
        @if (footer()) {
        <nb-layout-footer fixed><div class="tabs" [style.height.px]="height()">Tabs</div></nb-layout-footer>
        }
      </nb-layout>
    </div>
  `,
    styleUrl: './layout-safe-area.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutFooterComponent]
})
class FooterHostComponent {
    readonly footer = signal(true)
    readonly height = signal(48)
}

describe('A fixed footer\'s height', () => {
    it('should be --nb-layout-footer-height on the layout, as it changes, and go with the footer', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(FooterHostComponent)
        document.body.appendChild(fixture.nativeElement)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const layout = element.querySelector('nb-layout') as HTMLElement
        const footer = () => (element.querySelector('nb-layout-footer') as HTMLElement).offsetHeight
        const variable = () => layout.style.getPropertyValue('--nb-layout-footer-height')
        const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

        await settle()
        expect(variable()).toBe(`${footer()}px`)

        fixture.componentInstance.height.set(80)
        await fixture.whenStable()
        await settle()
        expect(variable()).toBe(`${footer()}px`)
        expect(footer()).toBeGreaterThanOrEqual(80)

        fixture.componentInstance.footer.set(false)
        await fixture.whenStable()
        expect(variable()).toBe('')
        fixture.destroy()
    })
})
