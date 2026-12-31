import sketch = require('sketch')

import type { UpdateOptions } from '../kit.ts'
import { type ColourUse, refreshColourUses } from './colour-uses.ts'
import { childrenOf, documentName, fileFormatOf, openDocument } from './document.ts'

/**
 * Brings a design's copies of the kit's symbols and styles up to date with the kit it uses as a library, e.g. after
 * the kit's theme changed, and counts those that changed: none means the design was up to date, or Sketch hasn't read
 * the changed kit yet, a few seconds after it's saved. It syncs the symbols, whose layers carry the kit's looks, the
 * colour variables the design's own layers use, and the styles its own layers and overrides use, which Sketch syncs
 * only into the document it has in front, with Sketch the active app: the design's window is brought forward first.
 * A style that still differs from the kit's own after it, e.g. with Sketch behind another app or the Mac's screen
 * locked, gives its layers and overrides another copy of that kit style that's up to date, where the design has one,
 * e.g. one a symbol of the kit brought; those that still differ are counted in `stylesFromMenu`, with a `note`, and
 * those whose library Sketch doesn't have, in `stylesWithoutLibrary`. The result is
 * the design's `lyra-update-result` setting too, with when it `finished`, as a big design takes a while; while it runs,
 * `defaults read com.bohemiancoding.sketch3 lyra-update-progress` reads its `phase` from a terminal.
 */
export function updateFromKit(options: UpdateOptions): Promise<string> {
    const doc = openDocument(options.document)
    return new Promise((resolve) => {
        if (!doc.path) {
            resolve(syncWithKit(doc))
            return
        }
        sketch.Document.open(documentName(doc), () => resolve(syncWithKit(doc)))
    })
}

function syncWithKit(doc: sketch.Document): string {
    // Where the update is, in Sketch's own settings, which a terminal reads while Sketch is busy with it, as no script
    // runs then.
    const run = { document: decodeURIComponent(String(doc.path)), started: new Date().toISOString() }
    const showProgress = (state: object) => sketch.Settings.setGlobalSettingForKey('lyra-update-progress', { ...run, ...state, at: new Date().toISOString() })
    try {
        const result = syncSymbolsAndStyles(doc, showProgress)
        showProgress({ finished: new Date().toISOString() })
        return result
    } catch (error) {
        showProgress({ error: String(error), finished: new Date().toISOString() })
        throw error
    }
}

function syncSymbolsAndStyles(doc: sketch.Document, showProgress: (state: object) => void): string {
    const counts = { symbols: 0, layerStyles: 0, textStyles: 0 }
    const fromMenu = new Set<string>()
    // Whether Sketch had no document window in front for a sync, e.g. with the Mac's screen locked.
    let windowless = false
    const withoutLibrary = new Set<string>()
    // A sync succeeds whether or not the kit changed: what counts is a symbol or style whose content did. A symbol
    // synced can bring new copies of the kit's symbols it holds, which the next pass syncs, until one changes nothing.
    const synced = new Set<string>()
    for (let pass = 0; pass < 4; pass++) {
        showProgress({ phase: 'symbols', pass: pass + 1 })
        let changed = false
        for (const symbol of doc.getSymbols().filter((candidate) => candidate.getLibrary())) {
            const before = sortedJson(fileFormatOf(symbol).layers)
            if (symbol.syncWithLibrary()) {
                const after = doc.getSymbolMasterWithID(symbol.symbolId) ?? symbol
                if (sortedJson(fileFormatOf(after).layers) !== before) {
                    synced.add(symbol.symbolId)
                    changed = true
                }
            }
        }
        if (!changed) {
            break
        }
    }
    counts.symbols = synced.size
    // The kit's own styles, by kind and name, from its document as Sketch has read it: a sync that Sketch skips, e.g.
    // with another app in front, leaves a copy that still differs from them.
    // Each library's document and its styles by kind and name, read once: a kit's styles are many.
    const libraries = new Map<string, { kitDocument: sketch.Document, styles: Map<string, sketch.SharedStyle> } | undefined>()
    const ownOf = (shared: sketch.SharedStyle, kind: 'layerStyles' | 'textStyles', library: sketch.Library) => {
        if (!libraries.has(library.id)) {
            try {
                const kitDocument = library.getDocument()
                const styles = new Map<string, sketch.SharedStyle>()
                kitDocument.sharedLayerStyles.forEach((own) => styles.set(`layerStyles ${own.name}`, own))
                kitDocument.sharedTextStyles.forEach((own) => styles.set(`textStyles ${own.name}`, own))
                libraries.set(library.id, { kitDocument, styles })
            } catch {
                libraries.set(library.id, undefined)
            }
        }
        const read = libraries.get(library.id)
        const style = read?.styles.get(`${kind} ${shared.name}`)
        return read && style ? { kitDocument: read.kitDocument, style } : undefined
    }
    // The styles overrides choose, e.g. a progress bar's look given when it was placed, which no layer has of its own:
    // a design can have several copies of a kit style, and one that only overrides use is in use too.
    const chosen = new Set<string>()
    const choose = (layer: sketch.Layer) => {
        if (layer.type === 'SymbolInstance') {
            for (const override of (layer as sketch.SymbolInstance).overrides) {
                if ((override.property === 'layerStyle' || override.property === 'textStyle') && !override.isDefault) {
                    chosen.add(String(override.value))
                }
            }
        }
        childrenOf(layer).forEach(choose)
    }
    doc.pages.forEach((page) => childrenOf(page).forEach(choose))
    const repoint = repointerOf(doc)
    const update = (shared: sketch.SharedStyle, kind: 'layerStyles' | 'textStyles') => {
        // Copies nothing uses, e.g. ones an import replaced, are left as they are.
        const library = shared.getLibrary()
        if (!library || (!chosen.has(shared.id) && !shared.getAllInstancesLayers().length)) {
            return
        }
        const lookIn = (document: sketch.Document, style: sketch.SharedStyle) => (kind === 'textStyles' ? textLookOf(document, style) : lookOf(style))
        const before = lookIn(doc, shared)
        const own = ownOf(shared, kind, library)
        const wanted = own ? lookIn(own.kitDocument, own.style) : undefined
        if (wanted !== undefined && wanted === before) {
            return
        }
        // The texts' own alignments, e.g. a price aligned right, which Sketch's sync puts back to the style's.
        const aligned = kind === 'textStyles'
            ? shared.getAllInstancesLayers().map((layer) => ({ layer, alignment: layer.style.alignment, verticalAlignment: layer.style.verticalAlignment }))
            : []
        // Sketch's sync needs it to be the active app, with the design in front, and throws otherwise.
        let threw = false
        try {
            if (!shared.syncWithLibrary()) {
                withoutLibrary.add(shared.name)
                return
            }
        } catch (error) {
            threw = true
            windowless ||= /currentDocument/.test(String(error))
        }
        for (const { layer, alignment, verticalAlignment } of aligned) {
            layer.style.alignment = alignment
            layer.style.verticalAlignment = verticalAlignment
        }
        const after = lookIn(doc, shared)
        if (after !== before) {
            counts[kind]++
        }
        // A copy that stays as it was, e.g. an unwrapped starter's look, takes another copy of the same kit style that's
        // up to date, e.g. one a symbol of the kit brought, which synced above.
        if (wanted !== undefined && after !== wanted && repoint(shared, kind, (candidate) => lookIn(doc, candidate) === wanted)) {
            counts[kind]++
            return
        }
        if (wanted !== undefined ? after !== wanted : threw) {
            fromMenu.add(shared.name)
        }
    }
    showProgress({ phase: 'styles' })
    doc.sharedLayerStyles.forEach((shared) => update(shared, 'layerStyles'))
    doc.sharedTextStyles.forEach((shared) => update(shared, 'textStyles'))
    showProgress({ phase: 'colours' })
    const colours = updateColours(doc)
    doc.processPendingChanges()
    const notes = [
        ...(fromMenu.size && windowless
            ? [`${fromMenu.size} styles your own layers and overrides use, e.g. ${[...fromMenu].slice(0, 2).join(' and ')}, still differ from the kit's: Sketch had no document window in front to sync them in, e.g. with the Mac's screen locked, and the design has no copy of them that's up to date. The symbols and colours above are up to date; run this again with the screen unlocked and Sketch in front, or accept Library Updates in the design's window. Meanwhile a symbol placed afresh has the kit's look.`]
            : fromMenu.size
                ? [`${fromMenu.size} styles your own layers and overrides use, e.g. ${[...fromMenu].slice(0, 2).join(' and ')}, still differ from the kit's: Sketch syncs a style only with Sketch the active app, e.g. not behind a terminal. The symbols and colours above are up to date; bring Sketch to the front, e.g. \`osascript -e 'tell application "Sketch" to activate'\`, and run this again, or accept Library Updates in the design's window, or run this from Sketch's Lyra menu.`]
                : []),
        ...(withoutLibrary.size ? [`${withoutLibrary.size} styles, e.g. ${[...withoutLibrary].slice(0, 2).join(' and ')}, come from a library Sketch doesn't have: add the kit as a library again, with Library.getLibraryForDocumentAtPath, and run this again.`] : []),
        ...(!counts.symbols && !counts.layerStyles && !counts.textStyles && !colours && !fromMenu.size
            ? ['Nothing changed: the design is up to date with the kit, or Sketch hasn\'t read a kit saved just now yet. If the kit changed, run this again in a few seconds.']
            : [])
    ]
    const result = {
        ...counts,
        colours,
        stylesFromMenu: fromMenu.size,
        ...(withoutLibrary.size ? { stylesWithoutLibrary: withoutLibrary.size } : {}),
        ...(notes.length ? { note: notes.join(' ') } : {})
    }
    // Kept in the design too, for a tool that timed out before it was done.
    sketch.Settings.setDocumentSettingForKey(doc, 'lyra-update-result', { ...result, finished: new Date().toISOString() })
    return JSON.stringify(result)
}

/**
 * Gives a design's layers and overrides that use a copy of a kit style another copy of it, by the kit style's ID that
 * ends both copies' IDs, e.g. `…[CE33ED4F-…]`, which `wanted` accepts. Returns whether there was one.
 */
function repointerOf(doc: sketch.Document) {
    const remoteOf = (id: string) => /\[([^\]]+)\]$/.exec(id)?.[1]
    // Every layer, in the pages and the design's own symbols, once.
    let layers: sketch.Layer[] | undefined
    const everyLayer = () => {
        if (!layers) {
            const found = new Array<sketch.Layer>()
            const collect = (layer: sketch.Layer) => {
                found.push(layer)
                childrenOf(layer).forEach(collect)
            }
            doc.pages.forEach((page) => childrenOf(page).forEach(collect))
            layers = found
        }
        return layers
    }
    return (shared: sketch.SharedStyle, kind: 'layerStyles' | 'textStyles', wanted: (candidate: sketch.SharedStyle) => boolean): boolean => {
        const remote = remoteOf(shared.id)
        const all: sketch.SharedStyle[] = kind === 'layerStyles' ? doc.sharedLayerStyles : doc.sharedTextStyles
        const current = remote ? all.find((candidate) => candidate.id !== shared.id && remoteOf(candidate.id) === remote && wanted(candidate)) : undefined
        if (!current) {
            return false
        }
        const property = kind === 'layerStyles' ? 'layerStyle' : 'textStyle'
        for (const layer of everyLayer()) {
            if (layer.type === 'SymbolInstance') {
                for (const override of (layer as sketch.SymbolInstance).overrides) {
                    if (override.property === property && !override.isDefault && String(override.value) === shared.id) {
                        override.value = current.id
                    }
                }
            }
            if (layer.sharedStyle?.id === shared.id) {
                // Its own alignment, e.g. a price aligned right, which isn't the kit's to change.
                const { alignment, verticalAlignment } = layer.style
                layer.sharedStyle = current
                layer.style.syncWithSharedStyle(current)
                if (layer.type === 'Text') {
                    layer.style.alignment = alignment
                    layer.style.verticalAlignment = verticalAlignment
                }
            }
        }
        return true
    }
}

/** JSON with each object's keys in order: the file format's attributes come in any order, export to export. */
const sortedJson = (value: unknown): string =>
    JSON.stringify(value, (_key, inner: unknown) =>
        inner && typeof inner === 'object' && !Array.isArray(inner) ? Object.fromEntries(Object.entries(inner).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) : inner
    )

/** A layer style's look, to tell whether a sync changed it. */
function lookOf(shared: sketch.SharedStyle): string {
    const style = shared.style
    const paint = (paints: Array<{ color?: string, enabled?: boolean, fillType?: string }> = []) => paints.map((item) => [item.color, item.enabled, item.fillType])
    return JSON.stringify([paint(style.fills), paint(style.borders), paint(style.shadows), style.opacity])
}

/**
 * A text style's look, which its own style doesn't report: a text's in it, as the document keeps it, with its colour
 * by value, as a library's colour variable has another ID in the design.
 */
function textLookOf(doc: sketch.Document, shared: sketch.SharedStyle): string {
    const text = new sketch.Text({ parent: doc.pages[0], text: 'Aa', frame: { x: -9999, y: -9999, width: 100, height: 40 } })
    text.sharedStyle = shared
    text.style.syncWithSharedStyle(shared)
    const attributes = fileFormatOf(text).style?.textStyle?.encodedAttributes ?? {}
    const look = sortedJson(attributes).replace(/,?"swatchID":"[^"]*"/g, '')
    text.remove()
    return look
}

/**
 * The kit's colour variables the design's own layers use, e.g. a backdrop's `Effect/Backdrop`: Sketch brings a
 * library's new colours in through Library Updates only, and a layer keeps a variable's old colour until it's given
 * the variable again. Each takes its library's colour, and is given again where it changed: in fills and borders,
 * texts, shadows and inner shadows, and instances' colour overrides. Returns how many layers changed.
 */
function updateColours(doc: sketch.Document): number {
    const layers = new Array<sketch.Layer>()
    const collect = (layer: sketch.Layer) => {
        // A symbol from the kit has its colours with it.
        if (layer.type === 'SymbolMaster' && (layer as sketch.SymbolMaster).getLibrary()) {
            return
        }
        layers.push(layer)
        childrenOf(layer).forEach(collect)
    }
    doc.pages.forEach((page) => childrenOf(page).forEach(collect))
    // Each layer's uses of colour variables; shadows are given back to the style, which hands out copies.
    const usesOf = (layer: sketch.Layer): Array<ColourUse<sketch.Swatch>> => {
        const style = layer.style
        const paints = style ? [...style.fills, ...style.borders].map((paint) => ({ swatch: paint.swatch, color: paint.color, give: (swatch: sketch.Swatch) => (paint.swatch = swatch) })) : []
        const text =
            style && layer.type === 'Text'
                ? [{
                    swatch: style.textSwatch,
                    color: style.textColor,
                    give: (swatch: sketch.Swatch) => {
                        style.textColor = swatch.color
                        style.textSwatch = swatch
                    }
                }]
                : []
        const shadows = (['shadows', 'innerShadows'] as const).flatMap((property) => {
            const list = style?.[property] ?? []
            return list.map((shadow) => ({
                swatch: shadow.swatch,
                color: shadow.color,
                give: (swatch: sketch.Swatch) => {
                    shadow.swatch = swatch
                    if (style) {
                        style[property] = list
                    }
                }
            }))
        })
        const overrides =
            layer.type === 'SymbolInstance'
                ? (layer as sketch.SymbolInstance).overrides
                    .filter((override) => !override.isDefault && override.swatchValue)
                    .map((override) => ({ swatch: override.swatchValue, color: override.value, give: (swatch: sketch.Swatch) => (override.swatchValue = swatch) }))
                : []
        return [...paints, ...text, ...shadows, ...overrides]
    }
    const uses = layers.map((layer) => usesOf(layer))
    const synced = new Map<string, sketch.Swatch>()
    for (const swatch of uses.flat().map((use) => use.swatch)) {
        if (swatch && !synced.has(swatch.id) && swatch.getLibrary()) {
            synced.set(swatch.id, swatch)
            swatch.syncWithLibrary()
        }
    }
    return uses.filter((each) => refreshColourUses(each, (swatch) => synced.get(swatch.id)) > 0).length
}
