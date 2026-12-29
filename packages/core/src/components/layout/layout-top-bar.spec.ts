import { Component, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderComponent,
    NbPageHeaderOutletComponent,
    NbPageHeaderTitleDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout>
        @if (header()) {
          <nb-layout-header fixed><nb-page-header-outlet /></nb-layout-header>
        }
        <nb-layout-column>
          @if (pageHeader()) {
            <nb-page-header><h1 *nbPageHeaderTitle>Projects</h1></nb-page-header>
          }
          <p class="page">Page</p>
        </nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './layout-top-bar.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbLayoutHeaderComponent,
        NbPageHeaderComponent,
        NbPageHeaderOutletComponent,
        NbPageHeaderTitleDirective
    ]
})
class TopBarHostComponent {
    readonly header = signal(true)
    readonly pageHeader = signal(false)
}

// A phone's notch, as `viewport-fit=cover` gives it.
const TOP = 47
// The default theme's header-height.
const BAR = 72

describe('A layout\'s top on a page without a top bar', () => {
    afterEach(() => document.documentElement.style.removeProperty('--nb-safe-area-top'))

    const create = async (header: boolean) => {
        TestBed.configureTestingModule({ imports: [TopBarHostComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TopBarHostComponent)
        fixture.componentInstance.header.set(header)
        document.body.appendChild(fixture.nativeElement)
        const render = async () => {
            fixture.detectChanges()
            await fixture.whenStable()
        }
        await render()
        const element = fixture.nativeElement as HTMLElement
        const box = (selector: string) => {
            const found = element.querySelector(selector)
            if (!found) {
                throw new Error(`no ${selector}`)
            }
            return found.getBoundingClientRect()
        }
        return { fixture, render, box }
    }

    it('should start the page below the notch when the layout has no header', async () => {
        document.documentElement.style.setProperty('--nb-safe-area-top', `${TOP}px`)
        const { fixture, box } = await create(false)
        expect(box('nb-layout-column').top).toBe(TOP)

        document.documentElement.style.removeProperty('--nb-safe-area-top')
        expect(box('nb-layout-column').top).toBe(0)
        fixture.destroy()
    })

    it('should draw no bar for a page header outlet without a page header, only the notch\'s space', async () => {
        document.documentElement.style.setProperty('--nb-safe-area-top', `${TOP}px`)
        const { fixture, render, box } = await create(true)
        expect(box('nb-layout-header').top).toBe(0)
        expect(box('nb-layout-header').height).toBe(TOP)
        expect(box('nb-layout-column').top).toBe(TOP)

        // A page with a page header has the bar, below the notch.
        fixture.componentInstance.pageHeader.set(true)
        await render()
        expect(box('nb-layout-header > nav').height).toBe(BAR)
        expect(box('nb-layout-header > nav').top).toBeLessThanOrEqual(TOP)
        expect(box('h1').top).toBeGreaterThanOrEqual(TOP)
        expect(box('nb-layout-column').top).toBe(box('nb-layout-header').bottom)

        // Without a notch, nothing.
        fixture.componentInstance.pageHeader.set(false)
        await render()
        document.documentElement.style.removeProperty('--nb-safe-area-top')
        expect(box('nb-layout-header').height).toBe(0)
        expect(box('nb-layout-column').top).toBe(0)
        fixture.destroy()
    })
})
