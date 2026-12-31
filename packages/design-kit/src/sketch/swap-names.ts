/** A kind of item a kit copy has, by the reference list its library gives a document. */
export type SwapKind = 'symbols' | 'layerStyles' | 'textStyles' | 'swatches'

/** An item a library lists for a document, e.g. a symbol, which `import()` brings into it. */
export interface SwapReference<T> {
    readonly name: string
    import(): T
}

/**
 * The items of the kit copy a board moves to, by name: each kind listed only when a name of it is looked up, as a
 * kit's symbols take seconds to list, and each name imported once, however many layers use it. The design's own copy
 * of an item from the copy, which `existing` lists, e.g. a style a symbol brought, comes before importing another.
 * Where the copy has a name twice, the first is taken, as Sketch's own lookups do. A name the copy lacks, e.g. one a
 * newer kit added, is kept in `missing`, with its kind, and the layer keeps what it has.
 */
export function namesIn<T extends { name: string }>(list: (kind: SwapKind) => Array<SwapReference<T>>, existing: (kind: SwapKind) => T[] = () => []) {
    const listed = new Map<SwapKind, Map<string, SwapReference<T>>>()
    const had = new Map<SwapKind, T[]>()
    const imported = new Map<string, T | undefined>()
    const missing: Record<string, SwapKind> = {}
    const find = (kind: SwapKind, name: string): T | undefined => {
        const key = `${kind}:${name}`
        if (imported.has(key)) {
            return imported.get(key)
        }
        let copies = had.get(kind)
        if (!copies) {
            copies = existing(kind)
            had.set(kind, copies)
        }
        const copy = copies.find((candidate) => candidate.name === name)
        if (copy) {
            imported.set(key, copy)
            return copy
        }
        let byName = listed.get(kind)
        if (!byName) {
            byName = new Map()
            for (const entry of list(kind)) {
                if (!byName.has(entry.name)) {
                    byName.set(entry.name, entry)
                }
            }
            listed.set(kind, byName)
        }
        const reference = byName.get(name)
        if (!reference) {
            missing[name] = kind
        }
        const item = reference?.import()
        imported.set(key, item)
        return item
    }
    return { find, missing }
}

/**
 * The name of a board's copy, `copy` with `{name}` as the board's own, e.g. `{name} · Dark` for `Settings · Dark`. A
 * name without `{name}` names one board's copy: several boards' copies would share it.
 */
export function copyName(copy: string, board: string, boards: number): string {
    if (!copy.includes('{name}') && boards > 1) {
        throw new Error(`${boards} boards' copies can't all be ${copy}: put {name} in it for each board's name, e.g. '{name} · Dark'`)
    }
    return copy.replace(/\{name\}/g, board)
}

/**
 * The components two kit copies' builds drew differently, by the fingerprints each copy records of its builds, in its
 * `lyra-kit-built` setting: copies of different kit versions may differ in their symbols' inner layers, whose IDs the
 * overrides keep. None where a copy records no builds, e.g. a kit of its own.
 */
export function kitDifferences(left?: Record<string, string>, to?: Record<string, string>): string[] {
    if (!left || !to) {
        return []
    }
    return [...new Set([...Object.keys(left), ...Object.keys(to)])].filter((component) => left[component] !== to[component]).sort()
}
