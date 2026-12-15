import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbTabsetComponent,
    NbTabComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-card class="card-padded">
      <nb-card-header>Departures</nb-card-header>
      <nb-tabset>
        <nb-tab tabTitle="Today">Today</nb-tab>
      </nb-tabset>
    </nb-card>
    <nb-card class="edge-to-edge">
      <nb-card-header>Departures</nb-card-header>
      <nb-tabset style="--tabset-content-padding: 0">
        <nb-tab tabTitle="Today">Today</nb-tab>
      </nb-tabset>
    </nb-card>
  `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbTabsetComponent, NbTabComponent]
})
class TabsetInCardHostComponent {}

describe('A tabset in a card', () => {
    it('should pad its content as the card does, or as the tabset is given', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(TabsetInCardHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const padding = (selector: string) => getComputedStyle(fixture.nativeElement.querySelector(`${selector} nb-tab`) as HTMLElement).padding
        const card = getComputedStyle(fixture.nativeElement.querySelector('.card-padded nb-card-header') as HTMLElement).padding
        expect(padding('.card-padded')).toBe(card)
        expect(padding('.edge-to-edge')).toBe('0px')
        fixture.nativeElement.remove()
    })
})
