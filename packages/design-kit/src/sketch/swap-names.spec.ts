import { describe, expect, it } from 'vitest'

import { copyName, kitDifferences, namesIn, type SwapKind } from './swap-names.ts'

/** A kit copy's library with the names given, which counts its lists and imports. */
function library(names: Partial<Record<SwapKind, string[]>>) {
    const calls = { lists: new Array<SwapKind>(), imports: new Array<string>() }
    const list = (kind: SwapKind) => {
        calls.lists.push(kind)
        return (names[kind] ?? []).map((name, at) => ({
            name,
            import: () => {
                calls.imports.push(`${kind}:${name}`)
                return { kind, name, at }
            }
        }))
    }
    return { calls, list }
}

describe('swapping a board to another kit copy', () => {
    it('finds each item by its name in the copy, of its own kind', () => {
        const { list } = library({ symbols: ['Button/Medium/Rectangle'], textStyles: ['Paragraph/P1/Basic'], swatches: ['Primary/500'] })
        const { find, missing } = namesIn(list)
        expect(find('symbols', 'Button/Medium/Rectangle')).toEqual({ kind: 'symbols', name: 'Button/Medium/Rectangle', at: 0 })
        expect(find('textStyles', 'Paragraph/P1/Basic')).toMatchObject({ kind: 'textStyles' })
        expect(find('swatches', 'Primary/500')).toMatchObject({ kind: 'swatches' })
        // A layer style of a symbol's name isn't the symbol.
        expect(find('layerStyles', 'Button/Medium/Rectangle')).toBeUndefined()
        expect(missing).toEqual({ 'Button/Medium/Rectangle': 'layerStyles' })
    })

    it('lists each kind once, and imports each name once, however many layers use it', () => {
        const { calls, list } = library({ symbols: ['Toggle/Medium', 'Tag/Small/Plain'] })
        const { find } = namesIn(list)
        find('symbols', 'Toggle/Medium')
        find('symbols', 'Toggle/Medium')
        find('symbols', 'Tag/Small/Plain')
        find('symbols', 'Nothing')
        find('symbols', 'Nothing')
        expect(calls.lists).toEqual(['symbols'])
        expect(calls.imports).toEqual(['symbols:Toggle/Medium', 'symbols:Tag/Small/Plain'])
    })

    it('takes the design\'s own copy of an item from the copy before importing it', () => {
        const { calls, list } = library({ layerStyles: ['Tag/Filled/Primary/Default', 'Alert/Outline/Warning'] })
        const { find } = namesIn(list, (kind) => (kind === 'layerStyles' ? [{ kind, name: 'Tag/Filled/Primary/Default', at: -1 }] : []))
        expect(find('layerStyles', 'Tag/Filled/Primary/Default')).toMatchObject({ at: -1 })
        expect(find('layerStyles', 'Alert/Outline/Warning')).toMatchObject({ at: 1 })
        expect(calls.imports).toEqual(['layerStyles:Alert/Outline/Warning'])
    })

    it('takes the first of two items of a name, and keeps names the copy lacks as missing', () => {
        const { list } = library({ swatches: ['Basic/100', 'Basic/100', 'Basic/200'] })
        const { find, missing } = namesIn(list)
        expect(find('swatches', 'Basic/100')).toMatchObject({ at: 0 })
        expect(find('swatches', 'Brand/Ink')).toBeUndefined()
        expect(missing).toEqual({ 'Brand/Ink': 'swatches' })
    })

    it('names each board\'s copy, and refuses one name for several boards', () => {
        expect(copyName('{name} · Dark', 'Settings', 2)).toBe('Settings · Dark')
        expect(copyName('Settings · Dark', 'Settings', 1)).toBe('Settings · Dark')
        expect(() => copyName('Dark', 'Settings', 2)).toThrow(/\{name\}/)
    })

    it('tells copies of different kit builds apart by their components\' fingerprints', () => {
        expect(kitDifferences({ Button: 'a', Toggle: 'b' }, { Button: 'a', Toggle: 'b' })).toEqual([])
        expect(kitDifferences({ Button: 'a', Toggle: 'b' }, { Toggle: 'c', Button: 'a', Alert: 'd' })).toEqual(['Alert', 'Toggle'])
        expect(kitDifferences(undefined, { Button: 'a' })).toEqual([])
    })
})
