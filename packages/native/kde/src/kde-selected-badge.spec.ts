import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbMenuComponent, NbMenuItem, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: '<div class="nb-theme-kde"><nb-menu [items]="items" /></div>',
    styleUrl: './kde-selected-badge.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class SidebarMenuComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Inbox', badge: { text: '3', status: 'primary' }, selected: true },
        { title: 'Drafts', badge: { text: '1', status: 'primary' } }
    ]
}

describe('The KDE look\'s menu', () => {
    it('should keep a primary badge apart from the accent of the current item', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme({ name: 'kde' }), provideRouter([]), provideNbMenu()] })
            .createComponent(SidebarMenuComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const [current, other] = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nb-badge'))
        const row = current.closest('a') as HTMLElement
        expect(row.classList.contains('selected')).toBe(true)
        expect(getComputedStyle(current).backgroundColor).not.toBe(getComputedStyle(row).backgroundColor)
        expect(getComputedStyle(current).color).toBe(getComputedStyle(row).backgroundColor)
        // Elsewhere, the accent's own.
        expect(getComputedStyle(other).backgroundColor).toBe(getComputedStyle(row).backgroundColor)
        fixture.destroy()
    })
})
