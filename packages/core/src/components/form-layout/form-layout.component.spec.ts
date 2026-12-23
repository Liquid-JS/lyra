import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms'

import {
    NbButtonComponent,
    NbCheckboxComponent,
    NbFormFieldComponent,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbOptionComponent,
    NbPrefixDirective,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbToggleComponent,
    NbValidationDirective,
    NbValidationErrorsComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

const IMPORTS = [
    ReactiveFormsModule,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbSelectComponent,
    NbOptionComponent,
    NbRadioGroupComponent,
    NbRadioComponent,
    NbToggleComponent,
    NbCheckboxComponent,
    NbFormFieldComponent,
    NbPrefixDirective,
    NbButtonComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
]

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default container" [attr.dir]="dir()">
      <form [formGroup]="form">
        <nb-form-layout>
          <label nbLabel class="email-label" [for]="email">Email</label>
          <input nbInput class="email" formControlName="email" nbValidation #email="nbValidation" />
          <nb-validation-errors class="email-errors" [for]="email">We'll send the receipt here.</nb-validation-errors>

          <label nbLabel class="name-label" [for]="name">Your full name</label>
          <input nbInput class="name" fullWidth formControlName="name" nbValidation #name="nbValidation" />

          <label nbLabel class="plan-label" [for]="plan">Plan</label>
          <nb-select class="plan" formControlName="plan" nbValidation #plan="nbValidation">
            <nb-option value="free">Free</nb-option>
          </nb-select>
          <nb-validation-errors class="plan-errors" [for]="plan" />

          <label nbLabel class="route-label" [for]="route">Route</label>
          <nb-radio-group class="route" formControlName="route" nbValidation #route="nbValidation">
            <nb-radio value="road">Road</nb-radio>
            <nb-radio value="rail">Rail</nb-radio>
          </nb-radio-group>

          <label nbLabel class="notify-label" [for]="notify">Notifications</label>
          <nb-toggle class="notify" formControlName="notify" nbValidation #notify="nbValidation">On</nb-toggle>

          <nb-checkbox class="terms" formControlName="terms">I accept the terms</nb-checkbox>

          <label nbLabel class="amount-label" [for]="amount">Amount</label>
          <nb-form-field class="amount">
            <span nbPrefix>$</span>
            <input nbInput formControlName="amount" nbValidation #amount="nbValidation" />
          </nb-form-field>

          <div class="buttons"><button nbButton type="submit">Save</button></div>
        </nb-form-layout>
      </form>
      <div class="after"></div>
    </div>
  `,
    styleUrl: './form-layout.component.spec.scss',
    styles: '.container { width: 40rem; }',
    encapsulation: ViewEncapsulation.None,
    imports: IMPORTS
})
class FormLayoutHostComponent {
    readonly dir = signal('ltr')
    readonly form = new FormGroup({
        email: new FormControl(''),
        name: new FormControl(''),
        plan: new FormControl('free'),
        route: new FormControl('road'),
        notify: new FormControl(false),
        terms: new FormControl(false),
        amount: new FormControl('')
    })
}

describe('NbFormLayoutComponent', () => {
    let fixture: ComponentFixture<FormLayoutHostComponent>
    let element: HTMLElement

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const container = () => element.querySelector('.container') as HTMLElement
    const box = (name: string) => (element.querySelector(`.${name}`) as HTMLElement).getBoundingClientRect()
    /** Where a part's box is in the container. */
    const at = (name: string) => {
        const outer = container().getBoundingClientRect()
        const inner = box(name)
        return {
            left: inner.left - outer.left,
            right: inner.right - outer.left,
            top: inner.top - outer.top,
            bottom: inner.bottom - outer.top,
            width: inner.width
        }
    }
    /** The bottom of an element's first line of text: on its baseline, give or take its text's size. */
    const textBottom = (selector: string) => {
        const range = document.createRange()
        range.selectNodeContents(element.querySelector(selector) as Element)
        return range.getClientRects()[0].bottom
    }
    const set = async (variables: Record<string, string>) => {
        for (const [name, value] of Object.entries(variables)) {
            container().style.setProperty(`--form-layout-${name}`, value)
        }
        await render()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(FormLayoutHostComponent)
        element = fixture.nativeElement
        document.body.appendChild(element)
        await render()
    })

    afterEach(() => {
        fixture.destroy()
    })

    it('should lay rows out as outside it, labels above their controls, with a row gap after each row', () => {
        // The label label-margin above its control, and the control's errors right under it.
        expect(at('email').top - at('email-label').bottom).toBe(4)
        expect(at('email-errors').top).toBe(at('email').bottom)
        // The gap after a row's errors, or after the control of a row without them.
        expect(at('name-label').top - at('email-errors').bottom).toBe(16)
        expect(at('plan-label').top - at('name').bottom).toBe(16)
        expect(at('notify-label').top - at('route').bottom).toBe(16)
        expect(at('terms').top - at('notify').bottom).toBe(16)
        // None after the last row.
        expect(at('after').top).toBe(at('buttons').bottom)

        for (const name of ['email-label', 'email', 'name', 'plan', 'route', 'notify', 'terms', 'buttons']) {
            expect(at(name).left, name).toBe(0)
        }
        // Controls keep their width, but full-width ones and blocks, which fill the row.
        expect(at('email').width).toBe(box('plan').width)
        expect(at('email').width).toBeLessThan(640)
        expect(at('name').width).toBe(640)
        expect(at('route').width).toBe(640)
        expect(at('buttons').width).toBe(640)
        expect(at('email-label').width).toBe(640)
    })

    it('should put labels beside their controls, as wide as the longest, with form-layout-label-position: start', async () => {
        await set({ 'label-position': 'start' })

        const column = Math.max(...['email-label', 'name-label', 'notify-label'].map((name) => box(name).width))
        expect(at('email-label').left).toBe(0)
        expect(at('email-label').width).toBe(column)
        expect(at('email').left).toBeCloseTo(column + 16, 1)
        for (const name of ['name', 'plan', 'route', 'notify', 'terms', 'amount', 'buttons']) {
            expect(at(name).left, name).toBe(at('email').left)
        }
        // Errors under their control, in its column; a full-width control fills the column.
        expect(at('email-errors').top).toBe(at('email').bottom)
        expect(at('email-errors').left).toBe(at('email').left)
        expect(at('name').right).toBe(640)
        // A row's gap after it, whichever of its parts is the tallest.
        expect(at('name').top - at('email-errors').bottom).toBe(16)
        expect(at('terms').top - at('notify').bottom).toBe(16)
        expect(at('after').top).toBe(at('buttons').bottom)
    })

    it('should line a label beside its control up with the control\'s first line of text', async () => {
        await set({ 'label-position': 'start' })

        // Labels' text is smaller than controls', so their bottoms differ by a pixel at most.
        expect(Math.abs(textBottom('.amount-label') - textBottom('.amount [nbPrefix]'))).toBeLessThanOrEqual(1)
        expect(Math.abs(textBottom('.plan-label') - textBottom('.plan .select-button'))).toBeLessThanOrEqual(1)
        expect(Math.abs(textBottom('.route-label') - textBottom('.route nb-radio .text'))).toBeLessThanOrEqual(1)
        expect(Math.abs(textBottom('.notify-label') - textBottom('.notify .text'))).toBeLessThanOrEqual(1)
        // An empty input's text would be where the label's is.
        expect(box('email-label').top - box('email').top).toBeGreaterThan(8)
    })

    it('should align labels to form-layout-label-text-align', async () => {
        await set({ 'label-position': 'start', 'label-text-align': 'end' })
        const range = document.createRange()
        range.selectNodeContents(element.querySelector('.email-label') as Element)

        expect(range.getBoundingClientRect().right).toBeCloseTo(box('email-label').right, 0)
        expect(range.getBoundingClientRect().left).toBeGreaterThan(box('email-label').left + 20)
    })

    it('should make the labels\' column form-layout-label-width wide', async () => {
        await set({ 'label-position': 'start', 'label-width': '10rem' })

        expect(at('email-label').width).toBe(160)
        expect(at('email').left).toBe(176)
    })

    it('should space rows by form-layout-row-gap and labels from controls by form-layout-column-gap', async () => {
        await set({ 'label-position': 'start', 'label-width': '10rem', 'row-gap': '2rem', 'column-gap': '0.5rem' })

        expect(at('email').left).toBe(168)
        expect(at('name').top - at('email-errors').bottom).toBe(32)
        expect(at('after').top).toBe(at('buttons').bottom)
    })

    it('should be at most form-layout-max-width wide, centred with form-layout-margin-inline: auto', async () => {
        await set({ 'max-width': '30rem' })
        const layout = element.querySelector('nb-form-layout') as HTMLElement

        expect(layout.getBoundingClientRect().width).toBe(480)
        expect(layout.getBoundingClientRect().left).toBe(container().getBoundingClientRect().left)
        expect(at('name').width).toBe(480)

        await set({ 'margin-inline': 'auto' })
        expect(layout.getBoundingClientRect().left - container().getBoundingClientRect().left).toBe(80)
        expect(at('name').left).toBe(80)
    })

    it('should fill the width of a column that centres its items, e.g. a sign-in card\'s, up to form-layout-max-width', async () => {
        const form = element.querySelector('form') as HTMLElement
        form.style.cssText = 'display: flex; flex-direction: column; align-items: center'
        await render()
        const layout = element.querySelector('nb-form-layout') as HTMLElement

        expect(layout.getBoundingClientRect().width).toBe(640)
        expect(at('name').width).toBe(640)

        await set({ 'max-width': '30rem' })
        expect(layout.getBoundingClientRect().width).toBe(480)
        expect(layout.getBoundingClientRect().left - container().getBoundingClientRect().left).toBe(80)
    })

    it('should put labels back above their controls where it\'s narrower than form-layout-stack-width', async () => {
        await set({ 'label-position': 'start', 'label-text-align': 'end', 'stack-width': '30rem' })
        container().style.width = '30rem'
        await render()

        expect(at('email').left).toBeGreaterThan(0)
        expect(at('email').top).toBe(0)

        container().style.width = '29.9rem'
        await render()
        expect(at('email').left).toBe(0)
        expect(at('email').top - at('email-label').bottom).toBe(4)
        expect(at('terms').left).toBe(0)
        expect(getComputedStyle(element.querySelector('.email-label') as Element).textAlign).toBe('start')

        await set({ 'stack-width': '20rem' })
        expect(at('email').left).toBeGreaterThan(0)
    })

    it('should put the labels\' column on the right in a right-to-left page', async () => {
        fixture.componentInstance.dir.set('rtl')
        await set({ 'label-position': 'start', 'label-width': '10rem' })

        expect(at('email-label').right).toBe(640)
        expect(at('email').right).toBe(640 - 176)
        expect(at('email-errors').right).toBe(640 - 176)
        expect(at('terms').right).toBe(640 - 176)
        expect(at('name').left).toBe(0)
    })

    it('should keep labels naming their controls, and the controls in the markup\'s order', async () => {
        await set({ 'label-position': 'start' })

        expect((element.querySelector('.email') as HTMLInputElement).labels?.[0]).toBe(element.querySelector('.email-label'))
        expect((element.querySelector('.plan .select-button') as HTMLElement).getAttribute('aria-labelledby'))
            .toContain((element.querySelector('.plan-label') as HTMLElement).id)
        // Focus goes down the form as it reads.
        const tops = [...element.querySelectorAll<HTMLElement>('input, button')]
            .filter((control) => control.tabIndex >= 0 && !control.matches('[type=radio]:not(:checked)'))
            .map((control) => Math.round(control.getBoundingClientRect().top))
        expect(tops).toEqual([...tops].sort((a, b) => a - b))
    })
})

@Component({
    // The same rows bare, each in a `div`, and in a form, in a layout each.
    template: `
    <div class="nb-theme-default container">
      <nb-form-layout class="bare">
        <label nbLabel class="label-a" [for]="a1">Email</label>
        <input nbInput class="a" nbValidation #a1="nbValidation" />
        <nb-validation-errors class="errors-a" [for]="a1">Help</nb-validation-errors>
        <label nbLabel class="label-b" [for]="b1">Name</label>
        <input nbInput class="b" nbValidation #b1="nbValidation" />
        <h2 class="heading">More</h2>
        <nb-checkbox class="c" nbValidation #c1="nbValidation">Remember me</nb-checkbox>
        <nb-validation-errors [for]="c1" />
      </nb-form-layout>
      <nb-form-layout class="wrapped">
        <div class="field">
          <label nbLabel class="label-a" [for]="a2">Email</label>
          <input nbInput class="a" nbValidation #a2="nbValidation" />
          <nb-validation-errors class="errors-a" [for]="a2">Help</nb-validation-errors>
        </div>
        <div class="field">
          <label nbLabel class="label-b" [for]="b2">Name</label>
          <input nbInput class="b" nbValidation #b2="nbValidation" />
        </div>
        <h2 class="heading">More</h2>
        <div class="field">
          <nb-checkbox class="c" nbValidation #c2="nbValidation">Remember me</nb-checkbox>
          <nb-validation-errors [for]="c2" />
        </div>
      </nb-form-layout>
      <nb-form-layout class="in-form">
        <form>
          <div class="field">
            <label nbLabel class="label-a" [for]="a3">Email</label>
            <input nbInput class="a" nbValidation #a3="nbValidation" />
            <nb-validation-errors class="errors-a" [for]="a3">Help</nb-validation-errors>
          </div>
          <label nbLabel class="label-b" [for]="b3">Name</label>
          <input nbInput class="b" nbValidation #b3="nbValidation" />
          <h2 class="heading">More</h2>
          <nb-checkbox class="c" nbValidation #c3="nbValidation">Remember me</nb-checkbox>
          <nb-validation-errors [for]="c3" />
        </form>
      </nb-form-layout>
    </div>
  `,
    styleUrl: './form-layout.component.spec.scss',
    // The gaps a form has outside a layout, which the layout's take over.
    styles: '.nb-theme-default.container { width: 40rem; --form-layout-label-position: start; } .field { margin-bottom: 3rem; } .heading { margin: 0; }',
    encapsulation: ViewEncapsulation.None,
    imports: [NbFormLayoutComponent, NbInputDirective, NbLabelComponent, NbCheckboxComponent, NbValidationDirective, NbValidationErrorsComponent]
})
class FormLayoutGroupsHostComponent {}

describe('NbFormLayoutComponent with rows in groups', () => {
    it('should lay out the rows in a div or a form as rows of its own, and a heading across the row', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(FormLayoutGroupsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const boxes = (name: string) => {
            const layout = element.querySelector(`nb-form-layout.${name}`) as HTMLElement
            const outer = layout.getBoundingClientRect()
            return ['label-a', 'a', 'errors-a', 'label-b', 'b', 'heading', 'c'].map((part) => {
                const inner = (layout.querySelector(`.${part}`) as HTMLElement).getBoundingClientRect()
                return [part, inner.left - outer.left, inner.top - outer.top, inner.width, inner.height]
            })
        }

        const [labelA, a, , , , heading, c] = boxes('bare')
        expect(labelA[1]).toBe(0)
        expect(a[1]).toBeGreaterThan(0)
        expect(a[2]).toBe(0)
        expect(heading[1]).toBe(0)
        expect(heading[3]).toBe(640)
        expect(c[1]).toBe(a[1])

        expect(boxes('wrapped')).toEqual(boxes('bare'))
        expect(boxes('in-form')).toEqual(boxes('bare'))
        fixture.destroy()
    })

    it('should end at its last row, so a scrolling parent without padding doesn\'t scroll', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(FormLayoutGroupsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const name of ['bare', 'wrapped', 'in-form']) {
            const layout = element.querySelector(`nb-form-layout.${name}`) as HTMLElement
            const rows = layout.querySelector('.form-layout-rows') as HTMLElement
            const last = layout.querySelector('.c') as HTMLElement
            expect(rows.getBoundingClientRect().bottom, name).toBe(layout.getBoundingClientRect().bottom)
            expect(layout.getBoundingClientRect().bottom, name).toBe(last.getBoundingClientRect().bottom)

            const scroller = document.createElement('div')
            scroller.style.overflow = 'auto'
            scroller.style.height = `${layout.getBoundingClientRect().height}px`
            layout.before(scroller)
            scroller.append(layout)
            expect(scroller.scrollHeight, name).toBe(scroller.clientHeight)
        }
        fixture.destroy()
    })
})
