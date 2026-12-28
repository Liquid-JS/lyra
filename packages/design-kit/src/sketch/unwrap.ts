import sketch = require('sketch')

import type { UnwrapOptions } from '../kit.ts'
import { childrenOf, keyOf, namedOverrides, openDocument, restoreOverrides, sameLibrary, savedOverrides, type SavedOverride } from './document.ts'

/**
 * Turns a design's starters into the symbols they hold, with the starter's look set on the instance: a starter's look
 * is set inside it, so swapping its symbol for another size loses it, while an instance's own overrides carry over to
 * the symbol swapped in, by the names of the layers they change. With `symbol`, swaps each for it too, e.g.
 * `Tag/Small/Plain`, in the state it's in: `Checkbox/Large` for a checked one is `Checkbox/Large/Checked`. Icons the
 * symbol adds, e.g. a button's with an icon, take the label's colour. An instance that
 * isn't a starter is swapped for `symbol` with its overrides, e.g. a field for its Error symbol with its label.
 */
export function unwrapStarters(components: string[], options: UnwrapOptions): string {
    const doc = openDocument(options.document)
    const isKits = (name: string) => components.some((component) => name === component || name.startsWith(`${component}/`))
    // The design's symbols, listed once: imported ones are found by `inLibrary` before they're listed.
    let symbols: sketch.SymbolMaster[] | undefined
    const designs = () => (symbols ??= doc.getSymbols())
    /**
     * The symbol `fits` names from the instance's library, e.g. the dark kit's for a starter from the dark kit: the
     * design's copy from it, else imported from it, else the design's of any library.
     */
    const inLibrary = (fits: (name: string) => boolean, library: sketch.Library | null) =>
        designs().find((master) => fits(master.name) && sameLibrary(master, library)) ??
        library?.getImportableSymbolReferencesForDocument(doc).find((reference) => fits(reference.name))?.import() ??
        designs().find((master) => fits(master.name))
    // The symbol to swap to, for each library the instances come from.
    const targets = new Map<string, sketch.SymbolMaster | undefined>()
    const targetFor = (library: sketch.Library | null) => {
        const symbol = options.symbol
        if (!symbol) {
            return undefined
        }
        const key = library?.id ?? ''
        if (!targets.has(key)) {
            targets.set(key, inLibrary((name) => name === symbol, library))
        }
        return targets.get(key)
    }

    /**
     * The symbol for one named short of a part's place or state in it, e.g. `Button Group Toggle/Large/Rectangle` for
     * toggles, which are `…/First`, `…/Middle` or `…/Last`, or `Checkbox/Large` for a checked checkbox, whose symbol is
     * `Checkbox/Large/Checked`: the one that ends as the instance's own symbol does, before the one named.
     */
    const completed = (own: string | undefined, library: sketch.Library | null): sketch.SymbolMaster | undefined => {
        const short = options.symbol
        if (!short || !own) {
            return undefined
        }
        const fits = (name: string) => {
            const rest = name.startsWith(`${short}/`) ? name.slice(short.length + 1) : ''
            return !!rest && !rest.includes('/') && own.endsWith(`/${rest}`)
        }
        return inLibrary(fits, library)
    }

    /** The kit's symbol a starter holds: its one layer, an instance of the kit's. */
    const heldBy = (master: sketch.SymbolMaster | undefined) => {
        const only = master && isKits(master.name) && master.layers.length === 1 ? master.layers[0] : undefined
        return only?.type === 'SymbolInstance' && isKits((only as sketch.SymbolInstance).master?.name ?? '') ? (only as sketch.SymbolInstance) : undefined
    }

    /**
     * Where the swapped instance goes: the instance's place, and its width if it was given one, else its new symbol's,
     * e.g. a full-width button's; its symbol's height, e.g. another size's.
     */
    const frameFor = (instance: sketch.SymbolInstance, symbol: sketch.SymbolMaster) => {
        const resized = Math.abs(instance.frame.width - (instance.master?.frame.width ?? instance.frame.width)) > 0.5
        return { ...instance.frame, width: resized ? instance.frame.width : symbol.frame.width, height: symbol.frame.height }
    }

    /**
     * A style override for the symbol swapped in, where the two are of different sizes: the style of the same name at the
     * new size, e.g. `Input/Small/…` for `Input/Medium/…`, else none, so the new symbol keeps its own, rather than the
     * old size's type in the new size's box.
     */
    const SIZES = ['Tiny', 'Small', 'Medium', 'Large', 'Giant']
    const sizeOf = (name: string | undefined) => name?.split('/').map((part) => part.trim()).find((part) => SIZES.includes(part))
    const forSize = (saved: SavedOverride[], from: string | undefined, to: sketch.SymbolMaster): SavedOverride[] => {
        const [was, now] = [sizeOf(from), sizeOf(to.name)]
        if (!was || !now || was === now) {
            return saved
        }
        return saved.flatMap((override) => {
            if (override.property !== 'textStyle' && override.property !== 'layerStyle') {
                return [override]
            }
            const text = override.property === 'textStyle'
            const styles: sketch.SharedStyle[] = text ? doc.sharedTextStyles : doc.sharedLayerStyles
            const style = styles.find((candidate) => candidate.id === String(override.value))
            const parts = style?.name.split('/').map((part) => part.trim())
            if (!style || !parts?.includes(was)) {
                return [override]
            }
            const name = parts.map((part) => (part === was ? now : part)).join('/')
            const library = style.getLibrary() ?? to.getLibrary()
            const references = library ? (text ? library.getImportableTextStyleReferencesForDocument(doc) : library.getImportableLayerStyleReferencesForDocument(doc)) : []
            const named = (candidate: { name: string }) => candidate.name.split('/').map((part) => part.trim()).join('/') === name
            const resized =
                styles.find((candidate) => named(candidate) && sameLibrary(candidate, library)) ??
                references.find(named)?.import() ??
                styles.find(named)
            return resized ? [{ ...override, value: resized.id }] : []
        })
    }

    // Each instance is swapped for a new one: `id` is the new one's, `was` the one it replaced.
    const unwrapped = new Array<{ from: string, to: string, id: string, was: string }>()
    const unwrap = (instance: sketch.SymbolInstance) => {
        const held = heldBy(instance.master)
        const parent = instance.parent as sketch.Group | undefined
        if (!parent) {
            return
        }
        const library = instance.master?.getLibrary() ?? null
        // Not a starter, but a symbol to swap: the instance for it, with its overrides by the names of the layers they
        // change, e.g. a field's label as it goes to its Error symbol.
        if (!held?.master) {
            const swapTo = completed(instance.master?.name, library) ?? targetFor(library)
            if (!swapTo || !options.symbol) {
                return
            }
            const swapped = swapTo.createNewInstance()
            swapped.parent = parent
            swapped.index = instance.index
            swapped.name = instance.name
            swapped.frame = frameFor(instance, swapTo)
            restoreOverrides(doc, swapped, forSize(savedOverrides(doc, instance), instance.master?.name, swapTo))
            swapped.resizeWithSmartLayout()
            unwrapped.push({ from: instance.master?.name ?? '', to: swapTo.name, id: swapped.id, was: instance.id })
            instance.remove()
            return
        }
        const goal = completed(held.master.name, library) ?? targetFor(library)
        if (options.symbol && !goal) {
            throw new Error(`No symbol ${options.symbol} in the document or the kit's library`)
        }
        const prefix = `${held.name}/`
        // The look the starter sets inside it, then the design's overrides of it, which go through the instance it holds.
        const swap = instance.overrides.find((override) => override.property === 'symbolID' && override.path === held.id && !override.isDefault)
        const outer = savedOverrides(doc, instance)
            .filter((saved) => saved.key.startsWith(prefix))
            .map((saved): SavedOverride => ({ ...saved, key: saved.key.slice(prefix.length), depth: saved.depth - 1 }))
        const symbol = goal ?? (swap ? doc.getSymbolMasterWithID(String(swap.value)) : undefined) ?? held.master
        const made = symbol.createNewInstance()
        made.parent = parent
        made.index = instance.index
        made.name = instance.name
        made.frame = frameFor(instance, symbol)
        // A nested symbol the starter names that its symbol has anyway, e.g. a medium field's medium input, isn't part of
        // its look: swapped for another size, the symbol keeps its own, e.g. a large field's large input.
        const ownSymbols = new Set(
            namedOverrides(doc, held)
                .filter(({ override }) => override.property === 'symbolID' && !override.isDefault && String(override.value) === (override.affectedLayer as sketch.SymbolInstance).symbolId)
                .map(keyOf)
        )
        const looks = savedOverrides(doc, held).filter((saved) => saved.property !== 'symbolID' || !ownSymbols.has(saved.key))
        restoreOverrides(doc, made, forSize(looks, held.master.name, symbol))
        restoreOverrides(doc, made, forSize(outer, held.master.name, symbol))
        // A starter without an icon swapped for a symbol with one, e.g. a button's `Icon Start`: its icons take the
        // label's colour, as code colours them alike, rather than the symbol's own, e.g. white on a filled button.
        const label = [...looks, ...outer].reverse().find((saved) => saved.property === 'textColor' && saved.depth === 1)
        if (label) {
            for (const icon of made.overrides.filter((override) => override.property === 'fillColor' && override.editable && override.isDefault && !override.path.includes('/'))) {
                if (label.swatch) {
                    icon.swatchValue = label.swatch
                } else {
                    icon.value = label.value
                }
            }
        }
        // Sized to its texts, where its symbol grows with them.
        made.resizeWithSmartLayout()
        unwrapped.push({ from: instance.master?.name ?? '', to: symbol.name, id: made.id, was: instance.id })
        instance.remove()
    }
    // The starters selected, or in the frames and groups selected.
    const visit = (layer: sketch.Layer) => {
        if (layer.type === 'SymbolInstance') {
            unwrap(layer as sketch.SymbolInstance)
        } else {
            childrenOf(layer).forEach(visit)
        }
    }
    const wanted = options.layers
    const everyLayer = (layer: sketch.Layer): sketch.Layer[] => [layer, ...childrenOf(layer).flatMap(everyLayer)]
    const chosen = wanted ? doc.pages.flatMap((page) => page.layers).flatMap(everyLayer).filter((layer) => wanted.includes(layer.id)) : doc.selectedLayers.layers
    chosen.forEach(visit)
    doc.processPendingChanges()
    // The width asked for, after Sketch laid out what the overrides changed.
    const width = options.width
    if (width !== undefined) {
        for (const { id } of unwrapped) {
            const made = doc.getLayerWithID(id)
            if (made) {
                made.frame = { ...made.frame, width }
            }
        }
        doc.processPendingChanges()
    }
    return JSON.stringify({ unwrapped })
}
