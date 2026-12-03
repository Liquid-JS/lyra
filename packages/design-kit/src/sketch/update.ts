import sketch = require('sketch')

import type { UpdateOptions } from '../kit.ts'
import { childrenOf, openDocument } from './document.ts'

/**
 * Brings a design's copies of the kit's symbols and styles up to date with the kit it uses as a library, e.g. after
 * the kit's theme changed. Sketch syncs a library's styles only for its front document while Sketch is the front app,
 * as when the command runs from its menu: a script run by another app, e.g. an MCP server, syncs the symbols, whose
 * layers carry the kit's looks, and the colour variables the design's own layers use; it counts the styles the
 * design's own layers and overrides use that it couldn't sync, in
 * `stylesFromMenu`, with a `note` on bringing Sketch and the design to the front to sync them too; where symbols
 * synced but styles in use didn't, which a sync can't tell from styles already up to date, their number is
 * `stylesUnsynced`, with the same `note`.
 */
export function updateFromKit(options: UpdateOptions): string {
    const doc = openDocument(options.document)
    const counts = { symbols: 0, layerStyles: 0, textStyles: 0 }
    const fromMenu = new Set<string>()
    // Styles in use that didn't sync: up to date, or, with Sketch behind another app, left as they were, which a sync
    // doesn't tell apart.
    const unsynced = new Set<string>()
    for (const symbol of doc.getSymbols().filter((candidate) => candidate.getLibrary())) {
        if (symbol.syncWithLibrary()) {
            counts.symbols++
        }
    }
    const update = (shared: sketch.SharedStyle, kind: 'layerStyles' | 'textStyles') => {
        // Copies no layer uses, e.g. ones an import replaced, are left as they are.
        if (!shared.getLibrary() || !shared.getAllInstancesLayers().length) {
            return
        }
        try {
            if (shared.syncWithLibrary()) {
                counts[kind]++
            } else {
                unsynced.add(shared.name)
            }
        } catch {
            fromMenu.add(shared.name)
        }
    }
    doc.sharedLayerStyles.forEach((shared) => update(shared, 'layerStyles'))
    doc.sharedTextStyles.forEach((shared) => update(shared, 'textStyles'))
    const colours = updateColours(doc)
    doc.processPendingChanges()
    // Sketch syncs styles for the document in front while it's the front app: from a script, bring Sketch forward, e.g.
    // `osascript -e 'tell application "Sketch" to activate'`, with the design opened last, and run it again.
    const front = sketch.getSelectedDocument()
    const designInFront = !!front && front.id === doc.id
    const howToSync = `run \`osascript -e 'tell application "Sketch" to activate'\`${designInFront ? '' : ', open the design again with Document.open so it\'s in front,'} and run this again, or accept Library Updates in Sketch`
    // Symbols that changed mean the kit did: styles that didn't sync with them may be ones Sketch held back.
    const maybeBehind = !fromMenu.size && counts.symbols > 0 ? unsynced.size : 0
    return JSON.stringify({
        ...counts,
        colours,
        stylesFromMenu: fromMenu.size,
        ...(maybeBehind ? { stylesUnsynced: maybeBehind } : {}),
        ...(fromMenu.size
            ? {
                note: `${counts.symbols} symbols synced. ${fromMenu.size} styles your own layers and overrides use sync only while Sketch is the front app${designInFront ? '' : ' with this design in front'}: ${howToSync}.`
            }
            : maybeBehind
                ? {
                    note: `${counts.symbols} symbols synced, but ${maybeBehind} styles in use didn't: they're up to date, or Sketch held them back as it wasn't the front app. If a style the kit changed still looks old in the design, ${howToSync}.`
                }
                : {})
    })
}

/**
 * The kit's colour variables the design's own layers use, e.g. a backdrop's `Effect/Backdrop`: Sketch brings a
 * library's new colours in through Library Updates only, and a layer keeps a variable's old colour until it's given
 * the variable again. Each takes its library's colour, and is given again where it changed. Returns how many layers
 * changed.
 */
function updateColours(doc: sketch.Document): number {
    const paintsOf = (layer: sketch.Layer) => (layer.style ? [...layer.style.fills, ...layer.style.borders] : [])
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
    const synced = new Map<string, sketch.Swatch>()
    for (const paint of layers.flatMap(paintsOf)) {
        const swatch = paint.swatch
        if (swatch && !synced.has(swatch.id) && swatch.getLibrary()) {
            synced.set(swatch.id, swatch)
            swatch.syncWithLibrary()
        }
    }
    let changed = 0
    for (const layer of layers) {
        let given = false
        for (const paint of paintsOf(layer)) {
            const swatch = paint.swatch && synced.get(paint.swatch.id)
            if (swatch && String(paint.color).toLowerCase() !== String(swatch.color).toLowerCase()) {
                paint.swatch = swatch
                given = true
            }
        }
        changed += given ? 1 : 0
    }
    return changed
}
