import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbIconLibraries,
    NbMenuComponent,
    NbMenuItem,
    NbSidebarComponent,
    NbSidebarFooterComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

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

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-sidebar><nb-sidebar-footer class="short" /></nb-sidebar>
      <nb-sidebar><nb-sidebar-footer class="tall"><p>Next</p><p>Thursday, 19:30</p><p>Harbour Hall</p></nb-sidebar-footer></nb-sidebar>
    </div>
  `,
    styleUrl: './sidebar-compacted.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSidebarComponent, NbSidebarFooterComponent]
})
class FooterHostComponent {}

describe('A sidebar\'s footer', () => {
    it('should be at least sidebar-footer-height tall, and as tall as what it holds', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FooterHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const short = element.querySelector('nb-sidebar-footer.short') as HTMLElement
        const tall = element.querySelector('nb-sidebar-footer.tall') as HTMLElement

        expect(short.offsetHeight).toBe(56)
        expect(tall.offsetHeight).toBeGreaterThan(100)
        expect(tall.scrollHeight).toBe(tall.clientHeight)
        fixture.destroy()
    })
})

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
