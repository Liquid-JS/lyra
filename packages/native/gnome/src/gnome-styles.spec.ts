import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { provideNbTheme } from '@liquid-js/lyr-core'

// The themes and structure CSS of gnome.spec.scss, on elements in each theme: a page's list, which the look draws as a
// boxed list, and a group of toggles, which it draws as a toggle group; a list in a dialog, boxed too; a page header's
// title, bold in the text font and centred; a subheader, which stays; a toggle in a list item, which spans it; a toast
// with an action, at least 450px wide.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <nb-layout-column>
          <nb-list class="probe-list"></nb-list>
          <nb-button-group class="probe-group"><button nbButtonToggle>Light</button></nb-button-group>
          <nb-list><nb-list-item class="probe-row"><nb-toggle class="full-width"></nb-toggle></nb-list-item></nb-list>
        </nb-layout-column>
        <nb-dialog-container><nb-card><nb-card-body><nb-list class="probe-dialog-list"></nb-list></nb-card-body></nb-card></nb-dialog-container>
        <nb-page-header-outlet><div class="page-header-start"></div><div class="page-header-title probe-title"></div><div class="page-header-end"></div></nb-page-header-outlet>
        <nb-layout-header class="subheader probe-subheader"></nb-layout-header>
        <div class="toastr-overlay-container"><nb-toast class="has-actions probe-toast"></nb-toast></div>
        <nb-dialog-container><nb-confirm-dialog><nb-card><nb-card-header class="probe-alert-title">Discard?</nb-card-header></nb-card></nb-confirm-dialog></nb-dialog-container>
      </div>
    }
  `,
    styleUrl: './gnome.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class GnomeStylesHostComponent {
    readonly themes = ['default', 'dark', 'gnome', 'gnome-dark', 'gnome-brand', 'gnome-brand-dark', 'gnome-headings']
}

describe('the GNOME look\'s Sass', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(GnomeStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (name: string) => {
            const element = host.querySelector<HTMLElement>(`[data-theme="${name}"]`)
            const list = element?.querySelector('.probe-list')
            const group = element?.querySelector('.probe-group')
            const dialogList = element?.querySelector('.probe-dialog-list')
            const title = element?.querySelector('.probe-title')
            const subheader = element?.querySelector('.probe-subheader')
            const toggle = element?.querySelector('.probe-row > nb-toggle')
            const toast = element?.querySelector('.probe-toast')
            const alertTitle = element?.querySelector('.probe-alert-title')
            assert(element && list && group && dialogList && title && subheader && toggle && toast && alertTitle, `no ${name} theme`)
            const style = getComputedStyle(element)
            // A long value may be written over several lines.
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                look: value('--look'),
                backTitle: [value('--menu-back-text-align'), value('--menu-back-text-font-weight')],
                primary: value('--color-primary-500'),
                text: value('--font-family-primary'),
                heading: value('--font-family-secondary'),
                window: value('--layout-background-color'),
                header: value('--header-background-color'),
                selected: value('--menu-item-selected-text-color'),
                textColor: value('--text-basic-color'),
                accentText: value('--text-primary-color'),
                transition: value('--page-transition'),
                listRadius: getComputedStyle(list).borderTopLeftRadius,
                groupPadding: getComputedStyle(group).paddingTop,
                lineHeight: value('--text-paragraph-line-height'),
                primaryDisabled: value('--color-primary-disabled'),
                dialogListRadius: getComputedStyle(dialogList).borderTopLeftRadius,
                titleFontVariable: value('--page-header-title-text-font-family'),
                titleWeightVariable: value('--page-header-title-text-font-weight'),
                subheaderPosition: getComputedStyle(subheader).position,
                toggleGrow: getComputedStyle(toggle).flexGrow,
                titleAlign: value('--page-header-title-text-align'),
                heading1Font: value('--text-heading-1-font-family'),
                heading2Font: value('--text-heading-2-font-family'),
                ringCap: value('--progress-bar-ring-line-cap'),
                toast: {
                    width: value('--toastr-width'),
                    margin: value('--toastr-margin'),
                    message: value('--toastr-message-position'),
                    actions: value('--toastr-actions-position'),
                    animation: value('--toastr-animation'),
                    duration: value('--toastr-enter-animation-duration')
                },
                toastMinWidth: getComputedStyle(toast).getPropertyValue('--toastr-min-width').trim(),
                shortcut: {
                    color: value('--menu-item-shortcut-text-color'),
                    size: value('--menu-item-shortcut-text-font-size'),
                    margin: value('--menu-item-shortcut-start-margin')
                },
                formLabels: value('--form-layout-label-position'),
                formMaxWidth: value('--form-layout-max-width'),
                formMargin: value('--form-layout-margin-inline'),
                formRowGap: value('--form-layout-row-gap'),
                alertTitle: (({ fontSize, fontWeight, lineHeight }) => ({ fontSize, fontWeight, lineHeight }))(getComputedStyle(alertTitle))
            }
        }
    }

    it('should say the look in each of its themes, light and dark', () => {
        const theme = render()
        expect(['gnome', 'gnome-dark', 'gnome-brand', 'gnome-brand-dark'].map((name) => theme(name).look)).toEqual([
            'gnome',
            'gnome',
            'gnome',
            'gnome'
        ])
        expect(theme('default').look).toBe('')
    })

    it('should take GNOME\'s window colours, font and page transition', () => {
        const theme = render()
        expect(theme('gnome')).toEqual(expect.objectContaining({ window: '#fafafb', transition: 'slide' }))
        expect(theme('gnome-dark').window).toBe('#222226')
        expect(theme('gnome').text).toMatch(/^"Adwaita Sans", "Cantarell", "Inter"/)
        // Without a display font, headings take the text font.
        expect(theme('gnome').heading).toBe(theme('gnome').text)
    })

    it('should take Lyra\'s primary without a brand, and the brand\'s colour, font and surfaces with one', () => {
        const theme = render()
        expect(theme('gnome').primary).toBe('#3469d1')
        expect(theme('gnome-dark').primary).toBe('#3469d1')
        expect(theme('gnome-brand')).toEqual(expect.objectContaining({ primary: '#0f8b8d', heading: '"Fraunces", serif' }))
        expect(theme('gnome-brand-dark').primary).toBe('#0f8b8d')
        // The header carries a tint of the brand, the sidebar's selection the accent; without them, the window's colour
        // and the text's.
        expect(theme('gnome').header).toBe('#fafafb')
        expect(theme('gnome-brand').header).not.toBe('#fafafb')
        expect(theme('gnome').selected).toBe(theme('gnome').textColor)
        expect(theme('gnome-brand').selected).toBe(theme('gnome-brand').accentText)
    })

    it('should draw a page\'s list as a boxed list and toggles as a toggle group, only under its themes', () => {
        const theme = render()
        for (const name of ['gnome', 'gnome-dark', 'gnome-brand', 'gnome-brand-dark']) {
            expect(theme(name).listRadius, name).toBe('12px')
            expect(theme(name).groupPadding, name).toBe('3px')
        }
        for (const name of ['default', 'dark']) {
            expect(theme(name).listRadius, name).toBe('0px')
            expect(theme(name).groupPadding, name).toBe('0px')
        }
    })

    it('should set GNOME\'s line height, and a pale accent on a disabled suggested button', () => {
        const theme = render()
        expect(theme('gnome').lineHeight).toBe('1.125rem')
        expect(theme('gnome').primaryDisabled).toBe('rgba(52, 105, 209, 0.5)')
        expect(theme('gnome-brand-dark').primaryDisabled).toBe('rgba(15, 139, 141, 0.5)')
    })

    it('should tint a field of a status with it, as libadwaita\'s error entry, as its fields have no border to colour', () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(GnomeStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        for (const name of ['gnome', 'gnome-dark']) {
            const element = host.querySelector<HTMLElement>(`[data-theme="${name}"]`)
            assert(element, `no ${name} theme`)
            const style = getComputedStyle(element)
            const value = (variable: string) => style.getPropertyValue(`--${variable}`).trim()
            for (const status of ['success', 'info', 'warning', 'danger']) {
                for (const control of ['input', 'select-outline']) {
                    expect(value(`${control}-${status}-background-color`), `${name} ${control} ${status}`).toBe(value(`color-${status}-transparent-100`))
                    expect(value(`${control}-${status}-hover-background-color`), `${name} ${control} ${status}`).toBe(value(`color-${status}-transparent-200`))
                    expect(value(`${control}-${status}-text-color`), `${name} ${control} ${status}`).toBe(value(`text-${status}-color`))
                    expect(value(`${control}-${status}-border-color`), `${name} ${control} ${status}`).toBe('transparent')
                }
            }
        }
    })

    it('should draw a radio of a status as GNOME\'s, filled with the status when on, and a primary one as a basic one', () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(GnomeStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        for (const name of ['gnome', 'gnome-dark']) {
            const element = host.querySelector<HTMLElement>(`[data-theme="${name}"]`)
            assert(element, `no ${name} theme`)
            const style = getComputedStyle(element)
            const value = (variable: string) => style.getPropertyValue(`--${variable}`).trim()
            for (const status of ['success', 'info', 'warning', 'danger']) {
                expect(value(`radio-${status}-border-color`), `${name} ${status}`).toBe(value(`color-${status}-default`))
                expect(value(`radio-${status}-background-color`), `${name} ${status}`).toBe('transparent')
                expect(value(`radio-${status}-checked-background-color`), `${name} ${status}`).toBe(value(`color-${status}-default`))
                expect(value(`radio-${status}-inner-circle-color`), `${name} ${status}`).toBe(value(`text-control-${status}-color`))
            }
            for (const part of ['border-color', 'background-color', 'checked-background-color', 'inner-circle-color', 'hover-checked-background-color']) {
                expect(value(`radio-primary-${part}`), `${name} ${part}`).toBe(value(`radio-basic-${part}`))
            }
        }
    })

    it('should box a dialog\'s list, stretch a switch row and keep a subheader, only under its themes', () => {
        const theme = render()
        for (const name of ['gnome', 'gnome-dark', 'gnome-brand', 'gnome-brand-dark']) {
            expect(theme(name), name).toEqual(expect.objectContaining({ dialogListRadius: '12px', subheaderPosition: 'sticky', toggleGrow: '1' }))
        }
        for (const name of ['default', 'dark']) {
            expect(theme(name), name).toEqual(expect.objectContaining({ dialogListRadius: '0px', toggleGrow: '0' }))
            expect(theme(name).subheaderPosition, name).not.toBe('sticky')
        }
    })

    it('should title the header bar in the text font in bold, centred, whatever the brand', () => {
        const theme = render()
        for (const name of ['gnome', 'gnome-brand']) {
            expect(theme(name).titleFontVariable, name).toBe(theme(name).text)
            expect(theme(name).titleWeightVariable, name).toBe('700')
        }
        // Centred on the bar, which Lyra's page header does for a centred title whatever is at its ends.
        expect(theme('gnome').titleAlign).toBe('center')
    })

    it('should put a brand\'s display font on the largest titles only', () => {
        const theme = render()
        expect(theme('gnome-brand').heading1Font).toBe('"Fraunces", serif')
        expect(theme('gnome-brand').heading2Font).toBe(theme('gnome-brand').text)
    })

    it('should title the alert as AdwAlertDialog\'s heading, title-2, whatever the app\'s headings', () => {
        const theme = render()
        for (const name of ['gnome', 'gnome-dark', 'gnome-headings']) {
            expect(theme(name).alertTitle, name).toEqual({ fontSize: '20px', fontWeight: '800', lineHeight: '25px' })
        }
    })

    it('should head a drilled-in submenu with its title centred and bold', () => {
        const theme = render()
        for (const name of ['gnome', 'gnome-dark']) {
            expect(theme(name).backTitle, name).toEqual(['center', '700'])
        }
    })

    it('should round a ring\'s ends, as AdwSpinner\'s', () => {
        const theme = render()
        expect(theme('gnome').ringCap).toBe('round')
        expect(theme('default').ringCap).toBe('butt')
    })

    it('should lay a toast out as AdwToast: as wide as its text, on one line with its button, sliding up', () => {
        const theme = render()
        for (const name of ['gnome', 'gnome-dark']) {
            expect(theme(name).toast, name).toEqual({
                width: 'fit-content',
                margin: '0.75rem',
                message: 'inline',
                actions: 'end',
                animation: 'slide',
                duration: '300ms'
            })
            expect(theme(name).toastMinWidth, name).toBe('28.125rem')
        }
        expect(theme('default').toastMinWidth).toBe('0px')
    })

    it('should dim a menu item\'s shortcut to 55% of its text, 12px after it', () => {
        const theme = render()
        expect(theme('gnome').shortcut).toEqual({ color: 'rgba(0, 0, 6, 0.44)', size: '0.9167rem', margin: '0.75rem' })
        expect(theme('gnome-dark').shortcut.color).toBe('rgba(255, 255, 255, 0.55)')
    })

    it('should put a form\'s labels above its controls, the form 600px at most and centred', () => {
        const theme = render()
        expect(theme('gnome')).toEqual(
            expect.objectContaining({ formLabels: 'top', formMaxWidth: '37.5rem', formMargin: 'auto', formRowGap: '1.125rem' })
        )
        expect(theme('default').formMaxWidth).toBe('none')
    })
})
