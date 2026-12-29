import { Component, CUSTOM_ELEMENTS_SCHEMA, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { userEvent } from 'vitest/browser'

import {
    NbListComponent,
    NbListItemComponent,
    NbListItemDescriptionComponent,
    NbListItemLinkDirective,
    NbListItemTitleComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

// Colours of their own for the selected item, so a spec tells them from the theme's.
const SELECTED = 'rgb(10, 20, 30)'
const SELECTED_TEXT = 'rgb(40, 50, 60)'
const SELECTED_DESCRIPTION = 'rgb(70, 80, 90)'
const SELECTED_HOVER = 'rgb(100, 110, 120)'

@Component({
    // The theme applies in an element with its class. `nb-icon` is the element alone, for its colour.
    template: `
    <div class="nb-theme-default" [style]="colours">
      <nb-list>
        <nb-list-item class="by-input" [selected]="selected()">
          <nb-icon class="icon" />
          <nb-list-item-title>Inbox<nb-list-item-description>12 unread</nb-list-item-description></nb-list-item-title>
        </nb-list-item>
        <nb-list-item class="plain">
          <nb-icon class="icon" />
          <nb-list-item-title>Drafts<nb-list-item-description>2 drafts</nb-list-item-description></nb-list-item-title>
        </nb-list-item>
        @for (current of ['page', 'false', '']; track current) {
          <nb-list-item [attr.data-current]="current">
            <nb-list-item-title>
              <a nbListItemLink href="#" [attr.aria-current]="current">Sent</a>
              <nb-list-item-description>Yesterday</nb-list-item-description>
            </nb-list-item-title>
          </nb-list-item>
        }
      </nb-list>
      <nb-list role="listbox">
        <nb-list-item class="option" role="option" selected>Archive</nb-list-item>
        <nb-list-item class="option-unselected" role="option">Trash</nb-list-item>
      </nb-list>
    </div>
  `,
    styleUrl: './list-item-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemDescriptionComponent, NbListItemLinkDirective],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class SelectedListComponent {
    readonly selected = signal(true)
    readonly colours = [
        `--list-item-selected-background-color: ${SELECTED}`,
        `--list-item-selected-text-color: ${SELECTED_TEXT}`,
        `--list-item-selected-description-text-color: ${SELECTED_DESCRIPTION}`,
        `--list-item-selected-hover-background-color: ${SELECTED_HOVER}`
    ].join('; ')
}

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-list arrowKeys>
        @for (file of files; track file) {
          <nb-list-item [selected]="file === selected()">
            <nb-list-item-title><a nbListItemLink href="#" [attr.data-file]="file">{{ file }}</a></nb-list-item-title>
          </nb-list-item>
        }
      </nb-list>
    </div>
  `,
    styleUrl: './list-item-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemLinkDirective]
})
class SelectedArrowKeysComponent {
    readonly files = ['Annual report', 'Budget', 'Meeting notes']
    readonly selected = signal('Budget')
}

describe('A selected nb-list-item', () => {
    let fixture: ComponentFixture<SelectedListComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const style = (selector: string) => getComputedStyle(element(selector))

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(SelectedListComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
    })

    afterEach(() => fixture.destroy())

    it('should take the selected colours by its input, and say it\'s the current one', async () => {
        expect(style('.by-input').backgroundColor).toBe(SELECTED)
        expect(style('.by-input nb-list-item-title').color).toBe(SELECTED_TEXT)
        expect(style('.by-input .icon').color).toBe(SELECTED_TEXT)
        expect(style('.by-input nb-list-item-description').color).toBe(SELECTED_DESCRIPTION)
        expect(element('.by-input').getAttribute('aria-current')).toBe('true')
        // A list item can't be aria-selected.
        expect(element('.by-input').hasAttribute('aria-selected')).toBe(false)

        // Others keep the list's.
        expect(style('.plain').backgroundColor).not.toBe(SELECTED)
        expect(style('.plain nb-list-item-title').color).not.toBe(SELECTED_TEXT)
        expect(style('.plain nb-list-item-description').color).not.toBe(SELECTED_DESCRIPTION)

        fixture.componentInstance.selected.set(false)
        fixture.detectChanges()
        await fixture.whenStable()
        expect(style('.by-input').backgroundColor).toBe(style('.plain').backgroundColor)
        expect(element('.by-input').hasAttribute('aria-current')).toBe(false)
    })

    it('should be selected as its link is the current page, not as its aria-current is "false" or empty', () => {
        expect(style('[data-current="page"]').backgroundColor).toBe(SELECTED)
        expect(style('[data-current="page"] nb-list-item-title').color).toBe(SELECTED_TEXT)
        expect(style('[data-current="page"] nb-list-item-description').color).toBe(SELECTED_DESCRIPTION)
        // The link says it already.
        expect(element('[data-current="page"]').hasAttribute('aria-current')).toBe(false)

        for (const current of ['false', '']) {
            expect(style(`[data-current="${current}"]`).backgroundColor, current).not.toBe(SELECTED)
            expect(style(`[data-current="${current}"] nb-list-item-description`).color, current).not.toBe(SELECTED_DESCRIPTION)
        }
    })

    it('should say it\'s selected with aria-selected where its role takes it', () => {
        expect(element('.option').getAttribute('aria-selected')).toBe('true')
        expect(element('.option').hasAttribute('aria-current')).toBe(false)
        expect(element('.option-unselected').hasAttribute('aria-selected')).toBe(false)
    })

    it('should take the selected hover background under the pointer', async () => {
        await userEvent.hover(element('[data-current="page"] a'))
        // Once the background's transition ends.
        await expect.poll(() => style('[data-current="page"]').backgroundColor).toBe(SELECTED_HOVER)
        // Its colours stay.
        expect(style('[data-current="page"] nb-list-item-title').color).toBe(SELECTED_TEXT)
        await userEvent.unhover(element('[data-current="page"] a'))
    })
})

describe('A list with arrowKeys and a selected item', () => {
    let fixture: ComponentFixture<SelectedArrowKeysComponent>

    const link = (file: string) => fixture.nativeElement.querySelector(`[data-file="${file}"]`) as HTMLElement
    const tabStops = () => [...fixture.nativeElement.querySelectorAll('nb-list a')].filter((element: HTMLElement) => element.tabIndex >= 0)
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        // The list's observer runs after the change.
        await new Promise((done) => setTimeout(done))
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(SelectedArrowKeysComponent)
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => fixture.destroy())

    it('should give the Tab stop to the selected item, until another has had the focus', async () => {
        expect(tabStops()).toEqual([link('Budget')])

        fixture.componentInstance.selected.set('Meeting notes')
        await render()
        expect(tabStops()).toEqual([link('Meeting notes')])

        link('Annual report').focus()
        fixture.componentInstance.selected.set('Budget')
        await render()
        expect(tabStops()).toEqual([link('Annual report')])
    })
})
