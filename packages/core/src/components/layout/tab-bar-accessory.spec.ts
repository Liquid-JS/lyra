import { Component, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { page } from 'vitest/browser'

import {
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutFooterComponent,
    NbListComponent,
    NbListItemComponent,
    NbRouteTab,
    NbRouteTabsetComponent,
    NbTabBarAccessoryDirective,
    NbToastrService,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'

// A phone's page, long enough to scroll, over a fixed footer with its tab bar and, while a walk is on, an accessory.
@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout>
        <nb-layout-column>
          <nb-list>
            @for (place of places; track place) { <nb-list-item>{{ place }}</nb-list-item> }
          </nb-list>
        </nb-layout-column>
        <nb-layout-footer fixed>
          @if (walking()) {
            <a nbTabBarAccessory href="#walk" class="walk">Turn 4 · in 120 m</a>
          }
          <nb-route-tabset [tabs]="tabs" outlet="false" appearance="bar" />
        </nb-layout-footer>
      </nb-layout>
    </div>
  `,
    styleUrl: './tab-bar-accessory.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbLayoutFooterComponent,
        NbListComponent,
        NbListItemComponent,
        NbRouteTabsetComponent,
        NbTabBarAccessoryDirective
    ]
})
class PhoneHostComponent {
    readonly walking = signal(true)
    readonly places = Array.from({ length: 30 }, (_, index) => `Place ${index + 1}`)
    readonly tabs: NbRouteTab[] = [
        { title: 'Walk', route: '/walk' },
        { title: 'Album', route: '/album' },
        { title: 'Letters', route: '/letters' }
    ]
}

// A phone held upright, its home bar 34px.
const HOME_BAR = 34

describe('NbTabBarAccessoryDirective', () => {
    let fixture: ReturnType<typeof TestBed.createComponent<PhoneHostComponent>>
    let element: HTMLElement

    const box = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()
    const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const footerHeight = () => (element.querySelector('nb-layout') as HTMLElement).style.getPropertyValue('--nb-layout-footer-height')
    const toEnd = async () => {
        window.scrollTo(0, document.documentElement.scrollHeight)
        await settle()
    }
    const setWalking = async (walking: boolean) => {
        fixture.componentInstance.walking.set(walking)
        fixture.detectChanges()
        await fixture.whenStable()
        await settle()
    }

    beforeEach(async () => {
        await page.viewport(390, 700)
        document.documentElement.style.setProperty('--nb-safe-area-bottom', `${HOME_BAR}px`)
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr(), provideRouter([])] })
        fixture = TestBed.createComponent(PhoneHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        await settle()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(async () => {
        fixture.destroy()
        element.remove()
        window.scrollTo(0, 0)
        document.documentElement.style.removeProperty('--nb-safe-area-bottom')
        await page.viewport(1280, 800)
    })

    it('should stack above the tab bar, as wide as it, a divider between them', () => {
        const accessory = box('.walk')
        const tabBar = box('nb-route-tabset')
        expect(accessory.bottom).toBeCloseTo(tabBar.top, 0)
        expect(accessory.left).toBeCloseTo(tabBar.left, 0)
        expect(accessory.width).toBeCloseTo(tabBar.width, 0)
        // tab-bar-accessory-min-height, 3rem.
        expect(accessory.height).toBeGreaterThanOrEqual(48)
        const style = getComputedStyle(element.querySelector('.walk') as Element)
        expect(style.display).toBe('flex')
        expect(style.alignItems).toBe('center')
        expect(style.textDecorationLine).toBe('none')
        expect(style.borderBottomWidth).toBe('1px')
        // The tab bar keeps the home bar's space under it, as without an accessory.
        expect(tabBar.bottom).toBeCloseTo(innerHeight - HOME_BAR, 0)
    })

    it('should count in --nb-layout-footer-height, as it comes and goes', async () => {
        const footer = () => (element.querySelector('nb-layout-footer') as HTMLElement).offsetHeight
        const withAccessory = footer()
        expect(footerHeight()).toBe(`${withAccessory}px`)

        await setWalking(false)
        expect(footer()).toBeLessThanOrEqual(withAccessory - 48)
        expect(footerHeight()).toBe(`${footer()}px`)

        await setWalking(true)
        expect(footerHeight()).toBe(`${withAccessory}px`)
    })

    it('should let the page scroll clear of it and the tab bar, with it and without it', async () => {
        const last = () => box('nb-list-item:last-child')

        await toEnd()
        expect(last().bottom).toBeLessThanOrEqual(box('.walk').top + 0.5)
        // Right above it, not short of it.
        expect(last().bottom).toBeGreaterThan(box('.walk').top - 60)

        await setWalking(false)
        await toEnd()
        expect(last().bottom).toBeLessThanOrEqual(box('nb-route-tabset').top + 0.5)
        expect(last().bottom).toBeGreaterThan(box('nb-route-tabset').top - 60)

        // Shown again while the page is at its end, the page grows by it and scrolls on clear of it.
        await setWalking(true)
        await toEnd()
        expect(last().bottom).toBeLessThanOrEqual(box('.walk').top + 0.5)
    })

    it('should keep toasts at the bottom above it, and above the tab bar once it goes', async () => {
        TestBed.inject(NbToastrService).show('Saved', '', { position: 'bottom-center', duration: 0 })
        fixture.detectChanges()
        await fixture.whenStable()
        await settle()
        document.getAnimations().forEach((animation) => animation.finish())
        const toast = () => (document.querySelector('nb-toast') as HTMLElement).getBoundingClientRect()

        expect(toast().bottom).toBeLessThanOrEqual(box('.walk').top)
        // Its own margin above it, 0.5rem on a phone.
        expect(toast().bottom).toBeCloseTo(box('nb-layout-footer').top - 8, 0)

        await setWalking(false)
        expect(toast().bottom).toBeCloseTo(box('nb-layout-footer').top - 8, 0)
        expect(toast().bottom).toBeLessThanOrEqual(box('nb-route-tabset').top)
    })
})
