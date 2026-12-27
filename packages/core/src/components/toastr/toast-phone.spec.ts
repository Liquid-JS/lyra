import { Component, inject, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { page } from 'vitest/browser'

import { NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class: here the body's, as the toasts' overlay is outside the host.
    template: '',
    styleUrl: './toast-phone.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ToastPhoneHostComponent {
    readonly toastr = inject(NbToastrService)
}

// A short toast at the bottom start, as the window's width shows it.
async function showToast(...classes: string[]) {
    document.body.classList.add('nb-theme-default', ...classes)
    const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr()] }).createComponent(ToastPhoneHostComponent)
    fixture.detectChanges()
    fixture.componentInstance.toastr.show('Saved.', undefined, { duration: 0, position: 'bottom-start', hasIcon: false })
    fixture.detectChanges()
    await fixture.whenStable()
    await expect.poll(() => document.querySelector('nb-toast')).toBeTruthy()
    const box = (document.querySelector('nb-toast') as HTMLElement).getBoundingClientRect()
    fixture.destroy()
    return { left: box.left, width: box.width, bottom: window.innerHeight - box.bottom }
}

describe('A toast\'s margin and least width on a phone', () => {
    afterEach(async () => {
        document.body.classList.remove('nb-theme-default', 'toast-phone-host')
        await page.viewport(1280, 800)
    })

    it('should be the theme\'s own on a phone by default', async () => {
        await page.viewport(390, 844)
        expect(await showToast()).toEqual({ left: 8, width: 390 - 16, bottom: 8 })
    })

    it('should take the theme\'s small ones below the md breakpoint', async () => {
        await page.viewport(390, 844)
        expect(await showToast('toast-phone-host')).toEqual({ left: 8, width: 390 - 16, bottom: 8 })
    })

    it('should keep the theme\'s own from the md breakpoint up', async () => {
        await page.viewport(1280, 800)
        expect(await showToast('toast-phone-host')).toEqual({ left: 24, width: 320, bottom: 24 })
    })
})
