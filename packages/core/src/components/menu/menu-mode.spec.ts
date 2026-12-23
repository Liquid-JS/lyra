import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbContextMenuDirective,
    NbLayoutDirection,
    NbLayoutDirectionService,
    NbMenuComponent,
    NbMenuItem,
    NbMenuMode,
    NbMenuService,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem">
      <nb-menu tag="mode" [mode]="mode()" [items]="items" />
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class MenuModeHostComponent {
    readonly mode = signal<NbMenuMode>('menu')
    readonly items: NbMenuItem[] = [
        { title: 'Cut' },
        { title: 'Copy', disabled: true },
        { title: 'Paste' },
        { title: '', divider: true },
        { title: 'Sort by', group: true },
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Date', ariaRole: 'radio', checked: false },
        { title: '', divider: true },
        { title: 'Show hidden', checked: false },
        { title: 'Move to', children: [{ title: 'Archive' }, { title: 'Trash', disabled: true }, { title: 'Drafts' }] },
        { title: 'Settings', link: '/settings', children: [{ title: 'Account', link: '/settings/account' }] }
    ]
}

describe('nb-menu mode', () => {
    let fixture: ComponentFixture<MenuModeHostComponent>
    let host: MenuModeHostComponent

    const element = () => fixture.nativeElement as HTMLElement
    const link = (title: string) => element().querySelector(`a[title="${title}"]`) as HTMLElement
    const item = (title: string) => host.items.find((candidate) => candidate.title === title)
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
    }
    const press = async (key: string, init: KeyboardEventInit = {}) => {
        const target = document.activeElement as HTMLElement
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
        target.dispatchEvent(event)
        await render()
        return event
    }
    const focused = () => (document.activeElement as HTMLElement | null)?.getAttribute('title')

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        fixture = TestBed.createComponent(MenuModeHostComponent)
        host = fixture.componentInstance
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => fixture.destroy())

    it('should keep a navigation menu\'s list, links and buttons', async () => {
        host.mode.set('navigation')
        await render()
        expect(element().querySelector('ul')?.hasAttribute('role')).toBe(false)
        expect(element().querySelector('li.menu-item')?.hasAttribute('role')).toBe(false)
        expect(element().querySelector('.menu-section')).toBeNull()
        expect(link('Cut').getAttribute('role')).toBe('button')
        expect(link('Name').getAttribute('role')).toBe('radio')
        expect(link('Show hidden').getAttribute('role')).toBe('checkbox')
        expect(link('Settings').hasAttribute('role')).toBe(false)
        expect(link('Cut').getAttribute('tabindex')).toBe('0')
        expect(link('Paste').getAttribute('tabindex')).toBe('0')
    })

    it('should be a menu of menu items, its choices checkboxes and radios, with separators and named groups', () => {
        const list = element().querySelector('nb-menu > ul') as HTMLElement
        expect(list.getAttribute('role')).toBe('menu')
        for (const li of element().querySelectorAll('li.menu-item')) {
            expect(li.getAttribute('role')).toBe('none')
        }
        expect(link('Cut').getAttribute('role')).toBe('menuitem')
        expect(link('Settings').getAttribute('role')).toBe('menuitem')
        expect(link('Show hidden').getAttribute('role')).toBe('menuitemcheckbox')
        expect(link('Show hidden').getAttribute('aria-checked')).toBe('false')
        expect(link('Name').getAttribute('role')).toBe('menuitemradio')
        expect(link('Name').getAttribute('aria-checked')).toBe('true')
        expect([...list.querySelectorAll(':scope > li.menu-divider')].map((li) => li.getAttribute('role'))).toEqual(['separator', 'separator'])

        const group = list.querySelector(':scope > li.menu-section > ul') as HTMLElement
        expect(group.getAttribute('role')).toBe('group')
        expect(group.getAttribute('aria-label')).toBe('Sort by')
        expect([...group.querySelectorAll('[role="menuitemradio"]')].map((radio) => radio.getAttribute('title'))).toEqual(['Name', 'Date'])
        expect(group.querySelector('.menu-group > span')?.getAttribute('aria-hidden')).toBe('true')

        // A parent opens a submenu, a menu of its own; a parent with a page has no other button for it.
        expect(link('Move to').getAttribute('aria-haspopup')).toBe('menu')
        expect(link('Move to').getAttribute('aria-expanded')).toBe('false')
        expect(link('Settings').getAttribute('aria-haspopup')).toBe('menu')
        expect(link('Settings').getAttribute('aria-expanded')).toBe('false')
        const toggle = link('Settings').parentElement?.querySelector('.menu-toggle') as HTMLElement
        expect(toggle.getAttribute('aria-hidden')).toBe('true')
        expect(toggle.getAttribute('tabindex')).toBe('-1')
        expect(link('Move to').parentElement?.querySelector('ul')?.getAttribute('role')).toBe('menu')
    })

    it('should draw its groups as a navigation menu draws the same items', async () => {
        // Two groups one after the other, the first with an open submenu.
        host.items.splice(7, 1)
        host.items.push({ title: 'View', group: true }, { title: 'Zoom in' }, { title: 'Zoom out' })
        const moveTo = item('Move to')
        if (moveTo) {
            moveTo.expanded = true
        }
        const lines = () => [...element().querySelectorAll<HTMLElement>('li.menu-item, li.menu-divider')].map((li) => {
            const style = getComputedStyle(li)
            return [li.textContent?.trim().split('\n')[0], style.borderTopWidth, style.borderBottomWidth, li.getBoundingClientRect().height]
        })
        fixture.componentInstance.mode.set('navigation')
        await render()
        const navigation = lines()
        fixture.componentInstance.mode.set('menu')
        await render()
        expect(element().querySelectorAll('.menu-section').length).toBe(2)
        expect(lines()).toEqual(navigation)
    })

    it('should have only the item the keyboard is on in the tab order, the first that isn\'t disabled to start', async () => {
        const inOrder = () => [...element().querySelectorAll('[tabindex="0"]')].map((tabbable) => tabbable.getAttribute('title'))
        expect(inOrder()).toEqual(['Cut'])
        link('Paste').focus()
        await render()
        expect(inOrder()).toEqual(['Paste'])
    })

    it('should move with the arrows, Home and End, passing over disabled items and wrapping', async () => {
        link('Cut').focus()
        const down = await press('ArrowDown')
        expect(down.defaultPrevented).toBe(true)
        expect(focused()).toBe('Paste')
        await press('ArrowDown')
        expect(focused()).toBe('Name')
        await press('ArrowUp')
        expect(focused()).toBe('Paste')
        await press('ArrowUp')
        expect(focused()).toBe('Cut')
        await press('ArrowUp')
        expect(focused()).toBe('Settings')
        await press('ArrowDown')
        expect(focused()).toBe('Cut')
        await press('End')
        expect(focused()).toBe('Settings')
        await press('Home')
        expect(focused()).toBe('Cut')
    })

    it('should move to the next item whose title starts with the letters typed', async () => {
        link('Cut').focus()
        await press('s')
        expect(focused()).toBe('Show hidden')
        await press('s')
        expect(focused()).toBe('Settings')
        await new Promise((resolve) => setTimeout(resolve, 250))
        await press('m')
        expect(focused()).toBe('Move to')
        // Copy is disabled: the letters pass over it.
        await new Promise((resolve) => setTimeout(resolve, 250))
        await press('c')
        expect(focused()).toBe('Cut')
    })

    for (const direction of [NbLayoutDirection.LTR, NbLayoutDirection.RTL]) {
        const rtl = direction === NbLayoutDirection.RTL
        const [forward, backward] = rtl ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft']

        it(`should open a submenu towards the end and close it towards the start, passing over disabled items (${direction})`, async () => {
            TestBed.inject(NbLayoutDirectionService).setDirection(direction)
            link('Move to').focus()
            await press(forward)
            expect(item('Move to')?.expanded).toBe(true)
            expect(link('Move to').getAttribute('aria-expanded')).toBe('true')
            expect(focused()).toBe('Archive')
            await press('ArrowDown')
            expect(focused()).toBe('Drafts')
            await press(backward)
            expect(item('Move to')?.expanded).toBe(false)
            expect(focused()).toBe('Move to')
            // Towards the start on an open parent closes it, where the focus is.
            await press(forward)
            link('Move to').focus()
            await press(backward)
            expect(item('Move to')?.expanded).toBe(false)
            expect(focused()).toBe('Move to')
        })
    }

    it('should close one level on Escape, leaving the top level\'s Escape to what holds the menu', async () => {
        link('Move to').focus()
        await press('ArrowRight')
        expect(focused()).toBe('Archive')
        const inner = await press('Escape')
        expect(inner.defaultPrevented).toBe(true)
        expect(item('Move to')?.expanded).toBe(false)
        expect(focused()).toBe('Move to')
        const outer = await press('Escape')
        expect(outer.defaultPrevented).toBe(false)
    })

    it('should open a submenu with Enter and Space and go to its first item, and choose an item with them', async () => {
        const clicks = new Array<string>()
        TestBed.inject(NbMenuService).onItemClick().subscribe(({ item: clicked }) => clicks.push(clicked.title))
        link('Move to').focus()
        await press('Enter')
        expect(item('Move to')?.expanded).toBe(true)
        expect(focused()).toBe('Archive')
        await press(' ')
        expect(clicks).toEqual(['Archive'])
        link('Show hidden').focus()
        await press(' ')
        expect(item('Show hidden')?.checked).toBe(true)
    })
})

@Component({
    template: `
    <div class="nb-theme-default">
      <button type="button" class="trigger" [nbContextMenu]="items">Actions</button>
      <button type="button" class="after">After</button>
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbContextMenuDirective]
})
class ContextMenuModeHostComponent {
    readonly items: NbMenuItem[] = [{ title: 'Rename' }, { title: 'Delete' }]
}

describe('a context menu\'s keyboard', () => {
    let fixture: ComponentFixture<ContextMenuModeHostComponent>

    const trigger = () => (fixture.nativeElement as HTMLElement).querySelector('.trigger') as HTMLButtonElement
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
    }
    const open = async () => {
        trigger().focus()
        // A click without mouse button presses, as a key gives.
        trigger().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
        await render()
        await new Promise((resolve) => setTimeout(resolve))
        await render()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        fixture = TestBed.createComponent(ContextMenuModeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => fixture.destroy())

    it('should say its host opens a menu, and make the menu inside a menu', async () => {
        expect(trigger().getAttribute('aria-haspopup')).toBe('menu')
        await open()
        expect(document.querySelector('nb-context-menu nb-menu > ul')?.getAttribute('role')).toBe('menu')
        expect((document.activeElement as HTMLElement).getAttribute('title')).toBe('Rename')
    })

    it('should close on Tab, the focus going on from its host', async () => {
        await open()
        const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
        document.activeElement?.dispatchEvent(tab)
        await render()
        expect(document.querySelector('nb-context-menu')).toBeNull()
        expect(document.activeElement).toBe(trigger())
        // The browser goes on to the next element from the host.
        expect(tab.defaultPrevented).toBe(false)
    })

    it('should give the focus back to its host as an item is chosen by keyboard', async () => {
        await open()
        document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }))
        await render()
        expect(document.querySelector('nb-context-menu')).toBeNull()
        expect(document.activeElement).toBe(trigger())
    })
})
