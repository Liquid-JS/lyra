import { Component, inject, NO_ERRORS_SCHEMA, Service, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'
import { page as browser } from 'vitest/browser'

import {
    NbAlertComponent,
    NbButtonComponent,
    NbCardComponent,
    NbConfirmDialogOptions,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbListComponent,
    NbListItemComponent,
    NbOverlayContainerAdapter,
    NbThemeService,
    NbToast,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    provideNbDialog,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'
import {
    NB_LOOK_ICON_FALLBACKS,
    NbLookIconDirective,
    NbPlatformLookService,
    provideNbPlatformLooks
} from '@liquid-js/lyr-native/looks'
import { nbFluentStyledName, nbWindowsFluentIcons, nbWindowsLook } from '@liquid-js/lyr-native/windows'

// The Windows themes of windows-look.spec.scss, each on an element of its own, and the components the look's defaults
// reach in the theme shown.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <nb-list class="probe-list"><nb-list-item>Row</nb-list-item></nb-list>
        <nb-card class="list-card"><nb-list><nb-list-item>Reminders</nb-list-item><nb-list-item>Summary</nb-list-item></nb-list></nb-card>
        <nb-dialog-container><nb-card class="dialog-card"><nb-card-header>Edit project</nb-card-header></nb-card></nb-dialog-container>
        <nb-alert status="success" outline><strong>Saved</strong> Your changes are saved.</nb-alert>
      </div>
    }
    <button nbButton #button>Save</button>
    <nb-alert class="default-alert">Saved</nb-alert>
    <nb-icon nbLookIcon="delete" class="delete" />
    <nb-icon nbLookIcon="sort" class="sort" />
  `,
    styleUrl: './windows-look.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbAlertComponent,
        NbButtonComponent,
        NbCardComponent,
        NbIconComponent,
        NbListComponent,
        NbListItemComponent,
        NbLookIconDirective
    ],
    // The dialog's container is only markup here, for the look's CSS.
    schemas: [NO_ERRORS_SCHEMA]
})
class WindowsHostComponent {
    readonly themes = ['default', 'dark', 'windows', 'windows-dark', 'brand', 'brand-dark', 'accent-dark', 'statuses', 'headings']
    readonly button = viewChild.required('button', { read: NbButtonComponent })
}

// The host of a toast shown by the toastr, whose overlay is outside it.
@Component({ template: '', styleUrl: './windows-look.spec.scss', encapsulation: ViewEncapsulation.None })
class ToastHostComponent {
    readonly toastr = inject(NbToastrService)
}

// A colour as getComputedStyle gives it, e.g. rgb(…) for a hex value.
function colorOf(value: string) {
    const probe = document.createElement('span')
    probe.style.color = value
    document.body.appendChild(probe)
    const color = getComputedStyle(probe).color
    probe.remove()
    return color
}

@Service({ autoProvided: false })
class ViewportRulerMockAdapter extends NbViewportRulerAdapter {
    override getViewportSize(): Readonly<{ width: number, height: number }> {
        return { width: 1600, height: 900 }
    }
    override getViewportScrollPosition(): { left: number, top: number } {
        return { left: 0, top: 0 }
    }
}

describe('the Windows look', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render() {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [WindowsHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                provideNbPlatformLooks(nbWindowsLook),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                }
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'trash-outline': '<svg><path d="windows-delete"/></svg>',
            'trash-2-outline': '<svg><path d="lyra-delete"/></svg>',
            'sort': '<svg><path d="lyra-sort"/></svg>'
        })
        libraries.setDefaultPack('test')
        // The InfoBar's icons come from the essentials pack, not the default one, which hasn't got them.
        libraries.registerSvgIcons('essentials', {
            'info': '<svg><path d="infobar-info"/></svg>',
            'checkmark-circle-2': '<svg><path d="infobar-success"/></svg>'
        })
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(WindowsHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const theme = (name: string) => {
            const element = host.querySelector(`[data-theme="${name}"]`)
            const list = element?.querySelector('.probe-list')
            const cardRow = element?.querySelector('.list-card nb-list-item + nb-list-item')
            const dialogCard = element?.querySelector('.dialog-card')
            const dialogTitle = element?.querySelector('.dialog-card nb-card-header')
            const alert = element?.querySelector('nb-alert')
            assert(element && list && cardRow && dialogCard && dialogTitle && alert, `no ${name} theme`)
            const style = getComputedStyle(element)
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                value,
                // Lists on the page are settings cards, 4px apart, only under the look's themes.
                listGap: getComputedStyle(list).rowGap,
                cardRow: getComputedStyle(cardRow),
                cardDivider: getComputedStyle(cardRow, ':before'),
                dialogCard: getComputedStyle(dialogCard),
                dialogTitle: getComputedStyle(dialogTitle),
                alert: getComputedStyle(alert)
            }
        }
        const show = (name: string) => {
            TestBed.inject(NbThemeService).changeTheme(name)
            fixture.detectChanges()
        }
        const icon = (name: string) => host.querySelector(`nb-icon.${name} path`)?.getAttribute('d')
        const alertClasses = () => [...(host.querySelector('.default-alert')?.classList ?? [])]
        // The default alert's icon, and the one of the success alert in the Windows theme.
        const alertIcons = () => {
            const own = host.querySelector('.default-alert .icon')
            const success = host.querySelector('[data-theme="windows"] nb-alert .icon')
            return {
                plain: own?.querySelector('path')?.getAttribute('d'),
                success: success?.querySelector('path')?.getAttribute('d'),
                successBox: success?.getBoundingClientRect(),
                successColor: success && getComputedStyle(success).color,
                count: host.querySelectorAll('[data-theme="windows"] nb-alert nb-icon').length
            }
        }
        const read = async () => {
            TestBed.tick()
            await Promise.resolve()
            const footer = [...overlayContainer.querySelectorAll('nb-dialog-container nb-card-footer')].at(-1)
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            return {
                order: buttons.map((button) => button.textContent?.trim()),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                cancelOutline: buttons.at(-1)?.classList.contains('appearance-outline'),
                focused: buttons.find((button) => button.hasAttribute('cdkFocusInitial'))?.textContent?.trim(),
                statuses: buttons.map((button) => [...button.classList].find((name) => name.startsWith('status-')))
            }
        }
        const confirmButtons = async (options: Partial<NbConfirmDialogOptions> = {}) => {
            void TestBed.inject(NbDialogService).confirm({ title: 'Delete the project?', confirmText: 'Delete', ...options })
            return read()
        }
        const askButtons = async () => {
            void TestBed.inject(NbDialogService).ask({
                title: 'Save the changes?',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm' },
                    { value: 'discard', text: "Don't save", role: 'destructive' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            return read()
        }
        return { theme, show, icon, alertClasses, alertIcons, confirmButtons, askButtons, button: () => fixture.componentInstance.button().properties() }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    describe('themes', () => {
        it('should name the look in each Windows theme, light and dark, with a brand and without', () => {
            const { theme } = render()
            expect(['default', 'dark', 'windows', 'windows-dark', 'brand', 'brand-dark'].map((name) => theme(name).value('--look')))
                .toEqual(['', '', 'windows', 'windows', 'windows', 'windows'])
        })

        it('should draw on WinUI\'s neutrals and sizes', () => {
            const { theme } = render()
            expect(theme('windows').value('--layout-background-color')).toBe('#f3f3f3')
            expect(theme('windows-dark').value('--layout-background-color')).toBe('#202020')
            for (const name of ['windows', 'windows-dark', 'brand', 'brand-dark']) {
                // WinUI's 32px controls are the look's small ones; medium is Lyra's 40px.
                expect(theme(name).value('--control-small-height')).toBe('2rem')
                expect(theme(name).value('--control-medium-height')).toBe('2.5rem')
                // In-page elements are 4px round, overlays 8px, as WinUI's geometry has them.
                expect(theme(name).value('--card-border-radius')).toBe('0.25rem')
                expect(theme(name).value('--page-transition')).toBe('zoom')
                expect(theme(name).value('--font-family-primary')).toContain('Segoe UI Variable Text')
            }
        })

        it('should take the accent from the brand, lighter in the dark scheme, and Lyra\'s primary without one', () => {
            const { theme } = render()
            expect(theme('windows').value('--color-primary-default')).toBe('#3469d1')
            expect(theme('brand').value('--color-primary-default')).toBe('#0f8b8d')
            expect(theme('brand-dark').value('--color-primary-default')).not.toBe('#0f8b8d')
            expect(theme('windows-dark').value('--color-primary-default')).not.toBe('#3469d1')
        })

        it('should take an app\'s own accent as it is, with every control that uses the accent following it', () => {
            const { theme } = render()
            const accent = theme('accent-dark')
            expect(accent.value('--color-primary-default')).toBe('#4cc2ff')
            // Black text on a light fill, as WinUI's dark scheme has it, and accent text lighter than the fill.
            expect(accent.value('--text-control-primary-color')).toBe('#000000')
            expect(accent.value('--text-primary-color')).not.toBe(theme('brand-dark').value('--text-primary-color'))
            for (const variable of [
                '--radio-basic-checked-background-color',
                '--progress-bar-primary-filled-background-color',
                '--menu-item-selected-indicator-color',
                '--color-info-default'
            ]) {
                expect(accent.value(variable), variable).toBe('#4cc2ff')
            }
            expect(accent.value('--color-primary-hover')).toContain('#4cc2ff 90%')
        })

        it('should colour status text with WinUI\'s status colours, or the app\'s own where it gives them', () => {
            const { theme } = render()
            const texts = (name: string) => ['success', 'warning', 'danger'].map((status) => theme(name).value(`--text-${status}-color`))
            // SystemFillColorSuccess, Caution and Critical, light and dark.
            expect(texts('windows')).toEqual(['#0f7b0f', '#9d5d00', '#c42b1c'])
            expect(texts('windows-dark')).toEqual(['#6ccb5f', '#fce100', '#ff99a4'])
            expect(texts('statuses')).toEqual(['#2e7d32', '#b26a00', '#c62828'])
            // Informational text is the accent's.
            expect(theme('statuses').value('--text-info-color')).toBe(theme('statuses').value('--color-primary-default'))
        })

        it('should title pages with the brand\'s display font, else Segoe UI Variable Display, and dialogs in the text face', () => {
            const { theme } = render()
            expect(theme('windows').value('--font-family-secondary')).toContain('Segoe UI Variable Display')
            expect(theme('brand').value('--font-family-secondary')).toContain('Fraunces')
            // ContentDialog's title is 20px semibold whatever the app's headings.
            for (const name of ['windows', 'brand', 'headings']) {
                const title = theme(name).dialogTitle
                expect(title.fontFamily).toContain('Segoe UI Variable Text')
                expect([title.fontSize, title.fontWeight]).toEqual(['20px', '600'])
                expect(theme(name).dialogCard.getPropertyValue('--card-border-radius').trim()).toBe('0.5rem')
            }
        })

        it('should keep Segoe UI Variable Display, or the brand\'s display font, to the type ramp\'s titles', () => {
            const { theme } = render()
            for (const name of ['windows', 'brand']) {
                const { value } = theme(name)
                for (const role of ['display', 'heading-1', 'heading-2']) {
                    expect(value(`--text-${role}-font-family`), `${name} ${role}`).toBe(value('--font-family-secondary'))
                }
                for (const role of ['heading-3', 'heading-4', 'heading-5', 'heading-6']) {
                    expect(value(`--text-${role}-font-family`), `${name} ${role}`).toBe(value('--font-family-primary'))
                }
            }
            expect(theme('brand').value('--page-header-title-text-font-family')).toContain('Fraunces')
        })

        it('should round ProgressRing\'s ends, put form headers above their controls and show accelerators as MenuFlyout does', () => {
            const { theme } = render()
            for (const name of ['windows', 'windows-dark']) {
                const { value } = theme(name)
                expect(value('--progress-bar-ring-line-cap')).toBe('round')
                expect([value('--form-layout-label-position'), value('--form-layout-row-gap'), value('--label-margin')])
                    .toEqual(['top', '0.75rem', '0 0 0.5rem'])
                expect([value('--menu-item-shortcut-text-font-size'), value('--menu-item-shortcut-start-margin')])
                    .toEqual(['0.75rem', '1.5rem'])
                expect(colorOf(value('--menu-item-shortcut-text-color'))).toBe(colorOf(value('--text-hint-color')))
            }
        })

        it('should draw toasts of every status on the flyout surface, as app notifications', () => {
            const { theme } = render()
            for (const name of ['windows', 'windows-dark']) {
                const { value } = theme(name)
                expect([value('--toastr-width'), value('--toastr-message-position'), value('--toastr-actions-position')])
                    .toEqual(['22.75rem', 'below', 'bottom'])
                for (const status of ['primary', 'success', 'warning', 'danger', 'control']) {
                    expect(value(`--toastr-${status}-background-color`), status).toBe(value('--toastr-basic-background-color'))
                    expect(value(`--toastr-${status}-text-color`), status).toBe(value('--toastr-basic-text-color'))
                }
                expect(colorOf(value('--toastr-icon-success-color'))).toBe(colorOf(value('--color-success-default')))
            }
        })

        it('should inset a card\'s list rows, round them and divide them by inset lines', () => {
            const { theme } = render()
            const row = theme('windows').cardRow
            expect([row.marginInlineStart, row.borderTopLeftRadius, row.borderTopWidth]).toEqual(['4px', '4px', '0px'])
            expect(theme('windows').cardDivider.borderTopWidth).toBe('1px')
            expect(theme('default').cardRow.marginInlineStart).toBe('0px')
        })

        it('should show an outline alert as an InfoBar: the status\' background, a hairline, and its icon in the status\' colour', () => {
            const { theme } = render()
            for (const name of ['windows', 'windows-dark']) {
                const { alert, value } = theme(name)
                expect(alert.backgroundColor).toBe(colorOf(value('--alert-outline-success-background-color')))
                expect(alert.borderTopColor).toBe(colorOf(value('--alert-outline-success-color')))
                expect([alert.minHeight, alert.borderTopLeftRadius]).toEqual(['48px', '4px'])
                // An informational InfoBar's icon, and a plain one's, is in the accent.
                expect(colorOf(value('--alert-outline-success-icon-color'))).toBe(colorOf(value('--color-success-default')))
                expect(colorOf(value('--alert-outline-info-icon-color'))).toBe(colorOf(value('--color-primary-default')))
                expect(colorOf(value('--alert-outline-basic-icon-color'))).toBe(colorOf(value('--color-primary-default')))
            }
            // No icon of the structure CSS's own: the alert's is the only one.
            expect(getComputedStyle(document.querySelector('[data-theme="windows"] nb-alert') as Element, ':before').content).toBe('none')
        })

        it('should colour the brand\'s surfaces: the header with the accent, the backdrop tinted', () => {
            const { theme } = render()
            expect(theme('brand').value('--header-background-color')).toBe('#0f8b8d')
            expect(theme('windows').value('--header-background-color')).toBe('#f3f3f3')
            expect(theme('brand').value('--layout-background-color')).not.toBe('#f3f3f3')
            expect(theme('brand-dark').value('--layout-background-color')).not.toBe('#202020')
        })

        it('should apply its structure CSS only under its own themes', () => {
            const { theme } = render()
            for (const name of ['windows', 'windows-dark', 'brand', 'brand-dark']) {
                expect(theme(name).listGap).toBe('4px')
            }
            for (const name of ['default', 'dark']) {
                expect(theme(name).listGap).not.toBe('4px')
            }
        })
    })

    describe('defaults', () => {
        it('should give components its defaults and icons in a Windows theme only', () => {
            const page = render()
            expect(page.icon('delete')).toBe('lyra-delete')
            expect(page.alertClasses()).toContain('appearance-filled')
            page.show('windows')
            expect(TestBed.inject(NbPlatformLookService).look()).toBe(nbWindowsLook)
            expect(page.button()).toEqual(expect.objectContaining({ shape: 'rectangle', size: 'small' }))
            expect(page.alertClasses()).toContain('appearance-outline')
            expect(page.icon('delete')).toBe('windows-delete')
            // An InfoBar's severity icon, an informational one on a plain alert: a 16px disc (Lyra's filled discs fill
            // 20 of their 24px) in the status' colour at the start of the first line, the only icon.
            const icons = page.alertIcons()
            expect([icons.plain, icons.success, icons.count]).toEqual(['infobar-info', 'infobar-success', 1])
            expect(icons.successBox?.width).toBeCloseTo(19.2, 1)
            expect(icons.successColor).toBe(colorOf(page.theme('windows').value('--color-success-default')))
            // The look leaves sort to Lyra's own icon.
            expect(page.icon('sort')).toBe('lyra-sort')
            page.show('default')
            expect(page.icon('delete')).toBe('lyra-delete')
            expect(page.alertIcons().plain).toBeUndefined()
        })

        it('should lay out a confirm dialog as a content dialog', async () => {
            const page = render()
            page.show('windows')
            expect(await page.confirmButtons({ confirmText: 'Publish' })).toEqual(expect.objectContaining({
                order: ['Publish', 'Cancel'],
                layout: 'layout-fill',
                cancelOutline: true,
                focused: 'Publish'
            }))
            expect(TestBed.inject(NbPlatformLookService).dialogDefaults()).toEqual({ closeOnBackdropClick: false, anchored: true })
        })

        it('should draw a destructive confirmation in the accent, with the focus on Cancel', async () => {
            const page = render()
            page.show('windows')
            expect(await page.confirmButtons({ destructive: true })).toEqual(expect.objectContaining({
                order: ['Delete', 'Cancel'],
                focused: 'Cancel',
                statuses: ['status-primary', 'status-basic']
            }))
        })

        it('should order three responses as a content dialog: primary, secondary, close', async () => {
            const page = render()
            page.show('windows')
            expect(await page.askButtons()).toEqual(expect.objectContaining({ order: ['Save', "Don't save", 'Cancel'], focused: 'Save' }))
        })

        it('should show a confirmation by its button as a Flyout, its Cancel out of sight but there', async () => {
            const page = render()
            page.show('windows')
            overlayContainer.className = 'nb-theme-windows'
            const anchor = document.createElement('button')
            anchor.style.cssText = 'position: fixed; top: 60px; left: 200px; width: 80px; height: 32px;'
            document.body.appendChild(anchor)
            void TestBed.inject(NbDialogService).confirm({ title: 'Empty the cart?', confirmText: 'Empty cart' }, { anchor })
            TestBed.tick()
            await new Promise((resolve) => setTimeout(resolve, 50))
            TestBed.tick()
            document.getAnimations().forEach((animation) => animation.finish())

            const container = overlayContainer.querySelector('nb-dialog-container')
            const cancel = [...overlayContainer.querySelectorAll('button')].find((button) => button.textContent?.trim() === 'Cancel')
            assert(container && cancel, 'no anchored confirmation')
            expect(container.classList).toContain('anchored')
            cancel.blur()
            expect(cancel.getBoundingClientRect().width).toBeLessThanOrEqual(1)
            expect(getComputedStyle(cancel).clipPath).toBe('inset(50%)')
            // No arrow, as a Flyout has none.
            expect(getComputedStyle(container, '::before').borderBottomWidth).toBe('0px')
            // Laid out as a TeachingTip, not a ContentDialog: 320px wide, 16px inside, the title in Body Strong, and
            // the button with no band of its own.
            const card = container.querySelector('nb-confirm-dialog > nb-card')
            const title = card?.querySelector('nb-card-header')
            const footer = card?.querySelector('nb-card-footer')
            assert(card && title && footer, 'no anchored confirmation\'s card')
            const titleStyle = getComputedStyle(title)
            const footerStyle = getComputedStyle(footer)
            expect(card.getBoundingClientRect().width).toBe(320)
            expect([titleStyle.paddingTop, titleStyle.paddingInlineStart, titleStyle.fontSize, titleStyle.fontWeight])
                .toEqual(['16px', '16px', '14px', '600'])
            expect([footerStyle.paddingTop, footerStyle.paddingBottom, footerStyle.borderTopWidth, footerStyle.backgroundColor])
                .toEqual(['12px', '16px', '0px', 'rgba(0, 0, 0, 0)'])
            anchor.remove()
        })

        it('should show toasts at the bottom end with InfoBar\'s icons and a close button', () => {
            const page = render()
            const toastr = TestBed.inject(NbToastrService)
            page.show('windows-dark')
            toastr.show('Saved')
            toastr.show('Synced', 'Done', { status: 'success' })
            expect(shown.map(({ config }) => [config.position, config.duration, config.closeButton, config.icon])).toEqual([
                ['bottom-end', 5000, true, ''],
                ['bottom-end', 5000, true, { icon: 'checkmark-circle-2', pack: 'essentials', iconStyle: 'filled' }]
            ])
        })

        it('should add its InfoBar icons to the essentials pack, so they show whatever the default pack is', () => {
            render()
            const libraries = TestBed.inject(NbIconLibraries)
            // Lyra's own, which the test's default pack hasn't got.
            for (const icon of ['alert-circle', 'close-circle']) {
                expect(libraries.getSvgIcon(icon, 'essentials'), icon).toBeDefined()
                expect(libraries.getSvgIcon(icon), icon).toBeUndefined()
            }
        })
    })

    it('should name a Fluent UI icon for every role, in the pack given', () => {
        const icons = nbWindowsFluentIcons()
        expect(Object.keys(icons).sort()).toEqual(Object.keys(NB_LOOK_ICON_FALLBACKS).sort())
        expect(icons.delete).toEqual({ icon: 'delete_20_regular', pack: 'fluent' })
        expect(nbWindowsFluentIcons('fui').back).toEqual({ icon: 'arrow_left_20_regular', pack: 'fui' })
    })

    it('should name a Fluent UI icon in the other style, for its pack\'s styledName', () => {
        expect(nbFluentStyledName('home_20_regular', 'filled')).toBe('home_20_filled')
        expect(nbFluentStyledName('home_20_filled', 'filled')).toBe('home_20_filled')
        expect(nbFluentStyledName('home_20_filled', 'outline')).toBe('home_20_regular')
        expect(nbFluentStyledName('home_20_regular', 'outline')).toBe('home_20_regular')
    })
})

describe('the Windows look\'s toasts', () => {
    // A toast as the toastr shows it in the Windows theme, on the body as an app's theme is.
    async function show(title: string, status: 'basic' | 'success', actions = new Array<{ text: string }>()) {
        document.body.classList.add('nb-theme-windows')
        const fixture = TestBed.configureTestingModule({
            providers: [provideNbTheme({ name: 'windows' }), provideNbToastr(), provideNbPlatformLooks(nbWindowsLook)]
        }).createComponent(ToastHostComponent)
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('toast-icons', {})
        libraries.setDefaultPack('toast-icons')
        libraries.registerSvgIcons('essentials', {
            'checkmark-circle-2': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" class="filled"/></svg>',
            'checkmark-circle-2-outline': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" class="outline"/></svg>'
        })
        fixture.detectChanges()
        fixture.componentInstance.toastr.show('Website refresh was moved to the archive.', title, { duration: 0, status, actions })
        fixture.detectChanges()
        await expect.poll(() => document.querySelector(`nb-toast.status-${status}`)).toBeTruthy()
        const toast = [...document.querySelectorAll(`nb-toast.status-${status}`)].at(-1) as HTMLElement
        const part = (selector: string) => toast.querySelector(selector) as HTMLElement
        return { toast, box: (selector: string) => part(selector).getBoundingClientRect(), part }
    }

    beforeEach(async () => {
        await browser.viewport(1280, 800)
    })

    afterEach(() => {
        TestBed.resetTestingModule()
        document.body.classList.remove('nb-theme-windows')
    })

    it('should lay a toast out as an app notification: the title over the message, actions sharing a row under them', async () => {
        const { toast, box, part } = await show('Archived', 'basic', [{ text: 'Undo' }, { text: 'Open' }])
        expect(toast.getBoundingClientRect().width).toBe(364)
        expect(box('.message').top).toBeGreaterThanOrEqual(box('.title').bottom - 0.5)
        expect(box('.actions').top).toBeGreaterThan(box('.message').bottom)
        const [undo, open] = [...part('.actions').querySelectorAll('button')].map((button) => button.getBoundingClientRect())
        expect([undo.width, undo.height]).toEqual([open.width, 32])
        expect(box('.actions').width - undo.width - open.width).toBe(8)
    })

    it('should show a status as an InfoBar\'s 16px filled icon on the title\'s line, on the same surface', async () => {
        const { toast, box, part } = await show('Saved', 'success')
        // Filled, though the look draws its other icons outlined.
        expect(part('.icon-container circle').getAttribute('class')).toBe('filled')
        expect([box('.icon-container').width, box('.icon-container').height]).toEqual([16, 16])
        expect(box('.icon-container').top).toBeLessThan(box('.title').bottom)
        expect(box('.title').left - box('.icon-container').right).toBe(12)
        expect(getComputedStyle(toast).backgroundColor).toBe(colorOf(getComputedStyle(toast).getPropertyValue('--toastr-basic-background-color')))
    })
})
