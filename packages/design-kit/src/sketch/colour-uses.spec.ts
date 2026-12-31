import { describe, expect, it } from 'vitest'

import { type ColourUse, refreshColourUses } from './colour-uses.ts'

interface FakeSwatch {
    id: string
    color: string
}

describe('a design\'s colour variables brought up to date', () => {
    it('gives a fill, a text, a shadow or an override its variable again where the variable\'s colour moved', () => {
        const synced = new Map<string, FakeSwatch>([['glass', { id: 'glass', color: '#ffffff99' }], ['ink', { id: 'ink', color: '#1F2A26FF' }]])
        const given = new Array<string>()
        const use = (what: string, swatch: FakeSwatch | undefined, color: string): ColourUse<FakeSwatch> => ({ swatch, color, give: (to) => given.push(`${what} ${to.color}`) })
        const uses = [
            use('fill', { id: 'glass', color: '#ffffffcc' }, '#ffffffcc'),
            use('text', { id: 'ink', color: '#1f2a26ff' }, '#1f2a26ff'),
            use('shadow', { id: 'glass', color: '#ffffffcc' }, '#ffffffcc'),
            use('override', { id: 'glass', color: '#ffffff99' }, '#ffffff99'),
            use('own colour', undefined, '#ff0000ff'),
            use('another library\'s', { id: 'other', color: '#000000ff' }, '#000000ff')
        ]
        expect(refreshColourUses(uses, (swatch) => synced.get(swatch.id))).toBe(2)
        expect(given).toEqual(['fill #ffffff99', 'shadow #ffffff99'])
    })
})
