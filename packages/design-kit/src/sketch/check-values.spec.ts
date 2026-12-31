import { describe, expect, it } from 'vitest'

import { ColourVariables, hasOwnLook, nearestColour, themeIdOf } from './check-values.ts'

describe('an instance\'s own look', () => {
    it('counts a blur in the blurs Sketch\'s files and API have, as the one blur they had before', () => {
        expect(hasOwnLook({ opacity: 1, shadows: [], blurs: [{ enabled: true }] })).toBe(true)
        expect(hasOwnLook({ opacity: 1, shadows: [], blurs: [{ enabled: false }] })).toBe(false)
        expect(hasOwnLook({ opacity: 1, shadows: [], blur: { enabled: true } })).toBe(true)
        expect(hasOwnLook({ opacity: 0.5, shadows: [] })).toBe(true)
        expect(hasOwnLook({ opacity: 1, shadows: [{ enabled: false }] })).toBe(false)
    })
})

describe('the nearest colour variable', () => {
    // A design with a light and a dark kit copy as libraries: each has the kit's Palette/Basic/300 and the design's
    // own Brand/Ink, in its scheme's colour.
    const variables = new ColourVariables()
    variables.add('Palette/Basic/300', '#eeedf5ff', 'dark')
    variables.add('Palette/Basic/300', '#f3ede1ff', 'light')
    variables.add('Brand/Ink', '#c8d4ccff', 'dark')
    variables.add('Brand/Ink', '#1f2a26ff', 'light')
    variables.add('Brand/Ink', '#1f2a26ff', 'light')
    variables.add('Text/Basic', '#1f2a26ff')

    it('keeps each name\'s colour in each library, own names too, once', () => {
        expect(variables.list.filter((variable) => variable.name === 'Brand/Ink')).toHaveLength(2)
        expect(variables.has('Brand/Ink')).toBe(true)
    })

    it('names a library\'s colour of the name, not the other\'s, and the one for what the colour is on', () => {
        expect(nearestColour(variables.list, '#f3ede1ff')).toEqual({ name: 'Palette/Basic/300', color: '#f3ede1ff', library: 'light' })
        expect(nearestColour(variables.list, '#1f2a26ff', 'text')?.name).toBe('Text/Basic')
        expect(nearestColour(variables.list, '#c8d4ccff')).toEqual({ name: 'Brand/Ink', color: '#c8d4ccff', library: 'dark' })
    })

    it('takes the board\'s library\'s colours first, and the others where none of its is near', () => {
        // A colour between the copies' 300s, on a light board: the light copy's.
        expect(nearestColour(variables.list, '#f0edebff', 'fill', 'light')?.color).toBe('#f3ede1ff')
        expect(nearestColour(variables.list, '#f0edebff', 'fill', 'dark')?.color).toBe('#eeedf5ff')
        // On a light board, a colour only the dark copy has near it.
        expect(nearestColour(variables.list, '#c8d4ccff', 'fill', 'light')?.library).toBe('dark')
    })
})

describe('the theme ID of a design\'s own classes', () => {
    it('is the design\'s, else that of the themed library it takes most from, else custom', () => {
        const libraries = [{ uses: 3, id: () => 'acme-dark' }, { uses: 40, id: () => 'acme' }, { uses: 90, id: () => undefined }]
        expect(themeIdOf('shop', libraries)).toBe('shop')
        expect(themeIdOf(undefined, libraries)).toBe('acme')
        expect(themeIdOf(undefined, [])).toBe('custom')
    })
})
