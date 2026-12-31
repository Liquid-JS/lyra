import { describe, expect, it } from 'vitest'

import { type FileDocument, type FileTextStyle, ownColours, ownTextStyles, swatchNamesOf, textAlignOf } from './design-document.ts'

const kit = { swatches: new Set(['Text/Basic', 'Palette/Primary/500']), textStyles: new Set(['Paragraph/P1/Basic']) }

const colour = (red: number, green: number, blue: number, alpha = 1) => ({ red: red / 255, green: green / 255, blue: blue / 255, alpha })
const swatch = (id: string, name: string, value = colour(0, 0, 0)) => ({ do_objectID: id, name, value })
const style = (name: string): FileTextStyle => ({ name, value: { textStyle: { encodedAttributes: { MSAttributedStringFontAttribute: { attributes: { name: 'Inter-Regular', size: 14 } } } } } })

// A design over a light kit copy, `light`, and a dark one, `dark`, both libraries, as the guide has designers keep them:
// its own colours and text styles live in the copies.
const design: FileDocument = {
    sharedSwatches: { objects: [swatch('own-1', 'Order/Stamp', colour(255, 0, 0))] },
    layerTextStyles: { objects: [style('Price/Large'), style('Paragraph/P1/Basic')] },
    foreignSwatches: [
        { libraryID: 'dark', localSwatch: swatch('d-ink', 'Brand/Ink', colour(240, 240, 240)) },
        { libraryID: 'light', localSwatch: swatch('l-ink', 'Brand/Ink', colour(31, 42, 38)) },
        { libraryID: 'light', localSwatch: swatch('l-text', 'Text/Basic') },
        { libraryID: 'light', localSwatch: swatch('l-gum', 'Brand/Gum', colour(255, 251, 244, 0.5)) },
        { libraryID: 'dark', localSwatch: swatch('d-dusk', 'Brand/Dusk', colour(23, 58, 49)) }
    ],
    foreignTextStyles: [
        { libraryID: 'light', localSharedStyle: style('Eyebrow/Celadon') },
        { libraryID: 'dark', localSharedStyle: style('Eyebrow/Celadon') },
        { libraryID: 'light', localSharedStyle: style('Paragraph/P1/Basic') }
    ],
    foreignSymbols: [{ libraryID: 'light' }, { libraryID: 'light' }]
}

describe('a design\'s own colours and text styles', () => {
    it('counts those of the libraries it uses, e.g. a kit copy\'s, but the kit\'s, one of each name', () => {
        expect(ownColours(design, kit)).toEqual([
            { name: 'Order/Stamp', property: 'order-stamp', value: '#ff0000' },
            { name: 'Brand/Ink', property: 'brand-ink', value: '#1f2a26', library: 'light' },
            { name: 'Brand/Gum', property: 'brand-gum', value: '#fffbf480', library: 'light' },
            { name: 'Brand/Dusk', property: 'brand-dusk', value: '#173a31', library: 'dark' }
        ])
        expect(ownTextStyles(design, kit).map((own) => own.name)).toEqual(['Price/Large', 'Eyebrow/Celadon'])
    })

    it('takes a name both copies have from the library it doesn\'t avoid, e.g. not the dark copy given with --dark', () => {
        // Without one to avoid, the library the design takes most from.
        expect(ownColours(design, kit).find((own) => own.name === 'Brand/Ink')?.library).toBe('light')
        expect(ownColours(design, kit, new Set(['light'])).find((own) => own.name === 'Brand/Ink')).toEqual({ name: 'Brand/Ink', property: 'brand-ink', value: '#f0f0f0', library: 'dark' })
        // A colour only the avoided library has is still the design's.
        expect(ownColours(design, kit, new Set(['dark'])).map((own) => own.name)).toContain('Brand/Dusk')
    })

    it('names the colour variables its texts and its libraries\' text styles name by ID', () => {
        expect(swatchNamesOf(design).get('l-ink')).toBe('Brand/Ink')
        expect(swatchNamesOf(design).get('own-1')).toBe('Order/Stamp')
    })
})

describe('a text style\'s alignment as CSS', () => {
    it('writes right as the end, centred and justified, and nothing for the start a text has anyway', () => {
        expect(textAlignOf(1)).toBe('end')
        expect(textAlignOf(2)).toBe('center')
        expect(textAlignOf(3)).toBe('justify')
        expect([textAlignOf(0), textAlignOf(4), textAlignOf(undefined)]).toEqual([undefined, undefined, undefined])
    })
})
