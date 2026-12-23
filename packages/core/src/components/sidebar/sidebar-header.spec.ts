import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbSidebarComponent, NbSidebarHeaderComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-sidebar><nb-sidebar-header class="block"><span>Search</span><span>Menu</span></nb-sidebar-header></nb-sidebar>
      <nb-sidebar class="app-row-header"><nb-sidebar-header class="row"><span>Search</span><span>Menu</span></nb-sidebar-header></nb-sidebar>
    </div>
  `,
    styleUrl: './sidebar-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSidebarComponent, NbSidebarHeaderComponent]
})
class HeaderHostComponent {}

describe('A sidebar\'s header', () => {
    it('should be a block that an app\'s plain CSS can make a row', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(HeaderHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const display = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).display

        expect(display('nb-sidebar-header.block')).toBe('block')
        expect(display('nb-sidebar-header.row')).toBe('flex')
        fixture.destroy()
    })
})
