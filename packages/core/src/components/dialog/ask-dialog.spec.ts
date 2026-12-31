import { assert } from 'vitest'
import { ElementRef, ErrorHandler } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { Subject } from 'rxjs'

import {
    NbDialogResponse,
    NbDialogService,
    NbIconLibraries,
    NbOverlayContainerAdapter,
    provideNbConfirmDialog,
    provideNbDialog,
    provideNbTheme
} from '@liquid-js/lyr-core'

// The test page's theme, for the anchored dialog's offset and arrow.
const THEME = `
    .nb-theme-test { --dialog-anchored-offset: 8px; --dialog-anchored-arrow-size: 0px; }
    .overlay-backdrop.nb-anchored-backdrop { background: transparent; }
    nb-dialog-container.anchored { position: relative; margin: var(--dialog-anchored-offset); pointer-events: auto; }
    .nb-anchored-pane { pointer-events: none; }
`

describe('NbDialogService.ask', () => {
    let dialog: NbDialogService
    let overlayContainer: HTMLElement
    let errorHandler: { handleError: ReturnType<typeof vi.fn> }
    let style: HTMLStyleElement

    const render = async () => {
        TestBed.tick()
        await Promise.resolve()
    }
    const settle = async () => {
        await render()
        await new Promise((resolve) => setTimeout(resolve, 50))
        TestBed.tick()
        // Measured where it ends up, not as it grows.
        document.getAnimations().forEach((animation) => animation.finish())
    }
    const container = () => {
        const element = overlayContainer.querySelector<HTMLElement>('nb-dialog-container')
        assert(element, 'dialog not rendered')
        return element
    }
    const button = (text: string) => {
        const found = [...overlayContainer.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)
        assert(found, `no ${text} button`)
        return found
    }
    const buttons = () => [...overlayContainer.querySelectorAll('nb-card-footer button')].map((b) => b.textContent?.trim())
    const escape = async () => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        await render()
    }
    const saveQuestion = (extra: object = {}) => ({
        title: 'Save the changes to the report?',
        message: "Your changes will be lost if you don't save them.",
        responses: [
            { value: 'save', text: 'Save', role: 'confirm' as const },
            { value: 'discard', text: "Don't save", role: 'destructive' as const },
            { value: 'cancel', text: 'Cancel', role: 'cancel' as const }
        ],
        ...extra
    })

    const setup = (providers = new Array<unknown>()) => {
        errorHandler = { handleError: vi.fn() }
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbDialog(),
                { provide: ErrorHandler, useValue: errorHandler },
                ...(providers as [])
            ]
        })
        dialog = TestBed.inject(NbDialogService)
        overlayContainer = document.createElement('div')
        overlayContainer.classList.add('nb-theme-test')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)
        style = document.createElement('style')
        style.textContent = THEME
        document.head.appendChild(style)
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
        style.remove()
    })

    describe('with defaults', () => {
        beforeEach(() => setup())

        it('should resolve to the chosen response\'s value', async () => {
            const answer = dialog.ask(saveQuestion())
            await render()
            expect(container().getAttribute('role')).toBe('alertdialog')
            button("Don't save").click()

            await expect(answer).resolves.toBe('discard')
            expect(overlayContainer.querySelector('nb-dialog-container')).toBeNull()
        })

        it('should resolve to undefined when closed with Escape', async () => {
            const answer = dialog.ask(saveQuestion())
            await render()
            await escape()

            await expect(answer).resolves.toBeUndefined()
        })

        it('should not close on a backdrop click', async () => {
            void dialog.ask(saveQuestion())
            await render();
            (overlayContainer.querySelector('.overlay-backdrop') as HTMLElement).click()
            await render()

            expect(overlayContainer.querySelector('nb-dialog-container')).not.toBeNull()
        })

        it('should put Cancel first, then the others as given, and the confirming response last', async () => {
            void dialog.ask({
                title: 'Save?',
                responses: [
                    { value: 1, text: 'Cancel', role: 'cancel' },
                    { value: 2, text: 'Save as…', role: 'other' },
                    { value: 3, text: "Don't save", role: 'destructive' },
                    { value: 4, text: 'Save', role: 'confirm' }
                ]
            })
            await render()

            expect(buttons()).toEqual(['Cancel', "Don't save", 'Save as…', 'Save'])
        })

        it('should put the confirming response first, then the others, then Cancel with confirm-first', async () => {
            void dialog.ask(saveQuestion({ buttonOrder: 'confirm-first' }))
            await render()

            expect(buttons()).toEqual(['Save', "Don't save", 'Cancel'])
        })

        it('should take a destructive response as the confirming one when there\'s no confirm response', async () => {
            void dialog.ask({
                title: 'Delete?',
                buttonOrder: 'confirm-first',
                responses: [
                    { value: 'cancel', text: 'Cancel', role: 'cancel' },
                    { value: 'archive', text: 'Archive', role: 'other' },
                    { value: 'delete', text: 'Delete', role: 'destructive' }
                ]
            })
            await render()

            expect(buttons()).toEqual(['Delete', 'Archive', 'Cancel'])
            expect(button('Delete').classList).toContain('appearance-filled')
            expect(button('Archive').classList).toContain('appearance-outline')
        })

        it('should stack the buttons from stackFrom responses, the confirming one on top', async () => {
            void dialog.ask(saveQuestion({ stackFrom: 3, buttonLayout: 'fill' }))
            await render()
            const footer = overlayContainer.querySelector('nb-card-footer')

            expect(footer?.classList).toContain('layout-stack')
            expect(buttons()).toEqual(['Save', "Don't save", 'Cancel'])
            expect(button('Save').getBoundingClientRect().bottom).toBeLessThanOrEqual(button("Don't save").getBoundingClientRect().top)
            expect(button("Don't save").getBoundingClientRect().bottom).toBeLessThanOrEqual(button('Cancel').getBoundingClientRect().top)
        })

        it('should lay out fewer than stackFrom responses by buttonLayout and buttonOrder', async () => {
            void dialog.ask({
                title: 'Save?',
                stackFrom: 3,
                buttonLayout: 'fill',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            await render()

            expect(overlayContainer.querySelector('nb-card-footer')?.classList).toContain('layout-fill')
            expect(buttons()).toEqual(['Cancel', 'Save'])
        })

        it('should make fill buttons all as wide, side by side where they fit so, else each on a row of its own', async () => {
            void dialog.ask({
                title: 'How do you get home?',
                buttonLayout: 'fill',
                responses: [
                    { value: 'direct', text: 'Go', role: 'confirm' },
                    { value: 'share', text: 'Send my arrival time', role: 'other' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            await render()
            const confirm = overlayContainer.querySelector<HTMLElement>('nb-confirm-dialog')
            assert(confirm, 'no dialog')
            const frames = async () => {
                for (let frame = 0; frame < 3; frame++) {
                    await new Promise((resolve) => requestAnimationFrame(resolve))
                }
            }
            const boxes = () => ['Go', 'Send my arrival time', 'Cancel'].map((text) => button(text).getBoundingClientRect())

            // As wide as its content, with no limit: room for three of the widest.
            confirm.style.setProperty('max-width', 'none')
            await frames()
            const [go, share, cancel] = boxes()
            expect(share.width).toBeCloseTo(go.width, 0)
            expect(cancel.width).toBeCloseTo(go.width, 0)
            expect(new Set([go.top, share.top, cancel.top]).size).toBe(1)

            // Room for the three at their own widths, but not three of the widest: one above the other, the confirming one
            // on top, Cancel at the bottom.
            const footer = overlayContainer.querySelector<HTMLElement>('nb-card-footer')
            assert(footer, 'no footer')
            const natural = ['Go', 'Send my arrival time', 'Cancel'].map((text) => {
                const element = button(text)
                element.style.setProperty('flex', 'none')
                element.style.setProperty('width', 'max-content')
                const width = element.getBoundingClientRect().width
                element.style.removeProperty('flex')
                element.style.removeProperty('width')
                return width
            })
            const gaps = 2 * parseFloat(getComputedStyle(footer).columnGap)
            const own = natural.reduce((sum, width) => sum + width) + gaps
            const widest = 3 * Math.max(...natural) + gaps
            footer.style.setProperty('box-sizing', 'content-box')
            footer.style.setProperty('width', `${(own + widest) / 2}px`)
            await frames()
            const [goStacked, shareStacked, cancelStacked] = boxes()
            expect(goStacked.bottom).toBeLessThanOrEqual(shareStacked.top)
            expect(shareStacked.bottom).toBeLessThanOrEqual(cancelStacked.top)
            expect(goStacked.width).toBeCloseTo(shareStacked.width, 0)
            expect(cancelStacked.width).toBeCloseTo(shareStacked.width, 0)
        })

        it('should style each response by its role, and give each button its role\'s class', async () => {
            void dialog.ask(saveQuestion())
            await render()

            expect(button('Save').classList).toContain('status-primary')
            expect(button('Save').classList).toContain('appearance-filled')
            expect(button('Save').classList).toContain('response-confirm')
            expect(button("Don't save").classList).toContain('status-danger')
            expect(button("Don't save").classList).toContain('appearance-outline')
            expect(button("Don't save").classList).toContain('response-destructive')
            expect(button('Cancel').classList).toContain('status-basic')
            expect(button('Cancel').classList).toContain('response-cancel')
        })

        it('should take a response\'s own status and appearance', async () => {
            void dialog.ask({
                title: 'Save?',
                responses: [
                    { value: 1, text: 'Save', role: 'confirm', status: 'success', appearance: 'ghost' },
                    { value: 2, text: 'Cancel', role: 'cancel', status: 'primary', appearance: 'ghost' }
                ]
            })
            await render()

            expect(button('Save').classList).toContain('status-success')
            expect(button('Save').classList).toContain('appearance-ghost')
            expect(button('Cancel').classList).toContain('status-primary')
        })

        it('should focus Cancel by default, and mark its button as the default response', async () => {
            void dialog.ask(saveQuestion())
            await render()

            expect(document.activeElement).toBe(button('Cancel'))
            expect(button('Cancel').classList).toContain('response-default')
            expect(overlayContainer.querySelectorAll('.response-default').length).toBe(1)
        })

        it('should focus the confirming response with focusedButton: confirm', async () => {
            void dialog.ask(saveQuestion({ focusedButton: 'confirm' }))
            await render()

            expect(document.activeElement).toBe(button('Save'))
            expect(button('Save').classList).toContain('response-default')
        })

        it('should focus the confirming response with auto, unless it\'s destructive', async () => {
            void dialog.ask(saveQuestion({ focusedButton: 'auto' }))
            await render()
            expect(document.activeElement).toBe(button('Save'))
            await escape()

            void dialog.ask({
                title: 'Delete?',
                focusedButton: 'auto',
                responses: [
                    { value: true, text: 'Delete', role: 'destructive' },
                    { value: false, text: 'Keep', role: 'cancel' }
                ]
            })
            await render()
            expect(document.activeElement).toBe(button('Keep'))
        })

        it('should focus the dialog itself with focusedButton: none', async () => {
            void dialog.ask(saveQuestion({ focusedButton: 'none' }))
            await render()

            expect(document.activeElement).toBe(container())
            expect(overlayContainer.querySelector('.response-default')).toBeNull()
        })

        it('should run a response\'s action before it resolves, with the others disabled meanwhile', async () => {
            const done = new Subject<void>()
            const answer = dialog.ask({
                title: 'Save?',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm', action: () => done },
                    { value: 'discard', text: "Don't save", role: 'destructive' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            await render()
            button('Save').click()
            await render()

            expect(button('Save').getAttribute('aria-busy')).toBe('true')
            expect(button("Don't save").disabled).toBe(true)
            expect(button('Cancel').disabled).toBe(true)
            await escape()
            expect(overlayContainer.querySelector('nb-dialog-container')).not.toBeNull()

            done.next()
            done.complete()
            await expect(answer).resolves.toBe('save')
        })

        it('should stay open after a failed action and report the error', async () => {
            const error = new Error('Network down')
            const answer = dialog.ask({
                title: 'Save?',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm', action: () => Promise.reject(error) },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            await render()
            button('Save').click()
            await vi.waitFor(() => expect(errorHandler.handleError).toHaveBeenCalledWith(error))
            await render()

            expect(button('Cancel').disabled).toBe(false)
            button('Cancel').click()
            await expect(answer).resolves.toBe('cancel')
        })
    })

    describe('with stackFrom in provideNbConfirmDialog', () => {
        it('should take stackFrom from provideNbConfirmDialog', async () => {
            setup([provideNbConfirmDialog({ stackFrom: 3 })])
            void dialog.ask(saveQuestion())
            await render()

            expect(overlayContainer.querySelector('nb-card-footer')?.classList).toContain('layout-stack')
            expect(buttons()).toEqual(['Save', "Don't save", 'Cancel'])
        })

        it('should take confirm()\'s own stackFrom over the default', async () => {
            setup([provideNbConfirmDialog({ stackFrom: 3 })])
            void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', stackFrom: 2 })
            await render()

            expect(overlayContainer.querySelector('nb-card-footer')?.classList).toContain('layout-stack')
            expect(buttons()).toEqual(['Delete', 'Cancel'])
        })
    })

    describe('with sheet in provideNbConfirmDialog', () => {
        it('should show a confirmation as a dialog where dialogs are sheets', async () => {
            setup([provideNbDialog({ sheet: true }), provideNbConfirmDialog({ sheet: false })])
            void dialog.confirm({ title: 'Empty the cart?' })
            await settle()

            expect(container().classList).not.toContain('sheet')
        })

        it('should let the call\'s own config win over it', async () => {
            setup([provideNbConfirmDialog({ sheet: false })])
            void dialog.confirm({ title: 'Empty the cart?' }, { sheet: true })
            await settle()

            expect(container().classList).toContain('sheet')
        })

        it('should show a confirmation as a sheet where dialogs are, without it', async () => {
            setup([provideNbDialog({ sheet: true })])
            void dialog.confirm({ title: 'Empty the cart?' })
            await settle()

            expect(container().classList).toContain('sheet')
        })
    })

    describe('confirm with destructive', () => {
        it('should give the confirm button the destructive role, danger by default, and focus Cancel with auto', async () => {
            setup()
            void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', destructive: true, focusedButton: 'auto' })
            await render()

            expect(button('Delete').classList).toContain('response-destructive')
            expect(button('Delete').classList).toContain('status-danger')
            expect(button('Cancel').classList).toContain('response-cancel')
            expect(document.activeElement).toBe(button('Cancel'))
        })

        it('should focus the confirm button with auto when it isn\'t destructive', async () => {
            setup()
            void dialog.confirm({ title: 'Publish?', confirmText: 'Publish', focusedButton: 'auto' })
            await render()

            expect(document.activeElement).toBe(button('Publish'))
            expect(button('Publish').classList).toContain('response-confirm')
        })

        it('should take destructiveStatus from provideNbConfirmDialog, and the option\'s status over it', async () => {
            setup([provideNbConfirmDialog({ destructiveStatus: 'primary', focusedButton: 'auto' })])
            void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', destructive: true })
            await render()
            expect(button('Delete').classList).toContain('status-primary')
            expect(document.activeElement).toBe(button('Cancel'))
            await escape()

            void dialog.confirm({ title: 'Delete?', confirmText: 'Erase', destructive: true, status: 'warning' })
            await render()
            expect(button('Erase').classList).toContain('status-warning')
        })
    })

    describe('icons', () => {
        // Each icon's path names it, from a pack of the spec's own.
        const icons = () => TestBed.inject(NbIconLibraries).registerSvgPack('test', {
            bin: '<svg><path d="bin"/></svg>',
            check: '<svg><path d="check"/></svg>',
            cross: '<svg><path d="cross"/></svg>',
            box: '<svg><path d="box"/></svg>'
        })
        const icon = (text: string) => button(text).querySelector('nb-icon path')?.getAttribute('d')
        const withIcons = (providers = new Array<unknown>()) => {
            setup(providers)
            icons()
        }
        const respond = (responses: Array<NbDialogResponse<string>>) => ({ title: 'Delete the report?', responses })

        it('should show a response\'s icon before its text', async () => {
            withIcons()
            void dialog.ask(respond([
                { value: 'delete', text: 'Delete', role: 'destructive', icon: { icon: 'bin', pack: 'test' } },
                { value: 'cancel', text: 'Cancel', role: 'cancel' }
            ]))
            await settle()

            expect(icon('Delete')).toBe('bin')
            const delete_ = button('Delete')
            const iconElement = delete_.querySelector('nb-icon')
            assert(iconElement)
            // Before the text, in the reading order too.
            expect(delete_.firstElementChild).toBe(iconElement)
            expect(iconElement.getBoundingClientRect().right).toBeLessThanOrEqual(
                [...delete_.childNodes].reduce((left, node) => {
                    if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) {
                        return left
                    }
                    const range = document.createRange()
                    range.selectNodeContents(node)
                    return Math.min(left, range.getBoundingClientRect().left)
                }, Infinity) + 0.5
            )
            expect(button('Cancel').querySelector('nb-icon')).toBeNull()
        })

        it('should give confirm\'s buttons confirmIcon and cancelIcon', async () => {
            withIcons()
            void dialog.confirm({
                title: 'Delete?',
                confirmText: 'Delete',
                destructive: true,
                confirmIcon: { icon: 'bin', pack: 'test' },
                cancelIcon: { icon: 'cross', pack: 'test' }
            })
            await settle()

            expect(icon('Delete')).toBe('bin')
            expect(icon('Cancel')).toBe('cross')
        })

        it('should give each role its responseIcons icon where a response sets none, and none for \'\'', async () => {
            withIcons([provideNbConfirmDialog({
                responseIcons: {
                    confirm: { icon: 'check', pack: 'test' },
                    destructive: { icon: 'bin', pack: 'test' },
                    cancel: { icon: 'cross', pack: 'test' }
                }
            })])
            void dialog.ask(respond([
                { value: 'save', text: 'Save', role: 'confirm' },
                { value: 'delete', text: 'Delete', role: 'destructive', icon: { icon: 'box', pack: 'test' } },
                { value: 'archive', text: 'Archive', role: 'other' },
                { value: 'cancel', text: 'Cancel', role: 'cancel', icon: '' }
            ]))
            await settle()

            expect(icon('Save')).toBe('check')
            // A response's own icon wins over its role's.
            expect(icon('Delete')).toBe('box')
            // A role left out has none, and '' removes the role's.
            expect(button('Archive').querySelector('nb-icon')).toBeNull()
            expect(button('Cancel').querySelector('nb-icon')).toBeNull()
            await escape()

            await settle()

            void dialog.confirm({ title: 'Delete?', confirmText: 'Erase', cancelText: 'Keep', destructive: true, cancelIcon: '' })
            await settle()
            expect(icon('Erase')).toBe('bin')
            expect(button('Keep').querySelector('nb-icon')).toBeNull()
        })

        it('should give a role no icon with \'\' in responseIcons', async () => {
            withIcons([provideNbConfirmDialog({ responseIcons: { confirm: '', cancel: { icon: 'cross', pack: 'test' } } })])
            void dialog.confirm({ title: 'Publish?', confirmText: 'Publish' })
            await settle()

            expect(button('Publish').querySelector('nb-icon')).toBeNull()
            expect(icon('Cancel')).toBe('cross')
        })
    })

    describe('anchored', () => {
        let anchor: HTMLButtonElement

        beforeEach(() => {
            anchor = document.createElement('button')
            anchor.textContent = 'Empty cart'
            anchor.style.cssText = 'box-sizing: border-box; position: fixed; top: 100px; left: 300px; width: 120px; height: 32px;'
            document.body.appendChild(anchor)
        })

        afterEach(() => anchor.remove())

        it('should not show by the anchor with provideNbDialog({ anchored: false })', async () => {
            setup([provideNbDialog({ anchored: false })])
            void dialog.confirm({ title: 'Empty the cart?' }, { anchor })
            await settle()

            expect(container().classList).not.toContain('anchored')
        })

        it('should warn in dev mode of an anchor that isn\'t an element, and show the dialog without one', async () => {
            const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
            setup()
            // As a `viewChild` finds a component, without `read: ElementRef`.
            class NbButtonComponent2 {}
            void dialog.confirm({ title: 'Empty the cart?' }, { anchor: new NbButtonComponent2() as unknown as Element })
            await settle()

            expect(container().classList).not.toContain('anchored')
            expect(container().textContent).toContain('Empty the cart?')
            expect(errorHandler.handleError).not.toHaveBeenCalled()
            expect(warn).toHaveBeenCalledWith(
                'NbDialogService: a dialog\'s anchor is an element or an ElementRef, not a NbButtonComponent, so the dialog shows '
                + 'as one without an anchor. For a component\'s element, read it from the query: '
                + '`viewChild(\'saveButton\', { read: ElementRef })`.'
            )
            await escape()
            await settle()

            void dialog.confirm({ title: 'Empty the cart?' }, { anchor: 'cart' as unknown as Element })
            await settle()
            expect(warn).toHaveBeenLastCalledWith(expect.stringContaining('not a string, so'))
            await escape()
            await settle()

            // An element or an ElementRef of one is no warning.
            warn.mockClear()
            void dialog.confirm({ title: 'Empty the cart?' }, { anchor: new ElementRef(anchor) })
            await settle()
            expect(warn).not.toHaveBeenCalled()
        })

        describe('by default', () => {
            beforeEach(() => setup())

            it('should show by its anchor, below it by default', async () => {
                void dialog.confirm({ title: 'Empty the cart?' }, { anchor })
                await settle()

                const rect = container().getBoundingClientRect()
                expect(container().classList).toContain('anchored')
                expect(container().classList).toContain('arrow-top')
                expect(rect.top).toBeCloseTo(132 + 8, 0)
                // Centred on the anchor, with the arrow at its middle.
                expect(rect.left + rect.width / 2).toBeCloseTo(360, 0)
                expect(container().style.getPropertyValue('--nb-dialog-arrow-offset')).toBe(`${Math.round(360 - rect.left)}px`)
                expect(overlayContainer.querySelector('.overlay-backdrop')?.classList).toContain('nb-anchored-backdrop')
            })

            it('should take an ElementRef and the placement', async () => {
                void dialog.confirm({ title: 'Empty the cart?' }, { anchor: new ElementRef(anchor), anchorPlacement: 'end' })
                await settle()

                const rect = container().getBoundingClientRect()
                expect(container().classList).toContain('arrow-left')
                expect(rect.left).toBeCloseTo(420 + 8, 0)
            })

            it('should be dismissed by a click beside it, resolving to undefined, but not while an action runs', async () => {
                const answer = dialog.confirm({ title: 'Empty the cart?' }, { anchor })
                await settle();
                (overlayContainer.querySelector('.overlay-backdrop') as HTMLElement).click()
                await expect(answer).resolves.toBeUndefined()

                const done = new Subject<void>()
                const busy = dialog.confirm({ title: 'Empty the cart?', action: () => done }, { anchor })
                await settle()
                button('Confirm').click()
                await render();
                (overlayContainer.querySelector('.overlay-backdrop') as HTMLElement).click()
                await render()
                expect(overlayContainer.querySelector('nb-dialog-container')).not.toBeNull()
                done.complete()
                await expect(busy).resolves.toBe(true)
            })

            it('should keep Cancel', async () => {
                void dialog.confirm({ title: 'Empty the cart?' }, { anchor })
                await settle()

                expect(button('Cancel')).toBeTruthy()
            })

            it('should return the focus to the anchor', async () => {
                const other = document.createElement('input')
                document.body.appendChild(other)
                other.focus()
                const answer = dialog.confirm({ title: 'Empty the cart?' }, { anchor, anchored: false })
                await settle()
                expect(container().classList).not.toContain('anchored')
                button('Cancel').click()
                await answer
                await settle()

                expect(document.activeElement).toBe(anchor)
                other.remove()
            })

            it('should grow from the anchor, anchored or not', async () => {
                void dialog.confirm({ title: 'Empty the cart?' }, { anchor, anchored: false })
                await settle()

                const pane = container().parentElement
                assert(pane, 'no pane')
                const rect = pane.getBoundingClientRect()
                const [x, y] = pane.style.transformOrigin.split(' ').map(parseFloat)
                expect(Math.abs(rect.left + x - 360)).toBeLessThan(1.5)
                expect(Math.abs(rect.top + y - 116)).toBeLessThan(1.5)
            })

            it('should show a sheet as a sheet all the same', async () => {
                void dialog.confirm({ title: 'Empty the cart?' }, { anchor, sheet: true })
                await settle()

                expect(container().classList).toContain('sheet')
                expect(container().classList).not.toContain('anchored')
                expect(overlayContainer.querySelector('.nb-anchored-pane')).toBeNull()
            })

        })
    })
})
