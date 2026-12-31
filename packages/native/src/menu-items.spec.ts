import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { userEvent } from 'vitest/browser'

import { NbMenuComponent, type NbMenuItem, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// A menu of plain, disabled and checkable items in each look's context menu, and in its sidebar's place.
@Component({
    template: `
    <div dir="ltr">
      @for (look of looks; track look) {
        <div [class]="'nb-theme-' + look" [attr.data-look]="look">
          <nb-context-menu style="display: block">
            <nb-menu [items]="items" />
          </nb-context-menu>
          <nb-sidebar style="display: block">
            <nb-menu [items]="items" />
          </nb-sidebar>
        </div>
      }
    </div>
  `,
    styleUrl: './menu-items.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class MenuItemsComponent {
    readonly looks = LOOKS
    readonly items: NbMenuItem[] = [
        { title: 'Copy' },
        { title: 'Paste', disabled: true },
        { title: 'Share', icon: { icon: 'close-outline', pack: 'essentials' } },
        { title: '', divider: true },
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Date', ariaRole: 'radio', checked: false },
        { title: '', divider: true },
        { title: 'Word wrap', checked: true },
        { title: 'Line numbers', checked: false }
    ]
}

async function render() {
    TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
    const fixture = TestBed.createComponent(MenuItemsComponent)
    document.body.appendChild(fixture.nativeElement)
    fixture.detectChanges()
    await fixture.whenStable()
    const element = fixture.nativeElement as HTMLElement
    const item = (look: string, where: string, title: string) => {
        const link = element.querySelector<HTMLElement>(`[data-look="${look}"] ${where} a[title="${title}"]`)
        expect(link, `${look} ${where} ${title}`).toBeTruthy()
        return link as HTMLElement
    }
    return { fixture, item }
}

describe('A disabled menu item in each look', () => {
    it('should keep its disabled colour and draw no hover fill or outline under the pointer', async () => {
        const { fixture, item } = await render()
        for (const look of LOOKS) {
            // The pointer highlights an item that isn't disabled.
            const enabled = item(look, 'nb-context-menu', 'Copy')
            const idle = getComputedStyle(enabled)
            const [idleBackground, idleShadow] = [idle.backgroundColor, idle.boxShadow]
            await userEvent.hover(enabled)
            const hovered = getComputedStyle(enabled)
            expect(hovered.backgroundColor !== idleBackground || hovered.boxShadow !== idleShadow, look).toBe(true)

            for (const where of ['nb-context-menu', 'nb-sidebar']) {
                const disabled = item(look, where, 'Paste')
                const before = getComputedStyle(disabled)
                const [color, background, shadow] = [before.color, before.backgroundColor, before.boxShadow]
                await userEvent.hover(disabled)
                const after = getComputedStyle(disabled)
                expect(after.backgroundColor, `${look} ${where}`).toBe(background)
                expect(after.color, `${look} ${where}`).toBe(color)
                expect(after.boxShadow, `${look} ${where}`).toBe(shadow)
            }
        }
        fixture.destroy()
    })
})

describe('Check and radio menu items in each look', () => {
    it('should show the mark at the item\'s start: Breeze\'s boxes in KDE, a dot for a radio in Windows, a check elsewhere', async () => {
        const { fixture, item } = await render()
        const mark = (look: string, title: string) => item(look, 'nb-context-menu', title).querySelector('.menu-checkmark') as HTMLElement
        for (const look of LOOKS) {
            const link = item(look, 'nb-context-menu', 'Word wrap')
            const title = link.querySelector('.menu-title') as HTMLElement
            expect(mark(look, 'Word wrap').getBoundingClientRect().right, look).toBeLessThanOrEqual(title.getBoundingClientRect().left)
            // The titles of the level line up after the marks' column.
            expect(item(look, 'nb-context-menu', 'Copy').querySelector('.menu-title')?.getBoundingClientRect().left, look)
                .toBeCloseTo(title.getBoundingClientRect().left, 0)

            // GNOME's menus show no icons: the title takes the icon's place.
            if (look === 'gnome') {
                expect(item(look, 'nb-context-menu', 'Share').querySelector('.menu-title')?.getBoundingClientRect().left)
                    .toBeCloseTo(title.getBoundingClientRect().left, 0)
            }

            const radio = mark(look, 'Name')
            const dot = getComputedStyle(radio, '::before').content
            const check = getComputedStyle(radio.querySelector('svg') as SVGElement).display
            const unchecked = getComputedStyle(mark(look, 'Line numbers'))
            if (look === 'kde') {
                // A box or a circle, unchecked ones too; a dot in a checked radio.
                expect(unchecked.visibility).toBe('visible')
                expect(unchecked.borderTopWidth).toBe('1px')
                expect(getComputedStyle(mark(look, 'Line numbers').querySelector('svg') as SVGElement).visibility).toBe('hidden')
                expect(getComputedStyle(radio).borderTopLeftRadius).toBe('50%')
                expect(getComputedStyle(mark(look, 'Date')).visibility).toBe('visible')
                expect([dot, check]).toEqual(['""', 'none'])
            } else if (look === 'windows') {
                expect(unchecked.visibility).toBe('hidden')
                expect([dot, check]).toEqual(['""', 'none'])
            } else {
                expect(unchecked.visibility, look).toBe('hidden')
                expect(unchecked.borderTopWidth, look).toBe('0px')
                expect([dot, check], look).toEqual(['none', 'inline'])
            }
        }
        fixture.destroy()
    })
})
