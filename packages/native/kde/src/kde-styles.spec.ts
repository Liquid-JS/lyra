import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { NbListComponent, provideNbTheme } from '@liquid-js/lyr-core'

// The KDE themes and structure CSS of kde.spec.scss, on elements in each theme: a section header; a root page's title
// and a pushed page's; a checked switch, its knob at the track's end; a toast's action.
@Component({
    template: `
    <div dir="ltr">
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <h2 class="section">Active</h2>
        <nb-list></nb-list>
        <nb-page-header-outlet class="root"><div class="page-header-start"></div><div class="page-header-title">Projects</div></nb-page-header-outlet>
        <nb-page-header-outlet class="pushed"><div class="page-header-start"><button>Back</button></div><div class="page-header-title">Project</div></nb-page-header-outlet>
        <nb-toggle><span class="toggle-label"><div class="toggle checked" style="position: relative; width: 36px; height: 12px">
          <span class="toggle-switcher" style="position: absolute; --nb-toggle-switcher-size: 18px"></span>
        </div></span></nb-toggle>
        <div class="toastr-overlay-container"><nb-toast><div class="actions"><button nbButton class="probe-action">Undo</button></div></nb-toast></div>
        <nb-dialog-container><nb-card><nb-card-header class="dialog-title">Delete the project?</nb-card-header></nb-card></nb-dialog-container>
        <div class="probe-icon-button" style="padding-inline: var(--icon-button-ghost-small-padding)"></div>
      </div>
    }
    </div>
  `,
    styleUrl: './kde.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbListComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class KdeStylesHostComponent {
    readonly themes = ['default', 'dark', 'kde', 'kde-dark', 'kde-brand', 'kde-brand-dark', 'kde-surfaces', 'kde-headings']
}

describe('the KDE look\'s Sass', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(KdeStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (name: string) => {
            const element = host.querySelector(`[data-theme="${name}"]`)
            const section = element?.querySelector('.section')
            const rootTitle = element?.querySelector('.root > .page-header-title')
            const pushedTitle = element?.querySelector('.pushed > .page-header-title')
            const knob = element?.querySelector('.toggle-switcher')
            const action = element?.querySelector('.probe-action')
            const dialogTitle = element?.querySelector('.dialog-title')
            const iconButton = element?.querySelector('.probe-icon-button')
            assert(element && section && rootTitle && pushedTitle && knob && action && dialogTitle && iconButton, `no ${name} theme`)
            const style = getComputedStyle(element)
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                look: value('--look'),
                primary: value('--color-primary-500'),
                text: value('--font-family-primary'),
                heading: value('--font-family-secondary'),
                window: value('--layout-background-color'),
                header: value('--header-background-color'),
                sidebar: value('--sidebar-background-color'),
                radius: value('--border-radius'),
                // Breeze's regular controls are the look's small ones.
                controlHeight: value('--control-small-height'),
                pageTransition: value('--page-transition'),
                line: getComputedStyle(section, '::after').content,
                titleFont: value('--page-header-title-text-font-family'),
                rootTitleFont: getComputedStyle(rootTitle).fontFamily,
                pushedTitleFont: getComputedStyle(pushedTitle).fontFamily,
                knobStart: getComputedStyle(knob).left,
                // Worked out from a small control's height, the icon's size and the border: (32 - 16) / 2 - 1.
                iconButtonPadding: getComputedStyle(iconButton).paddingInlineStart,
                toast: value('--toastr-success-background-color'),
                toastText: value('--toastr-success-text-color'),
                toastLayout: {
                    width: value('--toastr-width'),
                    maxWidth: value('--toastr-max-width'),
                    margin: value('--toastr-margin'),
                    message: value('--toastr-message-position'),
                    actions: value('--toastr-actions-position'),
                    animation: value('--toastr-animation')
                },
                actionMargin: getComputedStyle(action).marginInlineEnd,
                ringCap: value('--progress-bar-ring-line-cap'),
                heading1Font: value('--text-heading-1-font-family'),
                heading2Font: value('--text-heading-2-font-family'),
                shortcut: {
                    color: value('--menu-item-shortcut-text-color'),
                    size: value('--menu-item-shortcut-text-font-size'),
                    margin: value('--menu-item-shortcut-start-margin')
                },
                form: {
                    labels: value('--form-layout-label-position'),
                    align: value('--form-layout-label-text-align'),
                    rowGap: value('--form-layout-row-gap'),
                    columnGap: value('--form-layout-column-gap'),
                    stackWidth: value('--form-layout-stack-width')
                },
                formMaxWidth: value('--form-layout-max-width'),
                ghostControl: ['', 'hover-', 'focus-', 'active-'].map((state) => value(`--button-ghost-control-${state}text-color`)),
                ghostControlActive: value('--button-ghost-control-active-background-color'),
                controlText: value('--text-control-color'),
                controlActive: value('--color-control-transparent-active'),
                dialogTitle: (({ fontFamily, fontSize, fontWeight, lineHeight }) => ({ fontFamily, fontSize, fontWeight, lineHeight }))(
                    getComputedStyle(dialogTitle)
                )
            }
        }
    }

    it('should say the KDE look in each of its themes, light and dark, with and without a brand', () => {
        const theme = render()
        for (const name of ['kde', 'kde-dark', 'kde-brand', 'kde-brand-dark', 'kde-surfaces']) {
            expect(theme(name).look, name).toBe('kde')
        }
        expect(theme('default').look).toBe('')
    })

    it('should take the brand\'s colour as its accent, and Lyra\'s without a brand', () => {
        const theme = render()
        expect(theme('kde').primary).toBe('#3469d1')
        expect(theme('kde-brand').primary).toBe('#0f8b8d')
        expect(theme('kde-brand-dark').primary).toBe('#0f8b8d')
    })

    it('should draw Breeze\'s surfaces, type, corners, controls and motion', () => {
        const theme = render()
        expect(theme('kde')).toEqual(expect.objectContaining({
            text: '"Noto Sans", system-ui, sans-serif',
            heading: '"Noto Sans", system-ui, sans-serif',
            window: '#eff0f1',
            header: '#dee0e2',
            sidebar: '#ffffff',
            radius: '0.3125rem',
            controlHeight: '2rem',
            pageTransition: 'rise'
        }))
        expect(theme('kde-dark')).toEqual(expect.objectContaining({ window: '#202326', header: '#2a2e32', sidebar: '#141618' }))
        // The brand's display font for headings, Plasma's font for text.
        expect(theme('kde-brand')).toEqual(expect.objectContaining({ text: '"Noto Sans", system-ui, sans-serif', heading: '"Fraunces", serif' }))
    })

    it('should put the brand\'s colour on the surfaces it names', () => {
        const theme = render()
        expect(theme('kde-surfaces')).toEqual(expect.objectContaining({ header: '#0f8b8d', sidebar: '#0f8b8d' }))
        expect(theme('kde-brand').header).toBe('#dee0e2')
    })

    it('should apply its structure CSS only under the KDE themes', () => {
        const theme = render()
        // A heading before a list is a section header with a line after it.
        for (const name of ['kde', 'kde-dark', 'kde-brand', 'kde-surfaces']) {
            expect(theme(name).line, name).toBe('""')
        }
        expect(theme('default').line).toBe('none')
        expect(theme('dark').line).toBe('none')
    })

    it('should put the display font on a root page\'s title only, and the text font on a pushed page\'s', () => {
        const theme = render()
        expect(theme('kde-brand').titleFont).toBe(theme('kde-brand').text)
        expect(theme('kde-brand').rootTitleFont).toBe('Fraunces, serif')
        expect(theme('kde-brand').pushedTitleFont).not.toMatch(/Fraunces/)
        expect(theme('default').rootTitleFont).not.toMatch(/Fraunces/)
    })

    it('should give a ghost control button, for a coloured surface, the control colour\'s text and a light tint pressed', () => {
        const theme = render()
        for (const name of ['kde', 'kde-dark', 'kde-brand-dark']) {
            const { ghostControl, ghostControlActive, controlText, controlActive } = theme(name)
            expect(ghostControl, name).toEqual(Array(4).fill(controlText))
            expect(ghostControlActive, name).toBe(controlActive)
        }
    })

    it('should give a switch\'s knob the track\'s ends and icon buttons a square, as Breeze\'s', () => {
        const theme = render()
        expect(theme('kde').knobStart).toBe('19px')
        expect(theme('kde-dark').knobStart).toBe('19px')
        expect(theme('default').knobStart).not.toBe('19px')
        expect(theme('kde').iconButtonPadding).toBe('7px')
    })

    it('should show toasts as passive notifications, in the complementary colours whatever their status', () => {
        const theme = render()
        expect(theme('kde')).toEqual(expect.objectContaining({ toast: 'rgba(42, 46, 50, 0.9)', toastText: '#fcfcfc' }))
        expect(theme('kde-dark')).toEqual(expect.objectContaining({ toast: 'rgba(49, 54, 59, 0.9)', toastText: '#fcfcfc' }))
    })

    it('should lay toasts out as passive notifications: as wide as their text, 450 px or two thirds of the window at most, the action at the end', () => {
        const theme = render()
        for (const name of ['kde', 'kde-dark']) {
            expect(theme(name).toastLayout, name).toEqual({
                width: 'fit-content',
                maxWidth: 'min(28.125rem, 66.6667vw)',
                margin: '0.125rem',
                message: 'auto',
                actions: 'end',
                animation: 'rise'
            })
            expect(theme(name).actionMargin, name).toBe('0px')
        }
    })

    it('should round a ring\'s ends, as Breeze rounds a progress bar\'s', () => {
        const theme = render()
        expect(theme('kde').ringCap).toBe('round')
        expect(theme('default').ringCap).toBe('butt')
    })

    it('should put the brand\'s display font on level 1 headings, not the smaller ones', () => {
        const theme = render()
        expect(theme('kde-brand').heading1Font).toBe('"Fraunces", serif')
        expect(theme('kde-brand').heading2Font).toBe(theme('kde-brand').text)
    })

    it('should title dialogs as Kirigami\'s level 1 heading, 18 px and regular in the display font, whatever the app\'s headings', () => {
        const theme = render()
        for (const name of ['kde', 'kde-headings']) {
            expect(theme(name).dialogTitle, name).toEqual(expect.objectContaining({ fontSize: '18px', fontWeight: '400', lineHeight: '25px' }))
        }
        expect(theme('kde-brand').dialogTitle.fontFamily).toBe('Fraunces, serif')
        expect(theme('kde').dialogTitle.fontFamily).toBe(theme('kde').rootTitleFont)
    })

    it('should show a menu item\'s shortcut in the text\'s colour at 70 %, 16 px after its title', () => {
        const theme = render()
        expect(theme('kde').shortcut).toEqual({ color: 'rgba(35, 38, 41, 0.7)', size: '0.833125rem', margin: '1rem' })
        expect(theme('kde-dark').shortcut.color).toBe('rgba(252, 252, 252, 0.7)')
    })

    it('should lay a form out as Kirigami\'s FormLayout: labels beside the fields, aligned to their end, centred', () => {
        const theme = render()
        expect(theme('kde').form).toEqual({ labels: 'start', align: 'end', rowGap: '0.25rem', columnGap: '0.5rem', stackWidth: '20rem' })
        expect(theme('kde').formMaxWidth).toBe('30rem')
        expect(theme('default').formMaxWidth).toBe('none')
    })
})
