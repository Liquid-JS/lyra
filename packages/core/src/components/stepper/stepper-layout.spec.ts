import { assert } from 'vitest'
import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbStepperComponent, NbStepComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <nb-stepper class="with-content">
        <nb-step label="Problem">One</nb-step>
        <nb-step label="Attempt">Two</nb-step>
      </nb-stepper>
      <nb-stepper class="progress narrow-steps" [selectedIndex]="1">
        <!-- Labels narrower than their steps, which a wider one widens. -->
        <nb-step label="Dug" [completed]="true" />
        <nb-step label="Cut" />
        <nb-step label="Fire" />
      </nb-stepper>
      <nb-stepper class="long-labels">
        <nb-step label="The idea, in your own words" />
        <nb-step label="Where" />
        <nb-step label="Who's with you on this idea" />
      </nb-stepper>
    </div>
  `,
    styleUrl: './stepper-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbStepperComponent, NbStepComponent]
})
class StepperHostComponent {}

describe('A horizontal stepper\'s layout', () => {
    async function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(StepperHostComponent)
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

    it('should keep its first and last labels inside it, widening their steps', async () => {
        const { fixture, stepper } = await render()
        const box = stepper('long-labels').getBoundingClientRect()
        const labels = [...stepper('long-labels').querySelectorAll('.step .label')].map((label) => label.getBoundingClientRect())
        const indexes = [...stepper('long-labels').querySelectorAll('.step .label-index')].map((index) => index.getBoundingClientRect())
        expect(labels[0].left).toBeGreaterThanOrEqual(box.left)
        expect(labels[2].right).toBeLessThanOrEqual(box.right)
        // Each index stays over the middle of its label.
        expect(indexes[0].left + indexes[0].width / 2).toBeCloseTo(labels[0].left + labels[0].width / 2, 0)
        expect(indexes[2].left + indexes[2].width / 2).toBeCloseTo(labels[2].left + labels[2].width / 2, 0)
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
