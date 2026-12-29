import { Component, ViewEncapsulation, viewChild } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { NbLayoutComponent, NbLayoutColumnComponent } from '../layout/layout.component'
import {
    NbContextMenuDirective,
    NbMenuComponent,
    NbSidebarComponent,
    provideNbMenu,
    provideNbSidebar,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-layout>
      <nb-sidebar><nb-menu [items]="[{ title: 'Projects' }, { title: 'Reports' }]" /></nb-sidebar>
      <nb-layout-column>
        <button [nbContextMenu]="[{ title: 'Rename' }]" nbContextMenuTrigger="noop">More</button>
      </nb-layout-column>
    </nb-layout>
  `,
    styleUrl: './menu-scoped-variables.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbSidebarComponent, NbMenuComponent, NbContextMenuDirective]
})
class ScopedVariablesComponent {
    readonly menu = viewChild.required(NbContextMenuDirective)
}

describe('Menu theme variables set on one kind of menu', () => {
    let fixture: ComponentFixture<ScopedVariablesComponent>

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideNbSidebar(), provideRouter([])] })
        fixture = TestBed.createComponent(ScopedVariablesComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.componentInstance.menu().show()
        fixture.detectChanges()
        await fixture.whenStable()
    })

    afterEach(() => fixture.destroy())

    const link = (selector: string) => {
        const element = document.querySelector<HTMLElement>(selector)
        if (!element) {
            throw new Error(`no ${selector}`)
        }
        return getComputedStyle(element)
    }

    it('should size context menus apart from the sidebar\'s menu, as the docs show', () => {
        expect(link('nb-context-menu a[title="Rename"]').paddingTop).toBe('6px')
        expect(link('nb-sidebar a[title="Projects"]').paddingTop).toBe('12px')
    })

    it('should lay the sidebar\'s rows out by the sidebar-menu row variables, and leave context menus the menu\'s', async () => {
        const sidebar = document.querySelector('nb-sidebar') as HTMLElement
        const box = (selector: string) => (document.querySelector(selector) as HTMLElement).getBoundingClientRect()
        // Rows apart by their dividers alone.
        const apart = () => box('nb-sidebar a[title="Reports"]').top - box('nb-sidebar a[title="Projects"]').bottom
        const dividers = apart()

        sidebar.style.cssText = `
          --sidebar-menu-item-padding: 5px 9px;
          --sidebar-menu-item-border-radius: 5px;
          --sidebar-menu-items-padding: 7px 4px;
          --sidebar-menu-items-gap: 8px;
        `
        await fixture.whenStable()

        expect(link('nb-sidebar a[title="Projects"]').padding).toBe('5px 9px')
        expect(link('nb-sidebar a[title="Projects"]').borderRadius).toBe('5px')
        expect(link('nb-sidebar nb-menu > .menu-items').padding).toBe('7px 4px')
        expect(apart()).toBe(dividers + 8)
        expect(link('nb-context-menu a[title="Rename"]').paddingTop).toBe('6px')
    })

    it('should colour the sidebar\'s menu by the sidebar-menu variables, and leave context menus the menu\'s', () => {
        expect(link('nb-sidebar a[title="Projects"]').color).toBe('rgb(0, 128, 0)')
        expect(link('nb-context-menu a[title="Rename"]').color).not.toBe('rgb(0, 128, 0)')
    })
})
