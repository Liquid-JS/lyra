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
