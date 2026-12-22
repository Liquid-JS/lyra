import { Component, ElementRef, viewChild } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { NbLayoutComponent, NbLayoutColumnComponent } from '../layout/layout.component'
import { NbContextMenuDirective, NbPopoverDirective, provideNbTheme, provideNbMenu } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-layout>
      <nb-layout-column>
        <button #sort nbPopover="Sort by name" nbPopoverTrigger="noop">Sort</button>
        <button #filter nbPopover="Filter">Filter</button>
        <div #row tabindex="0" [nbContextMenu]="[{ title: 'Open' }]" nbContextMenuTrigger="contextmenu">Annual report</div>
      </nb-layout-column>
    </nb-layout>
  `,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbPopoverDirective, NbContextMenuDirective]
})
class OpenStateTestComponent {
    readonly sort = viewChild.required<ElementRef<HTMLElement>>('sort')
    readonly filter = viewChild.required<ElementRef<HTMLElement>>('filter')
    readonly row = viewChild.required<ElementRef<HTMLElement>>('row')
    readonly popovers = viewChild.required(NbPopoverDirective)
    readonly menu = viewChild.required(NbContextMenuDirective)
}

describe('The host of an open overlay', () => {
    let fixture: ComponentFixture<OpenStateTestComponent>

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        fixture = TestBed.createComponent(OpenStateTestComponent)
        await render()
    })

    afterEach(() => fixture.destroy())

    it('should have the overlay-open class while its popover is open, whatever the trigger', async () => {
        const sort = fixture.componentInstance.sort().nativeElement
        expect(sort.classList).not.toContain('overlay-open')
        fixture.componentInstance.popovers().show()
        await render()
        expect(sort.classList).toContain('overlay-open')
        // A noop popover's host isn't a disclosure.
        expect(sort.hasAttribute('aria-expanded')).toBe(false)
        fixture.componentInstance.popovers().hide()
        await render()
        expect(sort.classList).not.toContain('overlay-open')

        const filter = fixture.componentInstance.filter().nativeElement
        filter.click()
        await render()
        expect(filter.classList).toContain('overlay-open')
        expect(filter.getAttribute('aria-expanded')).toBe('true')
    })

    it('should have the overlay-open class while its context menu is open', async () => {
        const row = fixture.componentInstance.row().nativeElement
        row.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 50, clientY: 50 }))
        await render()
        expect(row.classList).toContain('overlay-open')
        fixture.componentInstance.menu().hide()
        await render()
        expect(row.classList).not.toContain('overlay-open')
    })
})
