import { ApplicationRef } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { provideNbTheme } from '@liquid-js/lyr-core'

describe('provideNbTheme', () => {
    it('should listen to touches on the document, so Safari on a phone shows pressed states at the touch', () => {
        const listen = vi.spyOn(document, 'addEventListener')
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        TestBed.inject(ApplicationRef)

        expect(listen).toHaveBeenCalledWith('touchstart', expect.any(Function), { passive: true })
    })
})
