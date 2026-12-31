import { describe, expect, it } from 'vitest'

import { atBrandLightness, brandMix, compiled, lookThemes, lookThemesFollowingBrand } from './look-themes.ts'
import { colourIn, derive, valuesOf } from './sketch/theme/values.ts'

// Lyra's primary, #3469d1, and the probes, #20c040 and #d030b0, mixed 30% into white, as Sass's `color.mix` gives them.
const mix = (primary: number[]) => `rgb(${primary.map((channel) => `${((channel * 0.3 + 255 * 0.7) / 255) * 100}%`).join(', ')})`

describe('a look\'s colours from the brand', () => {
    it('writes a colour mixed from the primary as that mix of color-primary-500', () => {
        const value = `0 1px 0 ${mix([0x34, 0x69, 0xd1])}`
        const probed = [`0 1px 0 ${mix([0x20, 0xc0, 0x40])}`, `0 1px 0 ${mix([0xd0, 0x30, 0xb0])}`]
        expect(brandMix(value, probed)).toBe('0 1px 0 color-mix(in srgb, var(--color-primary-500) 30%, #ffffff)')
    })

    it('writes the primary itself as its variable, and leaves what follows it otherwise', () => {
        expect(brandMix('#3469d1', ['#20c040', '#d030b0'])).toBe('var(--color-primary-500)')
        // A shade of a palette, which isn't a mix of the primary and one colour.
        expect(brandMix('#ccd8f4', ['#c2f0c8', '#f4c4ea'])).toBeUndefined()
    })

    it('writes a see-through colour of the primary, e.g. KDE\'s hovered accent, as its mix with transparent', () => {
        expect(brandMix('rgba(52, 105, 209, 0.3)', ['rgba(32, 192, 64, 0.3)', 'rgba(208, 48, 176, 0.3)'])).toBe('color-mix(in srgb, var(--color-primary-500) 30%, transparent)')
        // One whose alpha follows the primary too isn't a mix.
        expect(brandMix('rgba(52, 105, 209, 0.3)', ['rgba(32, 192, 64, 0.5)', 'rgba(208, 48, 176, 0.3)'])).toBeUndefined()
    })

    it('writes a colour made at a lightness of the primary\'s as OKLCH relative to it', () => {
        // Sass's -at-lightness of Lyra's primary, the probes and the dark and light ones, no lighter than 50%.
        const made = ['rgb(40, 92, 195)', 'rgb(0, 124, 0)', 'rgb(172, 0, 144)', 'rgb(30, 44, 80)', 'rgb(67, 104, 131)']
        expect(atBrandLightness(made[0] ?? '', made.slice(1))).toBe('oklch(from var(--color-primary-500) min(l, 0.5) c h)')
        expect(atBrandLightness('#ffffff', ['#000000', '#000000', '#ffffff', '#000000'])).toBeUndefined()
    })
})

describe('a look\'s theme over a brand', () => {
    it('follows the primary wherever the look\'s code does, but for the variables it names', () => {
        const { themes, unfollowed } = lookThemesFollowingBrand()
        expect(themes['kde']?.['color-primary-transparent-hover']).toBe('color-mix(in srgb, var(--color-primary-500) 30%, transparent)')
        expect(themes['gnome-dark']?.['color-primary-disabled']).toBe('color-mix(in srgb, var(--color-primary-500) 50%, transparent)')
        expect(themes['windows-dark']?.['color-primary-default']).toBe('oklch(from var(--color-primary-500) max(l, 0.76) c h)')
        expect(unfollowed['windows']).toEqual(['text-control-primary-color'])
        // A primary over each look's base, as the theme script works its values out, against the look's own Sass: no
        // colour that follows the primary there keeps the colour it has for Lyra's.
        const primary = '#c0392b'
        const [brand, lyra] = [compiled(`(primary: ${primary})`), compiled()]
        const kept = Object.entries(themes).flatMap(([base, formulas]) => {
            if (base.startsWith('android')) {
                return []
            }
            const value = valuesOf({ ...formulas, ...derive({ 'color-primary-500': primary }, formulas) })
            const [sass, own] = [valuesOf(brand[base] ?? {}), valuesOf(lyra[base] ?? {})]
            const near = (one: string, other: string) => [0, 1, 2, 3].every((at) => Math.abs(parseInt(one.slice(1 + at * 2, 3 + at * 2), 16) - parseInt(other.slice(1 + at * 2, 3 + at * 2), 16)) <= 2)
            return Object.keys(brand[base] ?? {}).filter((variable) => {
                const [wanted, before, got] = [colourIn(sass(variable)), colourIn(own(variable)), colourIn(value(variable))]
                return wanted && before && got && !near(wanted, before) && near(got, before) && !unfollowed[base]?.includes(variable)
            }).map((variable) => `${base} ${variable}`)
        })
        expect(kept).toEqual([])
    }, 120_000)
})

describe('a look\'s theme', () => {
    it('has the values every look sets alike, which their shared rule holds', () => {
        const themes = lookThemes()
        expect(themes['macos']?.['checkbox-tiny-text-font-weight']).toBe('var(--checkbox-medium-text-font-weight)')
        expect(themes['gnome-dark']?.['toggle-large-text-font-weight']).toBe('var(--toggle-medium-text-font-weight)')
        // And its own, e.g. a card's background.
        expect(themes['macos']?.['card-background-color']).toBe('#f5f5f7')
    }, 60_000)
})
