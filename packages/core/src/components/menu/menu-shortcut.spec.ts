import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbContextMenuDirective, NbMenuComponent, NbMenuItem, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem" [attr.dir]="dir()">
      <nb-menu [items]="items" />
      <span class="hint-probe" style="color: var(--text-hint-color)"></span>
    </div>
    <button type="button" [nbContextMenu]="contextItems">Edit</button>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent, NbContextMenuDirective]
})
class MenuShortcutHostComponent {
    readonly dir = signal('ltr')
    readonly items: NbMenuItem[] = [
        { title: 'Save', shortcut: 'Ctrl+S', keyShortcuts: 'Control+S' },
        { title: 'Print', shortcut: 'Ctrl+P' },
        { title: 'Settings', link: '/settings', shortcut: 'Ctrl+,', keyShortcuts: 'Control+,' },
        { title: 'Help', url: 'https://example.com/help', shortcut: 'F1', keyShortcuts: 'F1' },
        { title: 'Rename' }
    ]

    readonly contextItems: NbMenuItem[] = [{ title: 'Copy', shortcut: 'Ctrl+C', keyShortcuts: 'Control+C' }]
}

describe('NbMenuItem shortcut', () => {
    let fixture: ComponentFixture<MenuShortcutHostComponent>

    const link = (title: string) => fixture.nativeElement.querySelector(`nb-menu a[title="${title}"]`) as HTMLElement
    const shortcut = (title: string) => link(title).querySelector('.menu-shortcut') as HTMLElement | null
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        fixture = TestBed.createComponent(MenuShortcutHostComponent)
        await render()
    })

    it('should show the shortcut at the item\'s end, in either direction', async () => {
        for (const dir of ['ltr', 'rtl']) {
            fixture.componentInstance.dir.set(dir)
            await render()
            for (const title of ['Save', 'Settings', 'Help']) {
                const item = link(title).getBoundingClientRect()
                const text = shortcut(title)?.getBoundingClientRect()
                const titleBox = (link(title).querySelector('.menu-title') as HTMLElement).getBoundingClientRect()
                const padding = parseFloat(getComputedStyle(link(title)).paddingInlineEnd)
                expect(text, `${title} ${dir}`).toBeTruthy()
                if (dir === 'ltr') {
                    expect(text?.right, title).toBeCloseTo(item.right - padding, 0)
                    expect(text?.left, title).toBeGreaterThan(titleBox.left)
                } else {
                    expect(text?.left, title).toBeCloseTo(item.left + padding, 0)
                    expect(text?.right, title).toBeLessThan(titleBox.right)
                }
            }
        }
        expect(shortcut('Rename')).toBeNull()
    })

    it('should mute the shortcut by the menu-item-shortcut-* variables', () => {
        const text = shortcut('Save') as HTMLElement
        const style = getComputedStyle(text)
        const hint = getComputedStyle(fixture.nativeElement.querySelector('.hint-probe')).color
        expect(style.color).toBe(hint)
        expect(style.color).not.toBe(getComputedStyle(link('Save')).color)
        expect(style.fontSize).toBe('13px')
        expect(style.fontWeight).toBe('400')
        expect(style.fontStyle).toBe('normal')
        expect(style.marginInlineStart).toBe('24px')
        expect(style.whiteSpace).toBe('nowrap')
    })

    it('should set the shortcut in italics by menu-item-shortcut-text-font-style', () => {
        const theme = fixture.nativeElement.querySelector('.nb-theme-default') as HTMLElement
        theme.style.setProperty('--menu-item-shortcut-text-font-style', 'italic')
        expect(getComputedStyle(shortcut('Save') as HTMLElement).fontStyle).toBe('italic')
        expect(getComputedStyle(link('Save').querySelector('.menu-title') as HTMLElement).fontStyle).toBe('normal')
    })

    it('should give assistive tech keyShortcuts, and read the shown text only without them', () => {
        expect(link('Save').getAttribute('aria-keyshortcuts')).toBe('Control+S')
        expect(shortcut('Save')?.getAttribute('aria-hidden')).toBe('true')
        expect(link('Settings').getAttribute('aria-keyshortcuts')).toBe('Control+,')
        expect(link('Help').getAttribute('aria-keyshortcuts')).toBe('F1')

        expect(link('Print').hasAttribute('aria-keyshortcuts')).toBe(false)
        expect(shortcut('Print')?.hasAttribute('aria-hidden')).toBe(false)
        expect(shortcut('Print')?.textContent).toBe('Ctrl+P')
        expect(link('Rename').hasAttribute('aria-keyshortcuts')).toBe(false)
    })

    it('should show the shortcut in a context menu', async () => {
        ;(fixture.nativeElement.querySelector('button') as HTMLButtonElement).click()
        await render()

        const copy = document.querySelector('nb-context-menu a[title="Copy"]') as HTMLElement
        expect(copy.getAttribute('aria-keyshortcuts')).toBe('Control+C')
        expect(copy.querySelector('.menu-shortcut')?.textContent).toBe('Ctrl+C')
    })
})
