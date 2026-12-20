import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { FormsModule } from '@angular/forms'

import { NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

// A switch that starts on, by ngModel, which writes its value a tick after the switch renders, or by its input.
@Component({
    template: `
    <div class="nb-theme-default" dir="ltr">
      <nb-toggle [(ngModel)]="notify">Notify me</nb-toggle>
      <nb-toggle [checked]="true">Share</nb-toggle>
    </div>
  `,
    styleUrl: './toggle-start.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbToggleComponent, FormsModule]
})
class StartOnHostComponent {
    notify = true
}

describe('A toggle that starts on', () => {
    it('should show its knob at the end without moving it there', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(StartOnHostComponent)
        const element = fixture.nativeElement as HTMLElement
        document.body.appendChild(element)
        const moved: string[] = []
        element.addEventListener('transitionrun', (event) => moved.push((event as TransitionEvent).propertyName))
        // A frame is drawn after each render, as a page that opens draws one before ngModel's value arrives.
        const draw = () => element.querySelectorAll('.toggle-switcher').forEach((knob) => getComputedStyle(knob).left)
        fixture.detectChanges()
        draw()
        await fixture.whenStable()
        fixture.detectChanges()
        draw()
        await new Promise((resolve) => setTimeout(resolve, 300))

        expect(Array.from(element.querySelectorAll('nb-toggle input') as NodeListOf<HTMLInputElement>).map((input) => input.checked))
            .toEqual([true, true])
        expect(moved).toEqual([])

        // Once it shows, a switch someone turns off still slides.
        element.querySelector<HTMLElement>('nb-toggle .toggle-label')?.click()
        fixture.detectChanges()
        draw()
        await new Promise((resolve) => setTimeout(resolve, 50))
        expect(moved).toContain('left')
        fixture.destroy()
    })
})
