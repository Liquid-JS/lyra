import { Component, Directive, Service, signal, viewChild } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import {
    NB_BASE_COMPONENT_DEFAULTS,
    NB_BASE_CONFIRM_DIALOG_DEFAULTS,
    NB_BASE_DIALOG_CONFIG,
    NB_BASE_TOASTR_CONFIG,
    NbButtonComponent,
    NbComponentDefaults,
    NbConfirmDialogDefaults,
    NbDialogConfig,
    NbDialogService,
    NbIconComponent,
    NbIconConfig,
    NbIconLibraries,
    NbIconSource,
    NbOverlayContainerAdapter,
    NbToast,
    NbToastrConfig,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    provideNbComponentDefaults,
    provideNbConfirmDialog,
    provideNbDialog,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'

// Defaults under the app's own, e.g. a platform look's: what the app sets wins, what it doesn't comes from them, and
// they're read as a component renders or a dialog or toast opens, so changing them changes what comes next.

@Component({
    template: '<button nbButton #button>Save</button>',
    imports: [NbButtonComponent]
})
class ButtonTestComponent {
    readonly button = viewChild.required('button', { read: NbButtonComponent })
}

describe('NB_BASE_COMPONENT_DEFAULTS', () => {
    function render(base: NbComponentDefaults | ReturnType<typeof signal<NbComponentDefaults>>, own?: NbComponentDefaults) {
        const value = typeof base === 'function' ? base : signal(base)
        TestBed.configureTestingModule({
            imports: [ButtonTestComponent],
            providers: [
                provideNbTheme(),
                { provide: NB_BASE_COMPONENT_DEFAULTS, useValue: value },
                ...own ? [provideNbComponentDefaults(own)] : []
            ]
        })
        const fixture = TestBed.createComponent(ButtonTestComponent)
        fixture.detectChanges()
        return { fixture, button: fixture.componentInstance.button() }
    }

    it('should give components the base defaults where the app provides none', () => {
        const { button } = render({ shape: 'round', button: { appearance: 'outline' } })
        expect(button.properties()).toEqual(expect.objectContaining({ shape: 'round', appearance: 'outline' }))
    })

    it('should let the app\'s own defaults win, type by type', () => {
        const { button } = render({ shape: 'round', size: 'large', button: { appearance: 'outline' } }, { shape: 'semi-round' })
        expect(button.properties()).toEqual(
            expect.objectContaining({ shape: 'semi-round', size: 'large', appearance: 'outline' })
        )
    })

    it('should follow the base defaults as they change', () => {
        const base = signal<NbComponentDefaults>({ shape: 'round' })
        const { fixture, button } = render(base, { size: 'small' })
        base.set({ shape: 'rectangle', button: { appearance: 'ghost' } })
        fixture.detectChanges()
        expect(button.properties()).toEqual(
            expect.objectContaining({ shape: 'rectangle', size: 'small', appearance: 'ghost' })
        )
    })
})

@Service({ autoProvided: false })
class ViewportRulerMockAdapter extends NbViewportRulerAdapter {
    override getViewportSize(): Readonly<{ width: number, height: number }> {
        return { width: 1600, height: 900 }
    }
    override getViewportScrollPosition(): { left: number, top: number } {
        return { left: 0, top: 0 }
    }
}

@Component({ template: 'Content' })
class DialogContentComponent {}

describe('NB_BASE_DIALOG_CONFIG and NB_BASE_CONFIRM_DIALOG_DEFAULTS', () => {
    let overlayContainer: HTMLElement
    const dialogBase = signal<Partial<NbDialogConfig>>({})
    const confirmBase = signal<NbConfirmDialogDefaults>({})

    function setup(own: unknown[] = []) {
        dialogBase.set({})
        confirmBase.set({})
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbDialog(),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                { provide: NB_BASE_DIALOG_CONFIG, useValue: dialogBase },
                { provide: NB_BASE_CONFIRM_DIALOG_DEFAULTS, useValue: confirmBase },
                ...(own as [])
            ]
        })
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)
        return TestBed.inject(NbDialogService)
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    const render = async () => {
        TestBed.tick()
        await Promise.resolve()
    }
    const buttons = () => [...overlayContainer.querySelectorAll('nb-card-footer button')].map((b) => b.textContent?.trim())

    it('should open dialogs with the base config as it is when each opens', () => {
        const dialog = setup()
        dialogBase.set({ dialogClass: 'look-dialog' })
        dialog.open(DialogContentComponent)
        expect(overlayContainer.querySelector('.look-dialog')).toBeTruthy()

        dialogBase.set({ dialogClass: 'other-look-dialog' })
        dialog.open(DialogContentComponent)
        expect(overlayContainer.querySelector('.other-look-dialog')).toBeTruthy()
    })

    it('should let the app\'s dialog config, then the one open is given, win', () => {
        const dialog = setup([provideNbDialog({ dialogClass: 'app-dialog' })])
        dialogBase.set({ dialogClass: 'look-dialog', hasBackdrop: false })
        dialog.open(DialogContentComponent)
        expect(overlayContainer.querySelector('.app-dialog')).toBeTruthy()
        expect(overlayContainer.querySelector('.look-dialog')).toBeFalsy()
        // What the app doesn't set comes from the base.
        expect(overlayContainer.querySelector('.overlay-backdrop')).toBeFalsy()

        dialog.open(DialogContentComponent, { dialogClass: 'own-dialog' })
        expect(overlayContainer.querySelector('.own-dialog')).toBeTruthy()
    })

    it('should lay out a confirm dialog by the base defaults, as they are when it opens', async () => {
        const dialog = setup()
        confirmBase.set({ buttonOrder: 'confirm-first', confirmText: 'Delete' })
        void dialog.confirm({ title: 'Delete the project?' })
        await render()
        expect(buttons()).toEqual(['Delete', 'Cancel'])
    })

    it('should let the app\'s confirm defaults, then the dialog\'s options, win', async () => {
        const dialog = setup([provideNbConfirmDialog({ confirmText: 'Remove' })])
        confirmBase.set({ buttonOrder: 'confirm-first', confirmText: 'Delete', cancelText: 'Keep' })
        void dialog.confirm({ title: 'Remove the project?', cancelText: 'Not now' })
        await render()
        expect(buttons()).toEqual(['Remove', 'Not now'])
    })

    it('should keep the confirm dialog as it was without base defaults', async () => {
        const dialog = setup()
        void dialog.confirm({ title: 'Delete the project?' })
        await render()
        expect(buttons()).toEqual(['Cancel', 'Confirm'])
        const confirm = [...overlayContainer.querySelectorAll('nb-card-footer button')][1]
        expect(confirm.classList).toContain('status-primary')
    })
})

describe('NB_BASE_TOASTR_CONFIG', () => {
    const shown = new Array<NbToast>()
    const base = signal<Partial<NbToastrConfig>>({})

    function setup(own: Partial<NbToastrConfig> = {}) {
        shown.length = 0
        base.set({})
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbToastr(own),
                { provide: NB_BASE_TOASTR_CONFIG, useValue: base },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                }
            ]
        })
        return TestBed.inject(NbToastrService)
    }

    it('should show toasts with the base config as it is when each shows', () => {
        const toastr = setup()
        base.set({ duration: 5000, position: 'bottom-end' })
        toastr.show('Saved')
        base.set({ duration: 1000 })
        toastr.show('Saved')
        expect(shown.map(({ config }) => [config.duration, config.position])).toEqual([[5000, 'bottom-end'], [1000, 'top-end']])
    })

    it('should let the app\'s toastr config, then the one show is given, win', () => {
        const toastr = setup({ duration: 2000 })
        base.set({ duration: 5000, destroyByClick: false })
        toastr.show('Saved')
        toastr.show('Saved', undefined, { duration: 0 })
        expect(shown.map(({ config }) => [config.duration, config.destroyByClick])).toEqual([[2000, false], [0, false]])
    })
})

@Directive({
    selector: 'nb-icon[nbTestIconSource]',
    providers: [{ provide: NbIconSource, useExisting: TestIconSourceDirective }]
})
class TestIconSourceDirective {
    readonly icon = signal<string | NbIconConfig | undefined>('star')
}

@Component({
    template: `
    <nb-icon nbTestIconSource #sourced />
    <nb-icon nbTestIconSource status="danger" #withStatus />
    <nb-icon nbTestIconSource icon="heart" #named />
  `,
    imports: [NbIconComponent, TestIconSourceDirective]
})
class IconSourceTestComponent {
    readonly sourced = viewChild.required('sourced', { read: TestIconSourceDirective })
}

describe('NbIconSource', () => {
    function render() {
        TestBed.configureTestingModule({ imports: [IconSourceTestComponent], providers: [provideNbTheme()] })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            star: '<svg><path d="star"/></svg>',
            heart: '<svg><path d="heart"/></svg>'
        }, { packClass: 'test-pack' })
        libraries.registerSvgPack('other', { bell: '<svg><path d="bell"/></svg>' })
        libraries.setDefaultPack('test')
        const fixture = TestBed.createComponent(IconSourceTestComponent)
        fixture.detectChanges()
        const icons = [...(fixture.nativeElement as HTMLElement).querySelectorAll('nb-icon')]
        return { fixture, icons, path: (icon: Element) => icon.querySelector('path')?.getAttribute('d') }
    }

    it('should draw the icon a directive on the nb-icon gives, with the nb-icon\'s own status', () => {
        const { icons, path } = render()
        const [sourced, withStatus, named] = icons
        assert(sourced && withStatus && named, 'icons not rendered')
        expect(path(sourced)).toBe('star')
        expect(path(withStatus)).toBe('star')
        expect(withStatus.classList).toContain('status-danger')
        // The nb-icon's own icon wins.
        expect(path(named)).toBe('heart')
    })

    it('should follow the source as it changes, from the pack it names', () => {
        const { fixture, icons, path } = render()
        fixture.componentInstance.sourced().icon.set({ icon: 'bell', pack: 'other', status: 'warning' })
        fixture.detectChanges()
        expect(path(icons[0])).toBe('bell')
        expect(icons[0].classList).toContain('status-warning')
    })
})
