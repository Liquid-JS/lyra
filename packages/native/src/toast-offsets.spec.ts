import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbOverlayContainerAdapter, NbToastrService, provideNbTheme, provideNbToastr } from '@liquid-js/lyr-core'

// Only loads the looks' styles.
@Component({
    template: '',
    styleUrl: './toast-offsets.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class StylesComponent {}

/** The bottom of a toast at the bottom centre, under the theme, with `toastr-offset` as given. */
async function toastBottom(theme: string, offset: string) {
    TestBed.resetTestingModule()
    TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr()] })
    const styles = TestBed.createComponent(StylesComponent)
    const overlayContainer = document.createElement('div')
    overlayContainer.classList.add(`nb-theme-${theme}`)
    overlayContainer.style.setProperty('--toastr-offset', offset)
    document.body.appendChild(overlayContainer)
    TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

    TestBed.inject(NbToastrService).show('Saved', '', { position: 'bottom-center', duration: 0 })
    TestBed.tick()
    await new Promise((resolve) => setTimeout(resolve, 50))
    document.getAnimations().forEach((animation) => animation.finish())

    const toast = overlayContainer.querySelector('nb-toast') as HTMLElement
    const bottom = toast.getBoundingClientRect().bottom

    TestBed.inject(NbOverlayContainerAdapter).clearContainer()
    overlayContainer.remove()
    styles.destroy()
    return bottom
}

describe('A look\'s toasts at the bottom centre', () => {
    for (const theme of ['gnome', 'kde']) {
        it(`should keep toastr-offset as a padding in the ${theme} look, with its own room besides`, async () => {
            const alone = await toastBottom(theme, '2rem')
            // The offset's bottom alone, as the toasts' docs give it, e.g. above a bar of the app's own.
            expect(await toastBottom(theme, '0 0 2rem')).toBeCloseTo(alone, 0)
            expect(await toastBottom(theme, '0')).toBeCloseTo(alone + 32, 0)
        })
    }
})
