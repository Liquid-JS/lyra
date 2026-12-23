import { assert } from 'vitest'
import { ErrorHandler } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { Subject } from 'rxjs'

import {
    NbDialogService,
    NbOverlayContainerAdapter,
    provideNbConfirmDialog,
    provideNbDialog,
    provideNbTheme
} from '@liquid-js/lyr-core'

describe('NbDialogService.ask', () => {
    let dialog: NbDialogService
    let overlayContainer: HTMLElement
    let errorHandler: { handleError: ReturnType<typeof vi.fn> }

    const render = async () => {
        TestBed.tick()
        await Promise.resolve()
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
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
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
})
