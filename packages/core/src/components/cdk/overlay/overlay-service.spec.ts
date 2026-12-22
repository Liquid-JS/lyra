import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbOverlayService } from './overlay-service'
import { NbComponentPortal, provideNbCdkAdapters } from '@liquid-js/lyr-core'

@Component({ template: 'Menu' })
class OverlayContentComponent {}

describe('NbOverlayService', () => {
    it('should add each of several classes given in one string to the pane and the backdrop', () => {
        TestBed.configureTestingModule({ providers: [provideNbCdkAdapters()] })
        const ref = TestBed.inject(NbOverlayService).create({
            panelClass: 'menu  wide',
            hasBackdrop: true,
            backdropClass: ['dim strong', 'sheet']
        })
        ref.attach(new NbComponentPortal(OverlayContentComponent))

        expect(Array.from(ref.overlayElement.classList)).toEqual(expect.arrayContaining(['menu', 'wide']))
        expect(Array.from(ref.backdropElement?.classList ?? [])).toEqual(expect.arrayContaining(['dim', 'strong', 'sheet']))
        ref.dispose()
    })
})
