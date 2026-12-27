import { Component, CUSTOM_ELEMENTS_SCHEMA, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import {
    NbIconLibraries,
    NbRouteTab,
    NbThemeService,
    NbRouteTabsetComponent,
    provideNbTheme,
    provideNbMenu
} from '@liquid-js/lyr-core'

/** The menu button the tabs fold into, once its menu has loaded: the page has to be idle for it, or the button used. */
async function loadedMenuButton(fixture: ComponentFixture<unknown>): Promise<HTMLButtonElement> {
    for (const block of await fixture.getDeferBlocks()) {
        await block.render(DeferBlockState.Complete)
    }
    fixture.detectChanges()
    return fixture.nativeElement.querySelector('.menu-button') as HTMLButtonElement
}

@Component({
    template: '<nb-route-tabset [tabs]="tabs" />',
    imports: [NbRouteTabsetComponent]
})
class RouteTabsetTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive', disabled: true }
    ]
}

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" />',
    imports: [NbRouteTabsetComponent]
})
class RouteNavigationTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive' }
    ]
}

@Component({
    template: `
    <nb-route-tabset class="header" [tabs]="tabs" outlet="false" showIcons="false" />
    <nb-route-tabset class="bar" [tabs]="tabs" outlet="false" appearance="bar" />
  `,
    imports: [NbRouteTabsetComponent]
})
class RouteIconsTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders', icon: 'archive-outline', badgeText: '2' },
        { title: 'Archive', route: '/archive', icon: 'inbox-outline' }
    ]
}

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" collapse="menu" below="md" />',
    imports: [NbRouteTabsetComponent]
})
class RouteMenuTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders', activeLinkOptions: { paths: 'subset' } },
        { title: 'Archive', route: '/archive' }
    ]
}

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" />',
    imports: [NbRouteTabsetComponent]
})
class RouteResponsiveTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders', responsive: true },
        { title: 'Help', url: 'https://example.com/help', responsive: true },
        { title: 'Archive', route: '/archive', disabled: true, responsive: true },
        { title: 'Reports', route: '/reports' }
    ]
}

const DAYS = ['Monday 23', 'Tuesday 24', 'Wednesday 25', 'Thursday 26', 'Friday 27', 'Saturday 28', 'Sunday 29']

@Component({
    template: `
    <div style="height: 3000px"></div>
    <nb-route-tabset [tabs]="tabs" outlet="false" style="width: 12rem" />
  `,
    imports: [NbRouteTabsetComponent]
})
class RouteBelowTestComponent {
    readonly tabs: NbRouteTab[] = DAYS.map((title, day) => ({ title, route: `/day/${day}` }))
}

describe('nb-route-tabset', () => {
    it('should isolate the direction of the tab titles', () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] })
        const fixture = TestBed.createComponent(RouteTabsetTestComponent)
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        const titles = Array.from(element.querySelectorAll<HTMLElement>('.tab-text'))
        expect(titles.map((title) => [title.textContent, title.getAttribute('dir')])).toEqual([
            ['Orders', 'auto'],
            ['Archive', 'auto']
        ])
    })

    it('should say the tab of the current route is the current page', async () => {
        TestBed.configureTestingModule({
            providers: [provideRouter([{ path: 'orders', component: RouteTabsetTestComponent }])]
        })
        const fixture = TestBed.createComponent(RouteTabsetTestComponent)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl('/orders')
        fixture.detectChanges()

        const link = fixture.nativeElement.querySelector('.route-tab:not(.disabled) a') as HTMLAnchorElement
        expect(link.getAttribute('aria-current')).toBe('page')
    })

    it('should keep a tab active whatever the page\'s query and fragment, and a section\'s on its sub-pages', async () => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([
                    { path: 'orders', component: RouteNavigationTestComponent },
                    { path: 'archive/:id', component: RouteNavigationTestComponent }
                ])
            ]
        })
        const fixture = TestBed.createComponent(RouteNavigationTestComponent)
        fixture.componentInstance.tabs[1].activeLinkOptions = { exact: false }
        fixture.detectChanges()
        const active = () => [...fixture.nativeElement.querySelectorAll('.route-tab.active .tab-text')].map((title: HTMLElement) => title.textContent)

        await TestBed.inject(Router).navigateByUrl('/orders?day=16#top')
        fixture.detectChanges()
        expect(active()).toEqual(['Orders'])

        await TestBed.inject(Router).navigateByUrl('/archive/12')
        fixture.detectChanges()
        expect(active()).toEqual(['Archive'])
    })

    it('should mark the current route\'s tab with the selected class, and the deprecated active one', async () => {
        TestBed.configureTestingModule({
            providers: [provideRouter([{ path: 'orders', component: RouteNavigationTestComponent }])]
        })
        const fixture = TestBed.createComponent(RouteNavigationTestComponent)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl('/orders')
        fixture.detectChanges()
        const titles = (selector: string) =>
            [...fixture.nativeElement.querySelectorAll(`${selector} .tab-text`)].map((title: HTMLElement) => title.textContent)
        expect(titles('.route-tab.selected')).toEqual(['Orders'])
        expect(titles('.route-tab.active')).toEqual(['Orders'])
    })

    it('should scroll only its tabs to the active one, not the page they are in', async () => {
        TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'day/:day', children: [] }])] })
        const fixture = TestBed.createComponent(RouteBelowTestComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const page = document.scrollingElement as HTMLElement
        page.scrollTop = 0

        await TestBed.inject(Router).navigateByUrl(`/day/${DAYS.length - 1}`)
        fixture.detectChanges()
        await fixture.whenStable()
        expect((fixture.nativeElement.querySelector('.route-tabset') as HTMLElement).scrollLeft).toBeGreaterThan(0)
        expect(page.scrollTop).toBe(0)
        fixture.destroy()
    })

    it('should leave out its outlet when the tabs are navigation alone', () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] })
        const fixture = TestBed.createComponent(RouteNavigationTestComponent)
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        expect(element.querySelector('router-outlet')).toBeNull()
        expect(element.querySelectorAll('.route-tab')).toHaveLength(2)
    })

    it('should mark a responsive tab\'s item, where the theme hides its title on a phone, whatever the tab is', () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] })
        const fixture = TestBed.createComponent(RouteResponsiveTestComponent)
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        const responsive = [...element.querySelectorAll('.route-tab.responsive .tab-text')].map((title) => title.textContent)
        expect(responsive).toEqual(['Orders', 'Help', 'Archive'])
        expect(element.querySelectorAll('.tab-link.responsive')).toHaveLength(0)
    })

    it('should show the active route in its outlet by default', () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] })
        const fixture = TestBed.createComponent(RouteTabsetTestComponent)
        fixture.detectChanges()

        expect((fixture.nativeElement as HTMLElement).querySelector('router-outlet')).not.toBeNull()
    })

    it('should leave the icons out with showIcons off, its badges beside the titles', () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] })
        TestBed.inject(NbIconLibraries).registerSvgPack('test', { 'archive-outline': '<svg></svg>', 'inbox-outline': '<svg></svg>' })
        TestBed.inject(NbIconLibraries).setDefaultPack('test')
        const fixture = TestBed.createComponent(RouteIconsTestComponent)
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        const header = element.querySelector('.header') as HTMLElement
        const bar = element.querySelector('.bar') as HTMLElement
        expect(header.querySelectorAll('nb-icon')).toHaveLength(0)
        expect(header.querySelector('.tab-count')?.textContent?.trim()).toBe('2')
        expect(bar.querySelectorAll('.tab-icon nb-icon')).toHaveLength(2)
        expect(bar.querySelector('.tab-icon nb-badge')?.textContent?.trim()).toBe('2')
    })
    it('should mark the active tab\'s item in the menu the tabs fold into, by its options, and show a close icon while open', async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([{ path: 'orders/:id', component: RouteMenuTestComponent }])]
        })
        TestBed.inject(NbThemeService).changeWindowWidth(390)
        const fixture = TestBed.createComponent(RouteMenuTestComponent)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl('/orders/12')
        await fixture.whenStable()
        fixture.detectChanges()

        const button = await loadedMenuButton(fixture)
        const icon = () => button.querySelector('nb-icon')?.getAttribute('data-name') ?? button.querySelector('nb-icon')?.innerHTML
        const closed = icon()
        button.click()
        await fixture.whenStable()
        fixture.detectChanges()

        const items = Array.from(document.querySelectorAll<HTMLElement>('nb-context-menu .menu-item'))
        expect(items.map((item) => [item.textContent?.trim(), item.querySelector('[aria-current="page"]') !== null])).toEqual([
            ['Orders', true],
            ['Archive', false]
        ])
        expect(button.getAttribute('aria-expanded')).toBe('true')
        expect(icon()).not.toEqual(closed)
    })

    it('should open the menu the tabs fold into once it has loaded, for a press before', async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([])],
            deferBlockBehavior: DeferBlockBehavior.Manual
        })
        TestBed.inject(NbThemeService).changeWindowWidth(390)
        const fixture = TestBed.createComponent(RouteMenuTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()

        const placeholder = fixture.nativeElement.querySelector('.menu-button') as HTMLButtonElement
        expect(placeholder.getAttribute('aria-label')).toBe('Menu')
        placeholder.click()
        expect(document.querySelector('nb-context-menu')).toBeNull()

        const button = await loadedMenuButton(fixture)
        await fixture.whenStable()
        fixture.detectChanges()
        expect(button).not.toBe(placeholder)
        expect(document.querySelectorAll('nb-context-menu .menu-item')).toHaveLength(2)
        expect(button.getAttribute('aria-expanded')).toBe('true')
    })

    it('should dim the page under the menu the tabs fold into, which a click on it closes', async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([])]
        })
        TestBed.inject(NbThemeService).changeWindowWidth(390)
        const fixture = TestBed.createComponent(RouteMenuTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()

        const button = await loadedMenuButton(fixture)
        button.click()
        await fixture.whenStable()
        fixture.detectChanges()
        const backdrop = document.querySelector<HTMLElement>('.cdk-overlay-backdrop.overlay-backdrop')
        expect(backdrop).not.toBeNull()

        backdrop?.click()
        await fixture.whenStable()
        fixture.detectChanges()
        expect(button.getAttribute('aria-expanded')).toBe('false')
    })
})

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" collapse="menu" below="md" (tabChange)="picked.set($event.title)" />',
    imports: [NbRouteTabsetComponent]
})
class RouteExternalTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Help', url: 'https://example.com/help', target: '_blank' }
    ]

    readonly picked = signal<string | undefined>(undefined)
}

describe('nb-route-tabset with a url', () => {
    const width = (pixels: number) => TestBed.inject(NbThemeService).changeWindowWidth(pixels)

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([{ path: 'orders', component: RouteExternalTestComponent }])]
        })
        TestBed.inject(NbIconLibraries).setDefaultPack('essentials')
    })

    it('should show the tab as a plain link, never the current page, and tell it was clicked', async () => {
        const fixture = TestBed.createComponent(RouteExternalTestComponent)
        width(1200)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl('/orders')
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        const links = [...element.querySelectorAll<HTMLAnchorElement>('.route-tab a')]
        expect(links.map((link) => [link.textContent?.trim(), link.getAttribute('href'), link.getAttribute('target'), link.getAttribute('tabindex')])).toEqual([
            ['Orders', '/orders', null, '0'],
            ['Help', 'https://example.com/help', '_blank', '0']
        ])
        const [orders, help] = links
        assert(orders && help)
        expect(orders.getAttribute('aria-current')).toBe('page')
        expect(help.getAttribute('aria-current')).toBeNull()
        expect(help.closest('.route-tab')?.classList.contains('active')).toBe(false)

        // The browser would open the link; the test stays on its page.
        help.addEventListener('click', (event) => event.preventDefault())
        help.click()
        expect(fixture.componentInstance.picked()).toBe('Help')
    })

    it('should keep the tab a plain link in the menu the tabs fold into', async () => {
        const fixture = TestBed.createComponent(RouteExternalTestComponent)
        width(400)
        fixture.detectChanges()
        ;(await loadedMenuButton(fixture)).click()
        fixture.detectChanges()
        await fixture.whenStable()

        const links = [...document.querySelectorAll<HTMLAnchorElement>('nb-context-menu a')]
        expect(links.map((link) => [link.textContent?.trim(), link.getAttribute('href'), link.getAttribute('target')])).toEqual([
            ['Orders', '/orders', null],
            ['Help', 'https://example.com/help', '_blank']
        ])
    })
})

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" overflow="more" style="width: 14rem" />',
    imports: [NbRouteTabsetComponent]
})
class RouteMoreTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Customers', route: '/customers' },
        { title: 'Products', route: '/products' },
        { title: 'Archive', route: '/archive', disabled: true },
        { title: 'Reports', route: '/reports' }
    ]
}

describe('nb-route-tabset with a more menu', () => {
    it('should keep a disabled tab that doesn\'t fit in the more menu, shown disabled', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        TestBed.inject(NbIconLibraries).setDefaultPack('essentials')
        const fixture = TestBed.createComponent(RouteMoreTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        for (const block of await fixture.getDeferBlocks()) {
            await block.render(DeferBlockState.Complete)
        }
        fixture.detectChanges()

        const more = fixture.nativeElement.querySelector('.more-button') as HTMLButtonElement
        expect(more).toBeTruthy()
        more.click()
        fixture.detectChanges()
        await fixture.whenStable()

        const links = [...document.querySelectorAll<HTMLElement>('nb-context-menu .menu-item a')]
        const archive = links.find((link) => link.textContent?.trim() === 'Archive')
        expect(links.map((link) => link.textContent?.trim())).toContain('Reports')
        expect(archive, 'the folded disabled tab').toBeTruthy()
        expect(archive?.getAttribute('aria-disabled')).toBe('true')
        expect(archive?.hasAttribute('href')).toBe(false)
    })
})

@Component({
    template: '<nb-route-tabset [tabs]="tabs" outlet="false" collapse="menu" below="md" (tabChange)="picked.set($event.title)" />',
    imports: [NbRouteTabsetComponent]
})
class RouteCollapsedDisabledTestComponent {
    readonly picked = signal<string | undefined>(undefined)
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive', disabled: true },
        { title: 'Reports', route: '/reports' }
    ]
}

@Component({
    // The header as a theme draws it, a bar taller than the default with its content in the middle.
    template: `
    <nb-layout-header class="tall-header" style="display: flex; align-items: center; height: 6rem">
        <nb-route-tabset [tabs]="tabs" outlet="false" collapse="menu" below="md" />
    </nb-layout-header>
  `,
    // A button as small as a theme draws it, which the default 15px under it leaves inside the header.
    styles: '.tall-header .menu-button { width: 2.5rem; height: 2.5rem; padding: 0 } .tall-header svg { width: 1.25rem; height: 1.25rem }',
    encapsulation: ViewEncapsulation.None,
    imports: [NbRouteTabsetComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class RouteTallHeaderTestComponent {
    readonly tabs: NbRouteTab[] = [
        { title: 'Orders', route: '/orders' },
        { title: 'Archive', route: '/archive' }
    ]
}

describe('nb-route-tabset folded into a menu', () => {
    it('should open the menu at the bottom of a header taller than the default, not over it', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        TestBed.inject(NbThemeService).changeWindowWidth(390)
        const fixture = TestBed.createComponent(RouteTallHeaderTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()

        const button = await loadedMenuButton(fixture)
        // The header's bottom is measured as the header and the button are laid out.
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
        fixture.detectChanges()
        button.click()
        await fixture.whenStable()
        fixture.detectChanges()

        const header = (fixture.nativeElement as HTMLElement).querySelector('nb-layout-header')
        const menu = document.querySelector('nb-context-menu')
        expect(header).not.toBeNull()
        expect(menu).not.toBeNull()
        const headerBottom = header?.getBoundingClientRect().bottom ?? 0
        expect(button.getBoundingClientRect().bottom + 15).toBeLessThan(headerBottom)
        expect(menu?.getBoundingClientRect().top).toBeCloseTo(headerBottom, 0)
    })

    it('should keep a disabled tab in the menu, shown disabled and not to be picked', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        TestBed.inject(NbThemeService).changeWindowWidth(390)
        const fixture = TestBed.createComponent(RouteCollapsedDisabledTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()

        const button = await loadedMenuButton(fixture)
        button.click()
        await fixture.whenStable()
        fixture.detectChanges()

        const links = [...document.querySelectorAll<HTMLElement>('nb-context-menu .menu-item a')]
        expect(links.map((link) => link.textContent?.trim())).toEqual(['Orders', 'Archive', 'Reports'])
        const archive = links[1]
        expect(archive.getAttribute('aria-disabled')).toBe('true')
        expect(archive.hasAttribute('href')).toBe(false)
        archive.click()
        await fixture.whenStable()
        fixture.detectChanges()
        expect(TestBed.inject(Router).url).toBe('/')
        expect(fixture.componentInstance.picked()).toBeUndefined()
    })
})
