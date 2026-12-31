import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbDialogConfig,
    NbDialogRef,
    NbDialogService,
    provideNbDialog,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-detents-spec-theme',
    template: '',
    styleUrl: './dialog-sheet.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ThemeHostComponent {}

@Component({
    selector: 'nb-detents-test-dialog',
    template: `
        <nb-card>
            <nb-card-header>Places</nb-card-header>
            <nb-card-body><button type="button">First</button><div style="height: 2000px"></div></nb-card-body>
        </nb-card>`,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent]
})
class ListComponent {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

beforeEach(() => document.body.classList.add('nb-theme-default'))
afterEach(() => document.body.classList.remove('nb-theme-default'))

describe('A sheet with detents', () => {
    // At the runner's own window size: resizing it would reach the specs that run beside this one.
    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(ThemeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
    })

    const open = async (config: Partial<NbDialogConfig>) => {
        const ref = TestBed.inject(NbDialogService).open(ListComponent, {
            sheet: true, sheetDetents: ['10rem', '50%', '100%'], ...config
        }) as NbDialogRef<ListComponent>
        await wait(600)
        const container = document.querySelector('nb-dialog-container') as HTMLElement
        const handle = container.querySelector<HTMLButtonElement>(':scope > button.nb-sheet-handle')
        const close = async () => {
            ref.close()
            await wait(600)
        }
        return { ref, container, handle, close }
    }

    it('should open at its smallest, sized to it, and publish the room it takes', async () => {
        const { ref, container, close } = await open({})
        expect(ref.sheetDetent()).toBe('10rem')
        expect(container.getBoundingClientRect().height).toBeCloseTo(160, 0)
        expect(document.documentElement.style.getPropertyValue('--nb-sheet-height')).toBe('160px')
        await close()
        expect(document.documentElement.style.getPropertyValue('--nb-sheet-height')).toBe('')
    })

    it('should open at sheetInitialDetent, and be full height at 100%', async () => {
        const { ref, container, close } = await open({ sheetInitialDetent: '50%' })
        // The window's height, as the overlay has it.
        const room = container.closest('.cdk-global-overlay-wrapper')?.clientHeight ?? window.innerHeight
        expect(container.getBoundingClientRect().height).toBeCloseTo(room / 2, 0)
        ref.setSheetDetent('100%')
        await wait(700)
        expect(ref.sheetDetent()).toBe('100%')
        expect(container.getBoundingClientRect().height).toBeCloseTo(room, 0)
        expect(container.classList).toContain('full-height')
        await close()
    })

    it('should give the sheet a handle that cycles the detents, and steps them with the arrow keys', async () => {
        const { ref, handle, close } = await open({})
        expect(handle).toBeTruthy()
        expect(handle?.getAttribute('aria-label')).toBe('Expand sheet')
        handle?.click()
        expect(ref.sheetDetent()).toBe('50%')
        handle?.click()
        expect(ref.sheetDetent()).toBe('100%')
        TestBed.tick()
        expect(handle?.getAttribute('aria-label')).toBe('Collapse sheet')
        handle?.click()
        expect(ref.sheetDetent()).toBe('10rem')
        handle?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))
        expect(ref.sheetDetent()).toBe('100%')
        handle?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
        expect(ref.sheetDetent()).toBe('50%')
        await close()
    })

    it('should focus the content, not the handle, as it opens', async () => {
        const { container, close } = await open({})
        expect(document.activeElement).toBe(container.querySelector('nb-card-body button'))
        await close()
    })

    it('should leave the page usable below sheetBackdropFrom, and be modal from it', async () => {
        const { ref, container, close } = await open({ sheetBackdropFrom: '100%' })
        const backdrop = document.querySelector<HTMLElement>('.cdk-overlay-backdrop')
        expect(container.getAttribute('aria-modal')).toBe('false')
        expect(backdrop?.style.pointerEvents).toBe('none')
        ref.setSheetDetent('100%')
        TestBed.tick()
        expect(container.getAttribute('aria-modal')).toBe('true')
        expect(backdrop?.style.pointerEvents).toBe('')
        await close()
    })
})
