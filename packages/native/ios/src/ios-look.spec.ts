import { Component, Service, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import {
    NbButtonComponent,
    NbConfirmDialogOptions,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbOverlayContainerAdapter,
    NbSelectComponent,
    NbThemeService,
    NbToast,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    provideNbComponentDefaults,
    provideNbDialog,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'
import { nbFramework7StyledName, nbIosLook } from '@liquid-js/lyr-native/ios'
import { NbLookIconDirective, NbPlatformLookService, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

// The iOS look's defaults, under its own themes from ios.spec.scss.
@Component({
    template: `
    <button nbButton #button>Save</button>
    <nb-select #select />
    <nb-icon nbLookIcon="back" class="back" />
    <nb-icon nbLookIcon="share" class="share" />
  `,
    styleUrl: './ios.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbIconComponent, NbLookIconDirective, NbSelectComponent]
})
class IosLookHostComponent {
    readonly button = viewChild.required('button', { read: NbButtonComponent })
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

describe('nbIosLook', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render(providers: unknown[] = []) {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [IosLookHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                provideNbPlatformLooks(nbIosLook),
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
            'share-outline': '<svg><path d="lyra-share"/></svg>',
            'arrow-ios-back-outline': '<svg><path d="ios-back"/></svg>',
            'upload-outline': '<svg><path d="ios-share"/></svg>'
        })
        libraries.setDefaultPack('test')
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(IosLookHostComponent)
        fixture.detectChanges()
        const theme = TestBed.inject(NbThemeService)
        const host = fixture.nativeElement as HTMLElement
        const icon = (name: string) => {
            const element = host.querySelector(`nb-icon.${name}`)
            assert(element, `no ${name} icon`)
            return element.querySelector('path')?.getAttribute('d')
        }
        const show = (name: string, width?: number) => {
            theme.changeTheme(name)
            if (width) {
                theme.changeWindowWidth(width)
            }
            fixture.detectChanges()
        }
        const read = async () => {
            TestBed.tick()
            await Promise.resolve()
            // The dialog opened last.
            const container = [...overlayContainer.querySelectorAll('nb-dialog-container')].at(-1)
            const footer = container?.querySelector('nb-card-footer')
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            return {
                order: buttons.map((button) => button.textContent?.trim()),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                appearances: buttons.map((button) => [...button.classList].find((name) => name.startsWith('appearance-'))),
                focused: buttons.find((button) => button.hasAttribute('cdkFocusInitial'))?.textContent?.trim(),
                sheet: container?.classList.contains('sheet')
            }
        }
        const confirmButtons = async (options: Partial<NbConfirmDialogOptions> = { destructive: true }) => {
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
        return {
            show,
            icon,
            confirmButtons,
            askButtons,
            button: () => fixture.componentInstance.button().properties(),
            select: () => fixture.componentInstance.select()
        }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should apply under the iOS look\'s themes, light and dark, branded or not', () => {
        const page = render()
        const looks = TestBed.inject(NbPlatformLookService)
        for (const name of ['ios', 'ios-dark', 'ios-brand', 'ios-brand-dark']) {
            page.show(name)
            expect(looks.look()).toBe(nbIosLook)
        }
        page.show('default')
        expect(looks.look()).toBeUndefined()
    })

    it('should make controls capsules and selects filled', () => {
        const page = render()
        page.show('default')
        expect(page.button().shape).toBe('rectangle')
        page.show('ios')
        expect(page.button()).toEqual(expect.objectContaining({ shape: 'round', appearance: 'filled' }))
        expect(page.select().appearance()).toBe('filled')
        expect(page.select().shape()).toBe('round')
    })

    it('should give icons by role the iOS glyphs', () => {
        const page = render()
        page.show('ios')
        expect(page.icon('back')).toBe('ios-back')
        expect(page.icon('share')).toBe('ios-share')
        page.show('default')
        expect(page.icon('back')).toBe('lyra-back')
    })

    it('should show the confirm dialog as an alert, Cancel leading and focused, the buttons sharing the width', async () => {
        const page = render()
        page.show('ios')
        expect(await page.confirmButtons()).toEqual({
            order: ['Cancel', 'Delete'],
            layout: 'layout-fill',
            appearances: ['appearance-outline', 'appearance-filled'],
            focused: 'Cancel',
            sheet: false
        })
    })

    it('should show the confirm dialog on a phone as an action sheet, the action on top', async () => {
        const page = render()
        page.show('ios', 402)
        expect(TestBed.inject(NbPlatformLookService).dialogDefaults()).toEqual({ anchored: true, sheet: true, sheetOffset: '0.5rem' })
        expect(await page.confirmButtons()).toEqual(expect.objectContaining({ order: ['Delete', 'Cancel'], layout: 'layout-stack', sheet: true }))
    })

    it('should focus the action unless it\'s destructive', async () => {
        const page = render()
        page.show('ios')
        expect((await page.confirmButtons({ confirmText: 'Publish' })).focused).toBe('Publish')
    })

    it('should ask with three responses as iOS does: stacked, the action on top and Cancel at the bottom', async () => {
        const page = render()
        page.show('ios')
        expect(await page.askButtons()).toEqual(expect.objectContaining({
            order: ['Save', "Don't save", 'Cancel'],
            layout: 'layout-stack',
            focused: 'Save',
            sheet: false
        }))
        page.show('ios', 402)
        expect(await page.askButtons()).toEqual(expect.objectContaining({ order: ['Save', "Don't save", 'Cancel'], layout: 'layout-stack' }))
    })

    it('should show a confirmation by its anchor with an arrow, its Cancel out of sight but there', async () => {
        const page = render()
        page.show('ios')
        overlayContainer.className = 'nb-theme-ios'
        const anchor = document.createElement('button')
        anchor.style.cssText = 'box-sizing: border-box; position: fixed; top: 60px; left: 200px; width: 44px; height: 44px;'
        document.body.appendChild(anchor)
        void TestBed.inject(NbDialogService).confirm({ title: 'Delete the project?', confirmText: 'Delete', destructive: true }, { anchor })
        TestBed.tick()
        await new Promise((resolve) => setTimeout(resolve, 50))
        TestBed.tick()
        document.getAnimations().forEach((animation) => animation.finish())

        const container = overlayContainer.querySelector('nb-dialog-container')
        const cancel = [...overlayContainer.querySelectorAll('button')].find((button) => button.textContent?.trim() === 'Cancel')
        assert(container && cancel, 'no anchored confirmation')
        expect(container.classList).toContain('anchored')
        expect(container.classList).toContain('arrow-top')
        // The arrow, 12px, points at the anchor 4px above it.
        const arrow = getComputedStyle(container, '::before')
        expect(arrow.borderBottomWidth).toBe('12px')
        expect(container.getBoundingClientRect().top).toBeCloseTo(104 + 16, 0)
        // Cancel: shown while it has the keyboard's focus, as it has when the keyboard opened it; else out of sight,
        // still in the dialog for screen readers and keyboards.
        expect(document.activeElement).toBe(cancel)
        expect(cancel.matches(':focus-visible')).toBe(true)
        expect(cancel.getBoundingClientRect().width).toBeGreaterThan(1)
        cancel.blur()
        expect(cancel.getBoundingClientRect().width).toBeLessThanOrEqual(1)
        expect(getComputedStyle(cancel).clipPath).toBe('inset(50%)')
        expect(cancel.disabled).toBe(false)
        anchor.remove()
    })

    it('should show toasts at the top centre, one at a time and without an icon', () => {
        const page = render()
        page.show('ios')
        TestBed.inject(NbToastrService).show('Saved')
        expect(shown.map(({ config }) => [config.position, config.duration, config.icon, config.limit])).toEqual([['top-center', 4000, '', 1]])
    })

    it('should let the app\'s own defaults win', () => {
        const page = render([provideNbComponentDefaults({ shape: 'semi-round', select: { appearance: 'outline' } })])
        page.show('ios')
        expect(page.button().shape).toBe('semi-round')
        expect(page.select().appearance()).toBe('outline')
    })
})

describe('nbFramework7StyledName', () => {
    it('should name a Framework7 icon in the other style, for its pack\'s styledName', () => {
        expect(nbFramework7StyledName('house', 'filled')).toBe('house_fill')
        expect(nbFramework7StyledName('house_fill', 'filled')).toBe('house_fill')
        expect(nbFramework7StyledName('house_fill', 'outline')).toBe('house')
        expect(nbFramework7StyledName('house', 'outline')).toBe('house')
    })
})
