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

// A phone's page in a look, long enough to scroll, over its tab bar with an accessory, e.g. a walk in progress.
@Component({
    template: `
    <div [class]="'nb-theme-' + look()">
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
    styleUrl: './tab-bar-accessories.spec.scss',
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
class PhoneComponent {
    readonly look = signal('ios')
    readonly walking = signal(true)
    readonly places = Array.from({ length: 30 }, (_, index) => `Place ${index + 1}`)
    readonly tabs: NbRouteTab[] = [
        { title: 'Walk', route: '/walk' },
        { title: 'Album', route: '/album' },
        { title: 'Letters', route: '/letters' },
        { title: 'You', route: '/you' }
    ]
}

// A phone held upright, its home bar 34pt.
const HOME_BAR = 34

describe('A tab bar\'s accessory in the phone looks', () => {
    let fixture: ReturnType<typeof TestBed.createComponent<PhoneComponent>>
    let element: HTMLElement

    const box = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()
    const style = (selector: string) => getComputedStyle(element.querySelector(selector) as Element)
    const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const setWalking = async (walking: boolean) => {
        fixture.componentInstance.walking.set(walking)
        fixture.detectChanges()
        await fixture.whenStable()
        await settle()
    }

    async function render(look: string) {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr(), provideRouter([])] })
        fixture = TestBed.createComponent(PhoneComponent)
        fixture.componentInstance.look.set(look)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        await settle()
        element = fixture.nativeElement as HTMLElement
    }

    /** Where the page's last row ends, and what's at the top of the footer, scrolled to the page's very end. */
    async function atTheEnd() {
        window.scrollTo(0, document.documentElement.scrollHeight)
        await settle()
        return { last: box('nb-list-item:last-child').bottom, footer: box('nb-layout-footer').top }
    }

    async function toastBottom() {
        TestBed.inject(NbToastrService).show('Saved', '', { position: 'bottom-center', duration: 0 })
        fixture.detectChanges()
        await fixture.whenStable()
        await settle()
        document.getAnimations().forEach((animation) => animation.finish())
        return () => (document.querySelector('nb-toast') as HTMLElement).getBoundingClientRect().bottom
    }

    beforeEach(async () => {
        await page.viewport(390, 700)
        document.documentElement.style.setProperty('--nb-safe-area-bottom', `${HOME_BAR}px`)
    })

    afterEach(async () => {
        fixture.destroy()
        element.remove()
        window.scrollTo(0, 0)
        document.documentElement.style.removeProperty('--nb-safe-area-bottom')
        await page.viewport(1280, 800)
    })

    it('should be a glass capsule as wide as iOS\'s floating tab bar, 8pt above it', async () => {
        await render('ios')
        const accessory = box('.walk')
        const tabBar = box('nb-route-tabset')
        expect(accessory.left).toBeCloseTo(tabBar.left, 0)
        expect(accessory.right).toBeCloseTo(tabBar.right, 0)
        expect(tabBar.top - accessory.bottom).toBeCloseTo(8, 0)
        expect(accessory.height).toBe(48)
        expect(parseFloat(style('.walk').borderTopLeftRadius)).toBeGreaterThanOrEqual(24)
        // The tab bar's glass.
        expect(style('.walk').backdropFilter).toBe(style('nb-route-tabset').backdropFilter)
        expect(style('.walk').backgroundColor).toBe(style('nb-route-tabset').backgroundColor)
        expect(style('.walk').borderBottomWidth).toBe('0px')
    })

    it('should be a 64dp strip on Android\'s navigation bar\'s surface, right above it', async () => {
        await render('android')
        const accessory = box('.walk')
        const tabBar = box('nb-route-tabset')
        expect(accessory.height).toBe(64)
        expect(accessory.left).toBe(0)
        expect(accessory.width).toBe(390)
        expect(accessory.bottom).toBeCloseTo(tabBar.top, 0)
        expect(style('.walk').backgroundColor).toBe(style('nb-route-tabset').backgroundColor)
        expect(style('.walk').borderBottomWidth).toBe('0px')
    })

    for (const look of ['ios', 'android', 'default']) {
        it(`should let the page scroll clear of it and the tab bar in the ${look} look, as it comes and goes`, async () => {
            await render(look)
            let end = await atTheEnd()
            expect(end.last).toBeLessThanOrEqual(box('.walk').top + 0.5)
            // Only the column's bottom padding between them.
            expect(end.footer - end.last).toBeLessThanOrEqual(32)
            const withAccessory = (element.querySelector('nb-layout-footer') as HTMLElement).offsetHeight
            expect((element.querySelector('nb-layout') as HTMLElement).style.getPropertyValue('--nb-layout-footer-height'))
                .toBe(`${withAccessory}px`)

            await setWalking(false)
            end = await atTheEnd()
            expect(end.last).toBeLessThanOrEqual(box('nb-route-tabset').top + 0.5)
            expect(end.footer - end.last).toBeLessThanOrEqual(32)
            expect((element.querySelector('nb-layout') as HTMLElement).style.getPropertyValue('--nb-layout-footer-height'))
                .toBe(`${(element.querySelector('nb-layout-footer') as HTMLElement).offsetHeight}px`)

            await setWalking(true)
            end = await atTheEnd()
            expect(end.last).toBeLessThanOrEqual(box('.walk').top + 0.5)
        })

        it(`should keep toasts at the bottom above it in the ${look} look, and above the tab bar without it`, async () => {
            await render(look)
            const bottom = await toastBottom()
            expect(bottom()).toBeLessThanOrEqual(box('.walk').top)

            await setWalking(false)
            expect(bottom()).toBeLessThanOrEqual(box('nb-route-tabset').top)
            // Not far above it: the toast's own margin.
            expect(bottom()).toBeGreaterThan(box('nb-route-tabset').top - 30)
        })
    }
})
