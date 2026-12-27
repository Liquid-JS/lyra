import { assert } from 'vitest'
import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbLayoutDirection,
    NbLayoutDirectionService,
    NbMenuComponent,
    NbMenuItem,
    NbMenuMode,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class; the menu has room on both sides.
    template: `
    <div class="nb-theme-default" style="position: fixed; top: 1rem; left: 16rem; width: 12rem">
      <nb-menu [items]="items" submenus="flyout" [mode]="mode()" />
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class MenuFlyoutHostComponent {
    readonly mode = signal<NbMenuMode>('menu')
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
        { title: 'Share', children: [{ title: 'Copy link' }, { title: 'Email' }] },
        { title: 'Delete' }
    ]
}

describe('nb-menu flyout submenus', () => {
    let fixture: ComponentFixture<MenuFlyoutHostComponent>
    let host: MenuFlyoutHostComponent

    const element = () => fixture.nativeElement as HTMLElement
    const menu = () => element().querySelector('nb-menu') as HTMLElement
    const link = (title: string) => element().querySelector(`a[title="${title}"]`) as HTMLElement | null
    const flyout = (title: string) => link(title)?.closest('li')?.querySelector<HTMLElement>(':scope > .menu-items')
    const visible = (target?: HTMLElement | null) => !!target && target.getClientRects().length > 0
    const focused = () => (document.activeElement as HTMLElement | null)?.getAttribute('title')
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

    function create() {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([]), provideNbMenu()] })
        fixture = TestBed.createComponent(MenuFlyoutHostComponent)
        host = fixture.componentInstance
        document.body.appendChild(fixture.nativeElement)
    }

    afterEach(() => {
        TestBed.inject(NbLayoutDirectionService).setDirection(NbLayoutDirection.LTR)
        fixture.destroy()
    })

    it('should open a submenu beside the menu, its first item level with its item, without drilling in', async () => {
        create()
        await render()
        expect(menu().classList).toContain('flyout')
        expect(menu().classList).not.toContain('drill')
        expect(visible(flyout('Move to'))).toBe(false)

        link('Move to')?.click()
        await render()
        const submenu = flyout('Move to')
        assert(submenu, 'no submenu')
        expect(visible(submenu)).toBe(true)
        expect(host.items[1].expanded).toBe(true)
        expect(element().querySelector('.menu-back-link')).toBeNull()
        expect(submenu.getAttribute('role')).toBe('menu')
        expect(link('Move to')?.getAttribute('aria-expanded')).toBe('true')

        const menuRect = menu().getBoundingClientRect()
        const rowRect = link('Move to')?.getBoundingClientRect()
        const firstRect = link('Trash')?.getBoundingClientRect()
        assert(rowRect && firstRect)
        // Past the menu's end, not over it.
        expect(submenu.getBoundingClientRect().left).toBeGreaterThanOrEqual(menuRect.right)
        expect(Math.abs(firstRect.top - rowRect.top)).toBeLessThan(1)
    })

    it('should open past the menu\'s start in RTL', async () => {
        create()
        TestBed.inject(NbLayoutDirectionService).setDirection(NbLayoutDirection.RTL)
        await render()
        link('Move to')?.click()
        await render()
        const submenu = flyout('Move to')
        assert(submenu, 'no submenu')
        expect(submenu.getBoundingClientRect().right).toBeLessThanOrEqual(menu().getBoundingClientRect().left)
    })

    it('should keep one flyout open on each level, and close those it opened as it closes', async () => {
        create()
        await render()
        link('Move to')?.click()
        await render()
        link('Projects')?.click()
        await render()
        expect(visible(flyout('Projects'))).toBe(true)

        link('Share')?.click()
        await render()
        expect(visible(flyout('Share'))).toBe(true)
        expect(visible(flyout('Move to'))).toBe(false)
        expect(host.items[1].expanded).toBe(false)
        // The level it opened closed with it, so it opens with nothing open next time.
        expect(host.items[1].children?.[2].expanded).toBe(false)
    })

    it('should open with the arrow towards the end, move through its own items only, and close with the one towards the start and Escape', async () => {
        create()
        await render()
        link('Move to')?.focus()
        await press('ArrowRight')
        expect(visible(flyout('Move to'))).toBe(true)
        // Its first item that isn't disabled.
        expect(focused()).toBe('Archive')
        await press('ArrowDown')
        expect(focused()).toBe('Projects')
        // Round its own items, never to the menu's.
        await press('ArrowDown')
        expect(focused()).toBe('Archive')
        await press('d')
        expect(focused()).toBe('Archive')

        await press('ArrowLeft')
        expect(visible(flyout('Move to'))).toBe(false)
        expect(focused()).toBe('Move to')

        await press('ArrowRight')
        await press('ArrowDown')
        await press('ArrowRight')
        expect(focused()).toBe('Website')
        const escape = await press('Escape')
        expect(escape.defaultPrevented).toBe(true)
        expect(visible(flyout('Projects'))).toBe(false)
        expect(visible(flyout('Move to'))).toBe(true)
        expect(focused()).toBe('Projects')
    })

    it('should open and close with the arrows mirrored in RTL', async () => {
        create()
        TestBed.inject(NbLayoutDirectionService).setDirection(NbLayoutDirection.RTL)
        await render()
        link('Move to')?.focus()
        await press('ArrowLeft')
        expect(focused()).toBe('Archive')
        await press('ArrowRight')
        expect(visible(flyout('Move to'))).toBe(false)
        expect(focused()).toBe('Move to')
    })

    it('should open a submenu as the mouse rests on its item, and not on touch', async () => {
        create()
        await render()
        const rest = async (title: string, pointerType: string) => {
            link(title)?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType }))
            await new Promise((resolve) => setTimeout(resolve, 300))
            await render()
        }
        await rest('Move to', 'touch')
        expect(host.items[1].expanded).toBeFalsy()

        await rest('Move to', 'mouse')
        expect(visible(flyout('Move to'))).toBe(true)
        // Another item of its level closes it.
        await rest('Rename', 'mouse')
        expect(visible(flyout('Move to'))).toBe(false)
    })

    it('should close its flyouts as it goes, e.g. as a context menu closes', async () => {
        create()
        await render()
        link('Move to')?.click()
        await render()
        fixture.destroy()
        expect(host.items[1].expanded).toBe(false)
    })
})
