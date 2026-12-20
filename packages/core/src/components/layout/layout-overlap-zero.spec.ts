import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbLayoutComponent, NbLayoutColumnComponent, NbLayoutHeaderComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-flush">
      <nb-layout>
        <nb-layout-header fixed><span class="brand">Acme</span></nb-layout-header>
        <nb-layout-column>Page</nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './layout-overlap-zero.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutHeaderComponent]
})
class FlushHeaderHostComponent {}

describe('A header in a theme whose safe area overlap is a bare 0', () => {
    afterEach(() => document.documentElement.style.removeProperty('--nb-safe-area-top'))

    it('should add the whole notch above its bar', async () => {
        document.documentElement.style.setProperty('--nb-safe-area-top', '47px')
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FlushHeaderHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        expect(getComputedStyle(element.querySelector('nb-layout-header') as HTMLElement).getPropertyValue('--header-safe-area-overlap').trim()).toBe('0px')
        const nav = (element.querySelector('nb-layout-header > nav') as HTMLElement).getBoundingClientRect()
        expect(nav.top).toBeGreaterThanOrEqual(47)
        fixture.destroy()
    })
})
