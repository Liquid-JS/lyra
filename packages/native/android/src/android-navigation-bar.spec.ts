import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbRouteTab, NbRouteTabsetComponent, provideNbTheme } from '@liquid-js/lyr-core'
import { nbIconHomeOutline, nbIconPersonOutline, nbIconSearchOutline, provideNbIconSet } from '@liquid-js/lyr-icons'

// The navigation bar, left to right and right to left, and one whose badges an app restyles through their variables,
// set on the bar.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div class="nb-theme-android" style="width: 402px" [attr.dir]="dir">
        <nb-route-tabset appearance="bar" fullWidth [tabs]="tabs" outlet="false" />
      </div>
    }
    <div class="nb-theme-android" style="width: 402px" dir="ltr">
      <nb-route-tabset class="own" appearance="bar" fullWidth [tabs]="tabs" outlet="false"
        style="--badge-border-radius: 0px; --route-tabset-bar-badge-vertical-offset: 0px" />
    </div>
  `,
    styleUrl: './android-navigation-bar.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRouteTabsetComponent]
})
class NavigationBarComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Home', route: '/home', icon: 'home-outline' },
        { title: 'Search', route: '/search', icon: 'search-outline', badgeText: '3', badgeStatus: 'danger' },
        { title: 'Profile', route: '/profile', icon: 'person-outline', badgeDot: true, badgeStatus: 'danger' }
    ]
}

describe('The Android look\'s navigation bar', () => {
    let element: HTMLElement
    let documentDir: string

    beforeEach(async () => {
        // The page left to right, as a layout makes it, with the bar right to left in it.
        documentDir = document.documentElement.dir
        document.documentElement.dir = 'ltr'
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideRouter([]),
                provideNbIconSet({ 'home-outline': nbIconHomeOutline, 'search-outline': nbIconSearchOutline, 'person-outline': nbIconPersonOutline })
            ]
        })
        const fixture = TestBed.createComponent(NavigationBarComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => {
        element.remove()
        if (documentDir) {
            document.documentElement.dir = documentDir
        } else {
            document.documentElement.removeAttribute('dir')
        }
    })

    // A tab's badge, and where it is from its icon's end (toward the end) and top (down).
    const badge = (bar: string, tab: number) => {
        const route = element.querySelectorAll(`${bar} .route-tab`)[tab] as HTMLElement
        const icon = (route.querySelector('.tab-icon nb-icon') as HTMLElement).getBoundingClientRect()
        const host = route.querySelector('.tab-icon nb-badge') as HTMLElement
        const box = host.getBoundingClientRect()
        const rtl = route.closest('[dir]')?.getAttribute('dir') === 'rtl'
        return {
            start: rtl ? icon.left - box.right : box.left - icon.right,
            top: box.top - icon.top,
            width: box.width,
            height: box.height,
            radius: getComputedStyle(host).borderTopLeftRadius
        }
    }

    it('should be 64dp high, as Material 3 Expressive\'s', () => {
        const bar = element.querySelector('nb-route-tabset') as HTMLElement
        expect(bar.getBoundingClientRect().height).toBeCloseTo(64, 0)
    })

    it('should draw a count as Material 3\'s large badge: 16dp, round, its start 12dp before the icon\'s end', () => {
        for (const dir of ['ltr', 'rtl']) {
            const count = badge(`[dir=${dir}]`, 1)
            expect(count.height, dir).toBeCloseTo(16, 0)
            expect(count.width, dir).toBeCloseTo(16, 0)
            expect(count.radius, dir).toBe('8px')
            expect(count.start, dir).toBeCloseTo(-12, 0)
            expect(count.top, dir).toBeCloseTo(-2, 0)
        }
    })

    it('should draw a dot as Material 3\'s small badge: 6dp, in the icon\'s top end corner', () => {
        for (const dir of ['ltr', 'rtl']) {
            const dot = badge(`[dir=${dir}]`, 2)
            expect(dot.width, dir).toBeCloseTo(6, 0)
            expect(dot.height, dir).toBeCloseTo(6, 0)
            expect(dot.start, dir).toBeCloseTo(-6, 0)
            expect(dot.top, dir).toBeCloseTo(0, 0)
        }
    })

    it('should let the badge variables set on the bar restyle its badges', () => {
        const count = badge('nb-route-tabset.own', 1)
        expect(count.radius).toBe('0px')
        expect(count.top).toBeCloseTo(-4, 0)
    })
})
