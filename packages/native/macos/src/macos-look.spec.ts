import { Component, Service, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import {
    NbConfirmDialogOptions,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbOptionComponent,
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
import { nbMacosLook } from '@liquid-js/lyr-native/macos'
import { NbLookIconDirective, NbPlatformLookService, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

// The macOS themes, from macos.spec.scss, with the look's defaults on a select, an icon, a confirm dialog and a toast.
@Component({
    template: `
    <nb-select #select aria-label="Owner"><nb-option value="emma">Emma Wilson</nb-option></nb-select>
    <nb-icon nbLookIcon="back" class="back" />
    <nb-icon nbLookIcon="more" class="more" />
  `,
    styleUrl: './macos.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSelectComponent, NbOptionComponent, NbIconComponent, NbLookIconDirective]
})
class MacosLookHostComponent {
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

describe('nbMacosLook', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render() {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [MacosLookHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                provideNbPlatformLooks(nbMacosLook),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                }
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'arrow-back-outline': '<svg><path d="lyra-back"/></svg>',
            'chevron-left-outline': '<svg><path d="chevron-left"/></svg>',
            'more-horizontal-outline': '<svg><path d="lyra-more"/></svg>'
        })
        libraries.setDefaultPack('test')
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(MacosLookHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const show = (name: string) => {
            TestBed.inject(NbThemeService).changeTheme(name)
            fixture.detectChanges()
        }
        const icon = (name: string) => {
            const element = host.querySelector(`nb-icon.${name}`)
            assert(element, `no ${name} icon`)
            return element.querySelector('path')?.getAttribute('d')
        }
        const read = async () => {
            TestBed.tick()
            await Promise.resolve()
            // Themed as `nb-layout` themes the body.
            overlayContainer.className = `nb-theme-${TestBed.inject(NbThemeService).currentTheme}`
            // The dialog opened last.
            const footer = [...overlayContainer.querySelectorAll('nb-dialog-container nb-card-footer')].at(-1)
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            const text = (button?: Element) => button?.textContent?.trim()
            return {
                order: buttons.map((button) => text(button)),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                filled: buttons.map((button) => button.classList.contains('appearance-filled')),
                focused: text(buttons.find((button) => button.hasAttribute('cdkFocusInitial'))),
                statuses: buttons.map((button) => [...button.classList].find((name) => name.startsWith('status-'))),
                // The buttons in the accent: the theme's filled primary over their basic fill.
                accent: buttons.filter((button) => {
                    const style = getComputedStyle(button)
                    const fill = style.getPropertyValue('--button-filled-basic-background-color').trim()
                    return !!fill && fill === style.getPropertyValue('--button-filled-primary-background-color').trim()
                }).map((button) => text(button))
            }
        }
        const confirmButtons = async (options: Partial<NbConfirmDialogOptions> = { destructive: true }) => {
            void TestBed.inject(NbDialogService).confirm({ title: 'Delete "Website refresh"?', confirmText: 'Delete', ...options })
            return read()
        }
        const askButtons = async () => {
            void TestBed.inject(NbDialogService).ask({
                title: 'Save the changes?',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm' },
                    { value: 'discard', text: "Don't Save", role: 'destructive' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            return read()
        }
        return { fixture, show, icon, confirmButtons, askButtons, select: () => fixture.componentInstance.select() }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should be the look of the macOS themes, light and dark', () => {
        const page = render()
        const looks = TestBed.inject(NbPlatformLookService)
        for (const name of ['macos', 'macos-dark', 'macos-plain', 'macos-surfaces']) {
            page.show(name)
            expect(looks.look()).toBe(nbMacosLook)
        }
        page.show('default')
        expect(looks.look()).toBeUndefined()
    })

    it('should make selects pop-up buttons and give its icons by role', () => {
        const page = render()
        page.show('macos')
        expect(page.select().appearance()).toBe('filled')
        expect(page.icon('back')).toBe('chevron-left')
        // A role the look leaves out: Lyra's own icon.
        expect(page.icon('more')).toBe('lyra-more')

        page.show('default')
        expect(page.select().appearance()).toBe('outline')
        expect(page.icon('back')).toBe('lyra-back')
    })

    it('should make the confirm dialog an alert, Cancel leading as the default in the accent, Delete in red', async () => {
        const page = render()
        page.show('macos')
        expect(await page.confirmButtons()).toEqual({
            order: ['Cancel', 'Delete'],
            layout: 'layout-fill',
            filled: [true, true],
            focused: 'Cancel',
            statuses: ['status-basic', 'status-danger'],
            accent: ['Cancel']
        })
    })

    it('should make the action the default, in the accent, when it isn\'t destructive', async () => {
        const page = render()
        page.show('macos')
        expect(await page.confirmButtons({ confirmText: 'Publish' })).toEqual(expect.objectContaining({
            order: ['Cancel', 'Publish'],
            focused: 'Publish',
            accent: ['Publish']
        }))
    })

    it('should stack three responses as an alert: the default on top, Cancel at the bottom', async () => {
        const page = render()
        page.show('macos')
        expect(await page.askButtons()).toEqual(expect.objectContaining({
            order: ['Save', "Don't Save", 'Cancel'],
            layout: 'layout-stack',
            focused: 'Save',
            statuses: ['status-basic', 'status-danger', 'status-basic'],
            accent: ['Save']
        }))
    })

    it('should show dialogs under the toolbar and toasts at the top end', () => {
        const page = render()
        page.show('macos-dark')
        expect(TestBed.inject(NbPlatformLookService).dialogDefaults()).toEqual({
            position: 'top',
            positionOffset: '3.75rem',
            closeOnBackdropClick: false,
            anchored: false
        })
        TestBed.inject(NbToastrService).show('A link to Website refresh was copied.', 'Link copied')
        expect(shown.map(({ config }) => [config.position, config.duration])).toEqual([['top-end', 5000]])
    })
})
