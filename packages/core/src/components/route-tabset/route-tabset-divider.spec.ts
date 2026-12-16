import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbRouteTab, NbRouteTabsetComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
        <div class="nb-theme-default">
            <nb-route-tabset class="divided" [tabs]="tabs" outlet="false" overflow="wrap" />
            <nb-route-tabset class="plain" [tabs]="tabs" outlet="false" overflow="wrap" style="--route-tabset-divider-width: 0px" />
        </div>
    `,
    styleUrl: './route-tabset-divider.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRouteTabsetComponent]
})
class RouteDividerHostComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive' }
    ]
}

describe('A route tabset\'s divider', () => {
    it('should run under wrapping tabs, which sit on the list when there is none', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(RouteDividerHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        // How far each tab runs past the list's inside, over its divider.
        const overlap = (tabset: string) => {
            const host = fixture.nativeElement.querySelector(`nb-route-tabset.${tabset}`) as HTMLElement
            const list = host.querySelector('.route-tabset') as HTMLElement
            const tab = host.querySelector('.route-tab') as HTMLElement
            return tab.getBoundingClientRect().height - list.clientHeight
        }

        expect(overlap('divided')).toBe(1)
        expect(overlap('plain')).toBe(0)
        fixture.nativeElement.remove()
    })
})
