import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import { NbLayoutModule, NbThemeModule } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout class="home">
        <nb-layout-column><div class="hero">Hero</div><div class="section">Section</div></nb-layout-column>
      </nb-layout>
      <nb-layout class="other">
        <nb-layout-column><div class="plain">Page</div></nb-layout-column>
      </nb-layout>
    </div>
  `,
    styles: `
    nb-layout.home { --nb-layout-column-padding: 0; }
    .section { padding: var(--nb-layout-padding); }
  `,
    styleUrl: './layout-safe-area.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutModule]
})
class PagesComponent {}

describe('A layout column\'s padding', () => {
    afterEach(async () => {
        await page.viewport(1280, 800)
    })

    it('should be --nb-layout-padding at the window\'s width, which a page with --nb-layout-column-padding pads itself by', async () => {
        await page.viewport(1280, 800)
        const fixture = TestBed.configureTestingModule({ imports: [NbThemeModule.forRoot()] }).createComponent(PagesComponent)
        document.body.appendChild(fixture.nativeElement)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const left = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect().left
        const column = (layout: string) => element.querySelector(`nb-layout.${layout} nb-layout-column`) as HTMLElement

        // The theme's 2.25rem from 992 px, on the other page's column and the home page's section alike.
        expect(getComputedStyle(column('other')).paddingLeft).toBe('36px')
        expect(getComputedStyle(column('home')).paddingLeft).toBe('0px')
        expect(left('.hero')).toBeCloseTo(left('nb-layout.home nb-layout-column'), 0)
        expect(getComputedStyle(element.querySelector('.section') as HTMLElement).paddingLeft).toBe('36px')

        // Below 768 px, `layout-small-padding`'s 1rem.
        await page.viewport(390, 844)
        await new Promise((resolve) => requestAnimationFrame(resolve))
        expect(getComputedStyle(column('other')).paddingLeft).toBe('16px')
        expect(getComputedStyle(element.querySelector('.section') as HTMLElement).paddingLeft).toBe('16px')
        fixture.destroy()
    })
})
