import { assert } from 'vitest'
import { Component, ErrorHandler, inject, Service } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { userEvent } from 'vitest/browser'
import { Subject } from 'rxjs'

import {
    NbDialogService,
    NbLayoutDirection,
    NbLayoutDirectionService,
    NbOverlayContainerAdapter,
    NbViewportRulerAdapter,
    provideNbConfirmDialog,
    provideNbTheme,
    provideNbDialog
} from '@liquid-js/lyr-core'

@Service({ autoProvided: false })
class NbViewportRulerMockAdapter extends NbViewportRulerAdapter {
    override getViewportSize(): Readonly<{ width: number, height: number }> {
        return { width: 1600, height: 900 }
    }
    override getViewportScrollPosition(): { left: number, top: number } {
        return { left: 0, top: 0 }
    }
}

describe('NbDialogService.confirm', () => {
    let dialog: NbDialogService
    let overlayContainer: HTMLElement
    let errorHandler: { handleError: ReturnType<typeof vi.fn> }

    const render = async () => {
        TestBed.tick()
        await Promise.resolve()
    }
    const container = () => {
        const element = overlayContainer.querySelector('nb-dialog-container')
        assert(element, 'dialog not rendered')
        return element
    }
    const button = (text: string) => {
        const found = [...overlayContainer.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)
        assert(found, `no ${text} button`)
        return found
    }
    const escape = async () => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        await render()
    }

    const setup = (providers = new Array<unknown>()) => {
        errorHandler = { handleError: vi.fn() }
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbDialog(),
                { provide: ErrorHandler, useValue: errorHandler },
                { provide: NbViewportRulerAdapter, useClass: NbViewportRulerMockAdapter },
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

        it('should show the title, message and buttons as an alert dialog', async () => {
            void dialog.confirm({ title: 'Delete the invoice?', message: "It can't be restored." })
            await render()

            expect(container().getAttribute('role')).toBe('alertdialog')
            expect(container().getAttribute('aria-modal')).toBe('true')
            const title = document.getElementById(container().getAttribute('aria-labelledby') ?? '')
            const message = document.getElementById(container().getAttribute('aria-describedby') ?? '')
            expect(title?.textContent?.trim()).toBe('Delete the invoice?')
            expect(message?.textContent?.trim()).toBe("It can't be restored.")
            // The texts take their own direction, without changing how they're aligned in the dialog.
            expect(title?.hasAttribute('dir')).toBe(false)
            expect(title?.querySelector('[dir="auto"]')?.textContent).toBe('Delete the invoice?')
            expect(message?.hasAttribute('dir')).toBe(false)
            expect(message?.querySelector('[dir="auto"]')?.textContent).toBe("It can't be restored.")
            expect(button('Confirm').classList).toContain('status-primary')
            expect(button('Cancel')).toBeTruthy()
        })

        it('should be up to 32rem wide, or as wide as an app\'s own max-width', async () => {
            void dialog.confirm({ title: 'Leave?', message: 'A message long enough to take the room it is given. '.repeat(8) })
            await render()
            const confirm = overlayContainer.querySelector('nb-confirm-dialog')
            assert(confirm, 'no confirm dialog')
            expect(getComputedStyle(confirm).maxWidth).toBe('512px')

            const narrower = document.createElement('style')
            narrower.textContent = 'nb-confirm-dialog { max-width: 20rem; }'
            document.head.appendChild(narrower)
            expect(getComputedStyle(confirm).maxWidth).toBe('320px')
            narrower.remove()
        })

        it('should focus the cancel button', async () => {
            void dialog.confirm({ title: 'Leave?' })
            await render()

            expect(document.activeElement).toBe(button('Cancel'))
        })

        it('should not describe the dialog without a message', async () => {
            void dialog.confirm({ title: 'Leave?' })
            await render()

            expect(container().hasAttribute('aria-describedby')).toBe(false)
        })

        it('should resolve to true when confirmed', async () => {
            const result = dialog.confirm({ title: 'Leave?' })
            await render()
            button('Confirm').click()

            await expect(result).resolves.toBe(true)
            expect(overlayContainer.querySelector('nb-dialog-container')).toBeNull()
        })

        it('should resolve to false when cancelled with the button, and to undefined with Escape', async () => {
            const cancelled = dialog.confirm({ title: 'Leave?' })
            await render()
            button('Cancel').click()
            await expect(cancelled).resolves.toBe(false)

            const escaped = dialog.confirm({ title: 'Leave?' })
            await render()
            await escape()
            await expect(escaped).resolves.toBeUndefined()
        })

        it('should use the given texts and status', async () => {
            void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', cancelText: 'Keep', status: 'danger' })
            await render()

            expect(button('Delete').classList).toContain('status-danger')
            expect(button('Keep')).toBeTruthy()
        })

        it('should stay open and busy while the action runs, then close', async () => {
            const done = new Subject<void>()
            const result = dialog.confirm({ title: 'Delete?', action: () => done })
            await render()
            button('Confirm').click()
            await render()

            expect(button('Confirm').getAttribute('aria-busy')).toBe('true')
            expect(button('Cancel').disabled).toBe(true)
            await escape()
            expect(overlayContainer.querySelector('nb-dialog-container')).not.toBeNull()

            done.next()
            done.complete()

            await expect(result).resolves.toBe(true)
        })

        it('should stay open after a failed action and report the error', async () => {
            const error = new Error('Network down')
            const action = vi.fn().mockRejectedValueOnce(error).mockResolvedValueOnce(undefined)
            const result = dialog.confirm({ title: 'Delete?', action })
            await render()

            button('Confirm').click()
            await vi.waitFor(() => expect(errorHandler.handleError).toHaveBeenCalledWith(error))
            await render()

            expect(overlayContainer.querySelector('nb-dialog-container')).not.toBeNull()
            expect(button('Confirm').hasAttribute('aria-busy')).toBe(false)
            expect(button('Cancel').disabled).toBe(false)

            button('Confirm').click()

            await expect(result).resolves.toBe(true)
            expect(action).toHaveBeenCalledTimes(2)
        })

        it('should not close on a backdrop click', async () => {
            void dialog.confirm({ title: 'Leave?' })
            await render();
            (overlayContainer.querySelector('.overlay-backdrop') as HTMLElement).click()
            await render()

            expect(overlayContainer.querySelector('nb-dialog-container')).not.toBeNull()
        })
    })

    describe('with provided defaults', () => {
        beforeEach(() => setup([provideNbConfirmDialog({ confirmText: 'Potrdi', cancelText: 'Prekliči' })]))

        it('should use them', async () => {
            void dialog.confirm({ title: 'Odstranim?' })
            await render()

            expect(button('Potrdi').classList).toContain('status-primary')
            expect(button('Prekliči')).toBeTruthy()
        })
    })

    describe('buttons', () => {
        const buttons = () => [...overlayContainer.querySelectorAll('nb-card-footer button')].map((b) => b.textContent?.trim())
        const layout = () => {
            const footer = overlayContainer.querySelector('nb-card-footer')
            assert(footer, 'no footer')
            return footer
        }
        // The footer's content box, inside its padding.
        const contentRight = () => layout().getBoundingClientRect().right - parseFloat(getComputedStyle(layout()).paddingRight)
        const contentWidth = () => contentRight() - layout().getBoundingClientRect().left - parseFloat(getComputedStyle(layout()).paddingLeft)
        // A message long enough to make the dialog as wide as it gets.
        const message = 'The project and its tasks will be deleted, and everyone it was shared with loses it. '.repeat(3)

        describe('by default', () => {
            beforeEach(() => setup())

            it('should put an outline cancel button first, then a filled confirm button, at the end', async () => {
                void dialog.confirm({ title: 'Delete?' })
                await render()

                expect(buttons()).toEqual(['Cancel', 'Confirm'])
                expect(button('Cancel').classList).toContain('appearance-outline')
                expect(button('Cancel').classList).toContain('status-basic')
                expect(button('Confirm').classList).toContain('appearance-filled')
                expect(getComputedStyle(layout()).flexDirection).toBe('row')
                expect(button('Confirm').getBoundingClientRect().right).toBeCloseTo(contentRight(), 0)
                expect(button('Cancel').getBoundingClientRect().right).toBeLessThan(button('Confirm').getBoundingClientRect().left)
                expect(overlayContainer.querySelector('nb-card-header nb-icon')).toBeNull()
            })

            it('should take each button\'s appearance and status', async () => {
                void dialog.confirm({
                    title: 'Delete?',
                    confirmText: 'Delete',
                    status: 'danger',
                    confirmAppearance: 'ghost',
                    cancelAppearance: 'ghost',
                    cancelStatus: 'primary'
                })
                await render()

                expect(button('Delete').classList).toContain('appearance-ghost')
                expect(button('Delete').classList).toContain('status-danger')
                expect(button('Cancel').classList).toContain('appearance-ghost')
                expect(button('Cancel').classList).toContain('status-primary')
            })

            it('should show an icon before the title', async () => {
                void dialog.confirm({ title: 'Delete?', icon: { icon: 'alert-triangle-outline', pack: 'essentials', status: 'warning' } })
                await render()

                const icon = overlayContainer.querySelector('nb-card-header nb-icon')
                expect(icon?.classList).toContain('status-warning')
                expect(icon?.nextElementSibling?.textContent).toBe('Delete?')
            })

            it('should put the confirm button first with confirm-first, on the start side', async () => {
                void dialog.confirm({ title: 'Delete?', message, confirmText: 'Delete', buttonOrder: 'confirm-first' })
                await render()

                expect(buttons()).toEqual(['Delete', 'Cancel'])
                expect(button('Delete').getBoundingClientRect().right).toBeLessThan(button('Cancel').getBoundingClientRect().left)
                expect(button('Cancel').getBoundingClientRect().right).toBeCloseTo(contentRight(), 0)
            })

            it('should mirror the buttons right to left', async () => {
                TestBed.inject(NbLayoutDirectionService).setDirection(NbLayoutDirection.RTL)
                void dialog.confirm({ title: 'Delete?', message, confirmText: 'Delete', buttonOrder: 'confirm-first' })
                await render()

                expect(button('Delete').getBoundingClientRect().left).toBeGreaterThan(button('Cancel').getBoundingClientRect().right)
                expect(button('Cancel').getBoundingClientRect().left)
                    .toBeCloseTo(layout().getBoundingClientRect().left + parseFloat(getComputedStyle(layout()).paddingLeft), 0)
            })

            it('should share the row\'s width with fill', async () => {
                void dialog.confirm({ title: 'Delete?', message, confirmText: 'Delete', buttonLayout: 'fill' })
                await render()

                const [cancel, confirm] = [button('Cancel').getBoundingClientRect(), button('Delete').getBoundingClientRect()]
                expect(confirm.width).toBeCloseTo(cancel.width, 0)
                expect(confirm.top).toBe(cancel.top)
                expect(cancel.width + 8 + confirm.width).toBeCloseTo(contentWidth(), 0)
            })

            for (const buttonOrder of ['cancel-first', 'confirm-first'] as const) {
                it(`should give each button a row of its own with fill, where they don't fit side by side, the confirming one on top (${buttonOrder})`, async () => {
                    void dialog.confirm({ title: 'Delete?', confirmText: 'Delete everything in this project', buttonLayout: 'fill', buttonOrder })
                    await render()
                    // Narrower than the two buttons side by side.
                    const confirm = overlayContainer.querySelector<HTMLElement>('nb-confirm-dialog')
                    confirm?.style.setProperty('max-width', '16rem')

                    expect(button('Cancel').getBoundingClientRect().top)
                        .toBeGreaterThan(button('Delete everything in this project').getBoundingClientRect().bottom)
                    expect(button('Cancel').getBoundingClientRect().width).toBeCloseTo(contentWidth(), 0)
                })
            }

            it('should stack the buttons at full width with stack', async () => {
                void dialog.confirm({ title: 'Delete?', message, confirmText: 'Delete', buttonLayout: 'stack', buttonOrder: 'confirm-first' })
                await render()

                expect(button('Delete').getBoundingClientRect().width).toBeCloseTo(contentWidth(), 0)
                expect(button('Cancel').getBoundingClientRect().width).toBeCloseTo(contentWidth(), 0)
                expect(button('Delete').getBoundingClientRect().bottom).toBeLessThan(button('Cancel').getBoundingClientRect().top)
            })

            it('should focus the confirm button with focusedButton', async () => {
                void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', focusedButton: 'confirm' })
                await render()

                expect(document.activeElement).toBe(button('Delete'))
            })

            it('should focus the cancel button wherever it is', async () => {
                void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', buttonOrder: 'confirm-first' })
                await render()

                expect(document.activeElement).toBe(button('Cancel'))
            })
        })

        describe('with provided defaults', () => {
            beforeEach(() => setup([provideNbConfirmDialog({
                buttonOrder: 'confirm-first',
                buttonLayout: 'stack',
                cancelAppearance: 'ghost',
                focusedButton: 'confirm'
            })]))

            it('should use them', async () => {
                void dialog.confirm({ title: 'Delete?', confirmText: 'Delete' })
                await render()

                expect(buttons()).toEqual(['Delete', 'Cancel'])
                expect(getComputedStyle(layout()).flexDirection).toBe('column')
                expect(button('Cancel').classList).toContain('appearance-ghost')
                expect(document.activeElement).toBe(button('Delete'))
            })

            it('should let the options override them', async () => {
                void dialog.confirm({ title: 'Delete?', confirmText: 'Delete', buttonOrder: 'cancel-first', buttonLayout: 'end' })
                await render()

                expect(buttons()).toEqual(['Cancel', 'Delete'])
                expect(getComputedStyle(layout()).flexDirection).toBe('row')
            })
        })
    })

    describe('opened by a click', () => {
        @Component({
            selector: 'nb-confirm-opener',
            template: '<input class="name" /><button type="button" class="opener" (click)="open()">Delete</button>'
        })
        class OpenerComponent {
            readonly dialogs = inject(NbDialogService)
            open() {
                void this.dialogs.confirm({ title: 'Delete?' })
            }
        }

        const open = async (how: () => Promise<void>) => {
            const fixture = TestBed.createComponent(OpenerComponent)
            document.body.appendChild(fixture.nativeElement)
            fixture.detectChanges()
            const element = fixture.nativeElement as HTMLElement
            await how.call(element)
            await new Promise((resolve) => setTimeout(resolve, 100))
            expect(document.activeElement).toBe(button('Cancel'))
            const ring = button('Cancel').matches(':focus-visible')
            await userEvent.keyboard('{Escape}')
            fixture.destroy()
            return ring
        }

        beforeEach(() => setup())

        it('should not show the focus ring on the button it focuses, even after the keyboard was used', async () => {
            expect(await open(async function (this: HTMLElement) {
                await userEvent.click(this.querySelector('.name') as HTMLElement)
                await userEvent.keyboard('Jane{Tab}')
                await userEvent.click(this.querySelector('.opener') as HTMLElement)
            })).toBe(false)
        })

        it('should show it when opened by the keyboard', async () => {
            expect(await open(async function (this: HTMLElement) {
                (this.querySelector('.opener') as HTMLElement).focus()
                await userEvent.keyboard('{Enter}')
            })).toBe(true)
        })
    })
})
