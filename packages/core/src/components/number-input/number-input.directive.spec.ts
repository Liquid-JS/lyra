import { Component, signal, viewChild } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { form, FormField } from '@angular/forms/signals'

import {
    NbNumberInputDirective,
    provideNbValidation,
    nbValidationParam,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <input nbInput
      nbNumberInput
      [scale]="scale()"
      [min]="min()"
      max="100"
      step="any"
      [formControl]="control" />
  `,
    imports: [NbInputDirective, NbNumberInputDirective, ReactiveFormsModule]
})
class NumberInputHostComponent {
    readonly scale = signal(100)
    readonly min = signal(0)
    readonly control = new FormControl<number | null>(0.5)
}

describe('NbNumberInputDirective', () => {
    let fixture: ComponentFixture<NumberInputHostComponent>
    let host: NumberInputHostComponent
    let input: HTMLInputElement

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const type = (text: string) => {
        input.value = text
        input.dispatchEvent(new Event('input'))
    }

    beforeEach(async () => {
        fixture = TestBed.createComponent(NumberInputHostComponent)
        host = fixture.componentInstance
        await render()
        input = fixture.nativeElement.querySelector('input')
    })

    it('should be a number input with its limits', () => {
        expect(input.type).toBe('number')
        expect(input.min).toBe('0')
        expect(input.max).toBe('100')
        expect(input.step).toBe('any')
    })

    it('should show the value at its scale', () => {
        expect(input.value).toBe('50')
    })

    it('should write what is entered at its scale, without floating point noise', () => {
        type('7')
        expect(host.control.value).toBe(0.07)

        type('33.3')
        expect(host.control.value).toBe(0.333)

        host.control.setValue(0.07)
        expect(input.value).toBe('7')
    })

    it('should write null for an empty input, and empty the input for null', () => {
        type('')
        expect(host.control.value).toBeNull()

        host.control.setValue(0.2)
        host.control.setValue(null)
        expect(input.value).toBe('')
    })

    it('should leave text that shows the value as it is', () => {
        type('50.0')
        host.control.setValue(0.5)

        expect(input.value).toBe('50.0')
    })

    it('should show the value again when its scale changes', async () => {
        host.scale.set(180 / Math.PI)
        host.control.setValue(Math.PI / 2)
        await render()
        expect(input.value).toBe('90')

        host.scale.set(1)
        await render()
        // To 12 significant digits.
        expect(input.value).toBe('1.57079632679')
    })

    it('should validate the limits in the units it shows', async () => {
        expect(host.control.errors).toBeNull()

        type('120')
        expect(host.control.errors).toEqual({
            max: { kind: 'max', max: 100, actual: 120, message: 'Enter a value of at most 100' }
        })

        type('-5')
        expect(host.control.errors).toEqual({
            min: { kind: 'min', min: 0, actual: -5, message: 'Enter a value of at least 0' }
        })

        host.min.set(-10)
        await render()
        expect(host.control.errors).toBeNull()
    })

    it('should keep the value while the text is not a number, with the parse error, and clear it on reset', async () => {
        input.focus()
        // eslint-disable-next-line @typescript-eslint/no-deprecated -- only typing makes a number input's text bad input; setting its value drops text that isn't a number.
        document.execCommand('insertText', false, 'e')
        expect(input.validity.badInput).toBe(true)
        expect(host.control.value).toBe(0.5)
        expect(host.control.errors).toEqual({ nbNumberInputParse: { kind: 'nbNumberInputParse', message: 'Enter a number' } })

        host.control.reset()
        expect(input.validity.badInput).toBe(false)
        expect(input.value).toBe('')
        expect(host.control.errors).toBeNull()
    })

    it('should follow the disabled state of the form', () => {
        host.control.disable()
        expect(input.disabled).toBe(true)

        host.control.enable()
        expect(input.disabled).toBe(false)
    })

    // The server's DOM, which renders pages before they reach the browser, has no validity.
    it('should show and validate the value without the input’s validity', () => {
        Object.defineProperty(input, 'validity', { value: undefined })

        host.control.setValue(2)

        expect(input.value).toBe('200')
        expect(host.control.errors?.['max']).toBeTruthy()
    })
})

@Component({
    template: `
    <form>
      <input nbInput nbNumberInput [scale]="100" min="0" max="100" [formControl]="control" nbValidation #validation="nbValidation" />
      <nb-validation-errors [for]="validation" />
    </form>
  `,
    imports: [NbInputDirective, NbNumberInputDirective, NbValidationDirective, NbValidationErrorsComponent, ReactiveFormsModule]
})
class NumberReactiveHostComponent {
    readonly control = new FormControl<number | null>(0.5)
    value = () => this.control.value
}

@Component({
    template: `
    <form>
      <input nbInput nbNumberInput [scale]="100" min="0" max="100" name="share" [(ngModel)]="share" nbValidation #validation="nbValidation" />
      <nb-validation-errors [for]="validation" />
    </form>
  `,
    imports: [NbInputDirective, NbNumberInputDirective, NbValidationDirective, NbValidationErrorsComponent, FormsModule]
})
class NumberTemplateDrivenHostComponent {
    share: number | null = 0.5
    value = () => this.share
}

@Component({
    template: `
    <form>
      <input nbInput nbNumberInput [scale]="100" min="0" max="100" [formField]="shares.share" nbValidation #validation="nbValidation" />
      <nb-validation-errors [for]="validation" />
    </form>
  `,
    imports: [NbInputDirective, NbNumberInputDirective, NbValidationDirective, NbValidationErrorsComponent, FormField]
})
class NumberSignalFormsHostComponent {
    readonly model = signal<{ share: number | null }>({ share: 0.5 })
    readonly shares = form(this.model)
    value = () => this.model().share
}

describe('NbNumberInputDirective in forms', () => {
    const hosts = [
        ['reactive', NumberReactiveHostComponent],
        ['template-driven', NumberTemplateDrivenHostComponent],
        ['signal', NumberSignalFormsHostComponent]
    ] as const

    for (const [name, host] of hosts) {
        it(`should keep the value for text that isn't a number, and check its limits, in ${name} forms`, async () => {
            TestBed.configureTestingModule({ imports: [host],
                providers: [provideNbTheme()] })
            const fixture = TestBed.createComponent<{ value: () => number | null }>(host)
            const render = async () => {
                fixture.detectChanges()
                await fixture.whenStable()
                fixture.detectChanges()
            }
            await render()
            const input = fixture.nativeElement.querySelector('input') as HTMLInputElement
            const errors = () => (fixture.nativeElement.querySelector('nb-validation-errors') as HTMLElement).textContent?.trim()
            const blur = async () => {
                input.dispatchEvent(new Event('blur'))
                await render()
            }

            input.focus()
            // eslint-disable-next-line @typescript-eslint/no-deprecated -- only typing makes a number input's text bad input; setting its value drops text that isn't a number.
            document.execCommand('insertText', false, 'e')
            await blur()
            expect(input.validity.badInput).toBe(true)
            expect(fixture.componentInstance.value()).toBe(0.5)
            expect(errors()).toBe('Enter a number')

            input.value = '120'
            input.dispatchEvent(new Event('input'))
            await blur()
            expect(fixture.componentInstance.value()).toBe(1.2)
            expect(errors()).toBe('Enter a value of at most 100')

            input.value = '40'
            input.dispatchEvent(new Event('input'))
            await blur()
            expect(fixture.componentInstance.value()).toBe(0.4)
            expect(errors()).toBe('')
        })
    }
})

describe('NbNumberInputDirective messages', () => {
    it('should carry the messages the app sets in its errors', async () => {
        TestBed.configureTestingModule({
            imports: [NumberReactiveHostComponent],
            providers: [provideNbTheme(), provideNbValidation({ messages: { max: (error) => `No more than ${String(nbValidationParam(error, 'max'))}%` } })]
        })
        const fixture = TestBed.createComponent(NumberReactiveHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const input = fixture.nativeElement.querySelector('input') as HTMLInputElement
        input.value = '120'
        input.dispatchEvent(new Event('input'))

        expect(fixture.componentInstance.control.errors).toEqual({
            max: { kind: 'max', max: 100, actual: 120, message: 'No more than 100%' }
        })
    })
})

@Component({
    template: `
    <input nbInput
      nbNumberInput
      #number="nbNumberInput"
      [scale]="scale()"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [readOnly]="readOnly()"
      [formControl]="control" />
  `,
    imports: [NbInputDirective, NbNumberInputDirective, ReactiveFormsModule]
})
class NumberStepHostComponent {
    readonly number = viewChild.required('number', { read: NbNumberInputDirective })
    readonly scale = signal(1)
    readonly min = signal<number | undefined>(0)
    readonly max = signal<number | undefined>(10)
    readonly step = signal<number | 'any' | undefined>(undefined)
    readonly readOnly = signal(false)
    readonly control = new FormControl<number | null>(5)
}

describe('NbNumberInputDirective steps', () => {
    let fixture: ComponentFixture<NumberStepHostComponent>
    let host: NumberStepHostComponent
    let input: HTMLInputElement

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const number = () => host.number()
    const key = (name: string) => {
        const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })
        input.dispatchEvent(event)
        return event
    }

    beforeEach(async () => {
        fixture = TestBed.createComponent(NumberStepHostComponent)
        host = fixture.componentInstance
        await render()
        input = fixture.nativeElement.querySelector('input')
    })

    it('should step the value up and down by its step, as typing it would', () => {
        const events = new Array<string>()
        input.addEventListener('input', () => events.push('input'))
        input.addEventListener('change', () => events.push('change'))

        number().stepUp()
        expect(input.value).toBe('6')
        expect(host.control.value).toBe(6)
        expect(events).toEqual(['input', 'change'])

        number().stepDown(3)
        expect(host.control.value).toBe(3)
    })

    it('should step in the units it shows, without floating point noise', async () => {
        host.scale.set(100)
        host.min.set(0)
        host.max.set(100)
        host.step.set(0.1)
        host.control.setValue(0.003)
        await render()
        expect(input.value).toBe('0.3')

        number().stepUp()
        expect(input.value).toBe('0.4')
        expect(host.control.value).toBe(0.004)
    })

    it('should step onto the next step from min, as the browser does, from a value between steps', async () => {
        host.min.set(1)
        host.step.set(5)
        host.max.set(100)
        host.control.setValue(8)
        await render()

        number().stepUp()
        expect(host.control.value).toBe(11)

        host.control.setValue(8)
        number().stepDown()
        expect(host.control.value).toBe(6)
    })

    it('should step by 1 with step any, from where it is', async () => {
        host.step.set('any')
        host.control.setValue(2.5)
        await render()

        number().stepUp()
        expect(host.control.value).toBe(3.5)
    })

    it('should step from 0 while empty, within the limits', async () => {
        host.control.setValue(null)
        await render()
        expect(number().canStepUp()).toBe(true)
        expect(number().canStepDown()).toBe(true)

        number().stepUp()
        expect(host.control.value).toBe(1)

        host.control.setValue(null)
        number().stepDown()
        // Below 0 is below min: min itself.
        expect(host.control.value).toBe(0)
    })

    it('should stop at its limits, and say when it can step', async () => {
        host.control.setValue(9)
        await render()
        expect(number().canStepUp()).toBe(true)

        number().stepUp(5)
        expect(host.control.value).toBe(10)
        expect(number().canStepUp()).toBe(false)
        expect(number().canStepDown()).toBe(true)

        const events = new Array<string>()
        input.addEventListener('input', () => events.push('input'))
        number().stepUp()
        expect(host.control.value).toBe(10)
        expect(events).toEqual([])

        number().stepDown(20)
        expect(host.control.value).toBe(0)
        expect(number().canStepDown()).toBe(false)
    })

    it('should not step while disabled or read-only', async () => {
        host.control.disable()
        await render()
        expect(number().canStepUp()).toBe(false)
        expect(number().canStepDown()).toBe(false)
        number().stepUp()
        expect(host.control.value).toBe(5)

        host.control.enable()
        host.readOnly.set(true)
        await render()
        expect(number().canStepUp()).toBe(false)
        number().stepUp()
        expect(host.control.value).toBe(5)

        host.readOnly.set(false)
        await render()
        expect(number().canStepUp()).toBe(true)
    })

    it('should step from the last value while the text is not a number', () => {
        input.focus()
        // eslint-disable-next-line @typescript-eslint/no-deprecated -- only typing makes a number input's text bad input; setting its value drops text that isn't a number.
        document.execCommand('insertText', false, 'e')
        expect(input.validity.badInput).toBe(true)

        number().stepUp()
        expect(input.value).toBe('6')
        expect(host.control.value).toBe(6)
        expect(host.control.errors).toBeNull()
    })

    it('should step by ten steps with Page Up and Page Down', async () => {
        host.max.set(100)
        await render()

        expect(key('PageUp').defaultPrevented).toBe(true)
        expect(host.control.value).toBe(15)

        key('PageDown')
        key('PageDown')
        expect(host.control.value).toBe(0)

        // The browser steps with the arrow keys.
        expect(key('ArrowUp').defaultPrevented).toBe(false)
    })
})
