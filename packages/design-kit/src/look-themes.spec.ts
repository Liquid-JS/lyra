import { describe, expect, it } from 'vitest'

import { brandMix, lookThemes } from './look-themes.ts'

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
