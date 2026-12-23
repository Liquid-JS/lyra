import { Component, inject, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import { NbGlobalPosition, NbToastrConfig, NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class: here the body's, as the toasts' overlay is outside the host.
    template: '',
    styleUrl: './toast-layout.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ToastLayoutHostComponent {
    readonly toastr = inject(NbToastrService)
}

const long = 'Your changes to the quarterly report were saved, and everyone on the team can see them now.'

function box(selector: string, within: Element | Document = document) {
    const element = within.querySelector(selector)
    expect(element, selector).toBeTruthy()
    return (element as Element).getBoundingClientRect()
}

describe('A toast\'s layout by the theme', () => {
    let fixture: ReturnType<typeof TestBed.createComponent<ToastLayoutHostComponent>>

    async function show(variables: Record<string, string>, message: string, title: string, config: Partial<NbToastrConfig> = {}) {
        TestBed.resetTestingModule()
        document.body.classList.add('nb-theme-default')
        for (const [name, value] of Object.entries(variables)) {
            document.body.style.setProperty(`--${name}`, value)
        }
        fixture = TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr()] }).createComponent(ToastLayoutHostComponent)
        fixture.detectChanges()
        fixture.componentInstance.toastr.show(message, title, { duration: 0, ...config })
        fixture.detectChanges()
        await fixture.whenStable()
        await expect.poll(() => document.querySelector('nb-toast')).toBeTruthy()
        return document.querySelector('nb-toast') as HTMLElement
    }

    afterEach(async () => {
        fixture.destroy()
        document.body.classList.remove('nb-theme-default', 'toast-layout-look')
        document.body.style.cssText = ''
        await page.viewport(1280, 800)
    })

    it('should put the actions at the end of the message\'s line with toastr-actions-position: end', async () => {
        const toast = await show({ 'toastr-actions-position': 'end' }, 'Message deleted', 'Done', { actions: [{ text: 'Undo' }] })

        const message = box('.message', toast)
        const actions = box('.actions', toast)
        expect(actions.left).toBeGreaterThanOrEqual(message.right)
        expect(actions.top).toBeLessThan(message.bottom)
        expect(actions.bottom).toBeGreaterThan(message.top)
    })

    it('should put the actions under a message too long to share its line, at the end, with toastr-actions-position: end', async () => {
        const toast = await show({ 'toastr-actions-position': 'end' }, long + ' ' + long, 'Report saved', {
            actions: [{ text: 'Undo' }, { text: 'View' }]
        })

        const content = box('.content-container', toast)
        const text = box('.text', toast)
        const actions = box('.actions', toast)
        expect(actions.top).toBeGreaterThanOrEqual(text.bottom)
        expect(actions.right).toBeCloseTo(content.right, 0)
        // The message has the toast's width, not what the actions leave of it.
        expect(text.width).toBeCloseTo(content.width, 0)
    })

    it('should keep the actions under the message by default', async () => {
        const toast = await show({}, 'Message deleted', 'Done', { actions: [{ text: 'Undo' }] })

        expect(box('.actions', toast).top).toBeGreaterThanOrEqual(box('.message', toast).bottom)
    })

    it('should put the message under the title with toastr-message-position: below, also without an icon', async () => {
        const toast = await show({ 'toastr-message-position': 'below' }, 'Message deleted', 'Done', { hasIcon: false })

        expect(box('.message', toast).top).toBeGreaterThanOrEqual(box('.title', toast).bottom - 0.5)
    })

    it('should start with the message when there\'s no title', async () => {
        const toast = await show({ 'toastr-message-position': 'below' }, 'Message deleted', '', { hasIcon: false })

        expect(toast.querySelector('.title')).toBeNull()
        expect(box('.message', toast).top).toBeCloseTo(box('.text', toast).top, 0)
    })

    it('should put the title and the message on one line, cut short, with toastr-message-position: inline', async () => {
        const toast = await show({ 'toastr-message-position': 'inline', 'toastr-actions-position': 'end' }, long, 'Report saved', {
            status: 'success',
            actions: [{ text: 'Undo' }]
        })

        const title = box('.title', toast)
        const message = toast.querySelector('.message') as HTMLElement
        expect(message.getBoundingClientRect().left).toBeGreaterThanOrEqual(title.right)
        // On the title's line, whatever the fonts' line heights: the message's middle within the title's box.
        const middle = (message.getBoundingClientRect().top + message.getBoundingClientRect().bottom) / 2
        expect(middle).toBeGreaterThan(title.top)
        expect(middle).toBeLessThan(title.bottom)
        expect(getComputedStyle(message).textOverflow).toBe('ellipsis')
        expect(message.scrollWidth).toBeGreaterThan(message.clientWidth)
        expect(box('.actions', toast).left).toBeGreaterThanOrEqual(message.getBoundingClientRect().right)
    })

    it('should size a toast by toastr-width within toastr-min-width and toastr-max-width', async () => {
        const variables = { 'toastr-width': 'fit-content', 'toastr-min-width': '15rem', 'toastr-max-width': '30rem' }
        const short = await show(variables, 'Saved.', 'Done', { hasIcon: false })
        expect(short.getBoundingClientRect().width).toBeCloseTo(240, 0)
        fixture.destroy()

        const wide = await show(variables, long + ' ' + long, 'Report saved', { hasIcon: false })
        expect(wide.getBoundingClientRect().width).toBeCloseTo(480, 0)
    })

    it('should keep a toast as wide as its text at its side of the screen, or its centre', async () => {
        const variables = { 'toastr-width': 'fit-content', 'toastr-max-width': '20rem' }
        const positions: Array<[NbGlobalPosition, (toast: DOMRect) => number, number]> = [
            ['top-end', (toast) => toast.right, 1280 - 8],
            ['bottom-start', (toast) => toast.left, 8],
            ['bottom-center', (toast) => toast.left + toast.width / 2, 640]
        ]
        for (const [position, side, expected] of positions) {
            // A long toast, as wide as its most, after a short one, as wide as its text.
            await show(variables, long, 'Report saved', { position, hasIcon: false })
            fixture.componentInstance.toastr.show('Saved.', 'Done', { duration: 0, position, toastClass: 'short', hasIcon: false })
            fixture.detectChanges()
            await fixture.whenStable()
            const short = box('nb-toast.short')
            expect(short.width, position).toBeLessThan(200)
            expect(side(short), position).toBeCloseTo(expected, 0)
            fixture.destroy()
        }
    })

    it('should keep toastr-margin from the screen\'s edge', async () => {
        const toast = await show({ 'toastr-margin': '1.25rem' }, 'Saved.', 'Done')

        const { top, right } = toast.getBoundingClientRect()
        expect(top).toBeCloseTo(20, 0)
        expect(right).toBeCloseTo(1280 - 20, 0)
    })

    it('should let the screen around the toasts take the pointer', async () => {
        const toast = await show({}, 'Saved.', 'Done')

        const container = toast.parentElement as HTMLElement
        expect(getComputedStyle(container).pointerEvents).toBe('none')
        expect(getComputedStyle(toast).pointerEvents).toBe('auto')
    })

    it('should let a look\'s own CSS outweigh the toast\'s layout', async () => {
        document.body.classList.add('toast-layout-look')
        const toast = await show({}, 'Message deleted', 'Done', { hasIcon: false, actions: [{ text: 'Undo' }] })

        expect(getComputedStyle(toast.querySelector('.actions') as Element).marginTop).toBe('3px')
        expect(getComputedStyle(toast.querySelector('.content-container') as Element).flexDirection).toBe('column')
    })
})
