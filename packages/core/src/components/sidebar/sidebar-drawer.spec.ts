import { Component, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutHeaderComponent,
    NbSidebarComponent,
    provideNbTheme,
    provideNbSidebar
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout>
        <nb-layout-header fixed>Acme <button class="toggle" type="button">Menu</button></nb-layout-header>
        <nb-sidebar fixed drawer tag="drawer" [state]="state()"><a href="#home">Home</a></nb-sidebar>
        <nb-layout-column>Page</nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './sidebar-drawer.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutHeaderComponent, NbSidebarComponent]
})
class DrawerHostComponent {
    readonly state = signal<'expanded' | 'collapsed'>('expanded')
}

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-layout>
        <nb-layout-header fixed>Acme <button class="toggle" type="button">Menu</button></nb-layout-header>
        <nb-sidebar fixed [closeOnNavigation]="closes()" tag="menu" [state]="state()"><a href="#home">Home</a></nb-sidebar>
        <nb-layout-column>Page</nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './sidebar-drawer.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutHeaderComponent, NbSidebarComponent]
})
class OverlayHostComponent {
    readonly state = signal<'expanded' | 'collapsed'>('collapsed')
    readonly closes = signal(true)
}

describe('nb-sidebar drawer', () => {
    it('should lie over a fixed header while it\'s open, from the top of the screen', async () => {
        TestBed.configureTestingModule({ imports: [DrawerHostComponent],
            providers: [provideNbTheme(), provideNbSidebar()] })
        const fixture = TestBed.createComponent(DrawerHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        const sidebar = element.querySelector('nb-sidebar') as HTMLElement
        const header = element.querySelector('nb-layout-header') as HTMLElement
        expect(sidebar.classList).toContain('drawer')
        expect(sidebar.getBoundingClientRect().top).toBe(0)
        expect(Number(getComputedStyle(sidebar).zIndex)).toBeGreaterThan(Number(getComputedStyle(header).zIndex))
        const { left, width } = sidebar.getBoundingClientRect()
        expect(document.elementFromPoint(left + width / 2, header.getBoundingClientRect().height / 2)?.closest('nb-sidebar')).toBe(sidebar)

        // Closed, a fixed sidebar is under the header again.
        fixture.componentInstance.state.set('collapsed')
        fixture.detectChanges()
        await fixture.whenStable()
        expect(sidebar.classList).not.toContain('drawer')
        fixture.destroy()
    })

    it('should close on Escape, giving the focus back to its toggle', async () => {
        TestBed.configureTestingModule({ imports: [DrawerHostComponent],
            providers: [provideNbTheme(), provideNbSidebar()] })
        const fixture = TestBed.createComponent(DrawerHostComponent)
        fixture.componentInstance.state.set('collapsed')
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const element: HTMLElement = fixture.nativeElement
        const toggle = element.querySelector('button.toggle') as HTMLButtonElement
        toggle.focus()
        fixture.componentInstance.state.set('expanded')
        fixture.detectChanges()
        await fixture.whenStable()
        const sidebar = element.querySelector('nb-sidebar') as HTMLElement
        expect(sidebar.classList).toContain('drawer');
        (element.querySelector('nb-sidebar a') as HTMLAnchorElement).focus()

        document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
        fixture.detectChanges()
        await fixture.whenStable()
        expect(sidebar.classList).not.toContain('drawer')
        expect(document.activeElement).toBe(toggle)
        fixture.destroy()
    })

    it('should close a fixed sidebar that closes itself on navigation on Escape too, and only such a one', async () => {
        TestBed.configureTestingModule({ imports: [OverlayHostComponent],
            providers: [provideNbTheme(), provideNbSidebar()] })
        const fixture = TestBed.createComponent(OverlayHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const element: HTMLElement = fixture.nativeElement
        const sidebar = element.querySelector('nb-sidebar') as HTMLElement
        const toggle = element.querySelector('button.toggle') as HTMLButtonElement
        const escape = async () => {
            document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
            fixture.detectChanges()
            await fixture.whenStable()
        }
        toggle.focus()
        fixture.componentInstance.state.set('expanded')
        fixture.detectChanges()
        await fixture.whenStable()
        expect(sidebar.classList).toContain('expanded')
        expect(sidebar.classList).not.toContain('drawer');
        (element.querySelector('nb-sidebar a') as HTMLAnchorElement).focus()

        await escape()
        expect(sidebar.classList).toContain('collapsed')
        expect(document.activeElement).toBe(toggle)

        // One that stays open otherwise stays open on Escape too.
        fixture.componentInstance.closes.set(false)
        fixture.componentInstance.state.set('collapsed')
        fixture.detectChanges()
        fixture.componentInstance.state.set('expanded')
        fixture.detectChanges()
        await fixture.whenStable()
        await escape()
        expect(sidebar.classList).toContain('expanded')
        fixture.destroy()
    })
})
