import { Component, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import { NbMenuBag, NbMenuComponent, NbMenuItem, NbMenuService, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

@Component({ template: '' })
class PageComponent {}

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem">
      <nb-menu tag="disabled" [items]="items" />
      <span class="disabled-probe" style="color: var(--text-disabled-color)"></span>
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class MenuDisabledHostComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Reports', link: '/reports', disabled: true },
        { title: 'Help', url: 'https://example.com/help', disabled: true },
        { title: 'Archive', disabled: true },
        { title: 'Show hidden', checked: false, disabled: true },
        { title: 'Delete', status: 'danger', disabled: true, icon: { icon: 'close-outline', pack: 'essentials' } },
        { title: 'Projects', disabled: true, children: [{ title: 'Website' }] },
        { title: 'Team', link: '/team', disabled: true, children: [{ title: 'Members', link: '/team/members' }] },
        { title: 'Rename' }
    ]
}

describe('NbMenuItem disabled', () => {
    let fixture: ComponentFixture<MenuDisabledHostComponent>
    let host: MenuDisabledHostComponent

    const link = (title: string) => fixture.nativeElement.querySelector(`a[title="${title}"]`) as HTMLElement
    const item = (title: string) => host.items.find((candidate) => candidate.title === title)
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([{ path: '**', component: PageComponent }])]
        })
        fixture = TestBed.createComponent(MenuDisabledHostComponent)
        host = fixture.componentInstance
        await render()
    })

    it('should mark a disabled item aria-disabled, and leave it out of the tab order', () => {
        for (const title of ['Reports', 'Help', 'Archive', 'Show hidden', 'Delete', 'Projects', 'Team']) {
            expect(link(title).getAttribute('aria-disabled'), title).toBe('true')
            expect(link(title).getAttribute('tabindex'), title).toBe('-1')
        }
        expect(link('Rename').hasAttribute('aria-disabled')).toBe(false)
        expect(link('Rename').getAttribute('tabindex')).toBe('0')
        // A disabled parent's toggle is disabled too.
        const toggle = link('Team').parentElement?.querySelector('.menu-toggle') as HTMLButtonElement
        expect(toggle.disabled).toBe(true)
    })

    it('should not link a disabled item anywhere', async () => {
        expect(link('Reports').hasAttribute('href')).toBe(false)
        expect(link('Help').hasAttribute('href')).toBe(false)
        expect(link('Team').hasAttribute('href')).toBe(false)
        const router = TestBed.inject(Router)
        link('Reports').click()
        link('Team').click()
        await render()
        expect(router.url).toBe('/')
    })

    it('should send no click or select events and change nothing for a disabled item', async () => {
        const events = new Array<string>()
        const service = TestBed.inject(NbMenuService)
        // The service's events come from every menu, and its toggles replay the last one, so only this menu's count.
        const record = (kind: string) => (bag: NbMenuBag) => bag.tag === 'disabled' && events.push(`${kind} ${bag.item.title}`)
        service.onItemClick().subscribe(record('click'))
        service.onItemSelect().subscribe(record('select'))
        service.onSubmenuToggle().subscribe(record('toggle'))

        for (const title of ['Reports', 'Help', 'Archive', 'Show hidden', 'Projects', 'Team']) {
            link(title).click()
        }
        link('Show hidden').dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
        link('Projects').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        (link('Team').parentElement?.querySelector('.menu-toggle') as HTMLButtonElement).click()
        await render()

        expect(events).toEqual([])
        expect(item('Show hidden')?.checked).toBe(false)
        // A disabled parent doesn't open.
        expect(item('Projects')?.expanded).toBeFalsy()
        expect(item('Team')?.expanded).toBeFalsy()
        expect(fixture.nativeElement.querySelector('a[title="Website"]')?.closest('.menu-items.expanded')).toBeFalsy()

        link('Rename').click()
        await render()
        expect(events).toEqual(['click Rename'])
    })

    it('should draw a disabled item in the theme\'s disabled text colour, a status\'s too, without a hover fill', () => {
        const disabled = getComputedStyle(fixture.nativeElement.querySelector('.disabled-probe')).color
        for (const title of ['Archive', 'Delete', 'Projects']) {
            const style = getComputedStyle(link(title))
            expect(style.color, title).toBe(disabled)
            expect(style.getPropertyValue('--menu-item-hover-background-color').trim(), title).toBe('transparent')
        }
        expect(getComputedStyle(link('Delete').querySelector('.menu-icon') as HTMLElement).color).toBe(disabled)
        const chevron = link('Team').parentElement?.querySelector('.menu-toggle .expand-state') as HTMLElement
        expect(getComputedStyle(chevron).color).toBe(disabled)
        expect(getComputedStyle(link('Rename')).color).not.toBe(disabled)
    })
})
