import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { NbListComponent, NbListItemComponent, provideNbTheme } from '@liquid-js/lyr-core'

// The themes and structure CSS of macos.spec.scss, on a list in each theme.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <nb-list>
          <nb-list-item>First</nb-list-item>
          <nb-list-item>Second</nb-list-item>
        </nb-list>
      </div>
    }
  `,
    styleUrl: './macos.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent, NbListItemComponent]
})
class MacosStylesHostComponent {
    readonly themes = ['default', 'dark', 'macos', 'macos-dark', 'macos-plain', 'macos-plain-dark', 'macos-surfaces']
}

// The parts the structure CSS styles by their names and classes, as Lyra's components render them: a table, a text
// field, a sidebar's header and a count, and an alert with an icon.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <table class="nb-table" style="border-collapse: collapse; border-spacing: 0; width: 600px">
          <thead>
            <tr class="nb-header-row">
              <th class="nb-header-cell">Task</th>
              <th class="nb-header-cell" aria-sort="descending">Due</th>
            </tr>
          </thead>
          <tbody>
            <tr class="nb-row"><td class="nb-cell">Write the copy</td><td class="nb-cell">23 Dec</td></tr>
            <tr class="nb-row"><td class="nb-cell">Review the designs</td><td class="nb-cell">27 Dec</td></tr>
          </tbody>
        </table>
        <input nbInput class="probe-input" aria-label="Name" />
        <nb-sidebar>
          <nb-sidebar-header style="display: block">Projects</nb-sidebar-header>
          <nb-menu><nb-badge class="status-basic">12</nb-badge><nb-badge class="status-danger">3</nb-badge></nb-menu>
        </nb-sidebar>
        <nb-confirm-dialog>
          <nb-card>
            <nb-card-header style="display: flex"><nb-icon>!</nb-icon><span>Delete the project?</span></nb-card-header>
            <nb-card-body>It can't be undone.</nb-card-body>
          </nb-card>
        </nb-confirm-dialog>
      </div>
    }
  `,
    styleUrl: './macos.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class MacosPartsHostComponent {
    readonly themes = ['default', 'macos', 'macos-dark']
}

describe('the macOS look\'s Sass', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(MacosStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (name: string) => {
            const element = host.querySelector(`[data-theme="${name}"]`)
            const list = element?.querySelector('nb-list')
            assert(element && list, `no ${name} theme`)
            const style = getComputedStyle(element)
            // A long value may be written over several lines.
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                look: value('--look'),
                primary: value('--color-primary-500'),
                text: value('--font-family-primary'),
                heading: value('--font-family-secondary'),
                window: value('--layout-background-color'),
                sidebar: value('--sidebar-background-color'),
                header: value('--header-background-color'),
                fontSize: value('--text-paragraph-font-size'),
                value,
                listRadius: getComputedStyle(list).borderTopLeftRadius
            }
        }
    }

    it('should build the themes with the brand and without, light and dark', () => {
        const theme = render()
        for (const name of ['macos', 'macos-dark', 'macos-plain', 'macos-plain-dark', 'macos-surfaces']) {
            expect(theme(name).look).toBe('macos')
            expect(theme(name).text).toContain('-apple-system')
            expect(theme(name).fontSize).toBe('0.8125rem')
        }
        expect(theme('macos').primary).toBe('#0f8b8d')
        expect(theme('macos-dark').primary).toBe('#0f8b8d')
        expect(theme('macos').heading).toBe('"Fraunces", serif')
        // Without a brand: Lyra's blue, and headings in the system font.
        expect(theme('macos-plain').primary).toBe('#3469d1')
        expect(theme('macos-plain').heading).toBe(theme('macos-plain').text)
        // Light and dark differ in their neutrals, not in the brand.
        expect(theme('macos').window).toBe('#ffffff')
        expect(theme('macos-dark').window).toBe('#1e1e1e')
        expect(theme('macos-plain-dark').window).toBe('#1e1e1e')
    })

    it('should give the brand\'s colour to the surfaces it names, and only to them', () => {
        const theme = render()
        expect(theme('macos').sidebar).toBe('#efeff1')
        expect(theme('macos').header).toBe(theme('macos').window)
        // The sidebar in a deep shade of the brand's colour, the toolbar in the brand's colour.
        expect(theme('macos-surfaces').sidebar).toMatch(/^(#|rgb|var\(--color-primary-800\))/)
        expect(theme('macos-surfaces').sidebar).not.toBe('#efeff1')
        expect(theme('macos-surfaces').header).toMatch(/^(#|rgb|var\(--color-primary)/)
        expect(theme('macos-surfaces').header).not.toBe(theme('macos-surfaces').window)
    })

    it('should apply its structure CSS only under the macOS themes', () => {
        const theme = render()
        for (const name of ['macos', 'macos-dark', 'macos-plain', 'macos-plain-dark', 'macos-surfaces']) {
            // A list outside a card is a group of rows with the card's corners.
            expect(theme(name).listRadius).toBe('10px')
        }
        for (const name of ['default', 'dark']) {
            expect(theme(name).look).toBe('')
            expect(theme(name).listRadius).toBe('0px')
        }
    })

    function renderParts() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(MacosPartsHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (name: string) => {
            const element = host.querySelector(`[data-theme="${name}"]`)
            assert(element, `no ${name} theme`)
            const part = (selector: string) => {
                const found = element.querySelector<HTMLElement>(selector)
                assert(found, `no ${selector}`)
                return found
            }
            const style = (selector: string) => getComputedStyle(part(selector))
            return { part, style }
        }
    }

    it('should draw a table as a Mac table view: a 28px header, 24px rows and rounded stripes on every other row', () => {
        const theme = renderParts()
        for (const name of ['macos', 'macos-dark']) {
            const { part, style } = theme(name)
            // Within a pixel: the header's hairline is half of one.
            expect(Math.abs(part('th').getBoundingClientRect().height - 28)).toBeLessThan(1)
            expect(Math.abs(part('tbody tr').getBoundingClientRect().height - 24)).toBeLessThan(1)
            expect(style('th').fontSize).toBe('11px')
            expect(style('th[aria-sort]').fontWeight).toBe('600')
            expect(style('td').borderTopWidth).toBe('0px')
            // The first row plain, the second on a stripe with rounded ends.
            expect(style('tbody tr:first-child td').backgroundColor).toBe('rgba(0, 0, 0, 0)')
            expect(style('tbody tr:nth-child(2) td').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
            expect(style('tbody tr:nth-child(2) td').borderTopLeftRadius).toBe('6px')
            // A short hairline before the second column's title.
            expect(style('th + th').backgroundImage).toContain('linear-gradient')
        }
        expect(theme('default').style('tbody tr:nth-child(2) td').borderTopLeftRadius).toBe('0px')
    })

    it('should ring a focused text field in the accent', () => {
        const theme = renderParts()
        const input = theme('macos').part('.probe-input')
        input.focus()
        expect(getComputedStyle(input).boxShadow).toContain('3px')
        theme('default').part('.probe-input').focus()
        expect(theme('default').style('.probe-input').boxShadow).not.toContain('3px')
    })

    it('should keep the sidebar one panel and show a count as plain text', () => {
        const theme = renderParts()
        expect(theme('macos').style('nb-sidebar-header').borderBottomWidth).toBe('0px')
        expect(theme('default').style('nb-sidebar-header').borderBottomWidth).not.toBe('0px')
        expect(theme('macos').style('nb-badge.status-basic').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        expect(theme('macos').style('nb-badge.status-danger').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })

    it('should put an alert\'s icon above its title, its text in 13px', () => {
        const theme = renderParts()
        const { style } = theme('macos')
        expect(style('nb-confirm-dialog nb-card-header').flexDirection).toBe('column')
        expect(style('nb-confirm-dialog nb-icon').fontSize).toBe('48px')
        expect(style('nb-confirm-dialog nb-card-body').fontSize).toBe('13px')
        expect(style('nb-confirm-dialog nb-card-header').paddingLeft).toBe('22px')
    })

    it('should take the brand\'s display font on the large titles only, and the system font on the other headings', () => {
        const theme = render()
        expect(theme('macos').value('--text-display-font-family')).toBe('"Fraunces", serif')
        expect(theme('macos').value('--text-heading-1-font-family')).toBe('"Fraunces", serif')
        for (const heading of [2, 3, 4, 5, 6]) {
            expect(theme('macos').value(`--text-heading-${heading}-font-family`)).toContain('-apple-system')
        }
    })

    it('should round a progress ring\'s ends', () => {
        const theme = render()
        expect(theme('macos').value('--progress-bar-ring-line-cap')).toBe('round')
        expect(theme('default').value('--progress-bar-ring-line-cap')).toBe('butt')
    })

    it('should lay a notification out as macOS does: 344px wide, the title over the message, actions at the end', () => {
        const theme = render()
        for (const name of ['macos', 'macos-dark']) {
            expect(theme(name).value('--toastr-width')).toBe('21.5rem')
            expect(theme(name).value('--toastr-message-position')).toBe('below')
            expect(theme(name).value('--toastr-actions-position')).toBe('end')
        }
    })

    it('should show a menu\'s shortcuts in the menu\'s text size, well clear of the title', () => {
        const theme = render()
        expect(theme('macos').value('--menu-item-shortcut-text-font-size')).toBe('0.8125rem')
        expect(theme('macos').value('--menu-item-shortcut-text-font-weight')).toBe('400')
        expect(theme('macos').value('--menu-item-shortcut-start-margin')).toBe('2rem')
    })

    it('should lay a form out as AppKit does: labels end-aligned beside their controls, the form centred', () => {
        const theme = render()
        const values = ['label-position', 'label-text-align', 'max-width', 'margin-inline', 'column-gap', 'row-gap', 'stack-width']
            .map((name) => theme('macos').value(`--form-layout-${name}`))
        expect(values).toEqual(['start', 'end', '40rem', 'auto', '0.5rem', '0.5rem', '26rem'])
        expect(theme('default').value('--form-layout-label-position')).toBe('top')
    })
})
