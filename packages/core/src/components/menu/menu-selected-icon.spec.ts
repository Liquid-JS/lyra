import { Component } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import {
    NbIconLibraries,
    NbIconStyle,
    NbMenuComponent,
    NbMenuItem,
    NbRouteTab,
    NbRouteTabsetComponent,
    provideNbComponentDefaults,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({ template: '', standalone: true })
class PageComponent {}

@Component({
    template: `
    <nb-menu [items]="items" />
    <nb-route-tabset [tabs]="tabs" outlet="false" appearance="bar" />
  `,
    imports: [NbMenuComponent, NbRouteTabsetComponent]
})
class SelectedIconsComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Home', link: '/home', icon: 'home-outline' },
        { title: 'Inbox', link: '/inbox', icon: 'inbox-outline', selectedIcon: 'inbox-open' }
    ]
    readonly tabs: NbRouteTab[] = [
        { title: 'Home', route: '/home', icon: 'home-outline' },
        { title: 'Inbox', route: '/inbox', icon: 'inbox-outline', selectedIcon: 'inbox-open' }
    ]
}

describe('A selected item\'s icon', () => {
    let fixture: ComponentFixture<SelectedIconsComponent>

    async function render(url: string, defaults: { iconStyle?: NbIconStyle, selectedIconStyle?: NbIconStyle } = {}) {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbMenu(),
                provideNbComponentDefaults(defaults),
                provideRouter([{ path: '**', component: PageComponent }])
            ]
        })
        TestBed.inject(NbIconLibraries).registerSvgPack('test', {
            'home': '<svg><path d="home"/></svg>',
            'home-outline': '<svg><path d="home-outline"/></svg>',
            'inbox': '<svg><path d="inbox"/></svg>',
            'inbox-outline': '<svg><path d="inbox-outline"/></svg>',
            'inbox-open': '<svg><path d="inbox-open"/></svg>',
            'inbox-open-outline': '<svg><path d="inbox-open-outline"/></svg>'
        })
        TestBed.inject(NbIconLibraries).setDefaultPack('test')
        fixture = TestBed.createComponent(SelectedIconsComponent)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl(url)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const paths = (selector: string) => [...element.querySelectorAll(`${selector} path`)].map((path) => path.getAttribute('d'))
        return { menu: paths('nb-menu nb-icon.menu-icon'), tabs: paths('nb-route-tabset .tab-icon nb-icon') }
    }

    afterEach(() => fixture.destroy())

    it('should be the item\'s icon as named without a selected style', async () => {
        expect(await render('/home')).toEqual({ menu: ['home-outline', 'inbox-outline'], tabs: ['home-outline', 'inbox-outline'] })
    })

    it('should be drawn in the selected icon style, the others as named', async () => {
        const icons = await render('/home', { selectedIconStyle: 'filled' })
        expect(icons).toEqual({ menu: ['home', 'inbox-outline'], tabs: ['home', 'inbox-outline'] })
    })

    it('should be its own selectedIcon, as named, over the app\'s icon style', async () => {
        const icons = await render('/inbox', { iconStyle: 'outline', selectedIconStyle: 'filled' })
        expect(icons).toEqual({ menu: ['home-outline', 'inbox-open'], tabs: ['home-outline', 'inbox-open'] })
    })
})

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" collapse="menu" below="md" />',
    imports: [NbRouteTabsetComponent]
})
class FoldedTabsComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Home', route: '/home', icon: 'home-outline' },
        { title: 'Inbox', route: '/inbox', icon: 'inbox-outline', selectedIcon: 'inbox-open' }
    ]
}

describe('A selected tab folded into a menu', () => {
    it('should give the menu item its selectedIcon', () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        TestBed.inject(NbIconLibraries).setDefaultPack('essentials')
        const fixture = TestBed.createComponent(FoldedTabsComponent)
        fixture.detectChanges()
        const tabset = fixture.debugElement.children[0].componentInstance as { menuItems: () => NbMenuItem[] }
        expect(tabset.menuItems().map(({ icon, selectedIcon }) => [icon, selectedIcon])).toEqual([
            ['home-outline', undefined],
            ['inbox-outline', 'inbox-open']
        ])
    })
})
