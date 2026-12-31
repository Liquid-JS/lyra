import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbTabComponent, NbTabsetComponent, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// Each look's tabset, too narrow for its tabs, with the ones that don't fit in a More button's menu.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        <nb-tabset overflow="more" style="display: block; width: 16rem">
          <nb-tab tabTitle="Overview"><p>Overview</p></nb-tab>
          <nb-tab tabTitle="Activity"><p>Activity</p></nb-tab>
          <nb-tab tabTitle="Settings"><p>Settings</p></nb-tab>
          <nb-tab tabTitle="Members"><p>Members</p></nb-tab>
        </nb-tabset>
      </div>
    }
  `,
    styleUrl: './tab-more.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTabsetComponent, NbTabComponent]
})
class TabMoreComponent {
    readonly looks = LOOKS
}

describe('A tabset\'s More button in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        const fixture = TestBed.createComponent(TabMoreComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        // The tabs that don't fit move to the menu once the tabset has measured them.
        await new Promise((resolve) => setTimeout(resolve, 100))
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    // The baseline of an element's text, where an empty inline block after it sits.
    const baseline = (text: Element) => {
        const marker = document.createElement('span')
        marker.style.display = 'inline-block'
        text.append(marker)
        const bottom = marker.getBoundingClientRect().bottom
        marker.remove()
        return bottom
    }

    it('should hold the tabs that don\'t fit, its title level with theirs', () => {
        for (const look of LOOKS) {
            const more = element.querySelector(`[data-look="${look}"] .more-button .tab-text`)
            expect(more, look).toBeTruthy()
            const tab = element.querySelector(`[data-look="${look}"] .tab:not(.overflowed) .tab-text`) as Element
            expect(baseline(more as Element), look).toBeCloseTo(baseline(tab), 0)
            const middle = (box: DOMRect) => box.top + box.height / 2
            const link = (tab.closest('.tab-link') as Element).getBoundingClientRect()
            expect(middle((more as Element).closest('.more-button')?.getBoundingClientRect() as DOMRect), look).toBeCloseTo(middle(link), 0)
        }
    })
})
