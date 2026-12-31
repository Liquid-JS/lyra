import { Component, inject } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbAlertComponent,
    NbComponentDefaults,
    NbIconLibraries,
    NbToastrService,
    provideNbComponentDefaults,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'

@Component({
    template: '<nb-alert status="info" closable>Saved</nb-alert>',
    imports: [NbAlertComponent]
})
class CloseIconHostComponent {
    readonly toastr = inject(NbToastrService)
}

describe('The close button of an alert and a toast', () => {
    let fixture: ReturnType<typeof TestBed.createComponent<CloseIconHostComponent>>

    async function render(defaults: NbComponentDefaults) {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbToastr(), provideNbComponentDefaults(defaults)] })
        TestBed.inject(NbIconLibraries).registerSvgPack('look', { dismiss: '<svg><path d="dismiss"/></svg>' })
        fixture = TestBed.createComponent(CloseIconHostComponent)
        fixture.detectChanges()
        fixture.componentInstance.toastr.show('Saved', 'Report', { duration: 0, closeButton: true })
        fixture.detectChanges()
        await fixture.whenStable()
        await expect.poll(() => document.querySelector('nb-toast .close-button nb-icon svg')).toBeTruthy()
        const path = (selector: string) => document.querySelector(`${selector} nb-icon path`)?.getAttribute('d')
        return { alert: path('nb-alert .close'), toast: path('nb-toast .close-button') }
    }

    afterEach(() => fixture.destroy())

    it('should show the defaults\' closeIcon, e.g. a platform look\'s', async () => {
        expect(await render({ closeIcon: { icon: 'dismiss', pack: 'look' } })).toEqual({ alert: 'dismiss', toast: 'dismiss' })
    })

    it('should show Lyra\'s close icon without one', async () => {
        const { alert, toast } = await render({})
        expect(alert).toMatch(/^M13\.41 12/)
        expect(toast).toBe(alert)
    })
})
