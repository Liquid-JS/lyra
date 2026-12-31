import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderComponent,
    NbPageHeaderOutletComponent,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// Each look's page header in the page, with a title and a subtitle.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look" style="width: 30rem">
        <nb-page-header>
          <h1 *nbPageHeaderTitle>Inbox</h1>
          <p *nbPageHeaderSubtitle>12 unread</p>
        </nb-page-header>
        <span class="probe"></span>
      </div>
    }
  `,
    styleUrl: './page-header-subtitles.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbPageHeaderComponent, NbPageHeaderTitleDirective, NbPageHeaderSubtitleDirective]
})
class SubtitlesComponent {
    readonly looks = LOOKS
}

// The Windows look's title bar, its header's outlet showing the page's title and subtitle.
@Component({
    template: `
    <div class="nb-theme-windows" style="width: 40rem">
      <nb-layout>
        <nb-layout-header fixed><nb-page-header-outlet /></nb-layout-header>
        <nb-layout-column>
          <nb-page-header>
            <h1 *nbPageHeaderTitle>Inbox</h1>
            <p *nbPageHeaderSubtitle>12 unread</p>
          </nb-page-header>
        </nb-layout-column>
      </nb-layout>
    </div>
  `,
    styleUrl: './page-header-subtitles.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbLayoutColumnComponent,
        NbPageHeaderOutletComponent,
        NbPageHeaderComponent,
        NbPageHeaderTitleDirective,
        NbPageHeaderSubtitleDirective
    ]
})
class WindowsTitleBarComponent {}

describe('A page header\'s subtitle in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(SubtitlesComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const subtitle = (look: string) => element.querySelector(`[data-look="${look}"] .page-header-subtitle`) as HTMLElement
    const title = (look: string) => element.querySelector(`[data-look="${look}"] .page-header-title h1`) as HTMLElement
    /** A theme variable's value in a look, as the browser computes it for a property. */
    const value = (look: string, property: 'color' | 'fontSize' | 'fontWeight' | 'lineHeight', variable: string) => {
        const probe = element.querySelector(`[data-look="${look}"] .probe`) as HTMLElement
        probe.style.display = 'block'
        probe.style[property] = `var(--${variable})`
        const computed = getComputedStyle(probe)[property]
        probe.removeAttribute('style')
        return computed
    }

    it('should be a smaller line in the hint\'s colour under the title, on one line', () => {
        for (const look of LOOKS) {
            const style = getComputedStyle(subtitle(look))
            expect(style.color, look).toBe(value(look, 'color', 'text-hint-color'))
            expect(parseFloat(style.fontSize), look).toBeLessThan(parseFloat(getComputedStyle(title(look)).fontSize))
            expect(subtitle(look).getBoundingClientRect().top, look).toBeGreaterThanOrEqual(title(look).getBoundingClientRect().bottom - 0.5)
            expect(style.whiteSpace, look).toBe('nowrap')
        }
    })

    it('should take the caption\'s type, but in iOS\'s Footnote and Android\'s label medium', () => {
        for (const look of ['default', 'gnome', 'kde', 'macos', 'windows']) {
            expect(getComputedStyle(subtitle(look)).fontSize, look).toBe(value(look, 'fontSize', 'text-caption-font-size'))
            expect(getComputedStyle(subtitle(look)).lineHeight, look).toBe(value(look, 'lineHeight', 'text-caption-line-height'))
        }
        // macOS's 11pt toolbar subtitle, GNOME's caption under the window title: the caption already.
        expect(getComputedStyle(subtitle('macos')).fontSize).toBe('11px')

        const ios = getComputedStyle(subtitle('ios'))
        expect(ios.fontSize).toBe('13px')
        expect(ios.lineHeight).toBe('18px')
        // Its own tracking, not the title's.
        expect(ios.letterSpacing).not.toBe(getComputedStyle(title('ios')).letterSpacing)

        const android = getComputedStyle(subtitle('android'))
        expect(android.fontSize).toBe('12px')
        expect(android.lineHeight).toBe('16px')
        expect(android.fontWeight).toBe('500')
    })

    it('should fit Windows\' 48px title bar under the page title, which takes a line as tall as its text', async () => {
        element.remove()
        const fixture = TestBed.createComponent(WindowsTitleBarComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        element = fixture.nativeElement as HTMLElement

        const bar = (element.querySelector('nb-layout-header nav') as HTMLElement).getBoundingClientRect()
        const heading = element.querySelector('nb-page-header-outlet h1') as HTMLElement
        const line = element.querySelector('nb-page-header-outlet .page-header-subtitle') as HTMLElement
        expect(bar.height).toBe(48)
        expect(getComputedStyle(heading).lineHeight).toBe(getComputedStyle(heading).fontSize)
        expect(heading.getBoundingClientRect().top).toBeGreaterThanOrEqual(bar.top)
        expect(line.getBoundingClientRect().bottom).toBeLessThanOrEqual(bar.bottom)
    })
})
