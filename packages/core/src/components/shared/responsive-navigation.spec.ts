import { Component, signal } from '@angular/core'
import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import {
    NbDialogService,
    NbIconLibraries,
    NbRouteTab,
    NbThemeService,
    NbRouteTabsetComponent,
    NbActionComponent,
    NbActionsComponent,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    NbShownBelowDirective,
    NbShownAboveDirective,
    NbSidebarComponent,
    provideNbTheme,
    provideNbSidebar,
    provideNbDialog
} from '@liquid-js/lyr-core'

const tabs: NbRouteTab[] = [
    { title: 'Today', route: '/today', icon: 'home-outline' },
    { title: 'Inbox', route: '/inbox', icon: 'email-outline', badgeText: '3', badgeStatus: 'danger' }
]

@Component({
    template: `
        <nb-route-tabset class="header-tabs" [tabs]="tabs" outlet="false" collapse="menu" below="md" (tabChange)="picked.set($event.title)" />
        <nb-route-tabset class="bar" [tabs]="tabs" outlet="false" appearance="bar" />
        <nb-actions collapse="menu" below="md">
            <nb-action class="search" icon="search-outline" title="Search" (click)="searched.set(true)" />
            <nb-action class="own"><span>JD</span></nb-action>
        </nb-actions>
    `,
    imports: [NbRouteTabsetComponent, NbActionComponent, NbActionsComponent]
})
class NavigationHostComponent {
    readonly tabs = tabs
    readonly searched = signal(false)
    readonly picked = signal<string | undefined>(undefined)
}

@Component({
    template: `
        <nb-layout>
            <nb-sidebar responsive drawer [collapsedBreakpoints]="['xs', 'is', 'sm']">Menu</nb-sidebar>
            <nb-layout-column>Page</nb-layout-column>
            <nb-layout-footer fixed *nbShownBelow="'md'">Tabs</nb-layout-footer>
            <nb-layout-header><span class="wide" *nbShownAbove="'md'">Tabs</span></nb-layout-header>
        </nb-layout>
    `,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbLayoutFooterComponent, NbLayoutHeaderComponent, NbShownBelowDirective, NbShownAboveDirective, NbSidebarComponent]
})
class LayoutHostComponent {}

@Component({ template: '<div class="sheet-content">Details</div>' })
class SheetContentComponent {}

describe('responsive navigation', () => {
    const width = (pixels: number) => TestBed.inject(NbThemeService).changeWindowWidth(pixels)

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbSidebar(), provideNbDialog(), provideRouter([])]
        })
        TestBed.inject(NbIconLibraries).setDefaultPack('essentials')
    })

    it('should fold header tabs and titled actions into menus below their breakpoint', () => {
        const fixture = TestBed.createComponent(NavigationHostComponent)
        const element: HTMLElement = fixture.nativeElement
        width(1200)
        fixture.detectChanges()
        expect(element.querySelector('.header-tabs .route-tabset')).not.toBeNull()
        expect(element.querySelector('.header-tabs .menu-button')).toBeNull()
        expect(element.querySelector('nb-action.search')?.classList.contains('folded')).toBe(false)
        expect(element.querySelector('nb-action.more')).toBeNull()

        width(400)
        fixture.detectChanges()
        expect(element.querySelector('.header-tabs .route-tabset')).toBeNull()
        expect(element.querySelector('.header-tabs .menu-button')?.getAttribute('aria-label')).toBe('Menu')
        expect(element.querySelector('nb-action.search')?.classList.contains('folded')).toBe(true)
        expect(element.querySelector('nb-action.own')?.classList.contains('folded')).toBe(false)
        expect(element.querySelector('nb-action.more')).not.toBeNull()
    })

    it('should tell which tab was picked from the menu the tabs fold into, as for a tab clicked', async () => {
        // The tabs' pages aren't routes here.
        vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true)
        const fixture = TestBed.createComponent(NavigationHostComponent)
        const element: HTMLElement = fixture.nativeElement
        width(400)
        fixture.detectChanges()
        // The menu loads once the page is idle; a slow machine may not have it by the time the button is pressed.
        for (const block of await fixture.getDeferBlocks()) {
            await block.render(DeferBlockState.Complete)
        }
        fixture.detectChanges()
        ;(element.querySelector('.header-tabs .menu-button') as HTMLElement).click()
        fixture.detectChanges()
        await fixture.whenStable()
        const item = [...document.querySelectorAll<HTMLElement>('nb-context-menu .menu-title')].find((title) => title.textContent?.trim() === 'Inbox')
        ;(item?.closest('a') as HTMLElement).click()
        fixture.detectChanges()
        expect(fixture.componentInstance.picked()).toBe('Inbox')
    })

    it('should run a folded action from its menu, with the focus back on the menu\'s button', async () => {
        const fixture = TestBed.createComponent(NavigationHostComponent)
        const element: HTMLElement = fixture.nativeElement
        document.body.appendChild(element)
        width(400)
        fixture.detectChanges()
        for (const block of await fixture.getDeferBlocks()) {
            await block.render(DeferBlockState.Complete)
        }
        fixture.detectChanges()
        const more = element.querySelector('nb-actions .more-button') as HTMLElement
        more.click()
        fixture.detectChanges()
        await fixture.whenStable()
        const item = [...document.querySelectorAll<HTMLElement>('nb-context-menu .menu-title')].find((title) => title.textContent?.trim() === 'Search')
        ;(item?.closest('a') as HTMLElement).click()
        fixture.detectChanges()
        expect(fixture.componentInstance.searched()).toBe(true)
        expect(document.activeElement).toBe(more)
        element.remove()
    })

    it('should open the folded actions\' menu pressed before it loaded, once it has', async () => {
        TestBed.resetTestingModule()
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbSidebar(), provideNbDialog(), provideRouter([])],
            deferBlockBehavior: DeferBlockBehavior.Manual
        })
        TestBed.inject(NbIconLibraries).setDefaultPack('essentials')
        const fixture = TestBed.createComponent(NavigationHostComponent)
        const element: HTMLElement = fixture.nativeElement
        document.body.appendChild(element)
        width(400)
        fixture.detectChanges()
        const placeholder = element.querySelector('nb-actions .more-button') as HTMLElement
        placeholder.click()
        fixture.detectChanges()
        expect(document.querySelector('nb-context-menu')).toBeNull()

        for (const block of await fixture.getDeferBlocks()) {
            await block.render(DeferBlockState.Complete)
        }
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const button = element.querySelector('nb-actions .more-button') as HTMLElement
        expect(button).not.toBe(placeholder)
        expect(button.getAttribute('aria-expanded')).toBe('true')
        expect(document.querySelectorAll('nb-context-menu .menu-title')).not.toHaveLength(0)
        element.remove()
    })

    it('should show a bar with its tabs sharing the width and a badge on the icon', () => {
        const fixture = TestBed.createComponent(NavigationHostComponent)
        width(400)
        fixture.detectChanges()
        const bar = (fixture.nativeElement as HTMLElement).querySelector('nb-route-tabset.bar') as HTMLElement
        expect(bar.classList.contains('appearance-bar')).toBe(true)
        expect(bar.querySelectorAll('.route-tab')).toHaveLength(2)
        expect(bar.querySelector('.tab-icon nb-badge')?.textContent?.trim()).toBe('3')
    })

    it('should show a footer only below its breakpoint, and a drawer with a backdrop that closes it', () => {
        const fixture = TestBed.createComponent(LayoutHostComponent)
        width(1200)
        fixture.detectChanges()
        const element: HTMLElement = fixture.nativeElement
        expect(element.querySelector('nb-layout-footer')).toBeNull()
        expect(element.querySelector('.wide')).not.toBeNull()

        width(400)
        fixture.detectChanges()
        expect(element.querySelector('nb-layout-footer')).not.toBeNull()
        expect(element.querySelector('.wide')).toBeNull()
        const sidebar = element.querySelector('nb-sidebar') as HTMLElement
        expect(sidebar.querySelector('.drawer-backdrop')).toBeNull()

        ;(fixture.debugElement.query((debug) => debug.name === 'nb-sidebar').componentInstance as { expand(): void }).expand()
        fixture.detectChanges()
        const backdrop = sidebar.querySelector('.drawer-backdrop') as HTMLElement
        expect(backdrop).not.toBeNull()
        backdrop.click()
        fixture.detectChanges()
        expect(sidebar.querySelector('.drawer-backdrop')).toBeNull()
    })

    it('should open a sheet at the bottom, as wide as the screen up to its limit', async () => {
        const ref = TestBed.inject(NbDialogService).open(SheetContentComponent, { sheet: true })
        await new Promise((resolve) => setTimeout(resolve))
        const container = document.querySelector('nb-dialog-container') as HTMLElement
        expect(container.classList.contains('sheet')).toBe(true)
        // Once it has slid up into place.
        await Promise.all((container.parentElement?.getAnimations() ?? []).map((animation) => animation.finished))
        expect(container.getBoundingClientRect().bottom).toBeCloseTo(window.innerHeight, 0)
        ref.close()
    })
})
