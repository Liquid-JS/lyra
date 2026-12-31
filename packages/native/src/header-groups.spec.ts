import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// In each look, a group of plain buttons in the header and one on the page, as the structure CSS names their elements.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        <nb-layout-header style="display: block">
          <nav style="display: flex">
            <nb-button-group class="in-header" style="display: inline-flex">
              <button nbButton class="appearance-ghost status-basic size-medium">Share</button>
              <button nbButton class="appearance-ghost status-basic size-medium">Edit</button>
            </nb-button-group>
          </nav>
        </nb-layout-header>
        <nb-button-group class="on-page" style="display: inline-flex">
          <button nbButton class="appearance-filled status-basic size-medium">Day</button>
          <button nbButton class="appearance-filled status-basic size-medium">Week</button>
        </nb-button-group>
      </div>
    }
  `,
    styleUrl: './header-groups.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class GroupsComponent {
    readonly looks = LOOKS
}

describe('A group of plain buttons', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(GroupsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const style = (look: string, selector: string) => {
            const found = element.querySelector(`[data-look="${look}"] ${selector}`)
            expect(found, `${look} ${selector}`).toBeTruthy()
            return getComputedStyle(found as Element)
        }
        return { fixture, style }
    }

    it('should stay a group of buttons on the page, not a segmented control, under iOS and macOS', () => {
        const { fixture, style } = render()
        for (const look of ['ios', 'macos']) {
            expect(style(look, '.on-page').backgroundColor, look).toBe(style('default', '.on-page').backgroundColor)
        }
        fixture.destroy()
    })

    it('should share one capsule in the header under iOS and macOS, macOS\'s segments with a hairline between them', () => {
        const { fixture, style } = render()
        expect(style('ios', '.in-header').borderTopLeftRadius).toBe('1600px')
        expect(style('ios', '.in-header').backdropFilter).not.toBe('none')
        expect(style('ios', '.in-header > [nbButton]').backdropFilter).toBe('none')
        expect(style('ios', '.in-header > [nbButton] + [nbButton]').borderLeftColor).toBe('rgba(0, 0, 0, 0)')

        expect(style('macos', '.in-header').borderTopLeftRadius).toBe('1600px')
        expect(style('macos', '.in-header').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
        expect(style('macos', '.in-header > [nbButton]').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        expect(style('macos', '.in-header > [nbButton] + [nbButton]').boxShadow).toContain('inset')

        expect(style('default', '.in-header').borderTopLeftRadius).toBe('0px')
        fixture.destroy()
    })
})
