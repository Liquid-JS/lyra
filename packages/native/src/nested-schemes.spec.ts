import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { NbCardComponent, NbCardBodyComponent, provideNbTheme } from '@liquid-js/lyr-core'

// A card in each scheme of the look, and one in a part of each page that's in the other scheme by the theme's class.
@Component({
    template: `
    @for (theme of themes; track theme.page) {
      <div [class]="'nb-theme-' + theme.page" [attr.data-theme]="theme.page">
        <nb-card class="page"><nb-card-body>On the page</nb-card-body></nb-card>
        <div [class]="'nb-theme-' + theme.part">
          <nb-card class="part"><nb-card-body>In the other scheme</nb-card-body></nb-card>
        </div>
      </div>
    }
  `,
    styleUrl: './nested-schemes.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCardComponent, NbCardBodyComponent]
})
class NestedSchemesComponent {
    readonly themes = [
        { page: 'android', part: 'android-dark' },
        { page: 'android-dark', part: 'android' }
    ]
}

describe('A part of a page in the other scheme, by its theme\'s class', () => {
    it('should take that theme\'s colours, as a page in it does', () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NestedSchemesComponent)
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const card = (theme: string, part: string) => {
            const found = element.querySelector(`[data-theme="${theme}"] nb-card.${part}`)
            assert(found, `no ${part} card in ${theme}`)
            const style = getComputedStyle(found)
            return [style.backgroundColor, style.color]
        }
        expect(card('android', 'page')).not.toEqual(card('android-dark', 'page'))
        expect(card('android', 'part')).toEqual(card('android-dark', 'page'))
        expect(card('android-dark', 'part')).toEqual(card('android', 'page'))
    })
})
