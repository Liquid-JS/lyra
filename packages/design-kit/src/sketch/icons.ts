import sketch = require('sketch')

import { fileFormatOf } from './document.ts'

/**
 * Gives each of the kit's icons, `Icon/{Outline|Fill}/{name}`, one layer, `Icon`, that holds its only fill, in place of
 * the shapes it was drawn with, each with a fill of its own: an instance then has one colour override, which recolours
 * the whole icon. The shapes join in the `Icon` combined shape, as drawn, and its fill keeps their colour variable. An
 * icon that already has its `Icon` layer stays as it is, so the kit's build can run it every time. Returns how many it
 * changed, and the icons it left because their shapes have more than one colour.
 */
export function oneLayerIcons(doc: sketch.Document): { changed: number, mixed: string[] } {
    let changed = 0
    const mixed = new Array<string>()
    for (const master of doc.getSymbols()) {
        if (!master.name.startsWith('Icon/')) {
            continue
        }
        const glyph = master.layers.find((layer) => layer.name === 'Glyph') as sketch.Group | undefined
        const parts = glyph?.layers.filter((layer) => layer.name !== 'Bounds') ?? []
        if (!glyph || !parts.length || (parts.length === 1 && parts[0]?.name === 'Icon')) {
            continue
        }
        // One colour for all, as the icons are drawn; one in more would lose its others.
        const fills = new Set(parts.map((part) => JSON.stringify(fillsOf(part))))
        if (fills.size > 1) {
            mixed.push(master.name)
            continue
        }
        const [first] = parts
        if (!first) {
            continue
        }
        const icon = new sketch.Shape({ name: 'Icon', parent: glyph, frame: { x: 0, y: 0, width: glyph.frame.width, height: glyph.frame.height } })
        // Its fill is the shapes', with their colour variable.
        icon.style = first.style
        // Sketch starts a combined shape with a rectangle of its own.
        const own = icon.layers.map((layer) => layer.id)
        for (const part of parts) {
            part.parent = icon
            part.style.fills = []
        }
        icon.layers.filter((layer) => own.includes(layer.id)).forEach((layer) => layer.remove())
        icon.adjustToFit()
        // Joined as a union, as they were drawn one over another: as parts of one shape, overlaps would otherwise cancel
        // out where their paths run opposite ways, e.g. an upload arrow's bar. The API sets that only in the file format.
        const json = fileFormatOf(icon)
        for (const part of json.layers ?? []) {
            part.booleanOperation = 0
        }
        // Its colour alone: corners from the shape it took its style from, e.g. a plus sign's rounded bar, would round
        // the joined outline's inner corners too. Each part keeps its own.
        if (json.style) {
            json.style = { ...json.style, corners: undefined }
        }
        const index = icon.index
        // The shape goes first: two layers with one ID would confuse Sketch.
        icon.remove()
        const joined = sketch.fromSketchJSON(json)
        joined.parent = glyph
        joined.index = index
        changed++
    }
    return { changed, mixed }
}

/** A layer's fills as the file has them, its colour variable included. */
function fillsOf(layer: sketch.Layer): unknown {
    return (fileFormatOf(layer).style?.fills ?? []).filter((fill) => fill.isEnabled !== false).map((fill) => fill.color)
}
