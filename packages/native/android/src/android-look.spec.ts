import { Component, Service, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import {
    NbButtonComponent,
    NbConfirmDialogOptions,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbInputDirective,
    NbOverlayContainerAdapter,
    NbSelectComponent,
    NbThemeService,
    NbToast,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    provideNbDialog,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'
import { nbAndroidLook, nbAndroidMaterialSymbols } from '@liquid-js/lyr-native/android'
import { NB_LOOK_ICON_FALLBACKS, NbLookIconDirective, NbLookIconRole, NbPlatformLookService, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

@Component({
    template: `
    <button nbButton #button>Save</button>
    <input nbInput #input />
    <nb-select #select />
    <nb-icon nbLookIcon="more" class="more" />
  `,
    styleUrl: './android-look.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbIconComponent, NbInputDirective, NbLookIconDirective, NbSelectComponent]
})
class AndroidLookHostComponent {
    readonly button = viewChild.required('button', { read: NbButtonComponent })
    readonly input = viewChild.required('input', { read: NbInputDirective })
    readonly select = viewChild.required('select', { read: NbSelectComponent })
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

describe('nbAndroidLook', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render() {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [AndroidLookHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                provideNbPlatformLooks(nbAndroidLook),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                }
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'more-horizontal-outline': '<svg><path d="lyra-more"/></svg>',
            'more-vertical-outline': '<svg><path d="android-more"/></svg>'
        })
        libraries.setDefaultPack('test')
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(AndroidLookHostComponent)
        fixture.detectChanges()
        const theme = TestBed.inject(NbThemeService)
        const show = (name: string) => {
            theme.changeTheme(name)
            fixture.detectChanges()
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
        const read = async () => {
            TestBed.tick()
            await Promise.resolve()
            const container = [...overlayContainer.querySelectorAll('nb-dialog-container')].at(-1)
            const footer = container?.querySelector('nb-card-footer')
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            const appearance = (text: string) =>
                [...(buttons.find((button) => button.textContent?.trim() === text)?.classList ?? [])].find((name) => name.startsWith('appearance-'))
            return {
                order: buttons.map((button) => button.textContent?.trim()),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                confirm: appearance('Delete'),
                cancel: appearance('Cancel'),
                sheet: container?.classList.contains('sheet'),
                focused: buttons.find((button) => button.hasAttribute('cdkFocusInitial'))?.textContent?.trim(),
                statuses: buttons.map((button) => [...button.classList].find((name) => name.startsWith('status-')))
            }
        }
        const icon = () => {
            const element = (fixture.nativeElement as HTMLElement).querySelector('nb-icon.more')
            assert(element, 'no more icon')
            return element.querySelector('path')?.getAttribute('d')
        }
        return { fixture, show, confirm, ask, icon, host: fixture.componentInstance }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should give the components Android\'s shapes and sizes under an Android theme', () => {
        const page = render()
        expect(page.host.button().properties()).toEqual(expect.objectContaining({ shape: 'rectangle' }))
        page.show('android')
        expect(TestBed.inject(NbPlatformLookService).lookName()).toBe('android')
        expect(page.host.button().properties()).toEqual(expect.objectContaining({ shape: 'round', size: 'medium' }))
        expect(page.host.input().fieldSize()).toBe('large')
        expect([page.host.select().size(), page.host.select().appearance()]).toEqual(['large', 'outline'])
    })

    it('should draw the vertical more icon', () => {
        const page = render()
        expect(page.icon()).toBe('lyra-more')
        page.show('android')
        expect(page.icon()).toBe('android-more')
    })

    it('should ask as Material\'s alert, its text buttons at the end and Cancel first', async () => {
        const page = render()
        page.show('android')
        expect(await page.confirm()).toEqual({
            order: ['Cancel', 'Delete'],
            layout: 'layout-end',
            confirm: 'appearance-ghost',
            cancel: 'appearance-ghost',
            sheet: false,
            focused: 'Cancel',
            // Material has no colour of its own for a destructive action.
            statuses: ['status-primary', 'status-primary']
        })
        expect((await page.confirm({ confirmText: 'Publish' })).focused).toBe('Publish')
        expect(TestBed.inject(NbPlatformLookService).dialogDefaults()).toEqual({ anchored: false })
    })

    it('should order three responses as Material does: Cancel first in a row, on a phone too', async () => {
        const page = render()
        page.show('android')
        expect((await page.ask()).order).toEqual(['Cancel', 'Discard', 'Save'])
        TestBed.inject(NbThemeService).changeWindowWidth(412)
        page.fixture.detectChanges()
        expect((await page.ask()).order).toEqual(['Cancel', 'Discard', 'Save'])
    })

    it('should ask in Material\'s basic dialog on a phone, where other dialogs are sheets', async () => {
        const page = render()
        page.show('android')
        TestBed.inject(NbThemeService).changeWindowWidth(412)
        page.fixture.detectChanges()
        expect(await page.confirm()).toEqual(expect.objectContaining({
            order: ['Cancel', 'Delete'],
            layout: 'layout-end',
            confirm: 'appearance-ghost',
            cancel: 'appearance-ghost',
            sheet: false
        }))
        expect(TestBed.inject(NbPlatformLookService).dialogDefaults()).toEqual(expect.objectContaining({ sheet: true }))
    })

    it('should show toasts as snackbars without an icon, centred at the bottom on a desktop and a phone', () => {
        const page = render()
        page.show('android')
        TestBed.inject(NbToastrService).show('Link copied')
        TestBed.inject(NbThemeService).changeWindowWidth(412)
        page.fixture.detectChanges()
        TestBed.inject(NbToastrService).show('Link copied')
        expect(shown.map(({ config }) => [config.position, config.duration, config.icon])).toEqual([
            ['bottom-center', 4000, ''],
            ['bottom-center', 4000, '']
        ])
    })
})

describe('nbAndroidMaterialSymbols', () => {
    it('should name a Material Symbol in the pack for every role', () => {
        const icons = nbAndroidMaterialSymbols('symbols')
        expect(Object.keys(icons).sort()).toEqual(Object.keys(NB_LOOK_ICON_FALLBACKS).sort())
        expect(icons.back).toEqual({ icon: 'arrow_back', pack: 'symbols' })
        expect(icons.more).toEqual({ icon: 'more_vert', pack: 'symbols' })
        expect(Object.values(icons).every((icon) => icon.pack === 'symbols')).toBe(true)
        const role: NbLookIconRole = 'sort'
        expect(nbAndroidMaterialSymbols()[role]).toEqual({ icon: 'sort', pack: 'material-symbols' })
    })
})
