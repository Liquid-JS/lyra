import { Component, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbIconLibraries, NbLayoutModule, NbMenuItem, NbMenuModule, NbThemeModule } from '@liquid-js/lyr-core'

@Component({ template: '' })
class PageComponent {}

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" dir="ltr">
      <nb-layout>
        <nb-layout-column>
          <nb-menu class="narrow-menu" style="width: 10rem" [items]="narrowItems" />
        </nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './menu-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutModule, NbMenuModule]
})
class MenuLayoutHostComponent {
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
            imports: [NbThemeModule.forRoot(), NbMenuModule.forRoot()],
            providers: [provideRouter(['home', 'phones'].map((path) => ({ path, component: PageComponent })))]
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
})
