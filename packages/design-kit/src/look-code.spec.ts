import { describe, expect, it } from 'vitest'

import { designOverLook, lookOfBase, lookScss } from './look-code.ts'

describe('look code', () => {
    it('reads a base theme\'s look and scheme', () => {
        expect(lookOfBase('gnome')).toEqual({ look: 'gnome', scheme: 'light' })
        expect(lookOfBase('macos-dark')).toEqual({ look: 'macos', scheme: 'dark' })
        expect(lookOfBase('dark')).toBeUndefined()
        expect(lookOfBase('material-dark')).toBeUndefined()
    })

    it('sorts a design\'s values into the brand, its own and the look\'s', () => {
        const values = {
            'color-primary-500': '#4fa52f',
            'color-primary-600': '#3d8c28',
            'font-family-primary': '-apple-system, system-ui, \'Inter\', sans-serif',
            'font-family-secondary': '\'Encode Sans Expanded\', sans-serif',
            'card-border-radius': '1.625rem',
            'card-shadow': '0 0 0 1px rgb(0 0 6 / 0.03)',
            'text-label-text-transform': 'uppercase'
        }
        const own = { 'card-border-radius': '0.75rem', 'card-shadow': '0 0 0 1px rgba(0, 0, 6, 0.03)' }
        const sorted = designOverLook(values, own, 'ios', { ownShades: ['color-primary-500', 'color-primary-600'] })
        expect(sorted.brand).toEqual({ primary: '#4fa52f', displayFont: '\'Encode Sans Expanded\', sans-serif' })
        expect(sorted.overrides).toEqual({ 'text-label-text-transform': 'uppercase' })
        expect(sorted.dropped).toEqual({ 'card-border-radius': { design: '1.625rem', look: '0.75rem' } })
        expect(sorted.notes.join('\n')).toContain('look\'s own text font stays')
        expect(sorted.notes.join('\n')).toContain('color-primary-600')
        expect(designOverLook(values, own, 'ios', { keep: ['card-border-radius'] }).overrides).toHaveProperty('card-border-radius', '1.625rem')
        expect(Object.keys(designOverLook(values, own, 'ios', { keep: true }).dropped)).toEqual([])
    })

    it('registers the look\'s theme from the brand with the design\'s values over it', () => {
        const scss = lookScss({
            name: 'Acme',
            id: 'acme',
            look: 'gnome',
            scheme: 'dark',
            brand: { primary: '#0f8b8d', displayFont: '\'Fraunces\', serif' },
            overrides: { 'font-family-mono': '\'Martian Mono\', monospace', 'border-radius': '0.5rem' }
        })
        expect(scss).toContain('@use \'@liquid-js/lyr-core/styles/themes/dark\';')
        expect(scss).toContain('$brand: (primary: #0f8b8d, display-font: (\'Fraunces\', serif));')
        expect(scss).toContain('  border-radius: 0.5rem,\n  font-family-mono: string.unquote(')
        expect(scss).toContain('nb-register-theme(map.merge(gnome.nb-gnome-theme($brand, dark), $overrides), acme, dark);')
    })
})
