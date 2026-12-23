import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbRouteTab, NbRouteTabsetComponent, NbTabComponent, NbTabsetComponent, NbThemeService, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class; the tabs sit on the brand's colour, as in a coloured header.
    template: `
        <div class="nb-theme-default" style="background: var(--color-primary-500)">
            <nb-tabset class="basic">
                <nb-tab tabTitle="Users" selected>Users.</nb-tab>
                <nb-tab tabTitle="Orders">Orders.</nb-tab>
            </nb-tabset>
            <nb-tabset class="control" status="control">
                <nb-tab tabTitle="Users" selected>Users.</nb-tab>
                <nb-tab tabTitle="Orders">Orders.</nb-tab>
            </nb-tabset>
            <nb-tabset class="sliding" status="control" slidingUnderline>
                <nb-tab tabTitle="Users" selected>Users.</nb-tab>
                <nb-tab tabTitle="Orders">Orders.</nb-tab>
            </nb-tabset>
            <nb-route-tabset class="control" [tabs]="tabs" outlet="false" status="control" />
            <nb-route-tabset class="folded" [tabs]="tabs" outlet="false" status="control" collapse="menu" below="md" />
        </div>
    `,
    styleUrl: './tabset-underline.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTabsetComponent, NbTabComponent, NbRouteTabsetComponent]
})
class ControlTabsHostComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive' }
    ]
}

describe('Tabs on a coloured surface', () => {
    it('should be drawn light with status="control", their content and buttons too', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(ControlTabsHostComponent)
        // A phone's width, so the last tabs fold into their menu button.
        TestBed.inject(NbThemeService).changeWindowWidth(400)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
        const style = (selector: string, pseudo?: string) => getComputedStyle(element(selector), pseudo)
        const white = 'rgb(255, 255, 255)'

        // The basic tabs keep their colours: a grey title, a primary underline on the selected one.
        expect(style('nb-tabset.basic .tab:not(.active) .tab-link').color).not.toBe(white)

        expect(style('nb-tabset.control .tab:not(.active) .tab-link').color).toBe(white)
        expect(style('nb-tabset.control .tab.active .tab-link').color).toBe(white)
        expect(style('nb-tabset.control .tab.active .tab-link', '::before').backgroundColor).toBe(white)
        expect(style('nb-tabset.control .scroll-row').backgroundImage).toContain('rgba(255, 255, 255, 0.24)')
        expect(style('nb-tabset.control nb-tab.content-active').color).toBe(white)

        // A sliding underline is the selected tab's, in the same colours, on its way and where it ends.
        element('nb-tabset.sliding .tab:not(.active)').click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(style('nb-tabset.sliding .tab.active .tab-link', '::before').backgroundColor).toBe(white)

        expect(style('nb-route-tabset.control .route-tab .tab-link').color).toBe(white)
        expect(style('nb-route-tabset.control .scroll-row').backgroundImage).toContain('rgba(255, 255, 255, 0.24)')
        expect(element('nb-route-tabset.folded .menu-button').classList).toContain('status-control')
        fixture.nativeElement.remove()
    })
})
