import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbSidebarComponent, NbSidebarFooterComponent, NbSidebarHeaderComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-sidebar><nb-sidebar-header class="block"><span>Search</span><span>Menu</span></nb-sidebar-header></nb-sidebar>
      <nb-sidebar class="app-row-header"><nb-sidebar-header class="row"><span>Search</span><span>Menu</span></nb-sidebar-header></nb-sidebar>
      <nb-sidebar class="own-header"><nb-sidebar-header class="own"><div style="height: 46px">Logo</div></nb-sidebar-header></nb-sidebar>
      <nb-sidebar class="footers">
        <nb-sidebar-footer class="block"><span>Settings</span><span>Help</span></nb-sidebar-footer>
      </nb-sidebar>
      <nb-sidebar class="app-row-footer own-footer">
        <nb-sidebar-footer class="row"><span>Settings</span><span>Help</span></nb-sidebar-footer>
      </nb-sidebar>
    </div>
  `,
    styleUrl: './sidebar-parts.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSidebarComponent, NbSidebarHeaderComponent, NbSidebarFooterComponent]
})
class PartsHostComponent {}

describe('A sidebar\'s header', () => {
    it('should be a block that an app\'s plain CSS can make a row', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(PartsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const display = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).display

        expect(display('nb-sidebar-header.block')).toBe('block')
        expect(display('nb-sidebar-header.row')).toBe('flex')
        fixture.destroy()
    })

    it('should be padded as the sidebar, and take its padding, divider and height from variables set on the sidebar', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(PartsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const style = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement)

        expect(style('nb-sidebar-header.block').padding).toBe(style('nb-sidebar.app-row-header .scrollable').padding)
        expect(style('nb-sidebar-header.block').padding).not.toBe('0px')
        expect(style('nb-sidebar-header.own').padding).toBe('0px')
        expect(style('nb-sidebar-header.own').borderBottomWidth).toBe('0px')
        expect((element.querySelector('nb-sidebar-header.own') as HTMLElement).getBoundingClientRect().height).toBe(46)
        fixture.destroy()
    })
})

describe('A sidebar\'s footer', () => {
    it('should be a block at the sidebar\'s bottom that an app\'s plain CSS can make a row', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(PartsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const footer = (selector: string) => element.querySelector(selector) as HTMLElement

        expect(getComputedStyle(footer('nb-sidebar-footer.block')).display).toBe('block')
        expect(getComputedStyle(footer('nb-sidebar-footer.row')).display).toBe('flex')
        const sidebar = footer('nb-sidebar.footers .main-container').getBoundingClientRect()
        expect(footer('nb-sidebar-footer.block').getBoundingClientRect().bottom).toBeCloseTo(sidebar.bottom, 0)
        fixture.destroy()
    })

    it('should be padded as the sidebar, and take its padding from a variable set on the sidebar', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(PartsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const style = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement)

        expect(style('nb-sidebar-footer.block').padding).toBe(style('nb-sidebar.footers .scrollable').padding)
        expect(style('nb-sidebar-footer.block').padding).not.toBe('0px')
        expect(style('nb-sidebar-footer.row').padding).toBe('4px 8px')
        fixture.destroy()
    })
})
