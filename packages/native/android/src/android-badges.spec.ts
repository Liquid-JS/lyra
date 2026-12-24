import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import { NbBadgeComponent, NbButtonComponent, NbMenuComponent, type NbMenuItem, NbTabComponent, NbTabsetComponent, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

// Badges on tabs, on a button and in a menu, in the Android look and, for comparison, in Lyra's default theme.
@Component({
    template: `
    @for (theme of ['android', 'default']; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme" style="width: 402px">
        <nb-tabset>
          <nb-tab tabTitle="Chats" badgeText="3" badgeStatus="danger" />
          <nb-tab tabTitle="Calls" badgeDot badgeStatus="danger" />
        </nb-tabset>
        <button nbButton ghost class="with-badge">Mail<nb-badge text="5" status="danger" /></button>
        <nb-menu [items]="items" />
      </div>
    }
  `,
    styleUrl: './android-badges.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTabsetComponent, NbTabComponent, NbButtonComponent, NbBadgeComponent, NbMenuComponent]
})
class BadgesComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Inbox', link: '/inbox', badge: { text: '12', status: 'primary' } },
        { title: 'Starred', link: '/starred', badge: { text: '2' } },
        { title: 'Updates', link: '/updates', badge: { dotMode: true, status: 'danger' } }
    ]
}

describe('The Android look\'s badges', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([{ path: '**', children: [] }])] })
        await TestBed.inject(Router).navigateByUrl('/inbox')
        const fixture = TestBed.createComponent(BadgesComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const find = (theme: string, selector: string) => element.querySelector(`[data-theme="${theme}"] ${selector}`) as HTMLElement
    const size = (badge: HTMLElement) => {
        const { width, height } = badge.getBoundingClientRect()
        return { width: Math.round(width), height: Math.round(height) }
    }

    it('should draw a count on a tab or a button as Material 3\'s large badge: 16dp high, at least as wide, round, label small', () => {
        for (const selector of ['nb-tab-header nb-badge:not(.dot-mode), .tab nb-badge:not(.dot-mode)', '.with-badge nb-badge']) {
            const badge = find('android', selector)
            const style = getComputedStyle(badge)
            expect(size(badge).height, selector).toBe(16)
            expect(size(badge).width, selector).toBeGreaterThanOrEqual(16)
            expect(style.borderRadius, selector).toBe('8px')
            expect(style.fontSize, selector).toBe('11px')
            expect(style.fontWeight, selector).toBe('500')
        }
        expect(getComputedStyle(find('default', '.with-badge nb-badge')).borderRadius).not.toBe('8px')
    })

    it('should draw a dot as Material 3\'s small badge, 6dp across, on a tab and in a menu', () => {
        expect(size(find('android', '.tab nb-badge.dot-mode'))).toEqual({ width: 6, height: 6 })
        expect(size(find('android', 'nb-menu nb-badge.dot-mode'))).toEqual({ width: 6, height: 6 })
    })

    it('should show a count in a menu\'s row as plain label large text in the row\'s colour', () => {
        const items = Array.from(element.querySelectorAll('[data-theme="android"] nb-menu .menu-item')) as HTMLElement[]
        for (const item of items.slice(0, 2)) {
            const badge = item.querySelector('nb-badge') as HTMLElement
            const style = getComputedStyle(badge)
            expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)')
            expect(style.color).toBe(getComputedStyle(badge.parentElement as Element).color)
            expect(style.fontSize).toBe('14px')
            expect(style.lineHeight).toBe('20px')
            expect(style.paddingInlineStart).toBe('0px')
        }
        // Lyra's own theme keeps its badge.
        expect(getComputedStyle(find('default', 'nb-menu nb-badge:not(.dot-mode)')).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })
})
