import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbRouteTab, NbRouteTabsetComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
        <div class="nb-theme-default" style="--route-tabset-background-color: rgb(1, 2, 3)">
            <nb-route-tabset class="tabs" [tabs]="tabs" outlet="false" />
            <nb-route-tabset class="bar" [tabs]="tabs" outlet="false" appearance="bar" />
            <nb-route-tabset class="own" [tabs]="tabs" outlet="false" appearance="bar" style="--route-tabset-bar-background-color: rgb(4, 5, 6)" />
        </div>
    `,
    styleUrl: './route-tabset-divider.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRouteTabsetComponent]
})
class RouteBarBackgroundHostComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive' }
    ]
}

describe('A route tabset bar\'s background', () => {
    it('should follow the tabset\'s background colour, unless the theme gives the bar its own', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(RouteBarBackgroundHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const background = (tabset: string) =>
            getComputedStyle(fixture.nativeElement.querySelector(`nb-route-tabset.${tabset}`) as HTMLElement).backgroundColor

        expect(background('tabs')).toBe('rgb(1, 2, 3)')
        expect(background('bar')).toBe('rgb(1, 2, 3)')
        expect(background('own')).toBe('rgb(4, 5, 6)')
        fixture.nativeElement.remove()
    })
})
