import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbListComponent,
    NbListItemComponent,
    NbListItemDescriptionComponent,
    NbListItemLinkDirective,
    NbListItemTitleComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// Each look's list, on the page and in a card, its second row the current page. `nb-icon` is the element alone, for its
// colour.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look" style="width: 20rem">
        @for (where of ['page', 'card']; track where) {
          <div [attr.data-where]="where">
            <nb-card>
              <nb-list>
                @for (folder of folders; track folder; let i = $index) {
                  <nb-list-item [attr.data-row]="i">
                    <nb-icon />
                    <nb-list-item-title>
                      <a nbListItemLink href="#" [attr.aria-current]="i === 1 ? 'page' : null">{{ folder }}</a>
                      <nb-list-item-description>A description</nb-list-item-description>
                    </nb-list-item-title>
                  </nb-list-item>
                }
              </nb-list>
            </nb-card>
          </div>
        }
        <span class="probe"></span>
      </div>
    }
  `,
    styleUrl: './list-selected.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemDescriptionComponent, NbListItemLinkDirective],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class SelectedRowsComponent {
    readonly looks = LOOKS
    readonly folders = ['Inbox', 'Drafts', 'Sent', 'Archive']
}

describe('The selected row of a list in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(SelectedRowsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
        // The page's list isn't in a card.
        for (const page of element.querySelectorAll('[data-where="page"]')) {
            const card = page.querySelector('nb-card') as HTMLElement
            card.replaceWith(...card.childNodes)
        }
    })

    afterEach(() => element.remove())

    const row = (look: string, where: string, index: number) =>
        element.querySelector(`[data-look="${look}"] [data-where="${where}"] [data-row="${index}"]`) as HTMLElement
    /** A theme variable's colour in a look, as the browser computes it. */
    const colour = (look: string, variable: string) => {
        const probe = element.querySelector(`[data-look="${look}"] .probe`) as HTMLElement
        probe.style.color = `var(--${variable})`
        return getComputedStyle(probe).color
    }

    it('should take the menu\'s selected colours, as the look\'s sidebar does', () => {
        for (const look of LOOKS) {
            for (const where of ['page', 'card']) {
                const selected = row(look, where, 1)
                expect(getComputedStyle(selected).backgroundColor, `${look} ${where}`).toBe(colour(look, 'menu-item-selected-background-color'))
                expect(getComputedStyle(selected.querySelector('nb-list-item-title') as Element).color, `${look} ${where}`)
                    .toBe(colour(look, 'menu-item-selected-text-color'))
                expect(getComputedStyle(row(look, where, 0)).backgroundColor, `${look} ${where}`).not.toBe(getComputedStyle(selected).backgroundColor)
            }
        }
    })

    it('should draw KDE\'s selected row solid in the accent, its icon and description in its text colour', () => {
        const selected = row('kde', 'page', 1)
        const text = colour('kde', 'text-control-primary-color')
        expect(getComputedStyle(selected).backgroundColor).toBe(colour('kde', 'color-primary-default'))
        expect(getComputedStyle(selected.querySelector('nb-icon') as Element).color).toBe(text)
        expect(getComputedStyle(selected.querySelector('nb-list-item-description') as Element).color).toBe(text)
        // Other rows keep theirs.
        expect(getComputedStyle(row('kde', 'page', 0).querySelector('nb-list-item-description') as Element).color).not.toBe(text)
    })

    it('should mark Windows\' selected row with the navigation pane\'s accent pill at its start', () => {
        for (const where of ['page', 'card']) {
            const selected = row('windows', where, 1)
            const pill = getComputedStyle(selected, '::after')
            expect(pill.backgroundColor, where).toBe(colour('windows', 'menu-item-selected-indicator-color'))
            expect(pill.width, where).toBe('3px')
            expect(pill.height, where).toBe('16px')
            expect(parseFloat(pill.insetInlineStart), where).toBe(0)
            expect(getComputedStyle(row('windows', where, 0), '::after').content, where).toBe('none')
        }
        // Its start in a right-to-left page too.
        const rtl = row('windows', 'page', 1)
        rtl.closest('[data-look]')?.setAttribute('dir', 'rtl')
        expect(getComputedStyle(rtl, '::after').right).toBe('0px')
        rtl.closest('[data-look]')?.removeAttribute('dir')
    })

    it('should give macOS\'s selected row the accent while its list has the focus, as the sidebar\'s', () => {
        const selected = row('macos', 'card', 1)
        const grey = getComputedStyle(selected).backgroundColor

        ;(row('macos', 'card', 0).querySelector('a') as HTMLElement).focus()
        expect(getComputedStyle(selected).backgroundColor).toBe(colour('macos', 'color-primary-default'))
        expect(getComputedStyle(selected.querySelector('nb-list-item-title') as Element).color).toBe(colour('macos', 'text-control-primary-color'))
        expect(getComputedStyle(selected.querySelector('nb-list-item-description') as Element).color).toBe(colour('macos', 'text-control-primary-color'))

        ;(document.activeElement as HTMLElement).blur()
        expect(getComputedStyle(selected).backgroundColor).toBe(grey)
    })

    it('should hide the hairlines above and under the selected row in iOS and macOS', () => {
        for (const look of ['ios', 'macos']) {
            for (const where of ['page', 'card']) {
                expect(getComputedStyle(row(look, where, 1), '::before').borderTopColor, `${look} ${where}`).toBe('rgba(0, 0, 0, 0)')
                expect(getComputedStyle(row(look, where, 2), '::before').borderTopColor, `${look} ${where}`).toBe('rgba(0, 0, 0, 0)')
                // The others keep theirs.
                expect(getComputedStyle(row(look, where, 3), '::before').borderTopColor, `${look} ${where}`).not.toBe('rgba(0, 0, 0, 0)')
            }
        }
    })
})
