import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import {
    NbCardBodyComponent,
    NbCardComponent,
    NbDialogConfig,
    NbDialogService,
    provideNbDialog,
    provideNbTheme
} from '@liquid-js/lyr-core'

// Loads the theme's card and overlay styles.
@Component({
    selector: 'nb-sheet-spec-theme',
    template: '',
    styleUrl: './dialog-sheet.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ThemeHostComponent {}

// A dialog's component whose template is a card, as most are.
@Component({
    selector: 'nb-wrapped-card-test-dialog',
    template: '<nb-card><nb-card-body><span class="details">Details</span></nb-card-body></nb-card>',
    imports: [NbCardComponent, NbCardBodyComponent]
})
class WrappedCardComponent {}

const HOME_BAR = 34

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Dialogs render outside the page, so the theme's variables come from the body, as a layout's theme gives it.
beforeEach(() => document.body.classList.add('nb-theme-default'))
afterEach(() => document.body.classList.remove('nb-theme-default'))

describe('A dialog whose component wraps a card', () => {
    beforeEach(async () => {
        await page.viewport(390, 844)
        document.documentElement.style.setProperty('--nb-safe-area-bottom', `${HOME_BAR}px`)
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(ThemeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
    })

    afterEach(async () => {
        document.documentElement.style.removeProperty('--nb-safe-area-bottom')
        await page.viewport(1280, 800)
    })

    const open = async (config: Partial<NbDialogConfig>) => {
        const ref = TestBed.inject(NbDialogService).open(WrappedCardComponent, config)
        await wait(600)
        const card = document.querySelector('nb-dialog-container nb-card') as HTMLElement
        // Like an app's card style, which the dialog's shape should replace.
        card.style.setProperty('--card-margin-bottom', '1rem')
        card.style.setProperty('--card-border-radius', '1rem')
        const body = card.querySelector('nb-card-body') as HTMLElement
        const host = card.parentElement as HTMLElement
        return { ref, card, body, host }
    }

    it('should shape the card as a sheet: flush with the bottom, square bottom corners, clear of the home bar', async () => {
        const { ref, card, body, host } = await open({ sheet: true })
        const style = getComputedStyle(card)
        expect(style.marginBottom).toBe('0px')
        expect(style.borderBottomLeftRadius).toBe('0px')
        expect(style.borderBottomRightRadius).toBe('0px')
        expect(style.borderTopLeftRadius).toBe('16px')
        expect(card.getBoundingClientRect().bottom).toBeCloseTo(innerHeight, 0)
        // The card's 1rem of bottom padding and what's left of the home bar make the home bar's 34px.
        expect(parseFloat(style.paddingBottom) + parseFloat(getComputedStyle(body).paddingBottom)).toBeCloseTo(HOME_BAR, 0)
        expect(getComputedStyle(host).paddingBottom).toBe('0px')
        ref.close()
        await wait(600)
    })

    it('should fill the window with the card when full screen', async () => {
        const { ref, card } = await open({ fullScreen: true })
        const style = getComputedStyle(card)
        expect(style.borderTopLeftRadius).toBe('0px')
        expect(style.marginBottom).toBe('0px')
        expect(card.getBoundingClientRect().height).toBeCloseTo(innerHeight, 0)
        ref.close()
        await wait(300)
    })
})
