import sketch = require('sketch')

import type { FlagsOptions } from '../kit.ts'
import { openDocument } from './document.ts'

/**
 * Adds the countries' flags the kit doesn't have yet, each a symbol `Flag/{code}`, e.g. `Flag/GB`, as big as a phone
 * input draws one, 24 × 16, its picture filling it as `nxt-flag` fills its box, cropped at the sides. They go on the Icons
 * page, under what's there; a phone input's `Flag` is an instance of one, which a design swaps for another country's.
 *
 * Each flag is one picture, drawn from its SVG at three times its size, rather than the SVG's shapes, which run to
 * hundreds for a flag with a coat of arms: a kit with every country's stays light to open and draw. A flag still drawn
 * as shapes is drawn again as a picture, keeping its symbol.
 */
export function addFlags(flags: Record<string, string>, options: FlagsOptions): string {
    const doc = openDocument(options.document)
    const page = doc.pages.find((candidate) => candidate.name === 'Icons') ?? new sketch.Page({ name: 'Icons', parent: doc })
    const masters = new Map(doc.getSymbols().filter((symbol) => symbol.name.startsWith('Flag/')).map((symbol) => [symbol.name, symbol]))
    const isPicture = (master: sketch.SymbolMaster) => master.layers.length === 1 && master.layers[0].type === 'Image'
    const wanted = Object.keys(flags).filter((code) => {
        const master = masters.get(`Flag/${code}`)
        return !master || !isPicture(master)
    })
    if (!wanted.length) {
        return JSON.stringify({ made: 0, redrawn: 0 })
    }
    const bottom = Math.max(0, ...page.layers.map((layer) => layer.frame.y + layer.frame.height))
    let added = 0
    let redrawn = 0
    wanted.forEach((code) => {
        let master = masters.get(`Flag/${code}`)
        if (master) {
            ;[...master.layers].forEach((layer) => layer.remove())
            redrawn++
        } else {
            if (!added) {
                const title = new sketch.Text({ parent: page, text: 'Flags', frame: { x: 0, y: bottom + 120, width: 400, height: 40 } })
                title.style.fontSize = 24
            }
            master = new sketch.SymbolMaster({
                name: `Flag/${code}`,
                parent: page,
                frame: { x: (added % 16) * 56, y: bottom + 180 + Math.floor(added / 16) * 48, width: 24, height: 16 }
            })
            added++
        }
        const drawing = sketch.createLayerFromData(flags[code], 'svg')
        drawing.parent = master
        const scale = Math.max(24 / drawing.frame.width, 16 / drawing.frame.height)
        const [width, height] = [drawing.frame.width * scale, drawing.frame.height * scale]
        drawing.frame = { x: (24 - width) / 2, y: (16 - height) / 2, width, height }
        // The master clips the drawing to its box, so the picture is the flag as it shows.
        const data = sketch.export(master, { formats: 'png', scales: '3', output: false })
        drawing.remove()
        new sketch.Image({ image: { base64: data.toString('base64') }, name: 'Flag', parent: master, frame: { x: 0, y: 0, width: 24, height: 16 } })
    })
    return JSON.stringify({ made: added, redrawn })
}
