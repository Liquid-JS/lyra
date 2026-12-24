import { Component, CUSTOM_ELEMENTS_SCHEMA, Type, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { provideNbTheme } from '@liquid-js/lyr-core'

// A layout's elements as the structure CSS names them: a fixed header with route tabs, beside an expanded sidebar.
const template = `
  <div class="nb-theme-gnome" style="width: 1000px">
    <nb-layout>
      <div class="scrollable-container">
        <div class="layout">
          <nb-layout-header class="fixed" style="display: block">
            <nav class="probe-nav" style="display: flex">
              <nb-route-tabset>
                <ul class="route-tabset" style="display: flex">
                  <li class="route-tab selected active"><a class="tab-link probe-active" style="display: flex">Board</a></li>
                  <li class="route-tab"><a class="tab-link probe-tab" style="display: flex">Calls</a></li>
                </ul>
              </nb-route-tabset>
            </nav>
          </nb-layout-header>
          <nb-sidebar class="start expanded"></nb-sidebar>
        </div>
      </div>
    </nb-layout>
  </div>
`

@Component({
    template,
    styleUrl: './gnome-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class SplitHeaderComponent {}

@Component({
    template,
    styleUrl: './gnome-header-single.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class SingleHeaderComponent {}

describe('the GNOME look\'s header bar', () => {
    function render(component: Type<unknown>) {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(component)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const style = (selector: string, pseudo?: string) => getComputedStyle(element.querySelector(selector) as HTMLElement, pseudo)
        return { fixture, style }
    }

    it('should split over a sidebar, as AdwNavigationSplitView\'s, and span the window with $split-header: false', () => {
        const split = render(SplitHeaderComponent)
        expect(split.style('.probe-nav', '::before').content).toBe('""')
        expect(Number.parseFloat(split.style('.probe-nav').paddingInlineStart)).toBeGreaterThan(200)
        split.fixture.destroy()
        TestBed.resetTestingModule()

        const single = render(SingleHeaderComponent)
        expect(single.style('.probe-nav', '::before').content).toBe('none')
        expect(Number.parseFloat(single.style('.probe-nav').paddingInlineStart)).toBeLessThan(20)
        single.fixture.destroy()
    })

    it('should draw route tabs in it as AdwViewSwitcher: bold flat buttons as tall as its others, the selected one on a grey pill', () => {
        const { fixture, style } = render(SplitHeaderComponent)
        expect(style('.probe-active').minHeight).toBe('34px')
        expect(style('.probe-active').fontWeight).toBe('700')
        expect(style('.probe-active', '::before').display).toBe('none')
        expect(style('.probe-active').borderRadius).toBe('9px')
        expect(style('.probe-active').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
        expect(style('.probe-tab').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        fixture.destroy()
    })
})
