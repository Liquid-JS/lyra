import { Component, NO_ERRORS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbSidebarComponent, NbSidebarHeaderComponent, provideNbTheme } from '@liquid-js/lyr-core'

// The KDE look's parts an app restyles, with the look's values and with the app's own set on the part: the sidebar's
// header and a pushed page's title in the toolbar band.
@Component({
    template: `
    <div class="nb-theme-kde">
      @for (own of [false, true]; track own) {
        <nb-sidebar [class.own]="own" [class.look]="!own">
          <nb-sidebar-header><div style="height: 46px">Logo</div></nb-sidebar-header>
        </nb-sidebar>
        <nb-page-header-outlet [class.own]="own" [class.look]="!own">
          <div class="page-header-start"><button>Back</button></div>
          <div class="page-header-title"><h1>Proposition</h1></div>
          <div class="page-header-end"></div>
        </nb-page-header-outlet>
      }
    </div>
  `,
    styleUrl: './kde-restyle.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSidebarComponent, NbSidebarHeaderComponent],
    // Only the page header outlet's element name matters to the CSS.
    schemas: [NO_ERRORS_SCHEMA]
})
class RestyleHostComponent {}

describe('Restyling the KDE look\'s parts', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme({ name: 'kde' })] })
        const fixture = TestBed.createComponent(RestyleHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const part = (selector: string) => element.querySelector(selector) as HTMLElement

    it('should pad the sidebar\'s header 4px, with a line under it, as tall as the toolbar band at least', () => {
        const header = getComputedStyle(part('nb-sidebar.look nb-sidebar-header'))
        expect(header.padding).toBe('4px')
        expect(header.borderBottomWidth).toBe('1px')
        expect(header.minHeight).toBe('46px')
    })

    it('should take the sidebar header\'s padding, line and height from variables set on the sidebar', () => {
        const header = part('nb-sidebar.own nb-sidebar-header')
        expect(getComputedStyle(header).padding).toBe('0px')
        expect(getComputedStyle(header).borderBottomWidth).toBe('0px')
        expect(header.getBoundingClientRect().height).toBe(46)
    })

    it('should title a pushed page at 18px, and at the size set on the outlet', () => {
        expect(getComputedStyle(part('nb-page-header-outlet.look h1')).fontSize).toBe('18px')
        const own = getComputedStyle(part('nb-page-header-outlet.own h1'))
        expect(own.fontSize).toBe('13.33px')
        expect(own.fontWeight).toBe('700')
    })
})
