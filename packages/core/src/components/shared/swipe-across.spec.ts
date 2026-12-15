import { Component, signal } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbTabsetComponent,
    NbTabComponent,
    provideNbTheme,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbSidebarComponent,
    provideNbSidebar
} from '@liquid-js/lyr-core'

/** A finger on `target` at each point in turn, 16 ms apart. */
function swipe(target: Element, points: Array<[number, number]>) {
    let time = performance.now()
    const touch = ([clientX, clientY]: [number, number]) => new Touch({ identifier: 1, target, clientX, clientY })
    const fire = (type: string, point: [number, number], touches: Touch[]) => {
        const event = new TouchEvent(type, { bubbles: true, cancelable: true, touches, changedTouches: [touch(point)] })
        Object.defineProperty(event, 'timeStamp', { value: time })
        target.dispatchEvent(event)
    }
    fire('touchstart', points[0], [touch(points[0])])
    for (const point of points.slice(1)) {
        time += 16
        fire('touchmove', point, [touch(point)])
    }
    time += 16
    fire('touchend', points[points.length - 1], [])
}

@Component({
    template: `
    <div [dir]="dir()">
      <nb-tabset [swipe]="swipe()">
        <nb-tab tabTitle="Users"><p class="content">Users</p></nb-tab>
        <nb-tab tabTitle="Orders" disabled><p class="content">Orders</p></nb-tab>
        <nb-tab tabTitle="Transactions">
          <div class="wide" style="overflow-x: auto; width: 200px"><div style="width: 600px">Table</div></div>
        </nb-tab>
      </nb-tabset>
    </div>
  `,
    imports: [NbTabsetComponent, NbTabComponent]
})
class TabsHostComponent {
    readonly swipe = signal(true)
    readonly dir = signal<'ltr' | 'rtl'>('ltr')
}

describe('Swiping a tabset', () => {
    const create = async () => {
        TestBed.configureTestingModule({ imports: [TabsHostComponent], providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(TabsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const selected = () => element.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim()
        const content = () => element.querySelector('nb-tab.content-active') ?? element.querySelector('nb-tabset') as Element
        const settle = async () => {
            fixture.detectChanges()
            await fixture.whenStable()
        }
        return { fixture, element, selected, content, settle }
    }

    it('should select the next tab past a disabled one, and the previous, by the page\'s direction', async () => {
        const { fixture, selected, content, settle } = await create()
        await expect.poll(selected).toBe('Users')

        // Dragged toward the start, the next tab comes in.
        swipe(content(), [[300, 100], [260, 102], [200, 104]])
        await settle()
        expect(selected()).toBe('Transactions')
        // There's none after the last.
        swipe(content(), [[300, 100], [260, 102], [200, 104]])
        await settle()
        expect(selected()).toBe('Transactions')

        fixture.componentInstance.dir.set('rtl')
        await settle()
        swipe(content(), [[300, 100], [260, 102], [200, 104]])
        await settle()
        expect(selected()).toBe('Users')
        fixture.destroy()
    })

    it('should leave a mostly vertical swipe, one in what scrolls sideways, or one without `swipe` alone', async () => {
        const { fixture, element, selected, content, settle } = await create()
        await expect.poll(selected).toBe('Users')
        swipe(content(), [[300, 100], [280, 160], [260, 240]])
        await settle()
        expect(selected()).toBe('Users')

        fixture.componentInstance.swipe.set(false)
        await settle()
        swipe(content(), [[300, 100], [260, 102], [200, 104]])
        await settle()
        expect(selected()).toBe('Users')

        fixture.componentInstance.swipe.set(true)
        await settle()
        ;(element.querySelectorAll<HTMLElement>('[role="tab"]')[2] as HTMLElement).click()
        await settle()
        swipe(element.querySelector('.wide') as Element, [[150, 100], [250, 102], [350, 104]])
        await settle()
        expect(selected()).toBe('Transactions')
        fixture.destroy()
    })
})

@Component({
    template: `
    <nb-layout>
      <nb-sidebar fixed drawer state="collapsed" [swipeToOpen]="swipeToOpen()" [end]="end()">Menu</nb-sidebar>
      <nb-layout-column>Page</nb-layout-column>
    </nb-layout>
  `,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbSidebarComponent]
})
class DrawerHostComponent {
    readonly swipeToOpen = signal(true)
    readonly end = signal(false)
}

describe('Swiping a drawer open', () => {
    const create = async () => {
        TestBed.configureTestingModule({ imports: [DrawerHostComponent],
            providers: [provideNbTheme(), provideNbSidebar()] })
        const fixture = TestBed.createComponent(DrawerHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const sidebar = (fixture.nativeElement as HTMLElement).querySelector('nb-sidebar') as HTMLElement
        const settle = async () => {
            fixture.detectChanges()
            await fixture.whenStable()
        }
        return { fixture, sidebar, settle, width: window.innerWidth }
    }

    it('should open from the edge on its side, swiped inward, and not from elsewhere', async () => {
        const { fixture, sidebar, settle, width } = await create()
        // From the middle of the screen, nothing.
        swipe(document.body, [[width / 2, 200], [width / 2 + 60, 202]])
        await settle()
        expect(sidebar.classList.contains('expanded')).toBe(false)
        // From the other edge, nothing.
        swipe(document.body, [[width - 5, 200], [width - 65, 202]])
        await settle()
        expect(sidebar.classList.contains('expanded')).toBe(false)

        swipe(document.body, [[5, 200], [25, 201], [60, 202]])
        await settle()
        expect(sidebar.classList.contains('expanded')).toBe(true)
        fixture.destroy()
    })

    it('should open an end drawer from the other edge, and not without `swipeToOpen`', async () => {
        const { fixture, sidebar, settle, width } = await create()
        fixture.componentInstance.swipeToOpen.set(false)
        await settle()
        swipe(document.body, [[5, 200], [25, 201], [60, 202]])
        await settle()
        expect(sidebar.classList.contains('expanded')).toBe(false)

        fixture.componentInstance.swipeToOpen.set(true)
        fixture.componentInstance.end.set(true)
        await settle()
        swipe(document.body, [[width - 5, 200], [width - 25, 201], [width - 60, 202]])
        await settle()
        expect(sidebar.classList.contains('expanded')).toBe(true)
        fixture.destroy()
    })
})
