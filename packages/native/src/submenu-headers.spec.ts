import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { assert } from 'vitest'

import { NbMenuComponent, type NbMenuItem, type NbMenuSubmenus, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

/** How each look's context menus open submenus, as its look sets them. */
const SUBMENUS: Record<(typeof LOOKS)[number], NbMenuSubmenus> = {
    default: 'drill',
    android: 'drill',
    gnome: 'drill',
    ios: 'stack',
    kde: 'drill',
    macos: 'drill',
    windows: 'drill'
}

// Each look's context menu, with a submenu to open.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look" style="width: 20rem">
        <nb-context-menu style="display: block">
          <nb-menu [items]="items[look]" [submenus]="submenus[look]" />
        </nb-context-menu>
      </div>
    }
  `,
    styleUrl: './submenu-chevrons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class SubmenuHeadersComponent {
    readonly looks = LOOKS
    readonly submenus = SUBMENUS
    readonly items = Object.fromEntries(LOOKS.map((look) => [look, [
        { title: 'Copy link' },
        { title: 'Move to', children: [{ title: 'Archive' }, { title: 'Trash' }] },
        { title: 'Delete' }
    ]])) as Record<(typeof LOOKS)[number], NbMenuItem[]>
}

describe('A submenu\'s header', () => {
    async function render() {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        const fixture = TestBed.createComponent(SubmenuHeadersComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        for (const look of LOOKS) {
            element.querySelector<HTMLElement>(`[data-look="${look}"] a[title="Move to"]`)?.click()
        }
        fixture.detectChanges()
        await fixture.whenStable()
        await new Promise((resolve) => requestAnimationFrame(resolve))
        element.getAnimations({ subtree: true }).forEach((animation) => animation.finish())
        const parts = (look: string) => {
            const menu = element.querySelector(`[data-look="${look}"] nb-menu`)
            const row = menu?.querySelector<HTMLElement>('.menu-back')
            const link = row?.querySelector<HTMLElement>('.menu-back-link')
            const title = link?.querySelector<HTMLElement>('.menu-back-title')
            const item = menu?.querySelector<HTMLElement>(':scope > .menu-items:not(.menu-behind) > .menu-item:not(.menu-back) > a')
            expect(row && link && title && item, `${look}: no header`).toBeTruthy()
            return {
                menu: menu as HTMLElement,
                row: getComputedStyle(row as HTMLElement),
                link: getComputedStyle(link as HTMLElement),
                title: getComputedStyle(title as HTMLElement),
                item: getComputedStyle(item as HTMLElement),
                card: menu?.querySelector<HTMLElement>(':scope > .menu-stack'),
                behind: menu?.querySelector<HTMLElement>(':scope > .menu-behind')
            }
        }
        return { fixture, parts }
    }

    it('should be the item on a glass card over the dimmed menu in iOS, a separator under it', async () => {
        const { fixture, parts } = await render()
        const ios = parts('ios')
        assert(ios.card && ios.behind, 'the iOS submenu isn\'t stacked')
        // A hairline, 0.5pt, which a screen at 1x draws as a pixel.
        expect(parseFloat(ios.row.borderBottomWidth)).toBeGreaterThan(0)
        expect(parseFloat(ios.row.borderBottomWidth)).toBeLessThanOrEqual(1)
        expect(ios.title.fontWeight).toBe('600')
        // The item's chevron, turned down, at the row's end.
        expect(ios.card.querySelector('.menu-back-link > :last-child')?.classList).toContain('expand-state')
        const card = getComputedStyle(ios.card)
        const menu = getComputedStyle(ios.menu.closest('nb-context-menu') as HTMLElement)
        expect(card.backgroundColor).toBe(menu.backgroundColor)
        expect(card.backdropFilter).toBe(menu.backdropFilter)
        expect(card.borderRadius).toBe(menu.borderRadius)
        expect(Number(getComputedStyle(ios.behind).opacity)).toBeCloseTo(0.45)
        fixture.destroy()
    })

    it('should be the back arrow and the title in title small over a divider in Android, as Material\'s navigation', async () => {
        const { fixture, parts } = await render()
        const android = parts('android')
        expect([android.link.fontSize, android.link.lineHeight, android.title.fontWeight]).toEqual(['14px', '20px', '500'])
        // Set apart from the items, in body large.
        expect([android.item.fontSize, android.item.fontWeight]).toEqual(['16px', '400'])
        expect(android.row.borderBottomWidth).toBe('1px')
        fixture.destroy()
    })

    it('should be a row like the items, without a divider, in the other looks', async () => {
        const { fixture, parts } = await render()
        for (const look of ['default', 'gnome', 'kde', 'macos', 'windows']) {
            const { row, link, item, card } = parts(look)
            expect(card, look).toBeNull()
            expect(row.borderBottomWidth, look).toBe('0px')
            expect([link.fontSize, link.lineHeight], look).toEqual([item.fontSize, item.lineHeight])
        }
        fixture.destroy()
    })
})
