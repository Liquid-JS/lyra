import { Component, computed, signal } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbActionComponent,
    NbActionsComponent,
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbCardBodyComponent,
    NbCardComponent,
    NbComponentDefaults,
    NbComponentSize,
    NbSpinnerComponent,
    NbSpinnerDirective,
    NbSplitButtonComponent,
    provideNbComponentDefaults,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

// Spinners on controls and elsewhere, none of them sized.
@Component({
    template: `
    <button nbButton id="button" [nbSpinner]="true">Save</button>
    <button nbButton id="sized-button" size="giant" [nbSpinner]="true">Save</button>
    <button nbButton id="own" size="giant" [nbSpinner]="true" nbSpinnerSize="tiny">Save</button>
    <nb-button-group><button nbButtonToggle id="toggle" size="large" [nbSpinner]="true">Bold</button></nb-button-group>
    <nb-split-button id="split" size="tiny" [items]="[{ title: 'Save as' }]" [nbSpinner]="true"><button nbButton>Save</button></nb-split-button>
    <nb-actions size="large"><nb-action id="action" [icon]="{ icon: 'close-outline', pack: 'essentials' }" title="Close" [nbSpinner]="true" /></nb-actions>
    <nb-card id="card" [nbSpinner]="true"><nb-card-body>Orders</nb-card-body></nb-card>
    <div id="alone" style="position: relative"><nb-spinner /></div>
    <div id="alone-sized" style="position: relative"><nb-spinner size="giant" /></div>
  `,
    imports: [
        NbButtonComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbSplitButtonComponent,
        NbActionsComponent,
        NbActionComponent,
        NbCardComponent,
        NbCardBodyComponent,
        NbSpinnerComponent,
        NbSpinnerDirective
    ]
})
class SpinnersComponent {}

describe('Spinner size', () => {
    const render = async (defaults: NbComponentDefaults | ReturnType<typeof computed<NbComponentDefaults>> = {}) => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([]), provideNbComponentDefaults(defaults)] })
        const fixture = TestBed.createComponent(SpinnersComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const size = (id: string) => {
            const spinner = element.querySelector(`#${id} nb-spinner`)
            return Array.from(spinner?.classList ?? []).find((name) => name.startsWith('size-'))?.slice(5)
        }
        return { fixture, size }
    }

    it('should fit the control it\'s on, at the control\'s size, the look\'s or its own', async () => {
        const { size } = await render({ size: 'small' })
        expect(size('button')).toBe('small')
        expect(size('sized-button')).toBe('giant')
        expect(size('toggle')).toBe('large')
        expect(size('split')).toBe('tiny')
        expect(size('action')).toBe('large')
    })

    it('should take the app\'s default elsewhere: the spinners\', then the controls\', or medium', async () => {
        expect((await render()).size('card')).toBe('medium')
        TestBed.resetTestingModule()
        const controls = await render({ size: 'small' })
        expect(controls.size('card')).toBe('small')
        expect(controls.size('alone')).toBe('small')
        TestBed.resetTestingModule()
        const own = await render({ size: 'small', spinner: { size: 'large' } })
        expect(own.size('card')).toBe('large')
        expect(own.size('alone')).toBe('large')
        // A spinner on a control still fits the control.
        expect(own.size('button')).toBe('small')
    })

    it('should keep the size it sets', async () => {
        const { size } = await render({ size: 'small', spinner: { size: 'large' } })
        expect(size('own')).toBe('tiny')
        expect(size('alone-sized')).toBe('giant')
    })

    it('should follow the defaults as they change, without rendering again', async () => {
        const controls = signal<NbComponentSize>('small')
        const { fixture, size } = await render(computed(() => ({ size: controls() })))
        const spinner = (fixture.nativeElement as HTMLElement).querySelector('#card nb-spinner')
        expect(size('card')).toBe('small')
        expect(size('button')).toBe('small')
        controls.set('large')
        fixture.detectChanges()
        await fixture.whenStable()
        expect((fixture.nativeElement as HTMLElement).querySelector('#card nb-spinner')).toBe(spinner)
        expect(size('card')).toBe('large')
        expect(size('button')).toBe('large')
    })
})
