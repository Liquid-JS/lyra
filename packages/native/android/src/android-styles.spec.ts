import { Component, inject, NO_ERRORS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'
import { page } from 'vitest/browser'

import { NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

// The Android look's themes and structure CSS of android-styles.spec.scss, on markup in each theme: a heading before a
// list, the list's rows, a row's disclosure icon and a card that holds a list.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <span class="primary" style="color: var(--color-primary-default)"></span>
        <span class="probe"></span>
        <h2 class="subtitle">Pinned</h2>
        <nb-list>
          <nb-list-item>Website refresh <nb-icon nbLookIcon="disclosure" /></nb-list-item>
          <nb-list-item>Mobile app launch</nb-list-item>
        </nb-list>
        <nb-card><nb-card-header>Notifications</nb-card-header><nb-list><nb-list-item>Reminders</nb-list-item></nb-list></nb-card>
        <nb-dialog-container class="sheet sheet-handle">
          <nb-card class="sheet-card">
            <nb-card-header>Edit project</nb-card-header>
            <nb-card-body>Details<nb-list class="sheet-list"><nb-list-item>Notify members</nb-list-item></nb-list></nb-card-body>
            <nb-card-footer class="own-padding">Save</nb-card-footer>
          </nb-card>
        </nb-dialog-container>
      </div>
    }
  `,
    styleUrl: './android-styles.spec.scss',
    encapsulation: ViewEncapsulation.None,
    // Only the elements' names matter to the CSS.
    schemas: [NO_ERRORS_SCHEMA]
})
class AndroidStylesHostComponent {
    readonly themes = ['default', 'dark', 'android', 'android-dark', 'brand', 'brand-dark', 'seed', 'seed-dark', 'roles']
}

// That a colour is `expected` to within one step of each channel, as Material's own solver rounds.
function expectColor(actual: string, expected: string) {
    const channels = (hex: string) => [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16))
    const want = channels(expected)
    const difference = Math.max(...channels(actual).map((channel, index) => Math.abs(channel - want[index])))
    expect(difference, `${actual} for ${expected}`).toBeLessThanOrEqual(1)
}

describe('the Android look\'s Sass', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(AndroidStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (name: string) => {
            const element = host.querySelector(`[data-theme="${name}"]`)
            const heading = element?.querySelector('h2')
            const row = element?.querySelector('nb-list-item')
            const disclosure = element?.querySelector('nb-icon')
            const card = element?.querySelector('nb-card-header')
            const primary = element?.querySelector('.primary')
            assert(element && heading && row && disclosure && card && primary, `no ${name} theme`)
            const style = getComputedStyle(element)
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                value,
                heading: getComputedStyle(heading).color,
                primaryColor: getComputedStyle(primary).color,
                row: getComputedStyle(row).backgroundColor,
                rowRadius: getComputedStyle(row).borderTopLeftRadius,
                disclosure: getComputedStyle(disclosure).display,
                cardTitle: getComputedStyle(card).color,
                primary: getComputedStyle(element).getPropertyValue('--color-primary-500').trim(),
                headingPadding: getComputedStyle(heading).padding,
                sheet: (part: string) => getComputedStyle(element.querySelector(`.sheet-card${part}`) as HTMLElement),
                // A variable's colour as the browser resolves it, as hex.
                color: (variable: string) => {
                    const probe = element.querySelector('.probe') as HTMLElement
                    probe.style.color = `var(${variable})`
                    const rgb = (getComputedStyle(probe).color.match(/\d+/g) ?? []).slice(0, 3).map(Number)
                    return `#${rgb.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
                }
            }
        }
    }

    it('should name the look in each of its themes, light and dark, with a brand and without', () => {
        const theme = render()
        expect(['android', 'android-dark', 'brand', 'brand-dark'].map((name) => theme(name).value('--look'))).toEqual([
            'android',
            'android',
            'android',
            'android'
        ])
        expect(theme('default').value('--look')).toBe('')
    })

    it('should take the brand\'s colour in light, its lighter tone in dark, and Lyra\'s blue without a brand', () => {
        const theme = render()
        expect(theme('brand').primary).toBe('#0f8b8d')
        expect(theme('android').primary).toBe('#3469d1')
        // Dark lightens the brand's colour to tone 80, as Android's dark schemes do.
        expect(theme('brand-dark').primary).not.toBe('#0f8b8d')
        expect(theme('android-dark').primary).not.toBe('#3469d1')
    })

    it('should set Android\'s type, sizes and motion', () => {
        const theme = render()
        const android = theme('android')
        expect(android.value('--font-family-primary')).toBe('"Roboto", system-ui, sans-serif')
        expect(android.value('--font-family-secondary')).toBe(android.value('--font-family-primary'))
        expect(android.value('--text-paragraph-font-size')).toBe('1rem')
        expect(android.value('--control-large-height')).toBe('3.5rem')
        expect(android.value('--page-transition')).toBe('slide')
        expect(android.value('--page-transition-slide-offset')).toBe('96px')
        expect(theme('brand').value('--font-family-secondary')).toBe('"Fraunces", serif')
    })

    it('should put the brand\'s container colour on the surfaces the brand names', () => {
        const theme = render()
        expect(theme('brand').value('--header-background-color')).not.toBe(theme('brand').value('--layout-background-color'))
        expect(theme('android').value('--header-background-color')).toBe(theme('android').value('--layout-background-color'))
    })

    it('should apply its structure CSS only under its own themes', () => {
        const theme = render()
        for (const name of ['android', 'android-dark', 'brand', 'brand-dark']) {
            const android = theme(name)
            // The section's title in the brand's colour, segmented rows, no disclosure, a card's header over a list as
            // the section's title.
            expect(android.heading).toBe(android.primaryColor)
            expect(android.rowRadius).toBe('20px')
            expect(android.disclosure).toBe('none')
            expect(android.cardTitle).toBe(android.primaryColor)
        }
        for (const name of ['default', 'dark']) {
            const lyra = theme(name)
            expect(lyra.heading).not.toBe(lyra.primaryColor)
            expect(lyra.rowRadius).toBe('0px')
            expect(lyra.disclosure).not.toBe('none')
            expect(lyra.cardTitle).not.toBe(lyra.primaryColor)
        }
    })

    it('should derive Material\'s tonal-spot roles from the brand\'s colour, as material-color-utilities does', () => {
        const theme = render()
        // SchemeTonalSpot of #0e7c6b in material-color-utilities, to within one step of each channel, light (with the
        // brand's own primary) and dark.
        const light = theme('seed')
        expectColor(light.color('--color-primary-default'), '#0e7c6b')
        expectColor(light.color('--layout-background-color'), '#eff5f2') // surface-container-low
        expectColor(light.color('--footer-background-color'), '#e9efec') // surface-container
        expectColor(light.color('--card-background-color'), '#ffffff') // surface-container-lowest
        expectColor(light.color('--datepicker-background-color'), '#e3eae6') // surface-container-high
        expectColor(light.color('--text-basic-color'), '#171d1b') // on-surface
        expectColor(light.color('--text-hint-color'), '#3f4946') // on-surface-variant
        expectColor(light.color('--border-basic-color-4'), '#6f7976') // outline
        expectColor(light.color('--border-basic-color-3'), '#bec9c5') // outline-variant
        expectColor(light.color('--route-tabset-tab-selected-background-color'), '#cde8e0') // secondary-container
        expectColor(light.color('--user-picture-box-background-color'), '#a0f2df') // primary-container
        expectColor(light.color('--user-initials-text-color'), '#005145') // on-primary-container
        expectColor(light.color('--background-alternative-color-1'), '#2b3230') // inverse-surface
        expectColor(light.color('--toastr-icon-basic-color'), '#84d6c3') // inverse-primary
        expectColor(light.color('--color-danger-default'), '#ba1a1a') // error
        const dark = theme('seed-dark')
        expectColor(dark.color('--color-primary-default'), '#84d6c3')
        expectColor(dark.color('--text-control-primary-color'), '#00382f') // on-primary
        expectColor(dark.color('--layout-background-color'), '#0e1513') // surface
        expectColor(dark.color('--card-background-color'), '#252b29') // surface-container-high
        expectColor(dark.color('--footer-background-color'), '#1b211f') // surface-container
        expectColor(dark.color('--text-basic-color'), '#dee4e1')
        expectColor(dark.color('--text-hint-color'), '#bec9c5')
        expectColor(dark.color('--color-danger-default'), '#ffb4ab')
        expectColor(dark.color('--text-control-danger-color'), '#690005') // on-error
    })

    it('should let an app\'s own colour roles set every surface', () => {
        const theme = render()
        const roles = theme('roles')
        expect(roles.color('--color-primary-default')).toBe('#8c4a60')
        expect(roles.color('--layout-background-color')).toBe('#fff0f3')
        expect(roles.color('--header-background-color')).toBe('#fff0f3')
        expect(roles.color('--footer-background-color')).toBe('#faeaed')
        expect(roles.color('--card-background-color')).toBe('#ffffff')
        expect(roles.color('--datepicker-background-color')).toBe('#f4e4e7')
        expect(roles.color('--text-basic-color')).toBe('#22191b')
        expect(roles.color('--text-hint-color')).toBe('#524345')
        expect(roles.color('--input-basic-border-color')).toBe('#847375')
        expect(roles.color('--divider-color')).toBe('#d6c2c4')
        expect(roles.color('--route-tabset-tab-selected-background-color')).toBe('#ffd9e2')
        // Lyra's basic palette comes from the roles' neutral palette, not the brand's: its 300 is the container's tone.
        expect(roles.color('--color-basic-300')).toBe('#faeaed')
    })

    it('should space a section\'s title as the settings app does', () => {
        const theme = render()
        expect(theme('android').headingPadding).toBe('24px 8px 8px')
        expect(theme('default').headingPadding).not.toBe('24px 8px 8px')
    })

    it('should round a dialog\'s card through its radius, and let the app\'s own styles pad its parts', () => {
        const theme = render()
        const android = theme('android')
        expect(android.sheet('').getPropertyValue('--card-border-radius').trim()).toBe('1.75rem')
        expect(android.sheet('').borderBottomLeftRadius).toBe('0px')
        expect(android.sheet(' > nb-card-footer').borderBottomLeftRadius).toBe('0px')
        // Under the handle, the title starts at once; the body keeps the look's padding; the app's own wins.
        expect(android.sheet(' > nb-card-header').paddingTop).toBe('0px')
        expect(android.sheet(' > nb-card-body').paddingInlineStart).toBe('24px')
        expect(android.sheet(' > nb-card-footer').padding).toBe('3px')
    })

    it('should keep a list\'s tiles on a sheet a step off the sheet, in the page\'s tile colour', () => {
        const theme = render()
        for (const name of ['android', 'android-dark']) {
            const android = theme(name)
            const tile = android.sheet(' nb-list-item').backgroundColor
            expect(tile, name).not.toBe(android.sheet('').backgroundColor)
            expect(tile, name).toBe(android.row)
        }
    })

    it('should pad a list\'s tiles on a sheet as a list\'s rows, not from where the sheet\'s body text starts', () => {
        const theme = render()
        const android = theme('android')
        expect(android.sheet(' nb-list-item').paddingInlineStart).toBe('16px')
        expect(android.sheet(' nb-list-item').paddingInlineEnd).toBe('16px')
        // Lyra's own themes leave the rows where the body's text starts.
        expect(theme('default').sheet(' nb-list-item').paddingInlineStart).toBe('0px')
    })

    it('should put the top app bar under the status bar and title it in title large', () => {
        const theme = render()
        const android = theme('android')
        expect(android.value('--header-safe-area-overlap')).toBe('0px')
        expect(android.value('--page-header-title-text-font-size')).toBe('1.375rem')
        expect(android.value('--page-header-title-text-font-weight')).toBe('400')
    })

    it('should put the brand\'s display font on the display, headline and title large styles, and the text face below', () => {
        const theme = render()
        const brand = theme('brand')
        for (const role of ['display', 'heading-1', 'heading-2', 'heading-3', 'heading-4', 'heading-5']) {
            expect(brand.value(`--text-${role}-font-family`), role).toBe('"Fraunces", serif')
        }
        expect(brand.value('--text-heading-6-font-family')).toBe('"Roboto", system-ui, sans-serif')
        // The top app bar's title is title large, so in the brand's face too.
        expect(brand.value('--page-header-title-text-font-family')).toBe('"Fraunces", serif')
    })

    it('should round the ring\'s ends, lay forms out in a column and show menu shortcuts as trailing text', () => {
        const theme = render()
        for (const name of ['android', 'android-dark']) {
            const android = theme(name)
            expect(android.value('--progress-bar-ring-line-cap')).toBe('round')
            expect([android.value('--form-layout-label-position'), android.value('--form-layout-row-gap')]).toEqual(['top', '1rem'])
            expect(android.value('--menu-item-shortcut-start-margin')).toBe('0.75rem')
            expect(android.color('--menu-item-shortcut-text-color')).toBe(android.color('--text-hint-color'))
        }
    })

    it('should draw the default progress bar as Material\'s: the brand\'s colour on the secondary container', () => {
        const theme = render()
        // WCAG's contrast of two colours.
        const luminance = (hex: string) => {
            const [r, g, b] = [1, 3, 5].map((index) => {
                const channel = Number.parseInt(hex.slice(index, index + 2), 16) / 255
                return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
            })
            return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        const contrast = (a: string, b: string) => {
            const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
            return (light + 0.05) / (dark + 0.05)
        }
        for (const name of ['android', 'android-dark', 'brand', 'brand-dark', 'seed', 'seed-dark', 'roles']) {
            const android = theme(name)
            expect(android.color('--progress-bar-basic-background-color'), name)
                .toBe(android.color('--progress-bar-primary-background-color'))
            expect(android.color('--progress-bar-basic-filled-background-color'), name).toBe(android.color('--color-primary-default'))
            expect(android.color('--progress-bar-basic-text-color'), name).toBe(android.color('--progress-bar-primary-text-color'))
            const fill = android.color('--progress-bar-basic-filled-background-color')
            const track = android.color('--progress-bar-basic-background-color')
            expect(contrast(fill, track), `${name}: ${fill} on ${track}`).toBeGreaterThanOrEqual(3)
        }
        // Other statuses keep their own colours.
        expect(theme('android').color('--progress-bar-success-filled-background-color'))
            .toBe(theme('android').color('--color-success-default'))
        // Lyra's own themes keep their grey bar.
        expect(theme('default').color('--progress-bar-basic-filled-background-color'))
            .not.toBe(theme('default').color('--color-primary-default'))
    })

    it('should lay snackbars out as Material\'s: one block of text, the action at its end, rising in', () => {
        const android = render()('android')
        expect([
            android.value('--toastr-message-position'),
            android.value('--toastr-actions-position'),
            android.value('--toastr-animation')
        ]).toEqual(['below', 'end', 'rise'])
    })
})

// A snackbar as the toastr shows it in the Android theme, on the body as an app's theme is.
@Component({ template: '', styleUrl: './android-styles.spec.scss', encapsulation: ViewEncapsulation.None })
class SnackbarHostComponent {
    readonly toastr = inject(NbToastrService)
}

describe('the Android look\'s snackbars', () => {
    async function show(message: string, title: string, actions = new Array<{ text: string }>()) {
        document.body.classList.add('nb-theme-android')
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme({ name: 'android' }), provideNbToastr()] })
            .createComponent(SnackbarHostComponent)
        fixture.detectChanges()
        fixture.componentInstance.toastr.show(message, title, { duration: 0, position: 'bottom-start', actions })
        fixture.detectChanges()
        await expect.poll(() => document.querySelector('nb-toast')).toBeTruthy()
        const toast = [...document.querySelectorAll('nb-toast')].at(-1) as HTMLElement
        const box = (selector: string) => (toast.querySelector(selector) as HTMLElement).getBoundingClientRect()
        return { toast: toast.getBoundingClientRect(), box }
    }

    afterEach(async () => {
        TestBed.resetTestingModule()
        document.body.classList.remove('nb-theme-android')
        await page.viewport(1280, 800)
    })

    it('should put the title over the message and the action at their end', async () => {
        await page.viewport(1280, 800)
        const { box } = await show('Website refresh was moved to the archive.', 'Archived', [{ text: 'Undo' }])
        expect(box('.message').top).toBeGreaterThanOrEqual(box('.title').bottom - 0.5)
        expect(box('.actions').left).toBeGreaterThanOrEqual(box('.message').right)
        expect(box('.actions').top).toBeLessThan(box('.message').bottom)
    })

    it('should be as wide as its text from 320px on a desktop, and as wide as a phone\'s screen less its margins', async () => {
        await page.viewport(1280, 800)
        expect((await show('Saved', 'Done')).toast.width).toBe(320)
        TestBed.resetTestingModule()
        await page.viewport(412, 915)
        expect((await show('Saved', 'Done')).toast.width).toBe(412 - 16)
    })
})

// A `field` search in use with suggestions under it, as `nb-search` renders it, in the Android theme; blocks, as the
// list's own styles, which specs don't load, make them.
@Component({
    template: `
    <div class="nb-theme-android">
      <nb-search class="type-field active">
        <div class="search-field">
          <input nbInput type="search" />
          <div class="search-results"><nb-list style="display: block"><nb-list-item style="display: block">Park Lane</nb-list-item></nb-list></div>
        </div>
      </nb-search>
    </div>
  `,
    styleUrl: './android-styles.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [NO_ERRORS_SCHEMA]
})
class SearchViewHostComponent {}

describe('the Android look\'s search view', () => {
    afterEach(async () => {
        TestBed.resetTestingModule()
        await page.viewport(1280, 800)
    })

    it('should set its results 16dp in from a phone\'s edges and the divider, a group of tiles as on the page', async () => {
        await page.viewport(412, 915)
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme({ name: 'android' })] }).createComponent(SearchViewHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const results = host.querySelector('.search-results')
        const row = host.querySelector('nb-list-item')
        assert(results && row, 'no results')
        const view = (host.querySelector('nb-search') as HTMLElement).getBoundingClientRect()
        const box = row.getBoundingClientRect()
        // The search view covers the screen.
        expect(view.left).toBe(0)
        expect(view.width).toBe(412)
        expect(box.left).toBe(16)
        expect(box.right).toBe(412 - 16)
        expect(box.top - results.getBoundingClientRect().top).toBe(16 + 1)
        // The row's own text keeps a list's padding inside its tile.
        expect(getComputedStyle(row).paddingInlineStart).toBe('16px')
    })
})
