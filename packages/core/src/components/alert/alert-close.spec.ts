import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbAlertComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-alert status="success" closable class="default">Pledge added</nb-alert>
      <!-- An app's light success alert, as Windows' InfoBar is: dark text on a pale fill. -->
      <nb-alert status="success" closable class="light"
        style="--alert-success-background-color: rgb(223, 246, 221); --alert-success-text-color: rgb(16, 60, 16)">
        Pledge added
      </nb-alert>
      <nb-alert status="success" outline closable class="outline">Pledge added</nb-alert>
      <nb-alert status="success" appearance="outline" closable class="outline-input">Pledge added</nb-alert>
      <nb-alert status="danger" accent closable class="accent">Pledge removed</nb-alert>
      <div style="background: rgb(51, 102, 255)">
        <nb-alert status="control" outline closable class="outline-control">Pledge added</nb-alert>
      </div>
    </div>
  `,
    styleUrl: './alert-close.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbAlertComponent]
})
class AlertsHostComponent {}

describe('A filled alert\'s close button', () => {
    it('should take the alert\'s text colour, light on the default fill and dark on a pale one', async () => {
        TestBed.configureTestingModule({ imports: [AlertsHostComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(AlertsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const color = (selector: string) => getComputedStyle(fixture.nativeElement.querySelector(selector) as HTMLElement).color

        expect(color('.default .close')).toBe(color('.default'))
        expect(color('.light .close')).toBe('rgb(16, 60, 16)')
        fixture.destroy()
    })
})

describe('An outline or accent alert\'s close button', () => {
    it('should take the alert\'s text colour, whichever input sets the appearance', async () => {
        TestBed.configureTestingModule({ imports: [AlertsHostComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(AlertsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const color = (selector: string) => getComputedStyle(fixture.nativeElement.querySelector(selector) as HTMLElement).color

        for (const alert of ['.outline', '.outline-input', '.accent', '.outline-control']) {
            expect(color(`${alert} .close`), alert).toBe(color(alert))
        }
        expect(color('.outline .close')).not.toBe('rgb(255, 255, 255)')
        expect(color('.outline-control .close')).toBe('rgb(255, 255, 255)')
        fixture.destroy()
    })
})
