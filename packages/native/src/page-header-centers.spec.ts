import { Component, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderCenterDirective,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

// A look's toolbar or navigation bar, its header's outlet showing a page's title, a switcher in the centre and an action.
@Component({
    template: `
    <div [class]="'nb-theme-' + look()" style="width: 48rem">
      <nb-layout>
        <nb-layout-header fixed><nb-page-header-outlet /></nb-layout-header>
        <nb-layout-column>
          <nb-page-header>
            <h1 *nbPageHeaderTitle>Album</h1>
            <p *nbPageHeaderSubtitle>48 photos</p>
            <div class="switcher" style="width: 10rem; height: 1.75rem" *nbPageHeaderCenter>Photos | Albums</div>
            <button type="button" style="width: 2.5rem" *nbPageHeaderEnd>Search</button>
          </nb-page-header>
        </nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './page-header-centers.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbLayoutColumnComponent,
        NbPageHeaderOutletComponent,
        NbPageHeaderComponent,
        NbPageHeaderTitleDirective,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderCenterDirective,
        NbPageHeaderEndDirective
    ]
})
class ToolbarComponent {
    readonly look = signal('default')
}

describe('A page header\'s centre in each look', () => {
    async function render(look: string) {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(ToolbarComponent)
        fixture.componentInstance.look.set(look)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const outlet = element.querySelector('nb-page-header-outlet') as HTMLElement
        const box = (selector: string) => (outlet.querySelector(selector) as HTMLElement).getBoundingClientRect()
        const middle = (rect: DOMRect) => rect.left + rect.width / 2
        return {
            fixture,
            offCentre: Math.abs(middle(box('.switcher')) - middle(outlet.getBoundingClientRect())),
            title: outlet.querySelector('.page-header-title') as HTMLElement,
            box
        }
    }

    // macOS's toolbar centre (NSToolbar's centred items), Windows' title bar content, and Lyra's own: a title at the
    // start, the switcher in the middle of the bar.
    for (const look of ['default', 'android', 'kde', 'macos', 'windows']) {
        it(`should centre it on the bar with the title at its start in the ${look} look`, async () => {
            const { fixture, offCentre, title, box } = await render(look)
            expect(offCentre).toBeLessThanOrEqual(1)
            expect(getComputedStyle(title).clipPath).toBe('none')
            expect(box('.page-header-title h1').width).toBeGreaterThan(20)
            expect(box('.page-header-title').right).toBeLessThanOrEqual(box('.switcher').left)
            expect(box('.switcher').right).toBeLessThanOrEqual(box('.page-header-end button').left)
            fixture.destroy()
        })
    }

    // iOS's title view (SwiftUI's .principal) and GNOME's title widget, e.g. AdwViewSwitcher: in the title's place.
    for (const look of ['ios', 'gnome']) {
        it(`should take the centred title's place in the ${look} look, the title still its heading`, async () => {
            const { fixture, offCentre, title, box } = await render(look)
            expect(offCentre).toBeLessThanOrEqual(1)
            expect(getComputedStyle(title).clipPath).toBe('inset(50%)')
            expect(box('.page-header-title').width).toBeLessThanOrEqual(1)
            expect(title.querySelector('h1')?.textContent).toBe('Album')
            expect(box('.switcher').right).toBeLessThanOrEqual(box('.page-header-end button').left)
            fixture.destroy()
        })
    }
})
