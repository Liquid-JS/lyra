import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" dir="ltr" style="width: 30rem">
      <nb-list class="alone">
        <nb-list-item>One</nb-list-item>
        <nb-list-item>Two</nb-list-item>
        <nb-list-item>Three</nb-list-item>
      </nb-list>
      <nb-card>
        <nb-card-header>Fruit</nb-card-header>
        <nb-list class="in-card">
          <nb-list-item>One</nb-list-item>
          <nb-list-item>Two</nb-list-item>
          <nb-list-item>Three</nb-list-item>
        </nb-list>
      </nb-card>
      <nb-card>
        <nb-card-header>Orders</nb-card-header>
        <nb-card-body>
          <nb-list class="in-body">
            <nb-list-item>One</nb-list-item>
          </nb-list>
          <nb-card>
            <nb-card-header>Vegetables</nb-card-header>
            <nb-list class="in-nested-card">
              <nb-list-item>One</nb-list-item>
            </nb-list>
          </nb-card>
        </nb-card-body>
      </nb-card>
    </div>
  `,
    styleUrl: './list-item-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent]
})
class ListInCardHostComponent {}

describe('nb-list in a card', () => {
    async function borders(list: string) {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(
            ListInCardHostComponent
        )
        fixture.detectChanges()
        await fixture.whenStable()
        const items = [...(fixture.nativeElement as HTMLElement).querySelectorAll(`.${list} nb-list-item`)]
        return items.map((item) => {
            const style = getComputedStyle(item)
            return [style.borderTopWidth, style.borderBottomWidth]
        })
    }

    it('should divide its items, with the card\'s border and header around it', async () => {
        expect(await borders('in-card')).toEqual([
            ['0px', '1px'],
            ['0px', '1px'],
            ['0px', '0px']
        ])
    })

    it('should keep its own lines above and under it elsewhere', async () => {
        expect(await borders('alone')).toEqual([
            ['1px', '1px'],
            ['0px', '1px'],
            ['0px', '1px']
        ])
    })

    it('should start its items where the card\'s header text does, also in a card in another card\'s body', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(
            ListInCardHostComponent
        )
        fixture.detectChanges()
        await fixture.whenStable()
        const padding = (list: string) =>
            getComputedStyle((fixture.nativeElement as HTMLElement).querySelector(`.${list} nb-list-item`) as HTMLElement)
                .paddingLeft
        expect(padding('in-card')).not.toBe('0px')
        expect(padding('in-nested-card')).toBe(padding('in-card'))
        // In a body, where the body's text starts.
        expect(padding('in-body')).toBe('0px')
    })
})
