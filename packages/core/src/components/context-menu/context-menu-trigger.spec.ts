import { assert } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { Component, ElementRef, signal, viewChild } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { NbLayoutComponent, NbLayoutColumnComponent } from '../layout/layout.component'
import { NbContextMenuDirective, NbMenuItem, provideNbTheme, provideNbMenu } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-layout>
      <nb-layout-column>
        <div #row
          class="row"
          tabindex="0"
          style="height: 3rem; width: 20rem"
          [nbContextMenu]="items()"
          nbContextMenuTrigger="contextmenu"
          nbContextMenuPlacement="bottom-start"
          nbContextMenuTag="row">
          Annual report
          <input class="field" aria-label="Name">
        </div>
        <button class="elsewhere">Elsewhere</button>
      </nb-layout-column>
    </nb-layout>
  `,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbContextMenuDirective]
})
class ContextTriggerTestComponent {
    readonly row = viewChild.required<ElementRef<HTMLElement>>('row')
    readonly menu = viewChild.required(NbContextMenuDirective)
    readonly items = signal<NbMenuItem[]>([{ title: 'Open' }, { title: 'Rename' }])
}

describe('NbContextMenuDirective with the contextmenu trigger', () => {
    let fixture: ComponentFixture<ContextTriggerTestComponent>
    let row: HTMLElement

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const menu = () => document.querySelector('nb-context-menu')
    const menuRect = () => {
        const element = menu()
        assert(element, 'the menu is closed')
        return element.getBoundingClientRect()
    }
    const rightClick = (target: Element, x: number, y: number) => {
        const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 2 })
        target.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x, clientY: y, button: 2, pointerType: 'mouse' }))
        target.dispatchEvent(event)
        return event
    }
    const touch = (type: string, target: Element, x: number, y: number) =>
        target.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerType: 'touch', pointerId: 7 }))
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        fixture = TestBed.createComponent(ContextTriggerTestComponent)
        await render()
        row = fixture.componentInstance.row().nativeElement
    })

    afterEach(() => fixture.destroy())

    it('should open at the pointer on a right click, instead of the browser menu', async () => {
        const event = rightClick(row, 120, 80)
        await render()

        expect(event.defaultPrevented).toBe(true)
        expect(menuRect().left).toBeCloseTo(120, 0)
        expect(menuRect().top).toBeCloseTo(80, 0)
        // A row isn't a disclosure button.
        expect(row.hasAttribute('aria-expanded')).toBe(false)
    })

    it('should open above and before a pointer near the bottom end of the window, where it fits', async () => {
        const x = window.innerWidth - 20
        const y = window.innerHeight - 20
        rightClick(row, x, y)
        await render()

        expect(menuRect().right).toBeCloseTo(x, 0)
        expect(menuRect().bottom).toBeCloseTo(y, 0)
    })

    it('should stay in a phone\'s window when it fits on neither side of the finger', async () => {
        await page.viewport(390, 844)
        // A menu as wide as a theme's, whose titles don't wrap.
        const style = document.head.appendChild(document.createElement('style'))
        style.textContent = 'nb-context-menu { width: 15rem }'
        try {
            touch('pointerdown', row, 195, 80)
            await wait(600)
            await render()

            expect(menuRect().width).toBe(240)
            expect(menuRect().left).toBeGreaterThanOrEqual(0)
            expect(menuRect().right).toBeLessThanOrEqual(390)
        } finally {
            touch('pointerup', row, 195, 80)
            style.remove()
            await page.viewport(1280, 800)
        }
    })

    it('should move to the pointer of another right click on the host, and close on one elsewhere', async () => {
        rightClick(row, 120, 80)
        await render()
        rightClick(row, 200, 90)
        await render()
        expect(menuRect().left).toBeCloseTo(200, 0)

        const elsewhere = fixture.nativeElement.querySelector('.elsewhere')
        const event = rightClick(elsewhere, 300, 300)
        await render()
        expect(menu()).toBeNull()
        // The browser's own menu shows there.
        expect(event.defaultPrevented).toBe(false)
    })

    it('should close on a click elsewhere, on Escape and when an item is chosen, as the click trigger does', async () => {
        const elsewhere = fixture.nativeElement.querySelector('.elsewhere')

        rightClick(row, 120, 80)
        await render()
        elsewhere.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
        elsewhere.click()
        await render()
        expect(menu()).toBeNull()

        rightClick(row, 120, 80)
        await render()
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
        await render()
        expect(menu()).toBeNull()

        rightClick(row, 120, 80)
        await render()
        const item = document.querySelector<HTMLElement>('nb-context-menu a[title="Rename"]')
        assert(item, 'no item')
        item.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
        item.click()
        await render()
        expect(menu()).toBeNull()
    })

    it('should open at a touch held still for half a second, unless the finger moves or lifts first', async () => {
        touch('pointerdown', row, 100, 70)
        await wait(300)
        touch('pointerup', row, 100, 70)
        await wait(300)
        expect(menu()).toBeNull()

        touch('pointerdown', row, 100, 70)
        await wait(200)
        touch('pointermove', row, 100, 90)
        await wait(400)
        expect(menu()).toBeNull()

        touch('pointerdown', row, 100, 70)
        await wait(200)
        touch('pointermove', row, 103, 72)
        await wait(400)
        await render()
        expect(menuRect().left).toBeCloseTo(100, 0)
        expect(menuRect().top).toBeCloseTo(70, 0)

        // Android's own contextmenu event and the click as the finger lifts neither move nor close it.
        const native = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 150, clientY: 75 })
        row.dispatchEvent(native)
        touch('pointerup', row, 103, 72)
        row.click()
        await render()
        expect(native.defaultPrevented).toBe(true)
        expect(menuRect().left).toBeCloseTo(100, 0)
    })

    it('should open at the host with the ContextMenu key or Shift+F10, with the focus on its first item', async () => {
        for (const init of [{ key: 'ContextMenu' }, { key: 'F10', shiftKey: true }]) {
            row.focus()
            const event = new KeyboardEvent('keydown', { ...init, bubbles: true, cancelable: true })
            row.dispatchEvent(event)
            await render()
            await wait(0)

            expect(event.defaultPrevented).toBe(true)
            const rowRect = row.getBoundingClientRect()
            expect(menuRect().left).toBeCloseTo(rowRect.left, 0)
            expect(menuRect().top).toBeGreaterThanOrEqual(rowRect.bottom)
            expect(document.activeElement?.getAttribute('title')).toBe('Open')

            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
            await render()
            expect(menu()).toBeNull()
            expect(document.activeElement).toBe(row)
        }
    })

    it('should leave a press on the host to the browser, so a clicked host takes the focus', async () => {
        const press = new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' })
        row.dispatchEvent(press)
        expect(press.defaultPrevented).toBe(false)

        await userEvent.click(row)
        await render()
        expect(document.activeElement).toBe(row)
        expect(menu()).toBeNull()
    })

    it('should not open on a plain click, nor in a text field, nor without items', async () => {
        row.click()
        await render()
        expect(menu()).toBeNull()

        const field = fixture.nativeElement.querySelector('.field')
        const inField = rightClick(field, 150, 80)
        await render()
        expect(menu()).toBeNull()
        expect(inField.defaultPrevented).toBe(false)

        fixture.componentInstance.items.set([])
        await render()
        const empty = rightClick(row, 120, 80)
        await render()
        expect(menu()).toBeNull()
        expect(empty.defaultPrevented).toBe(false)
    })
})
