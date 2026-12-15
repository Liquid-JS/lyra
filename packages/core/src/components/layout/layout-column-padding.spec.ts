import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import {
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout class="home">
        <nb-layout-column><div class="hero">Hero</div><div class="section">Section</div></nb-layout-column>
      </nb-layout>
      <nb-layout class="other">
        <nb-layout-column><div class="plain">Page</div></nb-layout-column>
      </nb-layout>
      <nb-layout class="site">
        <nb-layout-header>Brand</nb-layout-header>
        <nb-layout-column><div class="plain">Page</div></nb-layout-column>
        <nb-layout-footer>Links</nb-layout-footer>
      </nb-layout>
    </div>
  `,
    styles: `
    nb-layout.home { --nb-layout-column-padding: 0; }
    nb-layout.site { --header-padding: 0 var(--nb-layout-gutter); --footer-padding: 2rem var(--nb-layout-gutter); }
    .section { padding: var(--nb-layout-padding); }
  `,
    styleUrl: './layout-safe-area.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutFooterComponent, NbLayoutHeaderComponent]
})
class PagesComponent {}

describe('A layout column\'s padding', () => {
    afterEach(async () => {
        await page.viewport(1280, 800)
    })

    it('should be --nb-layout-padding at the window\'s width, which a page with --nb-layout-column-padding pads itself by', async () => {
        await page.viewport(1280, 800)
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(PagesComponent)
        document.body.appendChild(fixture.nativeElement)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const left = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect().left
        const column = (layout: string) => element.querySelector(`nb-layout.${layout} nb-layout-column`) as HTMLElement

        // The theme's 2.25rem from 992 px, on the other page's column and the home page's section alike.
        expect(getComputedStyle(column('other')).paddingLeft).toBe('36px')
        // As far from the page's end as from its top, as cards have no margin of their own.
        expect(getComputedStyle(column('other')).paddingBottom).toBe('36px')
        // Its sides alone, for a section that runs edge to edge.
        expect(getComputedStyle(column('home')).getPropertyValue('--nb-layout-gutter').trim()).toBe('2.25rem')
        expect(getComputedStyle(column('home')).paddingLeft).toBe('0px')
        expect(left('.hero')).toBeCloseTo(left('nb-layout.home nb-layout-column'), 0)
        expect(getComputedStyle(element.querySelector('.section') as HTMLElement).paddingLeft).toBe('36px')

        // Below 768 px, `layout-small-padding`'s 1rem.
        await page.viewport(390, 844)
        await new Promise((resolve) => requestAnimationFrame(resolve))
        expect(getComputedStyle(column('other')).paddingLeft).toBe('16px')
        expect(getComputedStyle(column('other')).paddingBottom).toBe('16px')
        expect(getComputedStyle(column('home')).getPropertyValue('--nb-layout-gutter').trim()).toBe('1rem')
        expect(getComputedStyle(element.querySelector('.section') as HTMLElement).paddingLeft).toBe('16px')
        fixture.destroy()
    })

    it('should line up a site\'s header and footer with the page by --nb-layout-gutter, at the window\'s width', async () => {
        await page.viewport(1280, 800)
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(PagesComponent)
        document.body.appendChild(fixture.nativeElement)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const paddingLeft = (selector: string) => getComputedStyle(element.querySelector(`nb-layout.site ${selector}`) as HTMLElement).paddingLeft

        expect(paddingLeft('nb-layout-header > nav')).toBe('36px')
        expect(paddingLeft('nb-layout-footer > nav')).toBe('36px')
        expect(paddingLeft('nb-layout-column')).toBe('36px')

        await page.viewport(390, 844)
        await new Promise((resolve) => requestAnimationFrame(resolve))
        expect(paddingLeft('nb-layout-header > nav')).toBe('16px')
        expect(paddingLeft('nb-layout-footer > nav')).toBe('16px')
        expect(paddingLeft('nb-layout-column')).toBe('16px')
        fixture.destroy()
    })
})
