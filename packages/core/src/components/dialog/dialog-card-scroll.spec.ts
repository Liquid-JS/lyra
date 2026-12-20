import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbDialogService,
    provideNbDialog,
    provideNbTheme
} from '@liquid-js/lyr-core'

// Loads the theme's card and overlay styles.
@Component({
    selector: 'nb-card-scroll-spec-theme',
    template: '',
    styleUrl: './dialog-sheet.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ThemeHostComponent {}

// A floating card taller than the window, as a long form or terms are.
@Component({
    template: `
        <nb-card appearance="floating">
            <nb-card-header>Terms</nb-card-header>
            <nb-card-body><div style="height: 2000px">Long text</div></nb-card-body>
            <nb-card-footer><button type="button">Accept</button></nb-card-footer>
        </nb-card>
    `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent, NbCardFooterComponent]
})
class TallCardComponent {}

@Component({ template: '<div class="tall" style="height: 2000px">Long text</div>' })
class TallContentComponent {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

describe('A dialog taller than the window', () => {
    beforeEach(async () => {
        await page.viewport(1024, 600)
        document.body.classList.add('nb-theme-default')
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(ThemeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
    })

    afterEach(async () => {
        document.body.classList.remove('nb-theme-default')
        await page.viewport(1280, 800)
    })

    it('should keep its card in the window, scroll the card\'s body, and not clip the card\'s shadow', async () => {
        const ref = TestBed.inject(NbDialogService).open(TallCardComponent)
        await wait(300)
        const container = document.querySelector('nb-dialog-container') as HTMLElement
        const card = container.querySelector('nb-card') as HTMLElement
        const body = card.querySelector('nb-card-body') as HTMLElement

        expect(getComputedStyle(container).overflow).toBe('visible')
        expect(card.getBoundingClientRect().height).toBeLessThanOrEqual(innerHeight - 32)
        expect(body.scrollHeight).toBeGreaterThan(body.clientHeight)
        const footer = (card.querySelector('nb-card-footer') as HTMLElement).getBoundingClientRect()
        expect(footer.bottom).toBeLessThanOrEqual(innerHeight)
        ref.close()
        await wait(300)
    })

    it('should scroll other content in the dialog itself', async () => {
        const ref = TestBed.inject(NbDialogService).open(TallContentComponent)
        await wait(300)
        const container = document.querySelector('nb-dialog-container') as HTMLElement

        expect(getComputedStyle(container).overflow).toBe('auto')
        expect(container.getBoundingClientRect().height).toBeLessThanOrEqual(innerHeight - 32)
        expect(container.scrollHeight).toBeGreaterThan(container.clientHeight)
        ref.close()
        await wait(300)
    })
})
