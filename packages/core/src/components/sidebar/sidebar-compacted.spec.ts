import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbIconLibraries, NbMenuComponent, NbMenuItem, NbSidebarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-sidebar state="compacted"><nb-menu [items]="items" /></nb-sidebar>
    </div>
  `,
    styleUrl: './sidebar-compacted.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent, NbSidebarComponent]
})
class CompactedHostComponent {
    readonly items: NbMenuItem[] = [{ title: 'Home', icon: 'home-outline' }]
}

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-sidebar><nb-menu [items]="items" /><p class="after">After the menu</p></nb-sidebar>
      <nb-sidebar class="alone"><nb-menu [items]="items" /></nb-sidebar>
    </div>
  `,
    styleUrl: './sidebar-compacted.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent, NbSidebarComponent]
})
class MenuAndMoreHostComponent {
    readonly items: NbMenuItem[] = [{ title: 'Home' }, { title: 'Settings' }]
}

describe('A sidebar\'s menu', () => {
    it('should keep what follows it below its last item, and reach the bottom alone', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(MenuAndMoreHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const items = element.querySelectorAll('nb-sidebar:not(.alone) .menu-item')
        const last = (items[items.length - 1] as HTMLElement).getBoundingClientRect()
        const after = (element.querySelector('.after') as HTMLElement).getBoundingClientRect()

        expect(after.top).toBeGreaterThanOrEqual(last.bottom)
        expect(getComputedStyle(element.querySelector('nb-sidebar.alone nb-menu') as HTMLElement).marginBottom).toBe('-20px')
        fixture.destroy()
    })
})

describe('A compacted sidebar', () => {
    it('should show its menu\'s icons whole, centred across it', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const icons = TestBed.inject(NbIconLibraries)
        icons.registerSvgPack('test', { 'home-outline': '<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z"/></svg>' })
        icons.setDefaultPack('test')
        const fixture = TestBed.createComponent(CompactedHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const sidebar = (element.querySelector('nb-sidebar') as HTMLElement).getBoundingClientRect()
        const icon = (element.querySelector('.menu-icon') as HTMLElement).getBoundingClientRect()

        expect(icon.width).toBeCloseTo(20, 0)
        expect(icon.left + icon.width / 2).toBeCloseTo(sidebar.left + sidebar.width / 2, 0)
        fixture.destroy()
    })
})
