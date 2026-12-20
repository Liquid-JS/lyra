import { afterNextRender, AfterViewInit, Component, effect, signal, viewChild, viewChildren } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { NbLayoutComponent, NbLayoutColumnComponent } from '../layout/layout.component'
import { NbContextMenuDirective, NbPopoverDirective, NbTooltipDirective, provideNbTheme, provideNbMenu } from '@liquid-js/lyr-core'

type When = 'effect' | 'afterViewInit' | 'afterNextRender'

/** Opens a popover, a tooltip and a row's menu as the page shows, as for a state in the URL, at each point of its start. */
@Component({
    template: `
    <nb-layout>
      <nb-layout-column>
        <button nbPopover="Sort by name" nbPopoverTrigger="noop">Sort</button>
        <button nbTooltip="Add a project" nbTooltipTrigger="noop">Add</button>
        @for (row of rows(); track row) {
          <button [nbContextMenu]="[{ title: 'Open' }]">{{ row }}</button>
        }
      </nb-layout-column>
    </nb-layout>
  `,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbPopoverDirective, NbTooltipDirective, NbContextMenuDirective]
})
class OpenOnStartComponent implements AfterViewInit {
    static when: When = 'effect'

    readonly popover = viewChild.required(NbPopoverDirective)
    readonly tooltip = viewChild.required(NbTooltipDirective)
    readonly menus = viewChildren(NbContextMenuDirective)
    readonly rows = signal(['Annual report', 'Budget'])

    constructor() {
        if (OpenOnStartComponent.when === 'effect') {
            effect(() => this.open())
        }
        if (OpenOnStartComponent.when === 'afterNextRender') {
            afterNextRender(() => this.open())
        }
    }

    ngAfterViewInit() {
        if (OpenOnStartComponent.when === 'afterViewInit') {
            this.open()
        }
    }

    open() {
        this.popover().show()
        this.tooltip().show()
        this.menus()[1]?.show()
    }
}

describe('Overlays opened from code as the page starts', () => {
    let fixture: ComponentFixture<OpenOnStartComponent>

    afterEach(() => fixture.destroy())

    for (const when of ['effect', 'afterViewInit', 'afterNextRender'] as const) {
        it(`should open from ${when}, also before the overlays are built`, async () => {
            TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
            OpenOnStartComponent.when = when
            fixture = TestBed.createComponent(OpenOnStartComponent)
            fixture.detectChanges()
            await fixture.whenStable()

            expect(document.querySelector('nb-popover')?.textContent).toContain('Sort by name')
            expect(document.querySelector('nb-tooltip')?.textContent).toContain('Add a project')
            expect(document.querySelectorAll('nb-context-menu').length).toBe(1)
            expect(fixture.componentInstance.menus()[1].isOpen()).toBe(true)
        })
    }

    it('should close a menu opened from code as its trigger does: on Escape, or on a click elsewhere', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        OpenOnStartComponent.when = 'effect'
        fixture = TestBed.createComponent(OpenOnStartComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const menu = fixture.componentInstance.menus()[1]

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
        fixture.detectChanges()
        expect(menu.isOpen()).toBe(false)

        menu.show()
        fixture.detectChanges()
        document.body.click()
        fixture.detectChanges()
        expect(menu.isOpen()).toBe(false)
    })
})

describe('Overlays closed from code before they are built', () => {
    it('should stay closed when hide() follows show(), and toggle() opens and closes', async () => {
        @Component({
            template: '<button nbPopover="Sort by name" nbPopoverTrigger="noop">Sort</button>',
            imports: [NbPopoverDirective]
        })
        class ToggleOnStartComponent {
            readonly popover = viewChild.required(NbPopoverDirective)

            constructor() {
                effect(() => {
                    this.popover().show()
                    this.popover().hide()
                    this.popover().toggle()
                    this.popover().toggle()
                })
            }
        }

        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(ToggleOnStartComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        expect(document.querySelector('nb-popover')).toBeNull()
        fixture.destroy()
    })
})
