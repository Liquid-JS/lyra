import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import {
    NbDialogService,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    provideNbTheme,
    provideNbDialog
} from '@liquid-js/lyr-core'

@Component({
    template: '<nb-layout><nb-layout-column>Page</nb-layout-column></nb-layout>',
    imports: [NbLayoutComponent, NbLayoutColumnComponent]
})
class PageHostComponent {}

@Component({ template: '<div class="wide" style="width: 32rem; height: 6rem">Wheel No. 5 just went</div>' })
class WideContentComponent {}

describe('A dialog on a phone', () => {
    afterEach(async () => {
        await page.viewport(1280, 800)
    })

    it('should keep 1rem from the window\'s sides, while a sheet spans them', async () => {
        await page.viewport(390, 844)
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(PageHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const dialogs = TestBed.inject(NbDialogService)

        const ref = dialogs.open(WideContentComponent)
        await new Promise((resolve) => setTimeout(resolve, 300))
        const box = (document.querySelector('nb-dialog-container') as HTMLElement).getBoundingClientRect()
        expect(box.left).toBeCloseTo(16, 0)
        expect(box.right).toBeCloseTo(innerWidth - 16, 0)
        ref.close()
        await new Promise((resolve) => setTimeout(resolve, 300))

        const sheet = dialogs.open(WideContentComponent, { sheet: true })
        await new Promise((resolve) => setTimeout(resolve, 600))
        const sheetBox = (document.querySelector('nb-dialog-container') as HTMLElement).getBoundingClientRect()
        expect(sheetBox.left).toBe(0)
        expect(sheetBox.width).toBeCloseTo(innerWidth, 0)
        sheet.close()
        await new Promise((resolve) => setTimeout(resolve, 600))
        fixture.destroy()
    })

    it('should fill the window when full screen, its content too', async () => {
        await page.viewport(390, 844)
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(PageHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const ref = TestBed.inject(NbDialogService).open(WideContentComponent, { fullScreen: true, position: 'top', positionOffset: '2rem' })
        await new Promise((resolve) => setTimeout(resolve, 300))
        const box = (document.querySelector('nb-dialog-container') as HTMLElement).getBoundingClientRect()
        expect([box.left, box.top, box.width, box.height]).toEqual([0, 0, innerWidth, innerHeight])
        const content = (document.querySelector('nb-dialog-container > *') as HTMLElement).getBoundingClientRect()
        expect(content.height).toBeCloseTo(innerHeight, 0)
        ref.close()
        await new Promise((resolve) => setTimeout(resolve, 300))
        fixture.destroy()
    })
})
