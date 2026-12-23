import { Component } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { NbTabComponent, NbTabsetComponent } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-tabset class="by-selected">
      <nb-tab tabTitle="Orders">Orders</nb-tab>
      <nb-tab tabTitle="Archive" selected>Archive</nb-tab>
    </nb-tabset>
    <nb-tabset class="by-active">
      <nb-tab tabTitle="Orders">Orders</nb-tab>
      <nb-tab tabTitle="Archive" active>Archive</nb-tab>
    </nb-tabset>
  `,
    imports: [NbTabsetComponent, NbTabComponent]
})
class TabSelectedTestComponent {}

// A tab selected at the start by its `selected` input, or by `active`, its deprecated alias; the selected tab has the
// `selected` class, and the deprecated `active` one.
describe('nb-tab selected', () => {
    let fixture: ComponentFixture<TabSelectedTestComponent>

    const titles = (selector: string) =>
        [...fixture.nativeElement.querySelectorAll(`${selector} .tab-text`)].map((title: HTMLElement) => title.textContent?.trim())

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] })
        fixture = TestBed.createComponent(TabSelectedTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()
    })

    it('should select the tab given as selected, with its classes and aria-selected', () => {
        expect(titles('.by-selected .tab.selected')).toEqual(['Archive'])
        expect(titles('.by-selected .tab.active')).toEqual(['Archive'])
        expect(titles('.by-selected .tab[aria-selected=true]')).toEqual(['Archive'])
    })

    it('should select the tab given as active, the deprecated alias', () => {
        expect(titles('.by-active .tab.selected')).toEqual(['Archive'])
    })

    it('should move the classes with the selection', async () => {
        const first = fixture.nativeElement.querySelector('.by-selected .tab .tab-link') as HTMLElement
        first.click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(titles('.by-selected .tab.selected')).toEqual(['Orders'])
        expect(titles('.by-selected .tab.active')).toEqual(['Orders'])
    })
})
