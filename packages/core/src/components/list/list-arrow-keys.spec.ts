import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { userEvent } from 'vitest/browser'
import {
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbListItemActionsComponent,
    NbListItemLinkDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
    <button class="before">Before</button>
    <nb-list [arrowKeys]="arrowKeys()">
      @for (file of files(); track file) {
        <nb-list-item>
          <nb-list-item-title><a nbListItemLink href="#" [attr.data-file]="file">{{ file }}</a></nb-list-item-title>
          <nb-list-item-actions><button class="more">More</button></nb-list-item-actions>
        </nb-list-item>
      }
      <nb-list-item class="plain">Plain item</nb-list-item>
    </nb-list>
    </div>
  `,
    styleUrl: './list-item-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemActionsComponent, NbListItemLinkDirective]
})
class ArrowKeysListComponent {
    readonly arrowKeys = signal(true)
    readonly files = signal(['Annual report', 'Budget', 'Meeting notes'])
}

describe('NbListComponent with arrowKeys', () => {
    let fixture: ComponentFixture<ArrowKeysListComponent>

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        await new Promise((done) => setTimeout(done))
    }
    const link = (file: string) => fixture.nativeElement.querySelector(`[data-file="${file}"]`) as HTMLElement
    const plain = () => fixture.nativeElement.querySelector('nb-list-item.plain') as HTMLElement
    const press = (key: string) => {
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
        ;(document.activeElement as HTMLElement).dispatchEvent(event)
        return event
    }
    const tabStops = () => [...fixture.nativeElement.querySelectorAll('nb-list a, nb-list nb-list-item')]
        .filter((element: HTMLElement) => element.tabIndex >= 0)

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(ArrowKeysListComponent)
        await render()
    })

    it('should be one Tab stop, at the first item\'s link', () => {
        expect(tabStops()).toEqual([link('Annual report')])
        // The items' actions keep their own.
        expect((fixture.nativeElement.querySelector('.more') as HTMLElement).tabIndex).toBe(0)
    })

    it('should move between the items with the arrow keys, Home and End, without wrapping', async () => {
        link('Annual report').focus()
        // A real key, so the browser shows the focus ring however the specs before this one left it.
        await userEvent.keyboard('{Shift}')
        expect(press('ArrowDown').defaultPrevented).toBe(true)
        expect(document.activeElement).toBe(link('Budget'))
        press('ArrowDown')
        press('ArrowDown')
        // An item without a link takes the focus itself.
        expect(document.activeElement).toBe(plain())
        press('ArrowDown')
        expect(document.activeElement).toBe(plain())
        press('Home')
        expect(document.activeElement).toBe(link('Annual report'))
        press('ArrowUp')
        expect(document.activeElement).toBe(link('Annual report'))
        press('End')
        expect(document.activeElement).toBe(plain())
        // It shows the list's focus ring, as an item's link does.
        expect(getComputedStyle(plain()).outlineStyle).toBe('none')
        expect(getComputedStyle(plain()).boxShadow).toContain('inset')
        press('ArrowUp')
        // Tab comes back to the item that last had the focus.
        expect(tabStops()).toEqual([link('Meeting notes')])
    })

    it('should make the item the focus goes into, e.g. by its action, the one Tab comes back to', () => {
        const more = fixture.nativeElement.querySelectorAll('.more')[1] as HTMLElement
        more.focus()
        expect(tabStops()).toEqual([link('Budget')])
        // Arrow keys in an action are the action's.
        expect(press('ArrowDown').defaultPrevented).toBe(false)
    })

    it('should keep one Tab stop as items come and go, and give the links back their own when turned off', async () => {
        link('Budget').focus()
        press('ArrowDown')
        fixture.componentInstance.files.set(['Annual report', 'Budget'])
        await render()
        expect(tabStops().length).toBe(1)

        fixture.componentInstance.arrowKeys.set(false)
        await render()
        expect(link('Annual report').hasAttribute('tabindex')).toBe(false)
        expect(link('Budget').hasAttribute('tabindex')).toBe(false)
        expect(plain().hasAttribute('tabindex')).toBe(false)
    })
})
