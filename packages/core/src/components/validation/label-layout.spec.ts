import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { FormControl, ReactiveFormsModule } from '@angular/forms'

import { NbInputDirective, NbValidationDirective, NbLabelComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <label nbLabel class="above" [for]="email">Email</label>
      <input nbInput [formControl]="control" nbValidation #email="nbValidation" />
      <div class="row">
        <label nbLabel class="beside" [for]="name">Name</label>
        <input nbInput [formControl]="control" nbValidation #name="nbValidation" />
      </div>
    </div>
  `,
    // A form that puts a label beside its control, with its own CSS.
    styles: '.row .label { display: inline; margin: 0; }',
    styleUrl: './label-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [ReactiveFormsModule, NbInputDirective, NbValidationDirective, NbLabelComponent]
})
class LabelLayoutHostComponent {
    readonly control = new FormControl('')
}

describe('An nbLabel', () => {
    it('should sit above its control, label-margin from it, unless a form lays it out otherwise', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(LabelLayoutHostComponent)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const above = getComputedStyle(element.querySelector('.above') as HTMLElement)
        expect(above.display).toBe('block')
        expect(above.marginBottom).toBe('4px')
        ;(element.querySelector('.nb-theme-default') as HTMLElement).style.setProperty('--label-margin', '0 0 0.5rem')
        expect(getComputedStyle(element.querySelector('.above') as HTMLElement).marginBottom).toBe('8px')
        expect(getComputedStyle(element.querySelector('.beside') as HTMLElement).display).toBe('inline')
    })
})
