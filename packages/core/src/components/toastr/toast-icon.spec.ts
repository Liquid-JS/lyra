import { Component, inject, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class: here the body's, as the toasts' overlay is outside the host.
    template: '',
    styleUrl: './toast-icon.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ToastIconHostComponent {
    readonly toastr = inject(NbToastrService)
}

// The toast's icon box, its gap from the text and the icon's own size, in pixels.
async function showIcon(classes: string[] = [], message = 'Saved.') {
    document.body.classList.add('nb-theme-default', ...classes)
    const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr()] }).createComponent(ToastIconHostComponent)
    fixture.detectChanges()
    fixture.componentInstance.toastr.show(message, 'Done', { status: 'success', duration: 0 })
    fixture.detectChanges()
    await fixture.whenStable()
    await expect.poll(() => document.querySelector('nb-toast .icon-container nb-icon')).toBeTruthy()
    const container = document.querySelector('nb-toast .icon-container') as HTMLElement
    const icon = container.querySelector('nb-icon') as HTMLElement
    const box = container.getBoundingClientRect()
    const measured = {
        width: box.width,
        height: box.height,
        gap: parseFloat(getComputedStyle(container).marginRight),
        icon: icon.getBoundingClientRect().width
    }
    fixture.destroy()
    return measured
}

describe('A toast\'s icon', () => {
    afterEach(() => {
        document.body.classList.remove('nb-theme-default', 'toast-icon-small')
    })

    it('should be 24px in a 40px box, 20px from the text, by default', async () => {
        expect(await showIcon()).toEqual({ width: 40, height: 40, gap: 20, icon: 24 })
    })

    it('should take its size, its box\'s and its gap from the theme', async () => {
        expect(await showIcon(['toast-icon-small'])).toEqual({ width: 16, height: 16, gap: 12, icon: 16 })
    })

    it('should keep its size beside a message that wraps', async () => {
        const message = 'Website refresh was moved to the archive, with its pages, drafts, comments and scheduled posts.'
        expect(await showIcon(['toast-icon-small'], message)).toEqual({ width: 16, height: 16, gap: 12, icon: 16 })
    })
})
