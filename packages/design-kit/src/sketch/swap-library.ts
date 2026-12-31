import sketch = require('sketch')

import type { SwapOptions, SwapOutcome } from '../kit.ts'
import { BUILT, childrenOf, documentName, kitLibrary, openDocument, readSetting } from './document.ts'
import { copyName, kitDifferences, namesIn, type SwapKind } from './swap-names.ts'

/** A board's copy's layer setting: the ID of the board it copies, which another run's copy replaces. */
const SWAP_COPY_OF = 'lyra-swap-copy-of'

/** A paint of a layer's style: a fill, border or shadow. */
interface Paint {
    enabled?: boolean
    fillType?: string
    swatch?: sketch.Swatch
}

type Item = sketch.SymbolMaster | sketch.SharedStyle | sketch.Swatch

/** A library by its ID, as Sketch lists it, or a kit copy's by its file's path. */
const libraryAt = (pathOrId: string) => sketch.getLibraries().find((library) => library.id === pathOrId) ?? kitLibrary(pathOrId)

/** The library an item comes from, or none for the design's own; none too for one Sketch can't tell, e.g. a stale one. */
function libraryOf(item: { getLibrary(): sketch.Library | null }): sketch.Library | null {
    try {
        return item.getLibrary()
    } catch {
        return null
    }
}

/** A few names of a list, for a note, e.g. `Button and Toggle`. */
const someOf = (names: string[]) => names.slice(0, 2).join(' and ')

/**
 * Moves boards from one kit copy to another, e.g. from the kit to its copy themed dark, by name, as Sketch's Swap
 * Library does for a whole document: the boards' instances' symbols; the symbols, styles and colour variables their
 * overrides choose; their layers' shared styles, each text keeping its own alignment; and the colour variables of their
 * layers' own fills, borders, shadows and texts, the boards' own fill among them. Overrides keep applying, as the
 * copies `kit-copy.mjs` makes keep the layers' IDs inside the symbols. Names the copy lacks are left as they are and
 * listed; the design's own symbols and styles, which every board shares, are listed too, as are colours not linked to
 * a colour variable. The result is the design's `lyra-swap-result` setting too, with when it `finished`; while it
 * runs, `defaults read com.bohemiancoding.sketch3 lyra-swap-progress` reads the board it's on.
 */
export function swapLibrary(options: SwapOptions): string {
    const doc = openDocument(options.document)
    const run = { document: documentName(doc), started: new Date().toISOString() }
    const showProgress = (state: object) => sketch.Settings.setGlobalSettingForKey('lyra-swap-progress', { ...run, ...state, at: new Date().toISOString() })
    try {
        const outcome = swapBoards(doc, options, showProgress)
        const finished = new Date().toISOString()
        showProgress({ finished })
        // Kept in the design too, for a tool that timed out before it was done.
        sketch.Settings.setDocumentSettingForKey(doc, 'lyra-swap-result', { ...outcome, finished })
        return JSON.stringify(outcome)
    } catch (error) {
        showProgress({ error: String(error), finished: new Date().toISOString() })
        throw error
    }
}

function swapBoards(doc: sketch.Document, options: SwapOptions, showProgress: (state: object) => void): SwapOutcome {
    const target = libraryAt(options.to)
    const source = options.from === undefined ? undefined : libraryAt(options.from)
    if (source?.id === target.id) {
        throw new Error(`${options.from ?? ''} and ${options.to} are the same library: name the copy to swap to as \`to\``)
    }
    // The libraries the boards leave, for the version check.
    const left = new Map<string, sketch.Library>()
    /** Whether an item comes from a copy the boards leave: a library's but the target's, or `from`'s alone. */
    const leaving = (item: { getLibrary(): sketch.Library | null }) => {
        const library = libraryOf(item)
        if (!library || library.id === target.id || (source && library.id !== source.id)) {
            return false
        }
        left.set(library.id, library)
        return true
    }
    const { find, missing } = namesIn<Item>((kind: SwapKind) =>
        kind === 'symbols'
            ? target.getImportableSymbolReferencesForDocument(doc)
            : kind === 'layerStyles'
                ? target.getImportableLayerStyleReferencesForDocument(doc)
                : kind === 'textStyles'
                    ? target.getImportableTextStyleReferencesForDocument(doc)
                    : target.getImportableSwatchReferencesForDocument(doc), (kind: SwapKind) => {
        // The design's copies of the target's styles and colours, e.g. those its symbols brought; a symbol's import is
        // the design's copy anyway.
        const items: Item[] = kind === 'layerStyles' ? doc.sharedLayerStyles : kind === 'textStyles' ? doc.sharedTextStyles : kind === 'swatches' ? doc.swatches : []
        return items.filter((item) => libraryOf(item)?.id === target.id)
    })
    const symbolFor = (master: sketch.SymbolMaster | undefined) => (master && leaving(master) ? (find('symbols', master.name) as sketch.SymbolMaster | undefined) : undefined)
    const styleFor = (kind: 'layerStyles' | 'textStyles', style: sketch.SharedStyle | undefined) => (style && leaving(style) ? (find(kind, style.name) as sketch.SharedStyle | undefined) : undefined)
    const swatchFor = (swatch: sketch.Swatch | undefined) => (swatch && leaving(swatch) ? (find('swatches', swatch.name) as sketch.Swatch | undefined) : undefined)

    const wanted = options.boards
    let boards = doc.pages
        .flatMap((page) => page.layers)
        .filter((layer) => layer.type === 'Artboard' && (wanted ? wanted.includes(layer.name) || wanted.includes(layer.id) : doc.selectedLayers.layers.some((selected) => selected.id === layer.id)))
    const unknown = (wanted ?? []).filter((name) => !boards.some((board) => board.name === name || board.id === name))
    if (unknown.length) {
        throw new Error(`No board ${unknown.join(', ')} in ${documentName(doc)}`)
    }

    // A copy of each board, beside it, to swap instead: one an earlier run made of it is replaced where it is.
    const copies = new Array<{ from: string, to: string, id: string, replaced: boolean }>()
    const copy = options.copy
    if (copy !== undefined) {
        const count = boards.length
        boards = boards.map((board) => {
            const page = board.parent as sketch.Page
            const name = copyName(copy, board.name, count)
            const earlier = page.layers.find((layer) => layer.type === 'Artboard' && layer.name === name && sketch.Settings.layerSettingForKey(layer, SWAP_COPY_OF) === board.id)
            const right = Math.max(...page.layers.filter((layer) => layer !== earlier).map((layer) => layer.frame.x + layer.frame.width))
            const made = board.duplicate()
            made.name = name
            made.frame = { ...made.frame, x: earlier?.frame.x ?? right + 200, y: earlier?.frame.y ?? board.frame.y }
            sketch.Settings.setLayerSettingForKey(made, SWAP_COPY_OF, board.id)
            earlier?.remove()
            copies.push({ from: board.name, to: name, id: made.id, replaced: !!earlier })
            return made
        })
    }

    const counts = { symbols: 0, overrides: 0, layerStyles: 0, textStyles: 0, colours: 0 }
    let rawColours = 0
    const own = { symbols: new Set<string>(), styles: new Set<string>() }

    const swapInstance = (instance: sketch.SymbolInstance) => {
        const master = instance.master
        const symbol = symbolFor(master)
        if (symbol) {
            instance.symbolId = symbol.symbolId
            counts.symbols++
        } else if (master && !libraryOf(master)) {
            own.symbols.add(master.name)
        }
        // The symbols its overrides choose first, outermost first, as they bring the layers the other overrides change,
        // e.g. a nested symbol's own choices.
        for (let pass = 0; pass < 4; pass++) {
            let changed = false
            for (const override of instance.overrides.filter((candidate) => candidate.property === 'symbolID' && !candidate.isDefault && candidate.value)) {
                const chosen = symbolFor(doc.getSymbolMasterWithID(String(override.value)))
                if (chosen) {
                    override.value = chosen.symbolId
                    counts.overrides++
                    changed = true
                }
            }
            if (!changed) {
                break
            }
        }
        for (const override of instance.overrides.filter((candidate) => !candidate.isDefault)) {
            if (override.property === 'layerStyle' || override.property === 'textStyle') {
                const chosen =
                    override.property === 'layerStyle'
                        ? styleFor('layerStyles', doc.getSharedLayerStyleWithID(override.value))
                        : styleFor('textStyles', doc.getSharedTextStyleWithID(override.value))
                if (chosen) {
                    override.value = chosen.id
                    counts.overrides++
                }
            } else if (override.swatchValue) {
                const chosen = swatchFor(override.swatchValue)
                if (chosen) {
                    override.swatchValue = chosen
                    counts.overrides++
                }
            } else if (override.property.endsWith('Color') && override.value) {
                rawColours++
            }
        }
    }

    const swapLayer = (layer: sketch.Layer) => {
        const shared = layer.sharedStyle ?? undefined
        if (shared && libraryOf(shared)) {
            const kind = layer.type === 'Text' ? 'textStyles' : 'layerStyles'
            const swapped = styleFor(kind, shared)
            if (swapped) {
                const { alignment, verticalAlignment } = layer.style
                layer.sharedStyle = swapped
                layer.style.syncWithSharedStyle(swapped)
                layer.style.alignment = alignment
                layer.style.verticalAlignment = verticalAlignment
                counts[kind]++
            }
            return
        }
        // The design's own style, which its other layers share: its colours stay as the style has them.
        if (shared) {
            own.styles.add(shared.name)
            return
        }
        const style = layer.style as sketch.Style | undefined
        if (!style) {
            return
        }
        const paints: Paint[] = [...style.fills, ...style.borders, ...style.shadows, ...style.innerShadows]
        for (const paint of paints.filter((candidate) => candidate.enabled !== false)) {
            const swatch = swatchFor(paint.swatch)
            if (swatch) {
                paint.swatch = swatch
                counts.colours++
            } else if (!paint.swatch && (paint.fillType ?? 'Color') === 'Color') {
                rawColours++
            }
        }
        if (layer.type === 'Text') {
            const swatch = swatchFor(style.textSwatch)
            if (swatch) {
                style.textSwatch = swatch
                counts.colours++
            } else if (!style.textSwatch) {
                rawColours++
            }
        }
    }

    for (const [step, board] of boards.entries()) {
        showProgress({ board: board.name, step: step + 1, of: boards.length })
        const visit = (layer: sketch.Layer) => {
            if (layer.type === 'SymbolInstance') {
                swapInstance(layer as sketch.SymbolInstance)
                return
            }
            swapLayer(layer)
            childrenOf(layer).forEach(visit)
        }
        visit(board)
    }
    doc.processPendingChanges()

    // Copies of different kit builds may differ in their symbols' inner layers, whose IDs the overrides keep.
    const builtOf = (library: sketch.Library) => {
        try {
            return readSetting<Record<string, string>>(library.getDocument(), BUILT)
        } catch {
            return undefined
        }
    }
    const targetBuilt = left.size ? builtOf(target) : undefined
    const differences = [...new Set([...left.values()].flatMap((library) => kitDifferences(builtOf(library), targetBuilt)))]
    const missed = Object.keys(missing)
    const notes = [
        ...(differences.length
            ? [`The boards' kit copy and ${target.name} were built from different versions of the kit: ${differences.length} components differ, e.g. ${someOf(differences)}, whose overrides may not carry over. Build both copies from the same kit, e.g. copy it again with kit-copy.mjs and theme the copy.`]
            : []),
        ...(missed.length ? [`${missed.length} names ${target.name} lacks, e.g. ${someOf(missed)}, kept what they had.`] : []),
        ...(own.symbols.size ? [`The design's own symbols, e.g. ${someOf([...own.symbols])}, are the same on every board: give them a twin for the other scheme, or keep them in both kit copies, by the same names.`] : []),
        ...(own.styles.size ? [`The design's own styles, e.g. ${someOf([...own.styles])}, are the same on every board: give them a twin for the other scheme, or keep them in both kit copies, by the same names.`] : []),
        ...(rawColours
            ? [`${rawColours === 1 ? 'A colour isn\'t linked to a colour variable, and kept its value' : `${rawColours} colours aren't linked to colour variables, and kept their values`}, e.g. an unwrapped starter's: unwrap the starter again after the swap, or link the colour to a variable.`]
            : [])
    ]
    return {
        ...counts,
        ...(missed.length ? { missing } : {}),
        ...(own.symbols.size ? { ownSymbols: [...own.symbols] } : {}),
        ...(own.styles.size ? { ownStyles: [...own.styles] } : {}),
        rawColours,
        ...(copies.length ? { copies } : {}),
        ...(notes.length ? { note: notes.join(' ') } : {})
    }
}
