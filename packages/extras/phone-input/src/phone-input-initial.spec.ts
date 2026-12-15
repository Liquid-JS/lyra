import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { provideNbTheme } from '@liquid-js/lyr-core'
import { NbPhoneInputComponent } from '@liquid-js/lyr-extras/phone-input'

@Component({
    template: `
    <form [formGroup]="form">
      <nb-phone-input formControlName="mobile" country="GB" />
    </form>
  `,
    imports: [ReactiveFormsModule, NbPhoneInputComponent]
})
class InitialHostComponent {
    readonly form = new FormGroup({ mobile: new FormControl('+447400123456') })
}

describe('A phone input with a value from the start', () => {
    it('should show it in its country\'s format', async () => {
        TestBed.configureTestingModule({ imports: [InitialHostComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(InitialHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement
        expect(input.value).toBe('07400 123456')
        fixture.destroy()
    })
})
