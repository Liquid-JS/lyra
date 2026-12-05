import { assert } from 'vitest'
import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbStepperModule, NbThemeModule } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <nb-stepper class="with-content">
        <nb-step label="Problem">One</nb-step>
        <nb-step label="Attempt">Two</nb-step>
      </nb-stepper>
      <nb-stepper class="progress narrow-steps" [selectedIndex]="1">
        <nb-step label="Thrown" [completed]="true" />
        <nb-step label="Trimmed" />
        <nb-step label="Fired" />
      </nb-stepper>
    </div>
  `,
    styleUrl: './stepper-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbStepperModule]
})
class StepperHostComponent {}

describe('A horizontal stepper\'s layout', () => {
    async function render() {
        const fixture = TestBed.configureTestingModule({ imports: [NbThemeModule.forRoot()] }).createComponent(StepperHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const stepper = (name: string) => element.querySelector(`nb-stepper.${name}`) as HTMLElement
        return { fixture, stepper }
    }

    it('should keep the room beside a step\'s index the theme gives it', async () => {
        const { fixture, stepper } = await render()
        const room = (name: string) => {
            const index = stepper(name).querySelector('.step .label-index')
            assert(index, 'no step')
            // Its middle, past the room and half its 2rem width.
            const box = index.getBoundingClientRect()
            return box.left + box.width / 2 - stepper(name).getBoundingClientRect().left
        }
        expect(room('with-content')).toBe(16 + 16)
        expect(room('narrow-steps')).toBe(4 + 16)
        // The connector after it is past the rest of the step's room and the connector's margin.
        const connector = (name: string) => {
            const line = stepper(name).querySelector('.connector')
            assert(line, 'no connector')
            return line.getBoundingClientRect().left - stepper(name).getBoundingClientRect().left - room(name)
        }
        expect(connector('with-content')).toBe(16 + 16 + 16)
        expect(connector('narrow-steps')).toBe(16 + 4 + 16)
        fixture.destroy()
    })

    it('should be its steps alone where they hold nothing', async () => {
        const { fixture, stepper } = await render()
        const header = (name: string) => stepper(name).querySelector('.header') as HTMLElement
        const content = (name: string) => stepper(name).querySelector('.step-content') as HTMLElement
        expect(getComputedStyle(content('with-content')).display).toBe('block')
        expect(getComputedStyle(content('progress')).display).toBe('none')
        expect(stepper('progress').getBoundingClientRect().height).toBe(header('progress').getBoundingClientRect().height)
        fixture.destroy()
    })

    it('should end its content at its edge, as it starts it at its sides, e.g. a step\'s buttons at a card\'s padding', async () => {
        const { fixture, stepper } = await render()
        const content = getComputedStyle(stepper('with-content').querySelector('.step-content') as HTMLElement)
        expect(content.paddingBottom).toBe('0px')
        expect(content.paddingInlineStart).toBe('0px')
        expect(content.paddingTop).not.toBe('0px')
        fixture.destroy()
    })
})
