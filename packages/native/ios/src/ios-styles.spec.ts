import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { provideNbTheme } from '@liquid-js/lyr-core'

// The themes and structure CSS of ios.spec.scss, on elements in each theme: plain elements with the components' tag
// names, which the structure CSS styles by name.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <nb-list class="probe-list"></nb-list>
        <nb-button-group class="probe-group"><button nbButtonToggle>Day</button></nb-button-group>
        <nb-page-header-outlet class="probe-header" style="width: 402px">
          <div class="page-header-start"><button type="button" style="width: 44px; height: 44px">Back</button></div>
          <div class="page-header-title"><h1>Project</h1></div>
          <div class="page-header-end"></div>
        </nb-page-header-outlet>
        <nb-layout-header class="probe-bar-header" style="display: block; position: relative">
          <nav><nb-page-header-outlet><div class="page-header-title"></div></nb-page-header-outlet></nav>
        </nb-layout-header>
        <nb-layout-header class="probe-bare-header" style="display: block; position: relative">
          <nav><nb-page-header-outlet></nb-page-header-outlet></nav>
        </nb-layout-header>
        <nb-layout-footer style="display: block; width: 402px">
          <nav style="display: flex; justify-content: center">
            <nb-route-tabset class="appearance-bar probe-tabs-4" style="display: block">
              <ul class="route-tabset" style="display: flex; margin: 0; padding: 0">
                @for (tab of [1, 2, 3, 4]; track tab) {
                  <li class="route-tab" style="min-width: 0">Tab</li>
                }
              </ul>
            </nb-route-tabset>
          </nav>
          <nav style="display: flex; justify-content: center">
            <nb-route-tabset class="appearance-bar probe-tabs-3" style="display: block">
              <ul class="route-tabset" style="display: flex; margin: 0; padding: 0">
                @for (tab of [1, 2, 3]; track tab) {
                  <li class="route-tab" style="min-width: 0">Tab</li>
                }
              </ul>
            </nb-route-tabset>
          </nav>
        </nb-layout-footer>
        <nb-dialog-container style="display: block">
          <nb-card class="probe-sheet" style="display: block">
            <nb-card-body style="display: block"><nb-list class="probe-sheet-list" style="display: block"></nb-list></nb-card-body>
          </nb-card>
        </nb-dialog-container>
        <nb-list-item class="probe-row" style="display: flex; width: 402px; box-sizing: border-box">
          <nb-toggle class="full-width probe-toggle" style="display: flex">Notifications</nb-toggle>
        </nb-list-item>
        <nb-form-layout style="display: block"><label class="label probe-label" for="probe-name">Name</label><input id="probe-name" /></nb-form-layout>
        <nb-menu><span class="menu-shortcut probe-shortcut">⌘E</span></nb-menu>
      </div>
    }
  `,
    styleUrl: './ios.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class IosStylesHostComponent {
    readonly themes = ['default', 'dark', 'ios', 'ios-dark', 'ios-brand', 'ios-brand-dark']
}

describe('the iOS look\'s Sass', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(IosStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (name: string) => {
            const element = host.querySelector<HTMLElement>(`[data-theme="${name}"]`)
            const list = element?.querySelector('.probe-list')
            const group = element?.querySelector('.probe-group')
            const header = element?.querySelector('.probe-header')
            const title = header?.querySelector('h1')
            const sheet = element?.querySelector('.probe-sheet')
            const sheetList = element?.querySelector('.probe-sheet-list')
            const row = element?.querySelector('.probe-row')
            const toggle = element?.querySelector('.probe-toggle')
            assert(element && list && group && header && title && sheet && sheetList && row && toggle, `no ${name} theme`)
            const box = (selector: string) => {
                const found = element.querySelector(selector)
                assert(found, `no ${selector}`)
                return found.getBoundingClientRect()
            }
            const style = getComputedStyle(element)
            // A long value may be written over several lines.
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                value,
                element: (selector: string) => {
                    const found = element.querySelector<HTMLElement>(selector)
                    assert(found, `no ${selector}`)
                    return found
                },
                listRadius: getComputedStyle(list).borderTopLeftRadius,
                groupRadius: getComputedStyle(group).borderTopLeftRadius,
                // Where the page header's title's middle is, from the bar's.
                titleOffset: () => {
                    const bar = header.getBoundingClientRect()
                    const text = title.getBoundingClientRect()
                    return text.left + text.width / 2 - (bar.left + bar.width / 2)
                },
                titleStyle: getComputedStyle(header.querySelector('.page-header-title') ?? title),
                tabBarWidth: (tabs: number) => box(`.probe-tabs-${tabs}`).width,
                sheetBackground: getComputedStyle(sheet).backgroundColor,
                sheetList: getComputedStyle(sheetList),
                label: getComputedStyle(element.querySelector('.probe-label') ?? element),
                shortcut: getComputedStyle(element.querySelector('.probe-shortcut') ?? element),
                toggleWidth: () => toggle.getBoundingClientRect().width,
                rowContentWidth: () => {
                    const rowStyle = getComputedStyle(row)
                    return row.getBoundingClientRect().width - parseFloat(rowStyle.paddingLeft) - parseFloat(rowStyle.paddingRight)
                }
            }
        }
    }

    it('should name the iOS look in its themes, light and dark, with a brand and without', () => {
        const theme = render()
        expect(['ios', 'ios-dark', 'ios-brand', 'ios-brand-dark'].map((name) => theme(name).value('--look'))).toEqual(['ios', 'ios', 'ios', 'ios'])
        expect(theme('default').value('--look')).toBe('')
    })

    it('should fade the page under a header with no bar only below a notch, as iOS does under its status bar', () => {
        const theme = render()
        const edge = (header: string) => getComputedStyle(theme('ios').element(header), '::before').bottom
        try {
            expect(edge('.probe-bar-header')).toBe('-20px')
            expect(edge('.probe-bare-header')).toBe('0px')
            document.documentElement.style.setProperty('--nb-safe-area-top', '47px')
            expect(edge('.probe-bare-header')).toBe('-20px')
        } finally {
            document.documentElement.style.removeProperty('--nb-safe-area-top')
        }
    })

    it('should draw the scroll edge soft by default, hard or hidden by its style, in its colour', () => {
        const theme = render()
        const ios = theme('ios')
        const header = ios.element('.probe-bar-header')
        const footer = ios.element('nb-layout-footer')
        footer.classList.add('fixed')
        const edge = (element: HTMLElement) => getComputedStyle(element, '::before')
        expect(ios.value('--ios-scroll-edge-style')).toBe('soft')
        expect(edge(header).bottom).toBe('-20px')
        expect(edge(header).maskImage).not.toBe('none')

        header.style.setProperty('--ios-scroll-edge-color', 'rgb(1, 2, 3)')
        expect(edge(header).backgroundImage).toContain('rgb(1, 2, 3)')

        for (const element of [header, footer]) element.style.setProperty('--ios-scroll-edge-style', 'hard')
        expect(edge(header).bottom).toBe('0px')
        expect(edge(header).maskImage).toBe('none')
        expect(edge(header).backgroundColor).toMatch(/ \/ 0\.92\)$/)
        expect(edge(header).boxShadow).not.toBe('none')
        expect(edge(footer).top).toBe('0px')

        for (const element of [header, footer]) element.style.setProperty('--ios-scroll-edge-style', 'hidden')
        expect(edge(header).display).toBe('none')
        expect(edge(footer).display).toBe('none')
    })

    it('should draw the header buttons\' glass, the tab bar\'s pill and a section\'s header from the look\'s variables', () => {
        const ios = render()('ios')
        expect(ios.value('--ios-control-glass-color')).toBe(`color-mix(in srgb, ${ios.value('--popover-background-color')} 72%, transparent)`)
        expect(ios.value('--route-tabset-bar-tab-selected-background-color')).toBe(ios.value('--color-basic-transparent-200'))
        expect(ios.value('--ios-section-header-text-font-weight')).toBe('700')
        expect(ios.value('--ios-section-header-text-font-size')).toBe(ios.value('--text-heading-3-font-size'))
    })

    it('should let the tab bar float over a phone\'s home bar, as iOS\'s does', () => {
        const theme = render()
        expect(theme('ios').value('--footer-tab-bar-safe-area-overlap')).toBe('2.125rem')
        expect(theme('ios-dark').value('--footer-tab-bar-safe-area-overlap')).toBe('2.125rem')
    })

    it('should give each scheme iOS\'s grouped backgrounds and labels', () => {
        const theme = render()
        expect(theme('ios').value('--layout-background-color')).toBe('#f2f2f7')
        expect(theme('ios').value('--background-basic-color-1')).toBe('#ffffff')
        expect(theme('ios').value('--text-basic-color')).toBe('#000000')
        expect(theme('ios-dark').value('--layout-background-color')).toBe('#000000')
        expect(theme('ios-dark').value('--background-basic-color-1')).toBe('#1c1c1e')
        expect(theme('ios-dark').value('--text-basic-color')).toBe('#ffffff')
        // The system colours of each scheme.
        expect(theme('ios').value('--color-danger-500')).toBe('#ff383c')
        expect(theme('ios-dark').value('--color-danger-500')).toBe('#ff4245')
    })

    it('should take the brand\'s colour and fonts, and the system font and Lyra\'s blue without them', () => {
        const theme = render()
        expect(theme('ios').value('--color-primary-500')).toBe('#3469d1')
        expect(theme('ios').value('--font-family-primary')).toMatch(/^-apple-system, BlinkMacSystemFont, system-ui/)
        expect(theme('ios').value('--font-family-secondary')).toBe(theme('ios').value('--font-family-primary'))
        expect(theme('ios-brand').value('--color-primary-500')).toBe('#0f8b8d')
        expect(theme('ios-brand-dark').value('--color-primary-500')).toBe('#0f8b8d')
        expect(theme('ios-brand').value('--font-family-primary')).toBe('"Inter", sans-serif')
        expect(theme('ios-brand').value('--font-family-secondary')).toBe('"Fraunces", serif')
    })

    it('should turn switches on in their status\'s colour, the primary one without a status and green with success', () => {
        const theme = render()
        // Values that name other variables are read resolved.
        expect(theme('ios').value('--toggle-basic-checked-background-color')).toBe('#3469d1')
        expect(theme('ios-brand').value('--toggle-basic-checked-background-color')).toBe('#0f8b8d')
        expect(theme('ios-brand').value('--toggle-basic-hover-checked-background-color')).toBe('#0f8b8d')
        expect(theme('ios').value('--toggle-success-checked-background-color')).toBe('#34c759')
        expect(theme('ios').value('--toggle-success-hover-checked-background-color')).toBe('#34c759')
        expect(theme('ios-dark').value('--toggle-success-checked-background-color')).toBe('#30d158')
        expect(theme('ios').value('--toggle-success-background-color')).toBe(theme('ios').value('--toggle-basic-background-color'))
        expect(theme('ios').value('--toggle-danger-checked-switcher-background-color')).toBe('#ffffff')
    })

    it('should put the brand on the surfaces it names, and keep the platform\'s colours on the others', () => {
        const theme = render()
        // Values that name other variables are read resolved.
        expect(theme('ios').value('--header-text-color')).toBe('#000000')
        expect(theme('ios-brand').value('--header-text-color')).toBe('#0f8b8d')
        expect(theme('ios').value('--route-tabset-bar-background-color')).not.toBe(theme('ios-brand').value('--route-tabset-bar-background-color'))
    })

    it('should set the platform\'s motion', () => {
        const theme = render()
        expect(theme('ios').value('--page-transition')).toBe('slide')
        expect(theme('ios').value('--page-transition-easing')).toMatch(/^linear\(0, 0\.155/)
        expect(theme('ios').value('--dialog-hidden-transform')).toBe('scale(1.1)')
    })

    it('should apply the structure CSS only under the iOS look\'s themes', () => {
        const theme = render()
        for (const name of ['ios', 'ios-dark', 'ios-brand', 'ios-brand-dark']) {
            expect(theme(name).listRadius).toBe('26px')
            expect(theme(name).groupRadius).toBe('1600px')
        }
        for (const name of ['default', 'dark']) {
            expect(theme(name).listRadius).toBe('0px')
            expect(theme(name).groupRadius).toBe('0px')
        }
    })

    it('should centre a page header\'s title in the bar, in the Headline style, with nothing at the end', () => {
        const theme = render()
        for (const name of ['ios', 'ios-dark', 'ios-brand', 'ios-brand-dark']) {
            expect(Math.abs(theme(name).titleOffset())).toBeLessThan(1)
            expect(theme(name).titleStyle.fontSize).toBe('17px')
            expect(theme(name).titleStyle.fontWeight).toBe('600')
            expect(theme(name).titleStyle.lineHeight).toBe('22px')
        }
        // In the text font, not the brand's display font.
        expect(theme('ios-brand').titleStyle.fontFamily).toContain('Inter')
        // Lyra's own bar gives its title the room after the start, off the bar's middle.
        expect(theme('default').titleOffset()).toBeGreaterThan(1)
    })

    it('should make the tab bar as wide as its tabs, up to the width between the screen\'s margins', () => {
        const theme = render()
        // 22 pt margins on a 402 pt screen: four tabs span the 358 between them; three take 88 each and the padding.
        expect(theme('ios').tabBarWidth(4)).toBeCloseTo(358, 0)
        expect(theme('ios').tabBarWidth(3)).toBeCloseTo(272, 0)
    })

    it('should keep a list in a dialog an inset card, on the grouped background', () => {
        const theme = render()
        expect(theme('ios').sheetList.borderTopLeftRadius).toBe('26px')
        expect(theme('ios').sheetList.backgroundColor).toBe('rgb(255, 255, 255)')
        expect(theme('ios').sheetBackground).toBe('rgb(242, 242, 247)')
        expect(theme('ios-dark').sheetList.backgroundColor).toBe('rgb(44, 44, 46)')
        expect(theme('ios-dark').sheetBackground).toBe('rgb(28, 28, 30)')
    })

    it('should let a full-width toggle fill a list\'s row', () => {
        const theme = render()
        expect(theme('ios').toggleWidth()).toBeCloseTo(theme('ios').rowContentWidth(), 0)
    })

    it('should take the brand\'s display font on the large title only', () => {
        const theme = render()
        expect(theme('ios-brand').value('--text-heading-1-font-family')).toBe('"Fraunces", serif')
        expect(theme('ios-brand').value('--text-display-font-family')).toBe('"Fraunces", serif')
        expect(theme('ios-brand').value('--text-heading-2-font-family')).toBe('"Inter", sans-serif')
        expect(theme('ios-brand').value('--text-heading-6-font-family')).toBe('"Inter", sans-serif')
    })

    it('should round a progress ring\'s ends', () => {
        const theme = render()
        expect(theme('ios').value('--progress-bar-ring-line-cap')).toBe('round')
        expect(theme('default').value('--progress-bar-ring-line-cap')).toBe('butt')
    })

    it('should lay a toast out as a capsule as wide as its text, the title over the message and actions at the end', () => {
        const theme = render()
        for (const name of ['ios', 'ios-dark']) {
            expect(theme(name).value('--toastr-width')).toBe('fit-content')
            expect(theme(name).value('--toastr-max-width')).toBe('30rem')
            expect(theme(name).value('--toastr-message-position')).toBe('below')
            expect(theme(name).value('--toastr-actions-position')).toBe('end')
            expect(theme(name).value('--toastr-border-radius')).toBe('2rem')
        }
    })

    it('should keep a form layout\'s labels above their fields, lined up with the fields\' text', () => {
        const theme = render()
        expect(theme('ios').value('--form-layout-label-position')).toBe('top')
        expect(theme('ios').value('--form-layout-row-gap')).toBe('1.75rem')
        expect(theme('ios').value('--label-margin')).toBe('0 0 0.5rem')
        expect(theme('ios').label.paddingInlineStart).toBe('16px')
        expect(theme('default').label.paddingInlineStart).toBe('0px')
    })

    it('should hide a menu\'s keyboard shortcuts on a phone and show them wider, as on an iPad', () => {
        const theme = render()
        const phone = matchMedia('(max-width: 767.98px)').matches
        expect(theme('ios').shortcut.display).toBe(phone ? 'none' : 'inline')
        expect(theme('default').shortcut.display).toBe('inline')
    })

    it('should show a drilled-in submenu\'s title semibold in the row that goes back, as iOS shows its item', () => {
        const theme = render()
        expect(theme('ios').value('--menu-back-text-font-weight')).toBe('600')
        expect(theme('ios').value('--menu-text-font-weight')).toBe('400')
        expect(theme('default').value('--menu-back-text-font-weight')).toBe(theme('default').value('--menu-text-font-weight'))
    })
})
