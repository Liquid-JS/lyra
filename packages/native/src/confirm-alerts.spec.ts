import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { assert } from 'vitest'

import { NbConfirmDialogOptions, NbDialogService, NbOverlayContainerAdapter, provideNbDialog, provideNbTheme } from '@liquid-js/lyr-core'

// Only loads the look's styles.
@Component({
    template: '',
    styleUrl: './confirm-alerts.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class StylesComponent {}

describe('The confirm dialog in the macOS look', () => {
    it('should be an alert 260px wide, however short its text', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const styles = TestBed.createComponent(StylesComponent)
        const overlayContainer = document.createElement('div')
        overlayContainer.classList.add('nb-theme-macos')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        void TestBed.inject(NbDialogService).confirm({ title: 'Delete?', confirmText: 'Delete' })
        TestBed.tick()
        await new Promise((resolve) => setTimeout(resolve, 50))
        document.getAnimations().forEach((animation) => animation.finish())

        const alert = overlayContainer.querySelector('nb-confirm-dialog') as HTMLElement
        expect(alert.getBoundingClientRect().width).toBeCloseTo(260, 0)

        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
        styles.destroy()
    })
})

describe('The confirm dialog in the Windows look', () => {
    async function confirmWidth(text: string) {
        TestBed.resetTestingModule()
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const styles = TestBed.createComponent(StylesComponent)
        const overlayContainer = document.createElement('div')
        overlayContainer.classList.add('nb-theme-windows')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        void TestBed.inject(NbDialogService).confirm({ title: 'Delete?', message: text, confirmText: 'Delete' })
        TestBed.tick()
        await new Promise((resolve) => setTimeout(resolve, 50))
        document.getAnimations().forEach((animation) => animation.finish())

        const width = (overlayContainer.querySelector('nb-confirm-dialog') as HTMLElement).getBoundingClientRect().width

        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
        styles.destroy()
        return width
    }

    it('should be a ContentDialog, 320 to 548px wide whatever its text', async () => {
        expect(await confirmWidth('')).toBeCloseTo(320, 0)
        expect(await confirmWidth('The case and its steps go for good. '.repeat(12))).toBeCloseTo(548, 0)
    })
})

describe('The confirm dialog in the Android look', () => {
    let overlayContainer: HTMLElement

    async function confirm(options: Partial<NbConfirmDialogOptions> = {}) {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        TestBed.createComponent(StylesComponent)
        overlayContainer = document.createElement('div')
        overlayContainer.classList.add('nb-theme-android')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        void TestBed.inject(NbDialogService).confirm({ title: 'Delete?', confirmText: 'Delete', ...options })
        TestBed.tick()
        await new Promise((resolve) => setTimeout(resolve, 50))
        document.getAnimations().forEach((animation) => animation.finish())
        const dialog = overlayContainer.querySelector('nb-confirm-dialog')
        const header = dialog?.querySelector('nb-card-header')
        assert(dialog && header, 'no confirm dialog')
        return { dialog, header }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should be at least 280dp wide, however short its text', async () => {
        const { dialog } = await confirm()
        expect(dialog.getBoundingClientRect().width).toBeGreaterThanOrEqual(280)
    })

    it('should stand an icon, 24dp, centred over a centred headline, 16dp above it', async () => {
        const { header } = await confirm({ icon: { icon: 'plus-outline', pack: 'essentials' } })
        const icon = header.querySelector('nb-icon')?.getBoundingClientRect()
        const title = header.querySelector('span')?.getBoundingClientRect()
        const box = header.getBoundingClientRect()
        assert(icon && title, 'no icon or title')
        expect([icon.width, icon.height]).toEqual([24, 24])
        expect(icon.left + icon.width / 2).toBeCloseTo(box.left + box.width / 2, 0)
        expect(title.top - icon.bottom).toBeCloseTo(16, 0)
        expect(getComputedStyle(header).textAlign).toBe('center')
    })
})
