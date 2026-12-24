import { Component, Service, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import {
    NbAlertComponent,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbOverlayContainerAdapter,
    NbConfirmDialogOptions,
    NbThemeService,
    NbToast,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    provideNbDialog,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'
import { nbKdeLook } from '@liquid-js/lyr-native/kde'
import { NbLookIconDirective, NbPlatformLookService, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

// The KDE themes are in kde.spec.scss; the look applies under them.
@Component({
    template: `
    <nb-alert status="warning">Usernames are lower case.</nb-alert>
    <nb-alert status="basic" class="plain">Drafts are kept for 30 days.</nb-alert>
    <nb-icon nbLookIcon="more" class="more" />
    <nb-icon nbLookIcon="delete" class="delete" />
    <nb-icon nbLookIcon="back" class="back" />
  `,
    styleUrl: './kde.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbAlertComponent, NbIconComponent, NbLookIconDirective]
})
class KdeHostComponent {}

@Service({ autoProvided: false })
class ViewportRulerMockAdapter extends NbViewportRulerAdapter {
    override getViewportSize(): Readonly<{ width: number, height: number }> {
        return { width: 1600, height: 900 }
    }
    override getViewportScrollPosition(): { left: number, top: number } {
        return { left: 0, top: 0 }
    }
}

describe('nbKdeLook', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render() {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [KdeHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                provideNbPlatformLooks(nbKdeLook),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                }
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'arrow-back-outline': '<svg><path d="back"/></svg>',
            'more-horizontal-outline': '<svg><path d="more-horizontal"/></svg>',
            'more-vertical-outline': '<svg><path d="more-vertical"/></svg>',
            'trash-2-outline': '<svg><path d="trash"/></svg>'
        })
        libraries.setDefaultPack('test')
        // The message icons come from the essentials pack, not the default one, which hasn't got them.
        libraries.registerSvgIcons('essentials', {
            'alert-triangle-outline': '<svg><path d="warning"/></svg>',
            'checkmark-outline': '<svg><path d="check"/></svg>',
            'close-outline': '<svg><path d="cross"/></svg>',
            'trash-2-outline': '<svg><path d="bin"/></svg>'
        })
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(KdeHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const show = (name: string) => {
            TestBed.inject(NbThemeService).changeTheme(name)
            fixture.detectChanges()
        }
        const icon = (name: string) => {
            const element = host.querySelector(`nb-icon.${name}`)
            assert(element, `no ${name} icon`)
            return { path: element.querySelector('path')?.getAttribute('d'), danger: element.classList.contains('status-danger') }
        }
        const alertOutlined = () => host.querySelector('nb-alert')?.classList.contains('appearance-outline')
        const alertIcons = () => [...host.querySelectorAll('nb-alert')].map((alert) => alert.querySelector('.icon path')?.getAttribute('d'))
        const read = async () => {
            TestBed.tick()
            await Promise.resolve()
            // Themed as `nb-layout` themes the body.
            overlayContainer.className = `nb-theme-${TestBed.inject(NbThemeService).currentTheme}`
            const footer = [...overlayContainer.querySelectorAll('nb-dialog-container nb-card-footer')].at(-1)
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            const text = (button?: Element) => button?.textContent?.trim()
            return {
                order: buttons.map((button) => text(button)),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                focused: text(buttons.find((button) => button.hasAttribute('cdkFocusInitial'))),
                statuses: buttons.map((button) => [...button.classList].find((name) => name.startsWith('status-'))),
                // The default button's fill, and what the theme's filled primary is, Breeze's default button.
                defaultFill: buttons.filter((button) => button.classList.contains('response-default'))
                    .map((button) => getComputedStyle(button).getPropertyValue('--button-filled-basic-background-color').trim()),
                primaryFill: footer && getComputedStyle(footer).getPropertyValue('--button-filled-primary-background-color').trim(),
                // Each button's icon, by its path, `!` marking a red one.
                icons: buttons.map((button) => {
                    const buttonIcon = button.querySelector('nb-icon')
                    return buttonIcon && `${buttonIcon.querySelector('path')?.getAttribute('d')}${buttonIcon.classList.contains('status-danger') ? '!' : ''}`
                })
            }
        }
        const confirm = async (options: Partial<NbConfirmDialogOptions> = { destructive: true }) => {
            void TestBed.inject(NbDialogService).confirm({ title: 'Delete the project?', confirmText: 'Delete', ...options })
            return read()
        }
        const ask = async () => {
            void TestBed.inject(NbDialogService).ask({
                title: 'Save the changes?',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm' },
                    { value: 'discard', text: 'Discard', role: 'destructive' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            return read()
        }
        return { show, icon, alertOutlined, alertIcons, confirm, ask }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should apply under the KDE themes, light and dark', () => {
        const page = render()
        const looks = TestBed.inject(NbPlatformLookService)
        page.show('kde')
        expect(looks.look()).toBe(nbKdeLook)
        page.show('kde-brand-dark')
        expect(looks.look()).toBe(nbKdeLook)
        page.show('default')
        expect(looks.look()).toBeUndefined()
    })

    it('should outline alerts, as Kirigami\'s inline messages, only under its themes', () => {
        const page = render()
        expect(page.alertOutlined()).toBe(false)
        page.show('kde')
        expect(page.alertOutlined()).toBe(true)
    })

    it('should give an alert its message type\'s icon, as Kirigami\'s inline messages, and a plain one none', () => {
        const page = render()
        expect(page.alertIcons()).toEqual([undefined, undefined])
        page.show('kde')
        expect(page.alertIcons()).toEqual(['warning', undefined])
    })

    it('should give its roles Breeze\'s icons: the vertical more, a red bin', () => {
        const page = render()
        page.show('kde')
        expect(page.icon('more')).toEqual({ path: 'more-vertical', danger: false })
        expect(page.icon('delete')).toEqual({ path: 'trash', danger: true })
        // A role it leaves to Lyra.
        expect(page.icon('back').path).toBe('back')
        page.show('default')
        expect(page.icon('more').path).toBe('more-horizontal')
    })

    it('should ask with the confirming button first and the focus on Cancel when it\'s dangerous, tinted as the default', async () => {
        const page = render()
        page.show('kde')
        const dangerous = await page.confirm()
        // Not red: Breeze marks a destructive action by its icon, and KMessageBox's Dangerous only moves the default.
        expect(dangerous).toEqual(expect.objectContaining({
            order: ['Delete', 'Cancel'],
            layout: 'layout-end',
            focused: 'Cancel',
            statuses: ['status-basic', 'status-basic']
        }))
        expect(dangerous.primaryFill).toMatch(/\S/)
        expect(dangerous.defaultFill).toEqual([dangerous.primaryFill])
        page.show('default')
        expect((await page.confirm()).order).toEqual(['Cancel', 'Delete'])
    })

    it('should focus and tint the confirming button when it isn\'t dangerous', async () => {
        const page = render()
        page.show('kde')
        const publish = await page.confirm({ confirmText: 'Publish' })
        expect(publish).toEqual(expect.objectContaining({ focused: 'Publish', statuses: ['status-basic', 'status-basic'] }))
        expect(publish.defaultFill).toEqual([publish.primaryFill])
    })

    it('should order three responses as KDE does: the action, the other, then Cancel', async () => {
        const page = render()
        page.show('kde')
        expect(await page.ask()).toEqual(expect.objectContaining({
            order: ['Save', 'Discard', 'Cancel'],
            focused: 'Save',
            statuses: ['status-basic', 'status-basic', 'status-basic']
        }))
    })

    it('should give the dialog buttons KDE\'s standard buttons\' icons: a check, a red bin, a cross', async () => {
        const page = render()
        page.show('kde')
        expect((await page.confirm()).icons).toEqual(['bin!', 'cross'])
        expect((await page.confirm({ confirmText: 'Publish' })).icons).toEqual(['check', 'cross'])
        expect((await page.ask()).icons).toEqual(['check', 'bin!', 'cross'])
        // The app's own icon wins; '' leaves a button without one.
        expect((await page.confirm({ confirmText: 'Save', confirmIcon: { icon: 'more-vertical-outline', pack: 'test' }, cancelIcon: '' })).icons)
            .toEqual(['more-vertical', null])
        // Only the KDE look sets them.
        page.show('default')
        expect((await page.confirm()).icons).toEqual([null, null])
    })

    it('should show a dialog with an anchor in the middle all the same', () => {
        render()
        TestBed.inject(NbThemeService).changeTheme('kde')
        expect(TestBed.inject(NbPlatformLookService).dialogDefaults()).toEqual({ anchored: false })
    })

    it('should show toasts as passive notifications, centred at the bottom, four at most, for 7 seconds, without a close button, plain ones without an icon', () => {
        const page = render()
        const toastr = TestBed.inject(NbToastrService)
        page.show('kde')
        toastr.show('A link was copied.', 'Link copied')
        toastr.show('Could not save.', 'Error', { status: 'danger' })
        expect(
            shown.map(({ config }) => [config.position, config.limit, config.duration, !!config.closeButton, config.destroyByClick, config.icon])
        ).toEqual([
            ['bottom-center', 4, 7000, false, true, ''],
            ['bottom-center', 4, 7000, false, true, { icon: 'alert-circle-outline', pack: 'essentials' }]
        ])
    })

    it('should add its message icons to the essentials pack, so they show whatever the default pack is', () => {
        render()
        const libraries = TestBed.inject(NbIconLibraries)
        for (const icon of ['checkmark-circle-2-outline', 'info-outline', 'alert-circle-outline']) {
            expect(libraries.getSvgIcon(icon, 'essentials'), icon).toBeDefined()
            expect(libraries.getSvgIcon(icon), icon).toBeUndefined()
        }
    })
})
