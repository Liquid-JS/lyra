import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { FormControl, ReactiveFormsModule } from '@angular/forms'

import {
    NbComponentSize,
    NbFormFieldComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbSpinButtonsComponent,
    NbSpinButtonsLayout,
    NbSuffixDirective,
    provideNbComponentDefaults,
    provideNbTexts,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" [attr.dir]="dir()">
      @if (inField()) {
        <nb-form-field class="field">
          <input nbInput nbNumberInput [fieldSize]="size()" min="0" max="10" [step]="step()" [readOnly]="readOnly()" [formControl]="guests" />
          <nb-spin-buttons nbSuffix [layout]="layout()" />
        </nb-form-field>
      }

      <input nbInput nbNumberInput class="by-directive" min="0" max="5" #nightsInput="nbNumberInput" [formControl]="nights" />
      <nb-spin-buttons class="by-directive" [for]="nightsInput" />

      <input nbInput nbNumberInput class="by-element" #roomsInput [formControl]="rooms" />
      @if (roomButtons()) {
        <nb-spin-buttons class="by-element" [for]="roomsInput" />
      }
    </div>
  `,
    styleUrl: './spin-buttons.component.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbFormFieldComponent, NbSuffixDirective, NbInputDirective, NbNumberInputDirective, NbSpinButtonsComponent, ReactiveFormsModule]
})
class SpinButtonsHostComponent {
    readonly inField = signal(true)
    readonly roomButtons = signal(true)
    readonly dir = signal<'ltr' | 'rtl'>('ltr')
    readonly size = signal<NbComponentSize>('medium')
    readonly layout = signal<NbSpinButtonsLayout | undefined>(undefined)
    readonly step = signal<number | undefined>(undefined)
    readonly readOnly = signal(false)
    readonly guests = new FormControl<number | null>(2)
    readonly nights = new FormControl<number | null>(1)
    readonly rooms = new FormControl<number | null>(1)
}

describe('NbSpinButtonsComponent', () => {
    let fixture: ComponentFixture<SpinButtonsHostComponent>
    let host: SpinButtonsHostComponent

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const create = async (providers: unknown[] = []) => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), ...(providers as [])] })
        fixture = TestBed.createComponent(SpinButtonsHostComponent)
        host = fixture.componentInstance
        await render()
    }
    const element = () => fixture.nativeElement as HTMLElement
    const field = () => element().querySelector('nb-form-field input') as HTMLInputElement
    const spin = (selector = '.field nb-spin-buttons') => element().querySelector(selector) as HTMLElement
    const buttons = (selector?: string) => [...spin(selector).querySelectorAll('button')]
    const increase = (selector?: string) => spin(selector).querySelector('.spin-button-increase') as HTMLButtonElement
    const decrease = (selector?: string) => spin(selector).querySelector('.spin-button-decrease') as HTMLButtonElement
    const pointer = (target: EventTarget, type: string, pointerType = 'mouse') => {
        const event = new PointerEvent(type, { button: 0, pointerType, bubbles: true, cancelable: true })
        target.dispatchEvent(event)
        return event
    }

    afterEach(() => vi.useRealTimers())

    it('should step the field\'s number input, and update its form control', async () => {
        await create()
        pointer(increase(), 'pointerdown')
        pointer(increase(), 'pointerup')
        expect(host.guests.value).toBe(3)
        expect(field().value).toBe('3')

        pointer(decrease(), 'pointerdown')
        pointer(decrease(), 'pointerup')
        expect(host.guests.value).toBe(2)
    })

    it('should step the input that for names, by its directive or its element', async () => {
        await create()
        pointer(increase('nb-spin-buttons.by-directive'), 'pointerdown')
        pointer(increase('nb-spin-buttons.by-directive'), 'pointerup')
        expect(host.nights.value).toBe(2)

        pointer(decrease('nb-spin-buttons.by-element'), 'pointerdown')
        pointer(decrease('nb-spin-buttons.by-element'), 'pointerup')
        expect(host.rooms.value).toBe(0)
    })

    it('should step once for a click without a press, as from a screen reader', async () => {
        await create()
        increase().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
        expect(host.guests.value).toBe(3)

        // A click after a press is the press's.
        increase().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))
        expect(host.guests.value).toBe(3)
    })

    it('should repeat while held: a step, a delay, then steps at a steady rate, until released', async () => {
        await create()
        vi.useFakeTimers()
        pointer(increase(), 'pointerdown')
        expect(host.guests.value).toBe(3)

        await vi.advanceTimersByTimeAsync(399)
        expect(host.guests.value).toBe(3)
        await vi.advanceTimersByTimeAsync(1)
        expect(host.guests.value).toBe(4)
        await vi.advanceTimersByTimeAsync(100)
        expect(host.guests.value).toBe(6)

        pointer(increase(), 'pointerup')
        await vi.advanceTimersByTimeAsync(500)
        expect(host.guests.value).toBe(6)
    })

    it('should stop repeating when the pointer leaves the button, or the window loses the focus', async () => {
        await create()
        vi.useFakeTimers()
        pointer(decrease(), 'pointerdown')
        await vi.advanceTimersByTimeAsync(400)
        expect(host.guests.value).toBe(0)

        host.guests.setValue(5)
        pointer(increase(), 'pointerdown')
        pointer(increase(), 'pointerleave')
        await vi.advanceTimersByTimeAsync(1000)
        expect(host.guests.value).toBe(6)

        pointer(increase(), 'pointerdown')
        window.dispatchEvent(new Event('blur'))
        await vi.advanceTimersByTimeAsync(1000)
        expect(host.guests.value).toBe(7)
    })

    it('should stop repeating at the limit, and disable the button there', async () => {
        await create()
        vi.useFakeTimers()
        pointer(increase(), 'pointerdown')
        await vi.advanceTimersByTimeAsync(2000)
        await render()
        expect(host.guests.value).toBe(10)
        expect(increase().disabled).toBe(true)
        expect(decrease().disabled).toBe(false)
    })

    it('should disable both buttons while the input is disabled or read-only', async () => {
        await create()
        expect(buttons().map((button) => button.disabled)).toEqual([false, false])

        host.guests.disable()
        await render()
        expect(buttons().map((button) => button.disabled)).toEqual([true, true])

        host.guests.enable()
        host.readOnly.set(true)
        await render()
        // The read-only attribute reaches the buttons through a mutation observer.
        await new Promise((resolve) => setTimeout(resolve))
        await render()
        expect(buttons().map((button) => button.disabled)).toEqual([true, true])
    })

    it('should leave the focus in the input: a mouse press puts it there, a touch doesn\'t', async () => {
        await create()
        expect(buttons().map((button) => button.tabIndex)).toEqual([-1, -1])

        const press = pointer(increase(), 'pointerdown')
        const mouse = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
        increase().dispatchEvent(mouse)
        pointer(increase(), 'pointerup')
        expect(mouse.defaultPrevented).toBe(true)
        expect(press.defaultPrevented).toBe(false)
        expect(document.activeElement).toBe(field())

        field().blur()
        host.guests.markAsUntouched()
        pointer(increase(), 'pointerdown', 'touch')
        pointer(increase(), 'pointerup', 'touch')
        expect(document.activeElement).not.toBe(field())
        // As if it was left: a step by touch touches the control.
        expect(host.guests.touched).toBe(true)
    })

    it('should name the buttons with the texts', async () => {
        await create()
        expect(buttons().map((button) => button.getAttribute('aria-label'))).toEqual(['Increase', 'Decrease'])

        TestBed.resetTestingModule()
        await create([provideNbTexts({ numberInput: { increase: 'More guests', decrease: 'Fewer guests' } })])
        expect(buttons().map((button) => button.getAttribute('aria-label'))).toEqual(['More guests', 'Fewer guests'])
    })

    it('should stack the arrows by default, and put − before + inline, the app\'s default or its own', async () => {
        await create()
        expect(spin().classList).toContain('layout-stacked')
        expect(buttons().map((button) => button.className.includes('increase'))).toEqual([true, false])
        const [up, down] = buttons().map((button) => button.getBoundingClientRect())
        expect(down.top).toBeGreaterThanOrEqual(up.bottom - 0.5)

        host.layout.set('inline')
        await render()
        expect(spin().classList).toContain('layout-inline')
        expect(buttons().map((button) => button.className.includes('increase'))).toEqual([false, true])
        const [minus, plus] = buttons().map((button) => button.getBoundingClientRect())
        expect(plus.left).toBeGreaterThanOrEqual(minus.right - 0.5)

        TestBed.resetTestingModule()
        await create([provideNbComponentDefaults({ spinButtons: { layout: 'inline' } })])
        expect(spin().classList).toContain('layout-inline')
    })

    it('should take the size of the field, and fit in its end', async () => {
        await create()
        const box = () => spin().getBoundingClientRect()
        const input = () => field().getBoundingClientRect()
        expect(spin().classList).toContain('size-medium')
        expect(box().height).toBeCloseTo(input().height, 0)
        expect(box().right).toBeCloseTo(input().right, 0)

        host.size.set('large')
        await render()
        expect(spin().classList).toContain('size-large')
        expect(box().height).toBeCloseTo(input().height, 0)

        // The input's text stops before the buttons.
        expect(parseFloat(getComputedStyle(field()).paddingRight)).toBeGreaterThanOrEqual(box().width)
    })

    it('should sit at the field\'s left end in a right-to-left page, with + leftmost inline', async () => {
        await create()
        host.dir.set('rtl')
        host.layout.set('inline')
        await render()
        expect(spin().getBoundingClientRect().left).toBeCloseTo(field().getBoundingClientRect().left, 0)
        expect(increase().getBoundingClientRect().right).toBeLessThanOrEqual(decrease().getBoundingClientRect().left + 0.5)
    })

    it('should hide the browser\'s own spin buttons while it has spin buttons', async () => {
        await create()
        expect(field().classList).toContain('with-spin-buttons')
        expect(getComputedStyle(field()).appearance).toBe('textfield')

        const rooms = element().querySelector('input.by-element') as HTMLInputElement
        expect(rooms.classList).toContain('with-spin-buttons')

        host.roomButtons.set(false)
        await render()
        expect(rooms.classList).not.toContain('with-spin-buttons')
    })
})
