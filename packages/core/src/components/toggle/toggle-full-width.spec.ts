import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbToggleComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr" style="width: 400px">
      <nb-toggle fullWidth labelPosition="start" class="settings">Notifications</nb-toggle>
      <nb-toggle fullWidth class="wide"><span class="row">Breakfast <span class="end">$12</span></span></nb-toggle>
      <nb-toggle class="plain">Lunch</nb-toggle>
    </div>
  `,
    styleUrl: './toggle-full-width.spec.scss',
    styles: '.row { display: flex; justify-content: space-between; }',
    encapsulation: ViewEncapsulation.None,
    imports: [NbToggleComponent]
})
class RowsComponent {}

describe('A full-width toggle', () => {
    it('should span its row, its text the room beside the switch, and switch from anywhere in it', async () => {
        TestBed.configureTestingModule({ imports: [RowsComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(RowsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement
        const rect = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()

        expect(rect('.settings .toggle-label').width).toBeCloseTo(400, 0)
        expect(rect('.plain .toggle-label').width).toBeLessThan(200)
        // With the label at the start, the switch is at the row's end.
        expect(rect('.settings .toggle').right).toBeCloseTo(rect('.settings .toggle-label').right, 0)
        // With it at the end, the text reaches the row's end.
        expect(rect('.wide .toggle-label').right - rect('.wide .end').right).toBeLessThan(1)

        const input = element.querySelector('.wide input') as HTMLInputElement
        ;(element.querySelector('.wide .end') as HTMLElement).click()
        fixture.detectChanges()
        expect(input.checked).toBe(true)
        fixture.destroy()
    })
})

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr" style="width: 200px">
      <nb-toggle class="short">Lunch</nb-toggle>
      <nb-toggle fullWidth labelPosition="start" class="long-row">
        Remind me three days before a drive's deadline, and again on the day itself
      </nb-toggle>
      <nb-toggle class="long">Remind me three days before a drive's deadline, and again on the day itself</nb-toggle>
    </div>
  `,
    styleUrl: './toggle-full-width.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbToggleComponent]
})
class LongLabelsComponent {}

describe('A toggle whose label wraps', () => {
    it('should keep its switch\'s size', async () => {
        TestBed.configureTestingModule({ imports: [LongLabelsComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(LongLabelsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement
        const rect = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()

        const track = rect('.short .toggle')
        for (const toggle of ['.long-row', '.long']) {
            expect(rect(`${toggle} .text`).height, toggle).toBeGreaterThan(track.height)
            expect(rect(`${toggle} .toggle`).width, toggle).toBeCloseTo(track.width, 1)
            expect(rect(`${toggle} .toggle`).height, toggle).toBeCloseTo(track.height, 1)
        }
        fixture.destroy()
    })
})

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr" style="width: 400px">
      <div class="flex-row" style="display: flex; align-items: center">
        <nb-toggle fullWidth labelPosition="start" class="in-row">Notifications</nb-toggle>
      </div>
      <div class="flex-column" style="display: flex; flex-direction: column; height: 300px">
        <nb-toggle fullWidth labelPosition="start" class="in-column">Notifications</nb-toggle>
      </div>
    </div>
  `,
    styleUrl: './toggle-full-width.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbToggleComponent]
})
class FlexParentsComponent {}

describe('A full-width toggle in a flex container', () => {
    it('should span a row, e.g. a list item\'s, without growing a column\'s height', async () => {
        TestBed.configureTestingModule({ imports: [FlexParentsComponent], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(FlexParentsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement
        const rect = (selector: string) => (element.querySelector(selector) as HTMLElement).getBoundingClientRect()

        expect(rect('.in-row').width).toBeCloseTo(400, 0)
        expect(rect('.in-row .toggle').right).toBeCloseTo(rect('.flex-row').right, 0)
        expect(rect('.in-column').width).toBeCloseTo(400, 0)
        expect(rect('.in-column').height).toBeLessThan(100)
        fixture.destroy()
    })
})
