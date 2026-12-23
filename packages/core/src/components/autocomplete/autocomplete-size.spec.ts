import { Component, signal } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

import {
    NbComponentSize,
    NbInputDirective,
    provideNbComponentDefaults,
    NbAutocompleteComponent,
    NbAutocompleteDirective,
    NbOptionComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <input nbInput [fieldSize]="fieldSize()" [nbAutocomplete]="auto" />
    <nb-autocomplete #auto [size]="size()">
      <nb-option value="one">One</nb-option>
    </nb-autocomplete>
    <input class="plain" [nbAutocomplete]="plain" />
    <nb-autocomplete #plain>
      <nb-option value="two">Two</nb-option>
    </nb-autocomplete>
  `,
    imports: [NbAutocompleteComponent, NbAutocompleteDirective, NbOptionComponent, NbInputDirective]
})
class AutocompleteSizeHostComponent {
    readonly fieldSize = signal<NbComponentSize | undefined>(undefined)
    readonly size = signal<NbComponentSize | undefined>(undefined)
}

describe('nb-autocomplete size', () => {
    let fixture: ComponentFixture<AutocompleteSizeHostComponent>

    const list = () => document.querySelector('nb-option-list')
    const open = async (selector: string) => {
        const input = fixture.nativeElement.querySelector(selector) as HTMLInputElement
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
        fixture.detectChanges()
        await expect.poll(list).toBeTruthy()
    }

    beforeEach(() => {
        fixture = TestBed.configureTestingModule({
            imports: [AutocompleteSizeHostComponent],
            providers: [provideNbTheme(), provideNbComponentDefaults({ input: { size: 'small' } })]
        }).createComponent(AutocompleteSizeHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
    })

    afterEach(() => {
        fixture.destroy()
        document.querySelectorAll('.cdk-overlay-container').forEach((container) => container.remove())
    })

    it('should match the field it is attached to, as it changes, unless it has a size', async () => {
        await open('input[nbInput]')
        expect(list()?.classList).toContain('size-small')

        fixture.componentInstance.fieldSize.set('large')
        fixture.detectChanges()
        expect(list()?.classList).toContain('size-large')

        fixture.componentInstance.size.set('tiny')
        fixture.detectChanges()
        expect(list()?.classList).toContain('size-tiny')
    })

    it('should take the app\'s size for fields on an input that is not a field', async () => {
        await open('input.plain')
        expect(list()?.classList).toContain('size-small')
    })
})

@Component({
    template: `
    <form style="display: grid; grid-template-columns: 100px 100px; gap: 0">
      <input class="person" [nbAutocomplete]="people" />
      <nb-autocomplete #people>
        <nb-option value="ann">Ann</nb-option>
      </nb-autocomplete>
      <input class="amount" />
    </form>
  `,
    imports: [NbAutocompleteComponent, NbAutocompleteDirective, NbOptionComponent]
})
class AutocompleteInGridComponent {}

describe('nb-autocomplete in a layout', () => {
    it('should take no room where it is placed, e.g. no cell of a grid', () => {
        const fixture = TestBed.configureTestingModule({ imports: [AutocompleteInGridComponent], providers: [provideNbTheme()] })
            .createComponent(AutocompleteInGridComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        const element: HTMLElement = fixture.nativeElement
        const left = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect().left

        expect(left('.amount') - left('.person')).toBe(100)
        fixture.destroy()
    })
})
