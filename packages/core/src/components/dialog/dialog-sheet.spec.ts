import { Component, TemplateRef, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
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

// Sheets whose components style their cards: one without the body's bottom padding, so none of the card's padding
// lies over the home bar, and one with a bottom padding of its own.
@Component({
    selector: 'nb-unpadded-card-test-dialog',
    template: '<nb-card><nb-card-body><span class="details">Details</span></nb-card-body></nb-card>',
    styles: 'nb-card { --nb-sheet-safe-area-overlap: 0px; } nb-card-body { padding: 0; }',
    imports: [NbCardComponent, NbCardBodyComponent]
})
class UnpaddedCardComponent {}

@Component({
    selector: 'nb-own-padding-test-dialog',
    template: '<nb-card><nb-card-body><span class="details">Details</span></nb-card-body></nb-card>',
    styles: 'nb-card { padding-bottom: 5px; }',
    imports: [NbCardComponent, NbCardBodyComponent]
})
class OwnPaddingCardComponent {}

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

    it('should let the component\'s own styles on its card set how it keeps clear of the home bar', async () => {
        const unpadded = TestBed.inject(NbDialogService).open(UnpaddedCardComponent, { sheet: true })
        await wait(600)
        // The body ends at the home bar, inside the card's 1px border.
        const body = document.querySelector('nb-unpadded-card-test-dialog nb-card-body') as HTMLElement
        expect(body.getBoundingClientRect().bottom).toBeCloseTo(innerHeight - HOME_BAR - 1, 0)
        unpadded.close()
        await wait(600)

        const own = TestBed.inject(NbDialogService).open(OwnPaddingCardComponent, { sheet: true })
        await wait(600)
        const card = document.querySelector('nb-own-padding-test-dialog nb-card') as HTMLElement
        expect(getComputedStyle(card).paddingBottom).toBe('5px')
        own.close()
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

describe('A sheet\'s backdrop', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(ThemeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
    })

    const backdropOf = async (config: Partial<NbDialogConfig>) => {
        const ref = TestBed.inject(NbDialogService).open(WrappedCardComponent, config)
        await wait(0)
        const backdrops = document.querySelectorAll<HTMLElement>('.cdk-overlay-backdrop')
        const backdrop = backdrops[backdrops.length - 1]
        return { ref, backdrop }
    }

    it('should dim the page as a dialog\'s does, unless the theme gives the sheet a colour of its own', async () => {
        const dialog = await backdropOf({})
        const sheet = await backdropOf({ sheet: true })
        expect(getComputedStyle(sheet.backdrop).backgroundColor).toBe(getComputedStyle(dialog.backdrop).backgroundColor)
        expect(getComputedStyle(dialog.backdrop).backgroundColor).toBe('rgba(0, 0, 0, 0.35)')

        document.body.style.setProperty('--dialog-sheet-backdrop-background-color', 'rgb(0 0 0 / 32%)')
        expect(getComputedStyle(sheet.backdrop).backgroundColor).toBe('rgba(0, 0, 0, 0.32)')
        expect(getComputedStyle(dialog.backdrop).backgroundColor).toBe('rgba(0, 0, 0, 0.35)')
        document.body.style.removeProperty('--dialog-sheet-backdrop-background-color')
        sheet.ref.close()
        dialog.ref.close()
        await wait(600)
    })

    it('should leave an app\'s own backdrop class alone', async () => {
        const sheet = await backdropOf({ sheet: true, backdropClass: 'app-backdrop' })
        expect(sheet.backdrop.classList).toContain('app-backdrop')
        expect(getComputedStyle(sheet.backdrop).backgroundColor).toBe('rgba(0, 0, 0, 0)')
        sheet.ref.close()
        await wait(600)
    })
})

// A dialog's component whose template is a card with a header, as a full-screen task's is.
@Component({
    selector: 'nb-full-screen-test-dialog',
    template: `<nb-card>
      <nb-card-header><span class="title">Recording</span></nb-card-header>
      <nb-card-body><span class="details">Details</span></nb-card-body>
    </nb-card>`,
    imports: [NbCardComponent, NbCardHeaderComponent, NbCardBodyComponent]
})
class FullScreenCardComponent {}

@Component({
    selector: 'nb-full-screen-template-test-dialog',
    template: '<ng-template #content><div class="photo" style="background: black">Photo</div></ng-template>'
})
class FullScreenTemplateHostComponent {
    readonly content = viewChild.required<TemplateRef<unknown>>('content')
}

describe('A full-screen dialog on a phone that draws under its notch and home bar', () => {
    const INSETS = { top: 47, right: 0, bottom: 34, left: 0 }
    const SIDEWAYS = { top: 0, right: 47, bottom: 21, left: 47 }
    const setInsets = (insets: Record<string, number>) => {
        for (const [side, value] of Object.entries(insets)) {
            document.documentElement.style.setProperty(`--nb-safe-area-${side}`, `${value}px`)
        }
    }

    beforeEach(async () => {
        await page.viewport(390, 844)
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbDialog()] })
        const fixture = TestBed.createComponent(ThemeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
    })

    afterEach(async () => {
        for (const side of ['top', 'right', 'bottom', 'left']) {
            document.documentElement.style.removeProperty(`--nb-safe-area-${side}`)
        }
        await page.viewport(1280, 800)
    })

    const open = async (config: Partial<NbDialogConfig>) => {
        const ref = TestBed.inject(NbDialogService).open(FullScreenCardComponent, { fullScreen: true, ...config })
        await wait(300)
        const box = (selector: string) => (document.querySelector(`nb-dialog-container ${selector}`) as HTMLElement).getBoundingClientRect()
        return { ref, box }
    }

    it('should leave the content where it is by default, for it to keep clear of them itself', async () => {
        setInsets(INSETS)
        const { ref, box } = await open({})
        expect(box('.title').top).toBeLessThan(INSETS.top)
        ref.close()
        await wait(300)
    })

    it('should keep the content clear of them with fullScreenSafeArea, the card\'s padding sharing their space', async () => {
        setInsets(INSETS)
        const { ref, box } = await open({ fullScreenSafeArea: true })
        // The card's colour reaches the screen's edges; its header's 1rem of top padding lies under the notch, inside
        // the card's 1px border.
        expect(box('nb-card').top).toBe(0)
        expect(box('nb-card').bottom).toBeCloseTo(innerHeight, 0)
        expect(box('nb-card-header').top).toBe(INSETS.top - 16 + 1)
        expect(box('.title').top).toBeGreaterThanOrEqual(INSETS.top)
        expect(box('nb-card-body').bottom).toBeCloseTo(innerHeight - (INSETS.bottom - 16) - 1, 0)
        expect(box('.details').bottom).toBeLessThanOrEqual(innerHeight - INSETS.bottom)
        ref.close()
        await wait(300)
    })

    it('should keep the content clear of them held sideways', async () => {
        setInsets(SIDEWAYS)
        const { ref, box } = await open({ fullScreenSafeArea: true })
        expect(box('nb-card-header').left).toBe(SIDEWAYS.left + 1)
        expect(box('nb-card-header').right).toBeCloseTo(innerWidth - SIDEWAYS.right - 1, 0)
        ref.close()
        await wait(300)
    })

    it('should pad content that isn\'t a card by the whole of them', async () => {
        setInsets(INSETS)
        const fixture = TestBed.createComponent(FullScreenTemplateHostComponent)
        fixture.detectChanges()
        const ref = TestBed.inject(NbDialogService).open(fixture.componentInstance.content(), { fullScreen: true, fullScreenSafeArea: true })
        await wait(300)
        const photo = document.querySelector('nb-dialog-container .photo') as HTMLElement
        expect(getComputedStyle(photo).paddingTop).toBe(`${INSETS.top}px`)
        expect(getComputedStyle(photo).paddingBottom).toBe(`${INSETS.bottom}px`)
        expect(photo.getBoundingClientRect().height).toBeCloseTo(innerHeight, 0)
        ref.close()
        await wait(300)
    })
})

describe('A sheet\'s options', () => {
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
        const ref = TestBed.inject(NbDialogService).open(FullScreenCardComponent, { sheet: true, ...config })
        await wait(600)
        const container = document.querySelector('nb-dialog-container') as HTMLElement
        const card = container.querySelector('nb-card') as HTMLElement
        const box = (selector: string) => (container.querySelector(selector) as HTMLElement).getBoundingClientRect()
        return { ref, container, card, box }
    }

    it('should span the screen, flush with the bottom, without a handle by default', async () => {
        const { ref, container, card } = await open({})
        expect(card.getBoundingClientRect().left).toBe(0)
        expect(card.getBoundingClientRect().bottom).toBeCloseTo(innerHeight, 0)
        expect(getComputedStyle(card).borderBottomLeftRadius).toBe('0px')
        expect(getComputedStyle(container, '::before').content).toBe('none')
        ref.close()
        await wait(600)
    })

    it('should float sheetOffset from the screen\'s sides and bottom, all its corners round', async () => {
        const { ref, card, box } = await open({ sheetOffset: '0.5rem' })
        const style = getComputedStyle(card)
        expect(card.getBoundingClientRect().left).toBe(8)
        expect(card.getBoundingClientRect().right).toBeCloseTo(innerWidth - 8, 0)
        expect(card.getBoundingClientRect().bottom).toBeCloseTo(innerHeight - 8, 0)
        expect(style.borderBottomLeftRadius).toBe(style.borderTopLeftRadius)
        expect(style.borderBottomLeftRadius).not.toBe('0px')
        // The offset and the card's own 1rem of padding share the home bar's space.
        expect(box('.details').bottom).toBeLessThanOrEqual(innerHeight - HOME_BAR)
        expect(parseFloat(style.paddingBottom)).toBeCloseTo(HOME_BAR - 8 - 16, 0)
        ref.close()
        await wait(600)
    })

    it('should be flush with the screen\'s sides and bottom with a sheetOffset of zero', async () => {
        for (const sheetOffset of ['0', '0px', '0rem']) {
            const { ref, container, card } = await open({ sheetOffset })
            expect(container.classList, sheetOffset).not.toContain('floating')
            expect(card.getBoundingClientRect().left, sheetOffset).toBe(0)
            expect(card.getBoundingClientRect().bottom, sheetOffset).toBeCloseTo(innerHeight, 0)
            expect(getComputedStyle(card).borderBottomLeftRadius, sheetOffset).toBe('0px')
            ref.close()
            await wait(600)
        }
    })

    it('should show a handle at the top with sheetHandle, the content below it', async () => {
        const { ref, container, box } = await open({ sheetHandle: true })
        const element = container.querySelector<HTMLElement>(':scope > .nb-sheet-handle')
        expect(element).toBeTruthy()
        const handle = getComputedStyle(element as HTMLElement, '::before')
        expect([handle.width, handle.height]).toEqual(['32px', '4px'])
        // The handle's 0.75rem above and below it, then the header's own padding.
        expect(box('nb-card-header').top - box('nb-card').top).toBeCloseTo(1 + 12 + 4 + 12, 0)
        ref.close()
        await wait(600)
    })

    it('should not show a handle on a dialog that isn\'t a sheet', async () => {
        const { ref, container } = await open({ sheet: false, sheetHandle: true, sheetOffset: '0.5rem' })
        expect(container.querySelector('.nb-sheet-handle')).toBeNull()
        expect(container.classList).not.toContain('floating')
        ref.close()
        await wait(300)
    })
})
