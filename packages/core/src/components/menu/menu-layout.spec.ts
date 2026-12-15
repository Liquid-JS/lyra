import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbIconLibraries,
    NbMenuItem,
    NbMenuOrientation,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbButtonComponent,
    provideNbTheme,
    provideNbMenu
} from '@liquid-js/lyr-core'

@Component({ template: '' })
class PageComponent {}

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" dir="ltr">
      <nb-layout>
        <nb-layout-header>
          <span class="brand">Acme</span>
          <nb-menu class="header-menu" orientation="horizontal" [items]="headerItems" />
          <button nbButton class="header-button">Sign in</button>
        </nb-layout-header>
        <nb-layout-column>
          <nb-menu class="narrow-menu" style="width: 10rem" [orientation]="orientation()" [items]="narrowItems" />
        </nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './menu-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutHeaderComponent, NbMenuComponent, NbButtonComponent]
})
class MenuLayoutHostComponent {
    readonly orientation = signal<NbMenuOrientation>('vertical')
    readonly headerItems: NbMenuItem[] = [
        { title: 'Home', link: '/home' },
        { title: 'Products', children: [{ title: 'Phones', link: '/phones' }] },
        { title: 'Support', link: '/home', children: [{ title: 'Contact', link: '/phones' }] }
    ]

    readonly narrowItems: NbMenuItem[] = [
        { title: 'Home', link: '/home', icon: 'home' },
        { title: 'Account settings and billing history', link: '/phones', icon: 'settings', badge: { text: '3' } }
    ]
}

describe('NbMenuComponent in a layout', () => {
    let fixture: ComponentFixture<MenuLayoutHostComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const rect = (selector: string) => element(selector).getBoundingClientRect()
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter(['home', 'phones'].map((path) => ({ path, component: PageComponent })))]
        })
        const icons = TestBed.inject(NbIconLibraries)
        icons.registerSvgPack('test', {
            home: '<svg viewBox="0 0 24 24"><rect width="24" height="24" /></svg>',
            settings: '<svg viewBox="0 0 24 24"><rect width="24" height="24" /></svg>'
        })
        icons.setDefaultPack('test')
        fixture = TestBed.createComponent(MenuLayoutHostComponent)
        await render()
    })

    it('should wrap a long title within its item, its badge beside it inside the menu', () => {
        const menu = rect('.narrow-menu')
        const item = element('.narrow-menu .menu-item:last-child > a')
        const title = item.querySelector('.menu-title') as HTMLElement
        const badge = item.querySelector('nb-badge') as HTMLElement
        const lineHeight = parseFloat(getComputedStyle(title).lineHeight)

        expect(title.getBoundingClientRect().height).toBeGreaterThan(lineHeight * 1.5)
        expect(title.getBoundingClientRect().right).toBeLessThanOrEqual(menu.right)
        expect(badge.getBoundingClientRect().right).toBeLessThanOrEqual(menu.right)
        expect(item.getBoundingClientRect().right).toBeLessThanOrEqual(menu.right)
    })

    it('should keep a short title on one line, the item\'s height unchanged', () => {
        const item = element('.narrow-menu .menu-item:first-child > a')
        expect(item.getBoundingClientRect().height).toBe(48)
    })

    it('should fit a horizontal menu\'s items in the header\'s bar, as tall as its buttons', () => {
        const bar = rect('nb-layout-header > nav')
        const button = rect('.header-button')
        const items = [...fixture.nativeElement.querySelectorAll(
            '.header-menu > .menu-items > .menu-item > a, .header-menu > .menu-items > .menu-item > .menu-item-row > a'
        )] as HTMLElement[]

        expect(bar.height).toBe(72)
        expect(items.length).toBe(3)
        for (const item of items) {
            const box = item.getBoundingClientRect()
            expect(box.height).toBe(button.height)
            expect(box.top).toBeCloseTo(button.top, 0)
        }
    })

    it('should keep a horizontal menu\'s items elsewhere as tall as a vertical menu\'s', async () => {
        fixture.componentInstance.orientation.set('horizontal')
        await render()
        expect(rect('.narrow-menu .menu-item:first-child > a').height).toBe(48)
    })
})
