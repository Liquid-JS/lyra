import { Component, inject, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

@Component({ template: '', styleUrl: './toast-buttons.spec.scss', encapsulation: ViewEncapsulation.None })
class ToastGhostActionsHostComponent {
    readonly toastr = inject(NbToastrService)
}

describe('A toast\'s ghost action', () => {
    afterEach(() => {
        TestBed.resetTestingModule()
        document.body.classList.remove('nb-theme-default')
    })

    it('should end its label where the message does, with a close button too, and sit its line on the padding', async () => {
        document.body.classList.add('nb-theme-default')
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr()] })
            .createComponent(ToastGhostActionsHostComponent)
        fixture.detectChanges()
        for (const closeButton of [false, true]) {
            fixture.componentInstance.toastr.show('Your file was moved to Archive.', 'Moved', {
                duration: 0, closeButton, actions: [{ text: 'Undo' }], hasIcon: false
            })
        }
        fixture.detectChanges()
        await fixture.whenStable()
        await expect.poll(() => document.querySelectorAll('nb-toast .actions button').length).toBe(2)
        await document.fonts.ready
        const ends = Array.from(document.querySelectorAll<HTMLElement>('nb-toast'), (toast) => {
            const box = toast.getBoundingClientRect()
            const style = getComputedStyle(toast)
            const button = toast.querySelector('.actions button') as HTMLElement
            const buttonBox = button.getBoundingClientRect()
            const label = buttonBox.right - parseFloat(getComputedStyle(button).paddingRight)
            const line = parseFloat(getComputedStyle(button).lineHeight)
            return {
                end: box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight) - label,
                bottom: box.bottom - parseFloat(style.borderBottomWidth) - parseFloat(style.paddingBottom) - (buttonBox.top + buttonBox.height / 2 + line / 2)
            }
        })
        for (const { end, bottom } of ends) {
            expect(Math.abs(end)).toBeLessThan(1.5)
            expect(Math.abs(bottom)).toBeLessThan(1.5)
        }
    })
})
