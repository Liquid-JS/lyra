import { Component, Service, Signal, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import {
    NbButtonComponent,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbMenuConfig,
    NbOverlayContainerAdapter,
    NbThemeService,
    NbToast,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    injectNbMenuConfig,
    provideNbComponentDefaults,
    provideNbConfirmDialog,
    provideNbDialog,
    provideNbMenu,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'
import { nbAndroidLook } from '@liquid-js/lyr-native/android'
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome'
import { nbIosLook } from '@liquid-js/lyr-native/ios'
import { nbKdeLook } from '@liquid-js/lyr-native/kde'
import { nbMacosLook } from '@liquid-js/lyr-native/macos'
import { nbWindowsLook } from '@liquid-js/lyr-native/windows'
import { NbLookIconDirective, NbPlatformLook, NbPlatformLookService, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

// Two looks with what the theme can't say; their themes, `ios` and `android`, are in looks.spec.scss.
const ios: NbPlatformLook = {
    ...nbIosLook,
    defaults: { shape: 'round', button: { appearance: 'ghost' } },
    confirm: { buttonOrder: 'confirm-first', buttonLayout: 'stack' },
    dialog: {},
    toastr: { position: 'top-start', duration: 4000 },
    icons: { back: 'ios-back', more: { icon: 'ios-more', status: 'primary' } },
    phone: { dialog: { sheet: true }, defaults: { button: { size: 'large' } } }
}
const android: NbPlatformLook = {
    ...nbAndroidLook,
    defaults: { shape: 'semi-round', button: { appearance: 'filled' } },
    confirm: { buttonOrder: 'cancel-first', cancelAppearance: 'ghost' },
    toastr: {},
    icons: { back: 'android-back' }
}

@Component({
    template: `
    <div class="look-host">
      <button nbButton #button>Save</button>
      <nb-icon nbLookIcon="back" class="back" />
      <nb-icon nbLookIcon="more" class="more" />
      <nb-icon nbLookIcon="back" icon="own-icon" class="own" />
    </div>
  `,
    styleUrl: './platform-looks.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbIconComponent, NbLookIconDirective]
})
class LookHostComponent {
    readonly button = viewChild.required('button', { read: NbButtonComponent })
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

describe('provideNbPlatformLooks', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render(providers: unknown[] = []) {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [LookHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                },
                ...(providers as [])
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'arrow-back-outline': '<svg><path d="lyra-back"/></svg>',
            'more-horizontal-outline': '<svg><path d="lyra-more"/></svg>',
            'ios-back': '<svg><path d="ios-back"/></svg>',
            'ios-more': '<svg><path d="ios-more"/></svg>',
            'android-back': '<svg><path d="android-back"/></svg>',
            'own-icon': '<svg><path d="own"/></svg>'
        })
        libraries.setDefaultPack('test')
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(LookHostComponent)
        fixture.detectChanges()
        const theme = TestBed.inject(NbThemeService)
        const host = fixture.nativeElement as HTMLElement
        const icon = (name: string) => {
            const element = host.querySelector(`nb-icon.${name}`)
            assert(element, `no ${name} icon`)
            return { path: element.querySelector('path')?.getAttribute('d'), classes: [...element.classList] }
        }
        const show = (name: string) => {
            theme.changeTheme(name)
            fixture.detectChanges()
        }
        const confirmButtons = async () => {
            void TestBed.inject(NbDialogService).confirm({ title: 'Delete the project?', confirmText: 'Delete' })
            TestBed.tick()
            await Promise.resolve()
            // The dialog opened last.
            const footer = [...overlayContainer.querySelectorAll('nb-dialog-container nb-card-footer')].at(-1)
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            return {
                order: buttons.map((button) => button.textContent?.trim()),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                cancelGhost: buttons.find((button) => button.textContent?.trim() === 'Cancel')?.classList.contains('appearance-ghost')
            }
        }
        return { fixture, show, icon, confirmButtons, button: () => fixture.componentInstance.button().properties() }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should tell the look of the theme shown, from its look variable', () => {
        const page = render([provideNbPlatformLooks(ios, android)])
        const looks = TestBed.inject(NbPlatformLookService)
        expect(looks.look()).toBeUndefined()
        page.show('ios')
        expect(looks.lookName()).toBe('ios')
        expect(looks.look()).toBe(ios)
        page.show('ios-dark')
        expect(looks.look()).toBe(ios)
        page.show('android')
        expect(looks.look()).toBe(android)
    })

    it('should switch the defaults a button gets, and the icons, as the theme switches looks', () => {
        const page = render([provideNbPlatformLooks(ios, android)])
        page.show('ios')
        expect(page.button()).toEqual(expect.objectContaining({ shape: 'round', appearance: 'ghost' }))
        expect(page.icon('back').path).toBe('ios-back')
        expect(page.icon('more')).toEqual({ path: 'ios-more', classes: expect.arrayContaining(['status-primary']) as unknown })

        page.show('android')
        expect(page.button()).toEqual(expect.objectContaining({ shape: 'semi-round', appearance: 'filled' }))
        expect(page.icon('back').path).toBe('android-back')
        // The look gives no icon for the role: Lyra's own.
        expect(page.icon('more').path).toBe('lyra-more')
        // An icon the nb-icon names itself wins.
        expect(page.icon('own').path).toBe('own')
    })

    it('should lay out a confirm dialog by the look shown when it opens', async () => {
        const page = render([provideNbPlatformLooks(ios, android)])
        page.show('ios')
        expect(await page.confirmButtons()).toEqual({ order: ['Delete', 'Cancel'], layout: 'layout-stack', cancelGhost: false })
        page.show('android')
        expect(await page.confirmButtons()).toEqual({ order: ['Cancel', 'Delete'], layout: 'layout-end', cancelGhost: true })
    })

    it('should show toasts by the look shown', () => {
        const page = render([provideNbPlatformLooks(ios, android)])
        const toastr = TestBed.inject(NbToastrService)
        page.show('ios')
        toastr.show('Saved')
        page.show('android')
        toastr.show('Saved')
        expect(shown.map(({ config }) => [config.position, config.duration])).toEqual([['top-start', 4000], ['top-end', 3000]])
    })

    it('should let the app\'s own defaults win', async () => {
        const page = render([
            provideNbPlatformLooks(ios, android),
            provideNbComponentDefaults({ button: { appearance: 'outline' } }),
            provideNbConfirmDialog({ buttonOrder: 'cancel-first' })
        ])
        page.show('ios')
        expect(page.button()).toEqual(expect.objectContaining({ shape: 'round', appearance: 'outline' }))
        expect(await page.confirmButtons()).toEqual({ order: ['Cancel', 'Delete'], layout: 'layout-stack', cancelGhost: false })
    })

    it('should change nothing with a theme that has no look', async () => {
        const page = render([provideNbPlatformLooks(ios, android)])
        page.show('ios')
        page.show('default')
        expect(TestBed.inject(NbPlatformLookService).look()).toBeUndefined()
        expect(page.button()).toEqual(expect.objectContaining({ shape: 'rectangle', appearance: 'filled', size: 'medium' }))
        expect(page.icon('back').path).toBe('lyra-back')
        expect(await page.confirmButtons()).toEqual({ order: ['Cancel', 'Delete'], layout: 'layout-end', cancelGhost: false })
    })

    it('should change nothing for a look the app didn\'t register', () => {
        const page = render([provideNbPlatformLooks(android)])
        page.show('ios')
        expect(TestBed.inject(NbPlatformLookService).look()).toBeUndefined()
        expect(page.button()).toEqual(expect.objectContaining({ shape: 'rectangle', appearance: 'filled' }))
    })

    it('should draw Lyra\'s own icons without provideNbPlatformLooks', () => {
        const page = render()
        page.show('ios')
        expect(page.icon('back').path).toBe('lyra-back')
    })

    it('should apply the look\'s phone defaults on a phone', () => {
        const page = render([provideNbPlatformLooks(ios, android)])
        const looks = TestBed.inject(NbPlatformLookService)
        page.show('ios')
        expect(page.button().size).toBe('medium')
        expect(looks.dialogDefaults()).toEqual({})

        TestBed.inject(NbThemeService).changeWindowWidth(402)
        page.fixture.detectChanges()
        expect(looks.phone()).toBe(true)
        expect(page.button()).toEqual(expect.objectContaining({ size: 'large', appearance: 'ghost', shape: 'round' }))
        expect(looks.dialogDefaults()).toEqual({ sheet: true })
    })

    it('should give context menus the look\'s submenus, on a phone too, and other menus none', () => {
        const page = render([provideNbPlatformLooks(ios, { ...android, contextMenu: undefined, phone: { contextMenu: { submenus: 'drill' } } })])
        const looks = TestBed.inject(NbPlatformLookService)
        const menus: Signal<NbMenuConfig> = TestBed.runInInjectionContext(() => injectNbMenuConfig())
        page.show('ios')
        expect(looks.menuDefaults()).toEqual(expect.objectContaining({ contextMenu: { submenus: 'stack' } }))
        expect(menus().submenus).toBeUndefined()
        page.show('android')
        expect(looks.menuDefaults()).toEqual(expect.objectContaining({ contextMenu: {} }))
        TestBed.inject(NbThemeService).changeWindowWidth(402)
        page.fixture.detectChanges()
        expect(looks.menuDefaults()).toEqual(expect.objectContaining({ contextMenu: { submenus: 'drill' } }))
        page.show('default')
        expect(looks.menuDefaults()).toEqual({ contextMenu: {} })
    })

    it('should give a drilled-in menu\'s row back the look\'s back icon', () => {
        const page = render([provideNbPlatformLooks(ios, { ...android, icons: {} })])
        const looks = TestBed.inject(NbPlatformLookService)
        page.show('ios')
        expect(looks.menuDefaults().backIcon).toBe('ios-back')
        page.show('android')
        expect(looks.menuDefaults().backIcon).toBeUndefined()
    })

    it('should give alerts\' and toasts\' close buttons the look\'s close icon, under one the look\'s defaults set', () => {
        const page = render([provideNbPlatformLooks({ ...ios, icons: { close: 'ios-close' } }, { ...android, icons: { close: 'android-close' }, defaults: { closeIcon: 'own-close' } })])
        const looks = TestBed.inject(NbPlatformLookService)
        page.show('ios')
        expect(looks.componentDefaults().closeIcon).toBe('ios-close')
        page.show('android')
        expect(looks.componentDefaults().closeIcon).toBe('own-close')
        page.show('default')
        expect(looks.componentDefaults().closeIcon).toBeUndefined()
    })

    it('should let the app\'s provideNbMenu win over the look\'s submenus', () => {
        const page = render([provideNbPlatformLooks(ios, android), provideNbMenu({ submenus: 'inline' })])
        const menus = TestBed.runInInjectionContext(() => injectNbMenuConfig())
        page.show('ios')
        expect(menus().submenus).toBe('inline')
    })
})

describe('the looks\' submenus', () => {
    it('should stack context menus\' on iOS, cascade them on Android, drill in on GNOME, and on a phone elsewhere', () => {
        const submenus = (look: NbPlatformLook) => [
            look.contextMenu?.submenus ?? 'inline',
            look.phone?.contextMenu?.submenus ?? look.contextMenu?.submenus ?? 'inline'
        ]
        expect([nbGnomeLook, nbAndroidLook, nbIosLook, nbMacosLook, nbWindowsLook, nbKdeLook].map(submenus)).toEqual([
            ['drill', 'drill'],
            ['flyout', 'drill'],
            ['stack', 'stack'],
            ['inline', 'drill'],
            ['inline', 'drill'],
            ['inline', 'drill']
        ])
    })
})

describe('the looks\' selected icons', () => {
    it('should be filled on Android, iOS and Windows, as their navigation draws the selected item', () => {
        const looks = [nbGnomeLook, nbAndroidLook, nbIosLook, nbMacosLook, nbWindowsLook, nbKdeLook]
        expect(looks.map((look) => [look.name, look.defaults?.selectedIconStyle])).toEqual([
            ['gnome', undefined],
            ['android', 'filled'],
            ['ios', 'filled'],
            ['macos', undefined],
            ['windows', 'filled'],
            ['kde', undefined]
        ])
    })
})
