import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NB_BASE_MENU_CONFIG,
    NbBaseMenuConfig,
    NbContextMenuDirective,
    NbIconLibraries,
    NbLayoutDirection,
    NbLayoutDirectionService,
    NbMenuComponent,
    NbMenuConfig,
    NbMenuItem,
    NbMenuMode,
    NbMenuOrientation,
    NbMenuService,
    NbMenuSubmenus,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem">
      <nb-menu [items]="items" [submenus]="submenus()" [mode]="mode()" [orientation]="orientation()" />
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class MenuDrillHostComponent {
    readonly submenus = signal<NbMenuSubmenus | undefined>('drill')
    readonly mode = signal<NbMenuMode>('navigation')
    readonly orientation = signal<NbMenuOrientation>('vertical')
    readonly items: NbMenuItem[] = [
        { title: 'Rename' },
        {
            title: 'Move to',
            children: [
                { title: 'Trash', disabled: true },
                { title: 'Archive' },
                { title: 'Projects', children: [{ title: 'Website' }, { title: 'Mobile app' }] }
            ]
        },
        { title: 'Delete' }
    ]
}

describe('nb-menu submenus', () => {
    let fixture: ComponentFixture<MenuDrillHostComponent>
    let host: MenuDrillHostComponent

    const element = () => fixture.nativeElement as HTMLElement
    const link = (title: string) => element().querySelector(`a[title="${title}"]`) as HTMLElement | null
    const shown = () => [...element().querySelectorAll<HTMLElement>('nb-menu > ul > li')]
        .map((li) => li.querySelector('a')?.textContent?.trim())
    const back = () => element().querySelector<HTMLElement>('.menu-back-link')
    const focused = () => (document.activeElement as HTMLElement | null)?.textContent?.trim()
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        await new Promise((resolve) => requestAnimationFrame(resolve))
        fixture.detectChanges()
    }
    const press = async (key: string) => {
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
        document.activeElement?.dispatchEvent(event)
        await render()
        return event
    }

    function create(providers: unknown[] = []) {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([]), ...(providers as [])] })
        fixture = TestBed.createComponent(MenuDrillHostComponent)
        host = fixture.componentInstance
        document.body.appendChild(fixture.nativeElement)
    }

    afterEach(() => fixture.destroy())

    it('should open submenus under their items by default', async () => {
        create([provideNbMenu()])
        host.submenus.set(undefined)
        await render()
        link('Move to')?.click()
        await render()
        expect(back()).toBeNull()
        expect(link('Move to')?.closest('li')?.querySelector('.menu-items.expanded a[title="Archive"]')).toBeTruthy()
    })

    it('should show a submenu that drills in in place of the menu\'s items, with a row to go back, and focus its first item', async () => {
        create([provideNbMenu()])
        await render()
        const chevron = link('Move to')?.querySelector('.expand-state') as HTMLElement
        expect(chevron.classList).toContain('drill')
        expect(link('Move to')?.closest('li')?.querySelector('ul')).toBeNull()

        link('Move to')?.click()
        await render()
        expect(shown()).toEqual(['Move to', 'Trash', 'Archive', 'Projects'])
        expect(back()?.getAttribute('aria-label')).toBe('Back to Move to')
        expect(back()?.getAttribute('role')).toBe('button')
        // Its first item that isn't disabled.
        expect(focused()).toBe('Archive')
        // Expanded while the menu is drilled into it, as a submenu open under its item.
        expect(host.items[1].expanded).toBe(true)

        link('Projects')?.click()
        await render()
        expect(shown()).toEqual(['Projects', 'Website', 'Mobile app'])
        back()?.click()
        await render()
        expect(shown()).toEqual(['Move to', 'Trash', 'Archive', 'Projects'])
        expect(focused()).toBe('Projects')
        back()?.click()
        await render()
        expect(shown()).toEqual(['Rename', 'Move to', 'Delete'])
        expect(back()).toBeNull()
        expect(focused()).toBe('Move to')
        expect(host.items[1].expanded).toBe(false)
    })

    it('should tell NbMenuService\'s onSubmenuToggle as it drills in and goes back', async () => {
        create([provideNbMenu()])
        await render()
        const moveTo = host.items[1]
        const projects = moveTo.children?.[2]
        // Other menus' events come through the service too: only this menu's items count.
        const toggles = new Array<[string, boolean | undefined]>()
        const subscription = TestBed.inject(NbMenuService).onSubmenuToggle().subscribe(({ item }) => {
            if (item === moveTo || item === projects) {
                toggles.push([item.title, item.expanded])
            }
        })

        link('Move to')?.click()
        await render()
        link('Projects')?.click()
        await render()
        back()?.click()
        await render()
        back()?.click()
        await render()
        subscription.unsubscribe()
        expect(toggles).toEqual([
            ['Move to', true],
            ['Projects', true],
            ['Projects', false],
            ['Move to', false]
        ])
    })

    for (const direction of [NbLayoutDirection.LTR, NbLayoutDirection.RTL]) {
        it(`should slide a level in from the end going in and from the start going back, the chevron to the end (${direction})`, async () => {
            create([provideNbMenu()])
            TestBed.inject(NbLayoutDirectionService).setDirection(direction)
            // The layout sets the page's direction.
            element().querySelector('div')?.setAttribute('dir', direction)
            await render()
            const end = direction === NbLayoutDirection.LTR ? 1 : -1
            const chevron = link('Move to')?.querySelector('.expand-state') as HTMLElement
            // A chevron drawn pointing down, turned to point to the end: (0, 1) to (end, 0).
            const [a, b] = (/matrix\(([^)]+)\)/.exec(getComputedStyle(chevron).transform)?.[1].split(',').map(Number) ?? [])
            expect(Math.round(-b), 'the chevron').toBe(end)
            expect(Math.round(a)).toBe(0)

            const list = () => element().querySelector('nb-menu > ul') as HTMLElement
            const start = () => {
                const keyframes = list().getAnimations().at(-1)
                const effect = keyframes?.effect as KeyframeEffect | null | undefined
                return effect?.getKeyframes()[0]?.['transform']
            }
            link('Move to')?.click()
            await render()
            expect(start()).toBe(`translateX(${end * 33}%)`)
            back()?.click()
            await render()
            expect(start()).toBe(`translateX(${-end * 33}%)`)
        })

        it(`should drill in towards the end and go back towards the start and with Escape in a menu (${direction})`, async () => {
            create([provideNbMenu()])
            TestBed.inject(NbLayoutDirectionService).setDirection(direction)
            host.mode.set('menu')
            await render()
            const [forward, backward] = direction === NbLayoutDirection.LTR ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight']
            link('Move to')?.focus()
            await press(forward)
            expect(shown()).toEqual(['Move to', 'Trash', 'Archive', 'Projects'])
            expect(back()?.getAttribute('role')).toBe('menuitem')
            expect(element().querySelector('nb-menu > ul')?.getAttribute('aria-label')).toBe('Move to')
            expect(focused()).toBe('Archive')
            // The back row is an item the arrows reach.
            await press('ArrowUp')
            expect(focused()).toBe('Move to')
            await press('ArrowDown')
            await press('ArrowDown')
            expect(focused()).toBe('Projects')
            await press(forward)
            expect(focused()).toBe('Website')
            const escape = await press('Escape')
            expect(escape.defaultPrevented).toBe(true)
            expect(focused()).toBe('Projects')
            await press(backward)
            expect(shown()).toEqual(['Rename', 'Move to', 'Delete'])
            expect(focused()).toBe('Move to')
            // At the top, Escape is left to what holds the menu.
            expect((await press('Escape')).defaultPrevented).toBe(false)
        })
    }

    describe('stacked', () => {
        const card = () => element().querySelector<HTMLElement>('nb-menu > ul.menu-stack')
        const behind = () => element().querySelector<HTMLElement>('nb-menu > ul.menu-behind')
        const titles = (list: HTMLElement | null) => [...list?.querySelectorAll<HTMLElement>(':scope > li') ?? []]
            .map((li) => li.querySelector('a')?.textContent?.trim())

        it('should show a submenu on a card over the menu, from its item\'s row, the menu dimmed and inert behind it', async () => {
            create([provideNbMenu()])
            host.submenus.set('stack')
            await render()
            const row = link('Move to')?.closest('li')?.offsetTop ?? -1
            link('Move to')?.click()
            await render()
            expect(titles(card())).toEqual(['Move to', 'Trash', 'Archive', 'Projects'])
            expect(titles(behind())).toEqual(['Rename', 'Move to', 'Delete'])
            expect(behind()?.hasAttribute('inert')).toBe(true)
            expect(behind()?.getAttribute('aria-hidden')).toBe('true')
            // Once it has dimmed.
            behind()?.getAnimations().forEach((animation) => animation.finish())
            expect(Number(getComputedStyle(behind() as HTMLElement).opacity)).toBeCloseTo(0.45)
            // Its header on the item's row, as far down as the card fits beside the menu.
            const room = (behind()?.offsetHeight ?? 0) - (card()?.offsetHeight ?? 0)
            expect(card()?.offsetTop).toBe(Math.max(0, Math.min(row, room)))
            // The header is the item: no back icon, its chevron at the end, turned down.
            const header = back() as HTMLElement
            expect(header.querySelector('.menu-back-icon')).toBeNull()
            expect(header.lastElementChild?.classList).toContain('expand-state')
            expect(header.lastElementChild?.classList).toContain('expanded')
            expect(back()?.getAttribute('aria-label')).toBe('Back to Move to')
            expect(focused()).toBe('Archive')
        })

        it('should go back on a click on the header or on the dimmed menu, not on the card\'s items', async () => {
            create([provideNbMenu()])
            host.submenus.set('stack')
            await render()
            link('Move to')?.click()
            await render()
            // The click that opened it didn't close it, nor does one on an item of the card.
            expect(card()).toBeTruthy()
            link('Trash')?.click()
            await render()
            expect(card()).toBeTruthy()

            // An inert list lets a click through to the menu itself.
            element().querySelector('nb-menu')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
            await render()
            expect(card()).toBeNull()
            expect(behind()).toBeNull()
            expect(shown()).toEqual(['Rename', 'Move to', 'Delete'])
            expect(focused()).toBe('Move to')
            expect(host.items[1].expanded).toBe(false)

            link('Move to')?.click()
            await render()
            back()?.click()
            await render()
            expect(card()).toBeNull()
        })

        it('should keep the keys to the card and go back with Escape in a menu', async () => {
            create([provideNbMenu()])
            host.submenus.set('stack')
            host.mode.set('menu')
            await render()
            link('Move to')?.focus()
            await press('ArrowRight')
            expect(focused()).toBe('Archive')
            await press('ArrowDown')
            await press('ArrowDown')
            // Round the card, past its header, never to the dimmed menu.
            expect(focused()).toBe('Move to')
            expect(document.activeElement?.closest('.menu-stack')).toBeTruthy()
            await press('Escape')
            expect(card()).toBeNull()
            expect(focused()).toBe('Move to')
        })
    })

    it('should show flyout submenus as drill, until flyouts are there', async () => {
        create([provideNbMenu()])
        host.submenus.set('flyout')
        await render()
        link('Move to')?.click()
        await render()
        expect(shown()).toEqual(['Move to', 'Trash', 'Archive', 'Projects'])
    })

    it('should leave a horizontal menu\'s dropdowns under their items', async () => {
        create([provideNbMenu()])
        host.orientation.set('horizontal')
        await render()
        link('Move to')?.click()
        await render()
        expect(back()).toBeNull()
        expect(host.items[1].expanded).toBe(true)
    })

    it('should take provideNbMenu\'s submenus over a base config\'s, its own input over both', async () => {
        const base = signal<NbMenuConfig>({ submenus: 'drill' })
        create([{ provide: NB_BASE_MENU_CONFIG, useValue: base }, provideNbMenu()])
        host.submenus.set(undefined)
        await render()
        const menu = fixture.debugElement.children[0].children[0].componentInstance as NbMenuComponent
        expect(menu.submenus()).toBe('drill')
        base.set({ submenus: 'inline' })
        await render()
        expect(menu.submenus()).toBe('inline')
        host.submenus.set('drill')
        await render()
        expect(menu.submenus()).toBe('drill')
    })

    it('should show a base config\'s back icon in the row that goes back, and Lyra\'s chevron without one', async () => {
        const base = signal<NbBaseMenuConfig>({})
        create([{ provide: NB_BASE_MENU_CONFIG, useValue: base }, provideNbMenu()])
        TestBed.inject(NbIconLibraries).registerSvgPack('look', { 'look-back': '<svg><path d="look-back"/></svg>' })
        await render()
        link('Move to')?.click()
        await render()
        const path = () => back()?.querySelector('.menu-back-icon path')?.getAttribute('d')
        const chevron = path()
        expect(chevron).toBeTruthy()
        base.set({ backIcon: { icon: 'look-back', pack: 'look' } })
        await render()
        expect(path()).toBe('look-back')
        // Mirrored in RTL, as the chevron is.
        element().querySelector('div')?.setAttribute('dir', 'rtl')
        expect(getComputedStyle(back()?.querySelector('.menu-back-icon') as Element).transform).toBe('matrix(-1, 0, 0, 1, 0, 0)')
        base.set({})
        await render()
        expect(path()).toBe(chevron)
    })

    it('should take provideNbMenu\'s back icon over a base config\'s', async () => {
        create([
            { provide: NB_BASE_MENU_CONFIG, useValue: signal<NbBaseMenuConfig>({ backIcon: { icon: 'look-back', pack: 'look' } }) },
            provideNbMenu({ backIcon: { icon: 'app-back', pack: 'look' } })
        ])
        TestBed.inject(NbIconLibraries).registerSvgPack('look', {
            'look-back': '<svg><path d="look-back"/></svg>',
            'app-back': '<svg><path d="app-back"/></svg>'
        })
        await render()
        link('Move to')?.click()
        await render()
        expect(back()?.querySelector('.menu-back-icon path')?.getAttribute('d')).toBe('app-back')
    })

    it('should take the app\'s default from provideNbMenu', async () => {
        create([{ provide: NB_BASE_MENU_CONFIG, useValue: signal<NbMenuConfig>({ submenus: 'inline' }) }, provideNbMenu({ submenus: 'drill' })])
        host.submenus.set(undefined)
        await render()
        link('Move to')?.click()
        await render()
        expect(back()).toBeTruthy()
    })
})

@Component({
    template: `
    <div class="nb-theme-default">
      <button type="button" class="trigger" [nbContextMenu]="items">Actions</button>
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbContextMenuDirective]
})
class ContextMenuDrillHostComponent {
    readonly items: NbMenuItem[] = [{ title: 'Rename' }, { title: 'Move to', children: [{ title: 'Archive' }, { title: 'Trash' }] }]
}

describe('a context menu whose submenus drill in', () => {
    it('should open at its top again, its items no longer expanded, after it closes drilled in', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu({ submenus: 'drill' }), provideRouter([])] })
        const fixture = TestBed.createComponent(ContextMenuDrillHostComponent)
        document.body.appendChild(fixture.nativeElement)
        const render = async () => {
            fixture.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            await new Promise((resolve) => setTimeout(resolve))
            fixture.detectChanges()
        }
        const menu = () => document.querySelector('nb-context-menu')
        const titles = () => [...(menu()?.querySelectorAll('nb-menu > ul > li > a') ?? [])].map((link) => link.textContent?.trim())
        const trigger = (fixture.nativeElement as HTMLElement).querySelector('.trigger') as HTMLButtonElement
        const open = async () => {
            trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
            await render()
        }
        await render()
        await open()
        menu()?.querySelector<HTMLElement>('a[title="Move to"]')?.click()
        await render()
        expect(fixture.componentInstance.items[1].expanded).toBe(true)

        // Tab leaves the menu, which closes.
        document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }))
        await render()
        expect(menu()).toBeNull()
        expect(fixture.componentInstance.items[1].expanded).toBe(false)
        await open()
        expect(titles()).toEqual(['Rename', 'Move to'])
        expect(menu()?.querySelector('a[title="Move to"]')?.getAttribute('aria-expanded')).toBe('false')
        fixture.destroy()
    })

    it('should stay open as it drills in and goes back, and close on Escape at its top', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu({ submenus: 'drill' }), provideRouter([])] })
        const fixture = TestBed.createComponent(ContextMenuDrillHostComponent)
        document.body.appendChild(fixture.nativeElement)
        const render = async () => {
            fixture.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            await new Promise((resolve) => setTimeout(resolve))
            fixture.detectChanges()
        }
        const menu = () => document.querySelector('nb-context-menu')
        const titles = () => [...(menu()?.querySelectorAll('nb-menu > ul > li > a') ?? [])].map((link) => link.textContent?.trim())
        const escape = async () => {
            document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
            await render()
        }
        await render()
        const trigger = (fixture.nativeElement as HTMLElement).querySelector('.trigger') as HTMLButtonElement
        trigger.focus()
        trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
        await render()

        menu()?.querySelector<HTMLElement>('a[title="Move to"]')?.click()
        await render()
        expect(titles()).toEqual(['Move to', 'Archive', 'Trash'])
        expect((document.activeElement as HTMLElement).getAttribute('title')).toBe('Archive')
        await escape()
        expect(titles()).toEqual(['Rename', 'Move to'])
        expect((document.activeElement as HTMLElement).getAttribute('title')).toBe('Move to')
        await escape()
        expect(menu()).toBeNull()
        expect(document.activeElement).toBe(trigger)
        fixture.destroy()
    })

    it('should take a base config\'s context menu defaults, which other menus don\'t', async () => {
        const base = signal<NbBaseMenuConfig>({ contextMenu: { submenus: 'drill' } })
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                { provide: NB_BASE_MENU_CONFIG, useValue: base },
                provideNbMenu(),
                provideRouter([])
            ]
        })
        const fixture = TestBed.createComponent(ContextMenuDrillHostComponent)
        const other = TestBed.createComponent(MenuDrillHostComponent)
        other.componentInstance.submenus.set(undefined)
        document.body.appendChild(fixture.nativeElement)
        const render = async () => {
            fixture.detectChanges()
            other.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            await new Promise((resolve) => setTimeout(resolve))
            fixture.detectChanges()
        }
        await render()
        const otherMenu = other.debugElement.query((debug) => debug.componentInstance instanceof NbMenuComponent).componentInstance as NbMenuComponent
        expect(otherMenu.submenus()).toBe('inline')

        const trigger = (fixture.nativeElement as HTMLElement).querySelector('.trigger') as HTMLButtonElement
        trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
        await render()
        const menu = () => document.querySelector('nb-context-menu nb-menu')
        menu()?.querySelector<HTMLElement>('a[title="Move to"]')?.click()
        await render()
        expect(menu()?.querySelector('.menu-back-link')).toBeTruthy()
        fixture.destroy()
        other.destroy()
    })
})

