import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { provideNbTheme } from '@liquid-js/lyr-core'

// The themes and structure CSS of looks.spec.scss, on elements in each theme.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <span class="look-probe">Probe</span>
      </div>
    }
    <span class="look-brand-surface"></span>
  `,
    styleUrl: './looks.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class LookStylesHostComponent {
    readonly themes = ['default', 'dark', 'alpha', 'alpha-dark', 'beta', 'custom', 'look-roles', 'brand-roles', 'no-roles']
}

const typeRoles = [
    'display',
    'heading-1',
    'heading-2',
    'heading-3',
    'heading-4',
    'heading-5',
    'heading-6',
    'subtitle',
    'subtitle-2',
    'paragraph',
    'paragraph-2',
    'label',
    'caption',
    'caption-2',
    'button'
]

describe('the looks\' Sass', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(LookStylesHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const theme = (name: string) => {
            const element = host.querySelector(`[data-theme="${name}"]`)
            const probe = element?.querySelector('.look-probe')
            assert(element && probe, `no ${name} theme`)
            const style = getComputedStyle(element)
            // A long value may be written over several lines.
            const value = (variable: string) => style.getPropertyValue(variable).trim().replace(/\s+/g, ' ')
            return {
                look: value('--look'),
                primary: value('--color-primary-500'),
                text: value('--font-family-primary'),
                heading: value('--font-family-secondary'),
                radius: value('--card-border-radius'),
                structure: getComputedStyle(probe).outlineColor,
                // The type roles in the display font, when it differs from the text font.
                displayRoles: typeRoles.filter((role) => value(`--text-${role}-font-family`) === value('--font-family-secondary')),
                // The type roles in neither.
                otherRoles: typeRoles.filter((role) => ![value('--font-family-secondary'), value('--font-family-primary')]
                    .includes(value(`--text-${role}-font-family`)))
            }
        }
        return { host, theme }
    }

    it('should apply a look\'s structure CSS only under its own themes', () => {
        const { theme } = render()
        expect(theme('alpha').structure).toBe('rgb(1, 2, 3)')
        expect(theme('alpha-dark').structure).toBe('rgb(1, 2, 3)')
        expect(theme('beta').structure).toBe('rgb(4, 5, 6)')
        // Lyra's own themes have no look: the probe keeps its text colour, as outlines do.
        for (const name of ['default', 'dark']) {
            expect(['rgb(1, 2, 3)', 'rgb(4, 5, 6)', 'rgb(7, 8, 9)']).not.toContain(theme(name).structure)
        }
    })

    it('should say each theme\'s look in its look variable', () => {
        const { theme } = render()
        expect(['default', 'dark', 'alpha', 'alpha-dark', 'beta', 'custom'].map((name) => theme(name).look)).toEqual([
            '',
            '',
            'alpha',
            'alpha',
            'beta',
            'custom'
        ])
    })

    it('should derive the primary palette from the brand, and Lyra\'s primary without one', () => {
        const { theme } = render()
        expect(theme('alpha').primary).toBe('#0f8b8d')
        expect(theme('alpha-dark').primary).toBe('#0f8b8d')
        expect(theme('beta').primary).toBe('#3469d1')
    })

    it('should build a look\'s theme from the brand\'s fonts, the system font list and the look\'s own variables', () => {
        const { theme } = render()
        expect(theme('custom')).toEqual(expect.objectContaining({
            primary: '#0f8b8d',
            text: '-apple-system, "Helvetica Neue", sans-serif',
            heading: '"Fraunces", serif',
            radius: '1rem'
        }))
        // Without a display font, headings take the text font.
        expect(theme('default').heading).toBe(theme('default').text)
    })

    it('should give the display font to the largest titles, and the text font to the other headings', () => {
        const { theme } = render()
        const custom = theme('custom')
        expect(custom.heading).toBe('"Fraunces", serif')
        expect(custom.displayRoles).toEqual(['display', 'heading-1'])
        expect(custom.otherRoles).toEqual([])
    })

    it('should give the display font to the type roles a look or the brand names', () => {
        const { theme } = render()
        // The look's own default.
        expect(theme('look-roles').displayRoles).toEqual(['display', 'heading-1', 'heading-2'])
        // The brand's list, over the look's default and the look's own variables.
        expect(theme('brand-roles').displayRoles).toEqual(['heading-2', 'subtitle'])
        // An empty list: every role in the text font.
        expect(theme('no-roles').heading).toBe('"Fraunces", serif')
        expect(theme('no-roles').displayRoles).toEqual([])
        for (const name of ['look-roles', 'brand-roles', 'no-roles']) {
            expect(theme(name).otherRoles).toEqual([])
        }
    })

    it('should tell which surfaces carry the brand', () => {
        const { host } = render()
        const surface = host.querySelector('.look-brand-surface')
        assert(surface, 'no brand surface probe')
        expect(getComputedStyle(surface, '::after').content).toBe('"true false"')
    })
})
