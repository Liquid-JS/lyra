import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCheckboxComponent, NbRadioComponent, NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

// The controls on a page whose markup says no direction, e.g. one without `<nb-layout>`, which sets it.
@Component({
    template: `
    <div class="nb-theme-default">
      <nb-checkbox>Label</nb-checkbox>
      <nb-radio name="radio">Label</nb-radio>
      <nb-toggle class="off">Off</nb-toggle>
      <nb-toggle class="on" [checked]="true">On</nb-toggle>
    </div>
  `,
    styleUrl: './no-dir-controls.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCheckboxComponent, NbRadioComponent, NbToggleComponent]
})
class NoDirComponent {}

describe('Checkboxes, radios and switches without a dir attribute', () => {
    let element: HTMLElement
    let documentDir: string

    beforeEach(async () => {
        // A layout an earlier spec showed set the page's direction, which this page doesn't have.
        documentDir = document.documentElement.dir
        document.documentElement.removeAttribute('dir')
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NoDirComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => {
        element.remove()
        if (documentDir) {
            document.documentElement.dir = documentDir
        }
    })

    const rect = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()

    it('should be on a page without a direction', () => {
        expect(element.closest('[dir]')).toBeNull()
    })

    it('should move a switch\'s knob to the track\'s end when it turns on', () => {
        const off = { track: rect('nb-toggle.off .toggle'), knob: rect('nb-toggle.off .toggle-switcher') }
        const on = { track: rect('nb-toggle.on .toggle'), knob: rect('nb-toggle.on .toggle-switcher') }
        expect(on.track.right - on.knob.right).toBe(off.knob.left - off.track.left)
        expect(on.knob.left - on.track.left).toBeGreaterThan(off.knob.left - off.track.left)
    })

    // Where the label's words start: its box starts at the control and holds the gap as padding.
    const words = (selector: string) => {
        const range = document.createRange()
        range.selectNodeContents(element.querySelector(selector) as HTMLElement)
        return range.getBoundingClientRect()
    }

    it('should keep the label apart from its checkbox, radio and switch', () => {
        expect(words('nb-checkbox .text').left - rect('nb-checkbox .custom-checkbox').right).toBeGreaterThan(4)
        expect(words('nb-radio .text').left - rect('nb-radio .outer-circle').right).toBeGreaterThan(4)
        expect(words('nb-toggle.off .text').left - rect('nb-toggle.off .toggle').right).toBeGreaterThan(4)
    })
})
