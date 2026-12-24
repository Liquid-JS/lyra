import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { NbLayoutColumnComponent, NbLayoutComponent, NbLayoutFooterComponent, NbLayoutHeaderComponent, provideNbTheme } from '@liquid-js/lyr-core'

// A window with a header and a footer under each KDE theme.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <nb-layout>
          <nb-layout-header>Files</nb-layout-header>
          <nb-layout-column>Content</nb-layout-column>
          <nb-layout-footer>© 2026 Acme</nb-layout-footer>
        </nb-layout>
      </div>
    }
  `,
    styleUrl: './kde-footer.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent]
})
class WindowsComponent {
    readonly themes = ['kde', 'kde-dark']
}

describe('The KDE look\'s footer', () => {
    it('should have one line, as the header has, its divider none', () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme({ name: 'kde' })] }).createComponent(WindowsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        for (const theme of fixture.componentInstance.themes) {
            const frame = (fixture.nativeElement as HTMLElement).querySelector(`[data-theme="${theme}"]`)
            const headerBar = frame?.querySelector('nb-layout-header > nav')
            const footer = frame?.querySelector('nb-layout-footer')
            const footerBar = footer?.querySelector(':scope > nav')
            assert(headerBar && footer && footerBar, theme)
            const line = getComputedStyle(headerBar).boxShadow.replace(' 1px', ' -1px')
            expect(line, theme).toMatch(/^rgb\(.+\) 0px -1px 0px 0px$/)
            expect(getComputedStyle(footer).boxShadow, theme).toBe(line)
            expect(getComputedStyle(footerBar).borderTopWidth, theme).toBe('0px')
        }
        fixture.destroy()
    })
})
