import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { nbIconArchiveOutline, provideNbIconSet } from '@liquid-js/lyr-icons'
import { NbRouteTab, NbRouteTabsetComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class; the last bar moves its badges by the offsets, as an app would.
    template: `
        <div class="nb-theme-default">
            @for (dir of ['ltr', 'rtl']; track dir) {
                <div [attr.dir]="dir">
                    <nb-route-tabset class="text" appearance="bar" [tabs]="tabs" outlet="false" />
                    <nb-route-tabset class="dot" appearance="bar" [tabs]="dots" outlet="false" />
                    <nb-route-tabset class="plain-dot" [tabs]="dots" outlet="false" />
                    <nb-route-tabset class="plain-text" [tabs]="tabs" outlet="false" />
                </div>
            }
            <div dir="ltr">
                <nb-route-tabset class="moved" appearance="bar" [tabs]="tabs" outlet="false"
                    style="--route-tabset-bar-badge-horizontal-offset: 0px; --route-tabset-bar-badge-vertical-offset: 2px" />
                <nb-route-tabset class="moved-dot" appearance="bar" [tabs]="dots" outlet="false"
                    style="--route-tabset-bar-badge-dot-mode-horizontal-offset: -3px" />
            </div>
        </div>
    `,
    styleUrl: './route-tabset-bar-badge.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRouteTabsetComponent]
})
class BarBadgeHostComponent {
    readonly tabs: NbRouteTab[] = [{ title: 'Orders', route: '/orders', icon: 'archive-outline', badgeText: '2' }]
    readonly dots: NbRouteTab[] = [{ title: 'Orders', route: '/orders', icon: 'archive-outline', badgeDot: true }]
}

describe('A bar\'s badge', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideRouter([]), provideNbIconSet({ 'archive-outline': nbIconArchiveOutline })]
        })
        const fixture = TestBed.createComponent(BarBadgeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    // The badge's middle and top, from the icon box's top end corner, toward the end and down.
    const place = (selector: string) => {
        const tabset = element.querySelector(selector) as HTMLElement
        const icon = (tabset.querySelector('.tab-icon') as HTMLElement).getBoundingClientRect()
        const badge = (tabset.querySelector('.tab-icon nb-badge') as HTMLElement).getBoundingClientRect()
        const rtl = tabset.closest('[dir]')?.getAttribute('dir') === 'rtl'
        const middle = badge.left + badge.width / 2
        return { x: rtl ? icon.left - middle : middle - icon.right, y: badge.top - icon.top, height: badge.height, width: badge.width }
    }

    it('should put its middle on the icon\'s top end corner by default, in either direction', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const kind of ['text', 'dot']) {
                const { x, y, height } = place(`[dir=${dir}] nb-route-tabset.${kind}`)
                expect(x, `${dir} ${kind}`).toBeCloseTo(0, 0)
                expect(y, `${dir} ${kind}`).toBeCloseTo(-height / 2, 0)
            }
        }
    })

    it('should put a dot on a tab\'s icon outside a bar too, as view switchers do, and a count after the title', () => {
        for (const dir of ['ltr', 'rtl']) {
            const { x, y, height } = place(`[dir=${dir}] nb-route-tabset.plain-dot`)
            expect(x, dir).toBeCloseTo(0, 0)
            expect(y, dir).toBeCloseTo(-height / 2, 0)
            const text = element.querySelector(`[dir=${dir}] nb-route-tabset.plain-text`) as HTMLElement
            expect(text.querySelector('.tab-icon nb-badge'), dir).toBeNull()
            expect(text.querySelector('.tab-text + nb-badge.tab-count'), dir).not.toBeNull()
        }
    })

    it('should move by the offsets set on an element around it', () => {
        const moved = place('nb-route-tabset.moved')
        // Its end at the icon's end, 2px down from the icon's top.
        expect(moved.x).toBeCloseTo(-moved.width / 2, 0)
        expect(moved.y).toBeCloseTo(2, 0)
        // A dot takes its own offsets, which follow the badge's unless set.
        const dot = place('nb-route-tabset.moved-dot')
        expect(dot.x).toBeCloseTo(-dot.width / 2 - 3, 0)
        expect(dot.y).toBeCloseTo(-dot.height / 2, 0)
    })
})
