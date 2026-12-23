import { Component, inject, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbToastrConfig, NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class: here the body's, as the toasts' overlay is outside the host.
    template: '',
    styleUrl: './toast-buttons.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ToastButtonsHostComponent {
    readonly toastr = inject(NbToastrService)
}

describe('A toast\'s close button and actions', () => {
    let fixture: ReturnType<typeof TestBed.createComponent<ToastButtonsHostComponent>>

    async function show(variables: Record<string, string>, config: Partial<NbToastrConfig>) {
        document.body.classList.add('nb-theme-default')
        for (const [name, value] of Object.entries(variables)) {
            document.body.style.setProperty(`--${name}`, value)
        }
        fixture = TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr()] }).createComponent(ToastButtonsHostComponent)
        fixture.detectChanges()
        fixture.componentInstance.toastr.show('Website refresh was saved.', 'Saved', {
            duration: 0,
            closeButton: true,
            actions: [{ text: 'Undo' }],
            ...config
        })
        fixture.detectChanges()
        await fixture.whenStable()
        await expect.poll(() => document.querySelector('nb-toast .close-button')).toBeTruthy()
        const toast = document.querySelector('nb-toast') as HTMLElement
        const color = (selector: string) => getComputedStyle(toast.querySelector(selector) as HTMLElement).color
        return { title: color('.title'), action: color('.actions button'), close: color('.close-button') }
    }

    afterEach(() => {
        fixture.destroy()
        document.body.classList.remove('nb-theme-default')
        document.body.style.cssText = ''
    })

    it('should be light on a toast of a status\'s colour, as its text is', async () => {
        const { title, action, close } = await show({}, { status: 'success' })

        expect(title).toBe('rgb(255, 255, 255)')
        expect(action).toBe(title)
        expect(close).toBe(title)
    })

    it('should follow the toast\'s text where a theme draws a status\'s toast light, with dark text', async () => {
        const { title, action, close } = await show(
            { 'toastr-success-background-color': 'rgb(246, 246, 248)', 'toastr-success-text-color': 'rgb(20, 20, 20)' },
            { status: 'success' }
        )

        expect(title).toBe('rgb(20, 20, 20)')
        expect(action).toBe(title)
        expect(close).toBe(title)
    })

    it('should give a basic toast\'s close button its text colour and its actions the primary colour', async () => {
        const { title, action, close } = await show({ 'toastr-basic-text-color': 'rgb(230, 230, 230)' }, { status: 'basic' })

        expect(close).toBe(title)
        // Primary, as a link on the toast.
        expect(action).toBe('rgb(52, 105, 209)')
    })
})
