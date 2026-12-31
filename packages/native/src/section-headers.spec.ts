import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbCardBodyComponent, NbCardComponent, NbSectionHeaderDirective, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// Each look's headings: a plain one before a grid, one before a card, and one marked as a section's header before a grid.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look" style="width: 30rem">
        <h2 class="plain">May 2026</h2>
        <div class="tiles"><nb-card><nb-card-body>Riverside</nb-card-body></nb-card></div>
        <h2 class="before-card">April 2026</h2>
        <nb-card><nb-card-body>Old town</nb-card-body></nb-card>
        <h2 class="marked" nbSectionHeader>March 2026</h2>
        <div class="tiles"><nb-card><nb-card-body>Harbour</nb-card-body></nb-card></div>
        <span class="probe"></span>
      </div>
    }
  `,
    styleUrl: './section-headers.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbCardComponent, NbCardBodyComponent, NbSectionHeaderDirective]
})
class HeadingsComponent {
    readonly looks = LOOKS
}

describe('A section\'s header in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(HeadingsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const heading = (look: string, name: string) => element.querySelector(`[data-look="${look}"] h2.${name}`) as HTMLElement
    const style = (look: string, name: string) => getComputedStyle(heading(look, name))
    /** A theme variable's value in a look, as the browser computes it for a property. */
    const value = (look: string, property: 'color' | 'fontSize' | 'paddingInlineStart', variable: string) => {
        const probe = element.querySelector(`[data-look="${look}"] .probe`) as HTMLElement
        probe.style.display = 'block'
        probe.style[property] = `var(--${variable})`
        const computed = getComputedStyle(probe)[property]
        probe.removeAttribute('style')
        return computed
    }

    it('should draw a heading right before a card as the section\'s header in Android and KDE, as iOS does', () => {
        expect(style('android', 'before-card').color).toBe(value('android', 'color', 'android-section-title-text-color'))
        expect(style('android', 'plain').color).not.toBe(style('android', 'before-card').color)

        expect(style('kde', 'before-card').fontWeight).toBe('700')
        expect(getComputedStyle(heading('kde', 'before-card'), '::after').content).toBe('""')
        expect(getComputedStyle(heading('kde', 'plain'), '::after').content).toBe('none')

        expect(style('ios', 'before-card').fontWeight).toBe('700')
    })

    it('should draw a heading marked nbSectionHeader as the look\'s section header, whatever comes after it', () => {
        // The implicit headers' rules.
        expect(style('android', 'marked').color).toBe(value('android', 'color', 'android-section-title-text-color'))
        expect(style('android', 'marked').paddingTop).toBe(style('android', 'before-card').paddingTop)
        expect(style('kde', 'marked').fontWeight).toBe('700')
        expect(getComputedStyle(heading('kde', 'marked'), '::after').content).toBe('""')
        expect(style('ios', 'marked').fontWeight).toBe('700')
        expect(style('ios', 'marked').paddingInlineStart).toBe(value('ios', 'paddingInlineStart', 'list-item-padding-inline'))
        expect(style('ios', 'marked').fontSize).toBe(style('ios', 'before-card').fontSize)

        // GNOME's .heading and macOS's group title: bold at the body's size; Windows' BodyStrong: semibold.
        for (const [look, weight, below] of [['gnome', '700', '6px'], ['macos', '700', '6px'], ['windows', '600', '8px']] as const) {
            expect(style(look, 'marked').fontWeight, look).toBe(weight)
            expect(style(look, 'marked').fontSize, look).toBe(value(look, 'fontSize', 'text-paragraph-font-size'))
            expect(style(look, 'marked').marginBottom, look).toBe(below)
            expect(style(look, 'plain').fontSize, look).not.toBe(style(look, 'marked').fontSize)
        }
    })

    it('should leave a marked heading as it is in Lyra\'s own theme', () => {
        for (const property of ['color', 'fontSize', 'fontWeight', 'lineHeight', 'marginBottom', 'paddingInlineStart'] as const) {
            expect(style('default', 'marked')[property], property).toBe(style('default', 'plain')[property])
        }
    })

    it('should leave a plain heading before a grid alone in every look', () => {
        for (const look of LOOKS) {
            expect(getComputedStyle(heading(look, 'plain'), '::after').content, look).toBe('none')
        }
        expect(style('ios', 'plain').paddingInlineStart).toBe('0px')
    })
})
