import sketch = require('sketch')

import { CHECK_KIND_ORDER as KIND_ORDER, type CheckFinding, type CheckOptions, type CheckRow, type KitCheck, type StoredCheck } from '../kit.ts'
import { cssNameOf, ownClassOf } from '../names.ts'
import { ColourVariables, type ColourRole, hasOwnLook, nearestColour, themeIdOf } from './check-values.ts'
import { childrenOf, fileFormatOf, hexOf, isLocal, isLogo, isMirroredBoard, openDocument, readSetting, shownText, unmirrored } from './document.ts'
import type { FileLayer } from './file-format.ts'

/** A CSS colour, `#rgb`, `#rrggbb`, `#rrggbbaa` or `rgb(…)`, as `#rrggbbaa`, as the API gives colours. */
function hexColour(value: unknown): string | undefined {
    const text = typeof value === 'string' ? value.trim().toLowerCase() : ''
    const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(text)
    if (short) {
        return `#${short.slice(1).map((digit) => digit + digit).join('')}ff`
    }
    if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(text)) {
        return text.length === 7 ? `${text}ff` : text
    }
    const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+)(%?))?\s*\)$/.exec(text)
    if (rgb) {
        const alpha = rgb[4] === undefined ? 1 : Number(rgb[4]) / (rgb[5] ? 100 : 1)
        return `#${[rgb[1], rgb[2], rgb[3]].map(Number).concat(Math.round(alpha * 255)).map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`
    }
    return undefined
}

/** Whether a visibility override's value shows its layer: Sketch gives it as a boolean, or as a number or text. */
const shownValue = (value: unknown) => value !== false && value !== 0 && value !== '0' && value !== 'false'

/** A screen's layout, which makes a board a screen: an app's or a website's. */
const SCREEN_LAYOUT = /^(Adaptive|Site) Layout\//

/** A colour that isn't a colour variable, and what it's on. */
interface LooseColour {
    colour: string
    role: ColourRole
    /** The layer it's on, in a drawing, e.g. `Still dots`. */
    layer?: string
}

/**
 * Checks a design made with the Lyra design kit for what goes beyond its theme, for the designer to keep it consistent
 * and the developer to know what to build: colours that aren't the kit's colour variables, colour variables of the
 * design's own, texts without a text style, with one of the design's own or with the kit's changed, instances given
 * another component's look, symbols of the design's own, also swapped into the kit's, e.g. a logo, detached or changed
 * copies of the kit's symbols, the design's own drawings with their gradients and blend modes, components composed
 * from the kit's parts and styles, e.g. a card, and the charts a design draws, as nb-chart takes them. Each is
 * listed with where it is and what it takes in the app, on a Check page and in the result, as JSON.
 */
export function checkDesign(kit: KitCheck, options: CheckOptions): string {
    const doc = openDocument(options.document)
    const last = readSetting<StoredCheck>(doc, 'lyra-check')
    if (options.again === false && last?.findings) {
        return pageOf(last, options)
    }
    // Where the check is, in Sketch's own settings, which a terminal reads while Sketch is busy with it, as no script
    // runs then: `defaults read com.bohemiancoding.sketch3 lyra-check-progress`.
    const run = { document: decodeURIComponent(String(doc.path)), started: new Date().toISOString() }
    const showProgress = (state: CheckProgress) => sketch.Settings.setGlobalSettingForKey('lyra-check-progress', { ...run, ...state, at: new Date().toISOString() })
    try {
        const result = checkBoards(kit, options, doc, showProgress)
        showProgress({ finished: new Date().toISOString() })
        return result
    } catch (error) {
        showProgress({ error: String(error), finished: new Date().toISOString() })
        throw error
    }
}

/** Where a check is: the board it's on, as its `step` of the boards it goes through, then its Check page. */
interface CheckProgress {
    phase?: 'boards' | 'design' | 'Check page'
    board?: string
    step?: number
    of?: number
    finished?: string
    error?: string
}

function checkBoards(kit: KitCheck, options: CheckOptions, doc: sketch.Document, showProgress: (state: CheckProgress) => void): string {
    const findings: CheckFinding[] = []
    // The sizes of the design's own text styles that screens of those sizes show another size of, by style and size.
    const missingSizes = new Map<string, { base: string, size: string, instead: string, drawn: Set<string>, layer: sketch.Layer }>()

    // The colour variables the design can use, its own and the kit's, by their colours, for the nearest to a colour.
    // A design that uses the kit as a library has the kit's as those its styles and symbols use, in the kit's theme,
    // besides its own; each with its library, as a light and a dark kit copy each have a colour of one name.
    const variables = new ColourVariables()
    const libraryOf = (swatch: sketch.Swatch) => swatch.getLibrary()?.id
    doc.swatches.forEach((swatch) => variables.add(swatch.name, String(swatch.color).toLowerCase(), libraryOf(swatch)))
    const collect = (style: sketch.Style) => {
        for (const paint of [...style.fills, ...style.borders]) {
            if (paint.swatch && !variables.has(paint.swatch.name)) {
                variables.add(paint.swatch.name, String(paint.swatch.color).toLowerCase(), libraryOf(paint.swatch))
            }
        }
    }
    doc.sharedLayerStyles.forEach((shared) => collect(shared.style))
    const walkStyles = (layer: sketch.Layer) => {
        if (layer.style) {
            collect(layer.style)
        }
        childrenOf(layer).forEach(walkStyles)
    }
    doc.getSymbols().forEach(walkStyles)
    // And every colour variable of the kit, in the theme the design last applied, e.g. `Text/Hint`, which it may not
    // have imported.
    const applied = readSetting<{ values?: Record<string, unknown> }>(doc, 'lyra-theme-applied')
    for (const [name, variable] of Object.entries(kit.swatches)) {
        const colour = hexColour(applied?.values?.[variable])
        if (colour && !variables.has(name)) {
            variables.add(name, colour)
        }
    }
    // A design no theme was applied to takes the rest from the libraries it uses, e.g. a themed copy of the kit's
    // `Palette/Basic/700`, which it may not have used yet.
    const libraries = new Map<string, sketch.Library>()
    const libraryUses = new Map<string, number>()
    for (const item of [...doc.swatches, ...doc.sharedLayerStyles, ...doc.sharedTextStyles, ...doc.getSymbols()]) {
        const library = item.getLibrary()
        if (library) {
            libraries.set(library.id, library)
            libraryUses.set(library.id, (libraryUses.get(library.id) ?? 0) + 1)
        }
    }
    // The theme's ID, which starts the classes of the design's own text styles, as theme-files.mjs writes them: the
    // design's, or where it wasn't themed, that of the themed kit copy it takes most from.
    const themeId = themeIdOf(readSetting<{ id?: string }>(doc, 'lyra-theme')?.id, [...libraries.values()].map((library) => ({
        uses: libraryUses.get(library.id) ?? 0,
        id: () => {
            try {
                return readSetting<{ id?: string }>(library.getDocument(), 'lyra-theme')?.id
            } catch {
                // A library Sketch can't read, e.g. one moved away, records none.
                return undefined
            }
        }
    })))
    // Each library's colours count, the kit's and the design's own it keeps there, e.g. a light and a dark copy of the
    // kit's, so a board in either scheme matches its own.
    for (const library of libraries.values()) {
        try {
            for (const swatch of library.getDocument().swatches) {
                variables.add(swatch.name, String(swatch.color).toLowerCase(), library.id)
            }
        } catch {
            // A library Sketch can't read, e.g. one moved away, has nothing to add.
        }
    }
    const swatches = variables.list
    const channels = (hex: string) => [1, 3, 5, 7].map((at) => parseInt(hex.slice(at, at + 2) || 'ff', 16))
    // The library the board being checked takes its symbols from, where the design uses several, e.g. a light and a
    // dark kit copy: its colours are the nearest's first.
    let boardLibrary: string | undefined
    const symbolLibraries = new Map<string, string | undefined>()
    const libraryOfBoard = (board: sketch.Layer): string | undefined => {
        if (libraries.size < 2) {
            return undefined
        }
        const uses = new Map<string, number>()
        for (const instance of sketch.find('SymbolInstance', board) as sketch.SymbolInstance[]) {
            if (!symbolLibraries.has(instance.symbolId)) {
                symbolLibraries.set(instance.symbolId, instance.master?.getLibrary()?.id)
            }
            const library = symbolLibraries.get(instance.symbolId)
            if (library) {
                uses.set(library, (uses.get(library) ?? 0) + 1)
            }
        }
        return [...uses].sort((a, b) => b[1] - a[1])[0]?.[0]
    }
    // The nearest colour variable, where one is close enough to be what was meant: a colour far from all of them, e.g.
    // an ink of the design's own, is a colour of its own, not a variable's.
    const nearest = (hex: string, role: ColourRole = 'fill') => nearestColour(swatches, hex, role, boardLibrary)
    const cssVariable = (name: string) => (kit.swatches[name] ? `var(--${kit.swatches[name]})` : undefined)

    /** Where a layer is, by its board and the groups it's in. */
    const placeOf = (layer: sketch.Layer) => {
        const path: string[] = []
        for (let at: sketch.Group | sketch.Page = layer.parent; at.type !== 'Page'; at = at.parent) {
            path.unshift(at.name)
        }
        return path.join(' › ')
    }

    /** A layer's size, or that it covers its board, e.g. a page's background on screens of every height. */
    const sizeOf = (layer: sketch.Layer) => {
        const board = layer.parent as sketch.Group
        const covers = board.type === 'Artboard' && layer.frame.x <= 0 && layer.frame.y <= 0 && layer.frame.x + layer.frame.width >= board.frame.width && layer.frame.y + layer.frame.height >= board.frame.height
        return covers ? 'the whole board' : `${Math.round(layer.frame.width)} × ${Math.round(layer.frame.height)}`
    }

    /** A component's part as code has it, where a design shows it, e.g. an alert's `Title Text`, `<nb-alert-title>`. */
    const partIn = (component: string, part: string) => {
        const code = kit.code[component]?.[part]
        return code ? `the ${component}'s ${part}, ${code}` : `the ${component}'s ${part}`
    }
    const add = (kind: string, layer: sketch.Layer, detail: string, app: string) => findings.push({ kind, layer: layer.name, id: layer.id, place: placeOf(layer), detail, app })

    /**
     * The colours that aren't colour variables in a layer as the file keeps it: its fills', borders' and text's, and
     * with `deep`, those of everything in it.
     */
    const looseColours = (data: FileLayer, deep = false): LooseColour[] => {
        const style = data.style ?? {}
        const colours: LooseColour[] = []
        // A line, e.g. one of an SVG's, has nothing to fill: the black fill Sketch gives it on import doesn't show.
        const line = data._class === 'shapePath' && (data.points?.length ?? 0) <= 2
        const paints = [...(line ? [] : (style.fills ?? []).map((paint) => ({ paint, role: 'fill' as const }))), ...(style.borders ?? []).map((paint) => ({ paint, role: 'border' as const }))]
        for (const { paint, role } of paints) {
            if (paint.isEnabled !== false && paint.fillType === 0 && paint.color && !paint.color.swatchID && paint.color.alpha > 0) {
                colours.push({ colour: hexOf(paint.color), role, ...(deep ? { layer: data.name } : {}) })
            }
        }
        const text = style.textStyle?.encodedAttributes.MSAttributedStringColorAttribute
        if (data._class === 'text' && text && !text.swatchID) {
            colours.push({ colour: hexOf(text), role: 'text', ...(deep ? { layer: data.name } : {}) })
        }
        // A combined shape's paths take its fill: theirs don't show.
        if (!deep || data._class === 'shapeGroup') {
            return colours
        }
        const all = [...colours, ...(data.layers ?? []).flatMap((child) => looseColours(child, true))]
        return [...new Map(all.map((entry) => [entry.colour, entry])).values()]
    }
    /** CSS's `mix-blend-mode` of the file format's blend modes, by number; 0 is normal. */
    const BLEND_MODES = ['normal', 'darken', 'multiply', 'color-burn', 'lighten', 'screen', 'color-dodge', 'overlay', 'soft-light', 'hard-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity', 'plus-darker', 'plus-lighter']
    /** The blend modes in a layer and everything in it, other than normal, e.g. a plate printed in multiply. */
    const blendsOf = (data: FileLayer): string[] => {
        const own = data.style?.contextSettings?.blendMode ? [BLEND_MODES[data.style.contextSettings.blendMode] ?? 'a blend mode'] : []
        return [...new Set([...own, ...(data.layers ?? []).flatMap(blendsOf)])]
    }
    const blendText = (data: FileLayer) => {
        const blends = blendsOf(data)
        return blends.length ? `, blended with ${blends.join(', ')} (\`mix-blend-mode\`)` : ''
    }
    /** A layer's gradients, e.g. `a linear gradient, #f2d7a8ff to #c4461bff`. */
    const gradientsOf = (data: FileLayer): string[] => {
        const own = (data.style?.fills ?? [])
            .filter((paint) => paint.isEnabled !== false && paint.fillType === 1 && paint.gradient)
            .map((paint) => `a ${['linear', 'radial', 'angular'][paint.gradient?.gradientType ?? 0] ?? 'linear'} gradient, ${(paint.gradient?.stops ?? []).map((stop) => hexOf(stop.color)).join(' to ')}`)
        return [...new Set([...own, ...(data.layers ?? []).flatMap(gradientsOf)])]
    }
    /**
     * A layer's tilt and its shadows, as CSS takes them, e.g. `, rotated 4° (clockwise)` with CSS's `rotate: 4deg`, and
     * `, shadow 4px 4px 0 Text/Basic`: its tilt as the file has it, as the API's `transform.rotation` reads nothing.
     */
    const placementOf = (layer: sketch.Layer, data = fileFormatOf(layer)) => {
        const rotation = -Math.round((data.rotation ?? 0) * 10) / 10
        const shadows = (layer.style?.shadows ?? []).filter((shadow) => shadow.enabled !== false).map((shadow) => `shadow ${shadow.x}px ${shadow.y}px ${shadow.blur}px${shadow.spread ? ` ${shadow.spread}px` : ''} ${shadow.swatch?.name ?? String(shadow.color).toLowerCase()}`)
        return `${rotation ? `, rotated ${rotation}° (clockwise), CSS's \`rotate: ${rotation}deg\`` : ''}${shadows.length ? `, ${shadows.join(', ')}` : ''}`
    }
    /** A colour with the colour variable nearest to it, e.g. `#141110ff, nearest Background/Basic/3 (#151211ff)`. */
    const colourText = ({ colour, role, layer }: LooseColour) => {
        const close = nearest(colour, role)
        return `${colour}${layer ? ` in ${layer}` : ''}${close ? `, nearest ${close.name} (${close.color})` : ', no colour variable near it'}`
    }
    /** Whether two `#rrggbbaa` colours are the same, but for the rounding of a channel. */
    const sameColour = (a: string, b: string | undefined) => !!b && [1, 3, 5, 7].every((at) => Math.abs(parseInt(a.slice(at, at + 2), 16) - parseInt(b.slice(at, at + 2), 16)) <= 1)
    /** The colour a symbol's text or icon has of its own, where an override would change it. */
    const ownColourOf = (layer: sketch.Layer, property: string): string | undefined => {
        // A layer of a library's symbol can't be exported, so its colour is read as the API gives it.
        try {
            const style = layer.style
            const tint = style.tint && 'color' in style.tint ? style.tint.color : style.tint?.swatch.color
            const colour = property === 'textColor' ? style.textColor : tint ?? style.fills.find((fill) => fill.enabled !== false)?.color
            return colour ? String(colour).toLowerCase() : undefined
        } catch {
            return undefined
        }
    }

    /**
     * Whether a layer is a drawing and nothing else: a shape or an image, or a group of them, e.g. a logo, which the app
     * builds as one element.
     */
    const isDrawing = (layer: sketch.Layer): boolean =>
        layer.type === 'ShapePath' || layer.type === 'Shape' || layer.type === 'Image' || (layer.type === 'Group' && !kitSymbols[layer.name] && childrenOf(layer).length > 0 && childrenOf(layer).every(isDrawing))

    const kitSymbols = kit.symbols
    // The kit has the symbols as its own; a design has them from the kit, as a library.
    const isKitDocument = doc.getSymbols().some((symbol) => isLocal(symbol) && symbol.name === 'Button/Medium/Rectangle')

    /** The kit's components of the nested instances an override reaches into, with their symbols swapped or not. */
    const heldComponents = (layer: sketch.SymbolInstance, override: sketch.Override, overrides: sketch.Override[]): string[] => {
        const ids = override.path.split('/')
        const found: string[] = []
        let master = layer.master
        for (let depth = 1; depth < ids.length && master; depth++) {
            const path = ids.slice(0, depth).join('/')
            const id = ids[depth - 1]
            const swap = overrides.find((candidate) => candidate.property === 'symbolID' && candidate.path === path && !candidate.isDefault)
            const nested = (master.layers ?? []).flatMap(function inner(child: sketch.Layer): sketch.Layer[] {
                return child.id === id ? [child] : childrenOf(child).flatMap(inner)
            })[0] as sketch.SymbolInstance | undefined
            const symbolId = swap ? String(swap.value) : nested?.symbolId
            master = symbolId ? doc.getSymbolMasterWithID(symbolId) : undefined
            const component = master ? kitSymbols[unmirrored(master.name)] : undefined
            if (component) {
                found.push(component)
            }
        }
        return found
    }

    // The component a kit style is of, `typography` for the theme's text styles, e.g. Code/Hint, which are named by
    // their typography's prefix and one of its colours: a design's own style that starts so, e.g. `Display/Laptop`, is
    // the design's own.
    const ownerOf = (name: string) =>
        kit.styles[name] ?? (kit.typography.some((prefix) => kit.typographyColours.some((colour) => name === `${prefix}/${colour}`)) ? 'typography' : undefined)

    /**
     * A style's colour on top, its last fill's: `unknown` for a picture, a gradient or a see-through colour, which the
     * check can't tell what's seen through, and nothing without a fill.
     */
    const fillOf = (style: sketch.Style | undefined) => {
        const fill = style?.fills.filter((paint) => paint.enabled !== false).slice(-1)[0]
        if (!fill) {
            return undefined
        }
        const colour = String(fill.color).toLowerCase()
        return fill.fillType === 'Color' && alphaOf(colour) >= 0.95 ? colour : 'unknown'
    }
    /** A layer's own colour, its fill's, or a board's background, white without one. */
    const surfaceOf = (layer: sketch.Layer) => {
        const fill = fillOf(layer.style)
        if (fill) {
            return layer.style && layer.style.opacity < 0.95 ? 'unknown' : fill
        }
        if (layer.type === 'Artboard' || layer.type === 'SymbolMaster') {
            const background = (layer as sketch.Artboard).background
            return background?.enabled ? String(background.color).toLowerCase() : layer.type === 'Artboard' ? '#ffffffff' : undefined
        }
        return undefined
    }
    /** Whether a layer is drawn at a point in its parent: a text or a hidden layer isn't a backdrop. */
    const drawnAt = (layer: sketch.Layer, x: number, y: number) =>
        !layer.hidden && layer.type !== 'Text' && layer.type !== 'HotSpot' && layer.type !== 'Slice' && x >= layer.frame.x && y >= layer.frame.y && x <= layer.frame.x + layer.frame.width && y <= layer.frame.y + layer.frame.height
    /** The colour seen at a point of a layer: its layers', the top's first, then its own; an instance's, its symbol's. */
    const colourAt = (layer: sketch.Layer, x: number, y: number): string | undefined => {
        const master = layer.type === 'SymbolInstance' ? (layer as sketch.SymbolInstance).master : undefined
        const scale = master ? { x: master.frame.width / (layer.frame.width || 1), y: master.frame.height / (layer.frame.height || 1) } : { x: 1, y: 1 }
        const inner = master ?? layer
        if (layer.type !== 'Shape' && layer.type !== 'ShapePath') {
            for (const child of childrenOf(inner).slice().reverse()) {
                if (drawnAt(child, x * scale.x, y * scale.y)) {
                    const colour = colourAt(child, x * scale.x - child.frame.x, y * scale.y - child.frame.y)
                    if (colour) {
                        return colour
                    }
                }
            }
        }
        return surfaceOf(inner)
    }
    /** The colour under a layer's middle: of what's below it, then of the frames it's in, then of its board. */
    const backdropOf = (layer: sketch.Layer) => {
        let x = layer.frame.x + layer.frame.width / 2
        let y = layer.frame.y + layer.frame.height / 2
        let child = layer
        for (let container: sketch.Group | sketch.Page = layer.parent; container.type !== 'Page'; container = container.parent) {
            const siblings = childrenOf(container)
            const below = siblings.slice(0, siblings.findIndex((sibling) => sibling.id === child.id)).reverse()
            for (const under of below) {
                if (drawnAt(under, x, y)) {
                    const colour = colourAt(under, x - under.frame.x, y - under.frame.y)
                    if (colour) {
                        return colour
                    }
                }
            }
            const own = surfaceOf(container)
            if (own) {
                return own
            }
            x += container.frame.x
            y += container.frame.y
            child = container
        }
        return undefined
    }
    /** Whether two colours look the same, but for rounding. */
    const looksAlike = (one: string, other: string) => channels(one).slice(0, 3).every((channel, index) => Math.abs(channel - (channels(other)[index] ?? 0)) <= 3)
    /**
     * An instance's parts that can't be seen: each a part its look styles, e.g. a select's `Body`, at least a quarter
     * of it, filled with the colour under the instance, its border, if any, too, or too faint to show.
     */
    const lostParts = (layer: sketch.SymbolInstance, overrides: sketch.Override[]) => {
        const area = layer.frame.width * layer.frame.height
        const styled = overrides.filter((override) => override.property === 'layerStyle' && !override.affectedLayer.hidden).map((override) => override.affectedLayer)
        // A part on another, e.g. a toggle's knob on its track, is on that part's colour, not what's under the instance:
        // a symbol's parts are placed in it alike, and an override's layer can't tell its parent.
        const within = (part: sketch.Layer, other: sketch.Layer) =>
            other.id !== part.id &&
            part.frame.x >= other.frame.x &&
            part.frame.y >= other.frame.y &&
            part.frame.x + part.frame.width <= other.frame.x + other.frame.width &&
            part.frame.y + part.frame.height <= other.frame.y + other.frame.height
        const looks = overrides
            .filter((override) => override.property === 'layerStyle' && !override.affectedLayer.hidden && override.affectedLayer.frame.width * override.affectedLayer.frame.height >= area / 4)
            .filter((override) => !styled.some((other) => within(override.affectedLayer, other)))
            .map((override) => ({ part: override.affectedLayer.name, style: doc.getSharedLayerStyleWithID(override.value)?.style }))
            .map(({ part, style }) => ({ part, style, fill: fillOf(style) }))
            .filter((look) => look.fill && look.fill !== 'unknown')
        const backdrop = looks.length && !layer.hidden ? backdropOf(layer) : undefined
        if (!backdrop || backdrop === 'unknown') {
            return undefined
        }
        const shows = (border: sketch.Border) => border.enabled !== false && (border.thickness ?? 1) > 0 && border.fillType === 'Color' && alphaOf(String(border.color)) >= 0.25 && !looksAlike(String(border.color).toLowerCase(), backdrop)
        const parts = looks.filter((look) => looksAlike(look.fill ?? '', backdrop) && !look.style?.borders.some(shows)).map((look) => look.part.replace(/ \d+$/, ''))
        const swatch = nearest(backdrop)
        return parts.length ? { parts: [...new Set(parts)], colour: swatch && looksAlike(swatch.color, backdrop) ? `${swatch.name} (${backdrop.slice(0, 7)})` : backdrop.slice(0, 7) } : undefined
    }

    // Frames that hold calendar days of their own, e.g. a strip of a fortnight, each found once.
    const cellRows = new Set<string>()
    const visitInstance = (layer: sketch.SymbolInstance) => {
        const master = layer.master
        if (!master) {
            return
        }
        // The kit's icons and flags are its own too, e.g. Icon/Outline/star and Flag/GB; so are its symbols mirrored
        // for right to left.
        const component = kitSymbols[unmirrored(master.name)] ?? (master.name.startsWith('Icon/') ? 'Icon' : master.name.startsWith('Flag/') ? 'Flag' : undefined)
        if (!component) {
            add('Own component', layer, `An instance of ${master.name}, which isn't the kit's${placementOf(layer)}`, 'The design\'s own component: build it with Lyra\'s components or as custom markup and CSS.')
            return
        }
        // A calendar's days drawn on their own, e.g. a strip: code draws days in a calendar, whose weeks can be a strip.
        const row = layer.parent as sketch.Group | undefined
        if (component === 'Calendar Cell' && row && !cellRows.has(row.id)) {
            cellRows.add(row.id)
            const days = childrenOf(row).filter((child) => child.type === 'SymbolInstance' && kitSymbols[unmirrored((child as sketch.SymbolInstance).master?.name ?? '')] === 'Calendar Cell').length
            add('Composed', row, `${days} calendar days drawn on their own, e.g. a strip`, 'Lyra\'s nb-calendar with weeks, e.g. [weeks]="2" for a fortnight: whole weeks, from the visible date\'s, with the days\' names over them.')
        }
        // A table drawn from its cells, whose rows are closer than their tallest cells: code makes each row as tall as
        // its tallest cell, e.g. one with a taller line, so the rows come out further apart.
        if (component === 'Table Cell' && row && !cellRows.has(row.id)) {
            cellRows.add(row.id)
            const cells = childrenOf(row).filter((child) => child.type === 'SymbolInstance' && kitSymbols[unmirrored((child as sketch.SymbolInstance).master?.name ?? '')] === 'Table Cell')
            const heights = new Map<number, number>()
            cells.forEach((cell) => heights.set(Math.round(cell.frame.y), Math.max(heights.get(Math.round(cell.frame.y)) ?? 0, cell.frame.height)))
            const tops = [...heights.keys()].sort((a, b) => a - b)
            const tight = tops.slice(0, -1).filter((top, index) => tops[index + 1] - top < (heights.get(top) ?? 0) - 0.5)
            if (tight.length) {
                const tallest = Math.round(Math.max(...tight.map((top) => heights.get(top) ?? 0)))
                const apart = Math.round(Math.min(...tight.map((top) => tops[tops.indexOf(top) + 1] - top)))
                add('Composed', row, `A table's rows ${apart} px apart, where their tallest cells are ${tallest} px tall`, `Lyra's table makes each row as tall as its tallest cell, ${tallest} px here: draw the rows that far apart, or give the cells text that fits ${apart} px, e.g. one line height for every column.`)
            }
        }
        // Read once: reading an instance's overrides makes new objects each time.
        const overrides = layer.overrides
        // A control drawn without its label, e.g. a toggle in a table's row, has no name for screen readers in code
        // unless it's given one: its label's text emptied, or its label hidden.
        if (['Toggle', 'Checkbox', 'Radio'].includes(component)) {
            const label = overrides.find((override) => override.property === 'stringValue' && override.editable && override.affectedLayer.name === 'Label Text')
            const hidden = overrides.some((override) => override.property === 'isVisible' && override.affectedLayer.name === 'Label' && !override.isDefault && !shownValue(override.value))
            if (hidden || (label && !String(label.value ?? '').trim())) {
                add('No name', layer, `A ${component.toLowerCase()} without its label`, `aria-label on the nb-${component.toLowerCase()}, e.g. aria-label="Extra bag", or aria-labelledby with the ID of the text that names it: screen readers read its name.`)
            }
        }
        // A control filled with the colour it's on, its border too, e.g. a filled basic select straight on a page in
        // the default theme, where both are color-basic-default: code draws it so too, and it can't be seen.
        const lost = lostParts(layer, overrides)
        if (lost) {
            add(
                'Not seen',
                layer,
                `${master.name}'s ${lost.parts.join(' and ')}, filled with ${lost.colour}, the colour ${lost.parts.length > 1 ? 'they\'re' : 'it\'s'} on, with no border that shows`,
                `The same in code, where ${lost.parts.length > 1 ? 'they\'re' : 'it\'s'} drawn in the same colour: a look that shows there, e.g. appearance="outline", or a card under ${lost.parts.length > 1 ? 'them' : 'it'}, or a theme whose fill for this look, as lyra-kit.json's layerStyles name it, differs from the colour under it.`
            )
        }
        // A look of another component, e.g. a card's style on a button, isn't one the component has in the app.
        for (const override of overrides) {
            if (override.isDefault || (override.property !== 'layerStyle' && override.property !== 'textStyle')) {
                continue
            }
            const shared = override.property === 'layerStyle' ? doc.getSharedLayerStyleWithID(override.value) : doc.getSharedTextStyleWithID(override.value)
            const owner = shared ? ownerOf(shared.name) : undefined
            // A look of a component the instance holds is that component's, e.g. a select's value in a field, as is one
            // its symbols draw, e.g. a form field's input's, and one of the part it's on, e.g. `Badge/Primary` on a tab's
            // `Badge`, its `badgeStatus`.
            const part = override.affectedLayer.name.replace(/ \d+$/, '')
            // A button in a button group's look, e.g. pressed, is a toggle of a group the design composes.
            const toggle = component === 'Button' && (owner === 'Button Group' || owner === 'Button Group Toggle')
            // So is one a held component draws with, e.g. a layout's menu row's title in a row's look of another state.
            const other = !!shared && !toggle && owner !== component && owner !== 'typography' && owner !== part
            const held = other ? heldComponents(layer, override, overrides) : []
            if (other && shared && ![component, ...held].some((each) => kit.usedBy[shared.name]?.includes(each)) && !held.includes(owner ?? '')) {
                // A text style of the design's own, e.g. a list item's description in italics, is its class on that part.
                const own = !owner && override.property === 'textStyle' ? `.${ownClassOf(themeId, shared.name.replace(/\s*\/\s*(laptop|tablet|phone)\s*$/i, ''))}` : undefined
                add(
                    'Other look',
                    layer,
                    `${master.name}'s ${override.affectedLayer.name} has ${shared.name}, ${owner ? `a look of ${owner}` : 'a style of the design\'s own'}`,
                    own ? `The class theme-files.mjs writes for ${shared.name}, ${own}, on ${partIn(component, override.affectedLayer.name)}.` : `Custom CSS for ${partIn(component, override.affectedLayer.name)}.`
                )
            }
        }
        // A colour of its own on a part, e.g. a star's straw, isn't one of the component's looks.
        for (const override of overrides) {
            if (override.isDefault || (override.property !== 'fillColor' && override.property !== 'textColor')) {
                continue
            }
            const colour = String(override.value ?? '').toLowerCase()
            // A colour the part has in the symbol anyway, e.g. a filled button's label, changes nothing.
            if (!swatches.some((swatch) => swatch.color === colour) && !sameColour(colour, ownColourOf(override.affectedLayer, override.property))) {
                const close = nearest(colour, override.property === 'textColor' ? 'text' : 'fill')
                const variable = close && cssVariable(close.name)
                add('Colour', layer, `${master.name}'s ${override.affectedLayer.name} in ${colour}${close ? `, nearest ${close.name} (${close.color})` : ''}`, `Custom CSS for ${partIn(component, override.affectedLayer.name)}, e.g. its colour${variable ? ` or ${variable}` : ''}.`)
            }
        }
        // A symbol of the design's own swapped into the component, e.g. its logo in a layout's brand: the design's own
        // element, in the component's markup.
        for (const override of overrides) {
            if (override.isDefault || override.property !== 'symbolID') {
                continue
            }
            const swapped = override.value ? doc.getSymbolMasterWithID(String(override.value)) : undefined
            if (swapped && !kitSymbols[unmirrored(swapped.name)] && !swapped.name.startsWith('Icon/') && !swapped.name.startsWith('Flag/')) {
                add('Own component', layer, `${swapped.name} as ${master.name}'s ${override.affectedLayer.name}, which isn't the kit's`, `The design's own element in ${partIn(component, override.affectedLayer.name)}, e.g. a logo as an SVG in the header's markup.`)
            }
        }
        const style = layer.style
        if (hasOwnLook(style)) {
            add('Instance style', layer, `${master.name} with its own opacity, shadow or blur`, `Custom CSS for this ${component}.`)
        }
    }

    // Loose shapes side by side in a frame, e.g. a perforation's dashes or a row of dots, are one drawing of the design's
    // own: found once, with the first, rather than a row each. Whether a frame's shapes are one is worked out once, by
    // the frame's ID: every pair of them is compared, and each frame Sketch gives is held until the check ends.
    const shapeRuns = new Map<string, boolean>()
    const isShape = (layer: sketch.Layer) => layer.type === 'ShapePath' || layer.type === 'Shape'
    /**
     * What shapes are, for whoever builds them: by kind, e.g. `6 dashed lines` or `3 rectangles and 2 circles`, and the
     * name they share, where the design gave them one, e.g. `named "Stitch"`.
     */
    const describeShapes = (shapes: sketch.Layer[]) => {
        const kinds = new Map<string, number>()
        for (const shape of shapes) {
            const { width, height } = shape.frame
            const style = shape.style as sketch.Style
            const type = (shape as unknown as { shapeType?: string }).shapeType ?? 'Shape'
            const dashed = style.borders.some((border) => border.enabled !== false) && (style.borderOptions?.dashPattern?.length ?? 0) > 0
            const kind =
                Math.min(width, height) <= 3
                    ? `${dashed ? 'dashed ' : ''}line`
                    : type === 'Oval'
                        ? Math.abs(width - height) < 1 ? 'circle' : 'oval'
                        : style.fills.some((fill) => fill.enabled !== false && fill.fillType === 'Pattern')
                            ? 'picture'
                            : type === 'Rectangle'
                                ? `${dashed ? 'dashed ' : ''}rectangle`
                                : `${dashed ? 'dashed ' : ''}shape`
            kinds.set(kind, (kinds.get(kind) ?? 0) + 1)
        }
        const parts = [...kinds].sort((a, b) => b[1] - a[1]).map(([kind, count]) => `${count} ${kind}${count === 1 ? '' : 's'}`)
        const listed = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0]
        const names = new Set(shapes.map((shape) => shape.name))
        const [name] = names
        const named = names.size === 1 && !/^(Rectangle|Oval|Line|Path|Shape|Triangle|Star|Polygon|Arrow|Combined Shape)( \d+)?$/.test(name) ? ` named "${name}"` : ''
        return `${listed}${named}`
    }
    /** Parts a finding already stands for, e.g. a card header drawn on its own, whose layers aren't listed again. */
    const covered = new Set<string>()
    /**
     * A header drawn on its own at a card's top, e.g. a title in a font of the design's own over a line: a group as wide
     * as the card, with text, and a thin border, a line along its bottom or one just under it, and no group of its size
     * under it, as a list's rows have.
     */
    const cardHeaderOf = (card: sketch.Group): { header: sketch.Group, line?: sketch.Layer } | undefined => {
        const [top, next, ...rest] = childrenOf(card).filter((child) => child.hidden !== true).sort((a, b) => a.frame.y - b.frame.y)
        if (top?.type !== 'Group' || top.frame.y > 1 || Math.abs(top.frame.width - card.frame.width) > 1) {
            return undefined
        }
        // A list's first row, with rows like it under it, e.g. a room's over the next rooms'.
        const alike = (layer: sketch.Layer) => layer.type === 'Group' && Math.abs(layer.frame.width - top.frame.width) <= 1 && Math.abs(layer.frame.height - top.frame.height) <= 1
        if ([next, ...rest].some((layer) => layer && alike(layer))) {
            return undefined
        }
        const everyLayer = (layer: sketch.Layer): sketch.Layer[] => [layer, ...childrenOf(layer).flatMap(everyLayer)]
        const inside = everyLayer(top).slice(1)
        const isLine = (layer: sketch.Layer, bottom: number) => layer.type !== 'Text' && layer.frame.height <= 2 && layer.frame.width >= top.frame.width * 0.8 && Math.abs(layer.frame.y + layer.frame.height - bottom) <= 1
        const below = next && isLine(next, top.frame.y + top.frame.height + next.frame.height) && Math.abs(next.frame.y - (top.frame.y + top.frame.height)) <= 1 ? next : undefined
        // Its own thin border, e.g. along its bottom, a line in it, or one under it.
        const bordered = (top.style?.borders ?? []).some((border) => border.enabled !== false && (border.thickness ?? 1) <= 2)
        const lined = bordered || !!below || inside.some((layer) => layer.parent?.id === top.id && isLine(layer, top.frame.height))
        return lined && inside.some((layer) => layer.type === 'Text') ? { header: top as sketch.Group, ...(below ? { line: below } : {}) } : undefined
    }
    // ---- Charts a design draws ----

    /** A chart's mark in a kit style or symbol, e.g. `Chart Mark/Bar/Primary`: its mark and its series' status. */
    const markOf = (layer: sketch.Layer): { mark: string, status: string } | undefined => {
        if (layer.type === 'SymbolInstance') {
            const instance = layer as sketch.SymbolInstance
            if (kitSymbols[unmirrored(instance.master?.name ?? '')] !== 'Chart Mark') {
                return undefined
            }
            const look = instance.overrides.find((override) => override.property === 'layerStyle' && !override.isDefault)
            const style = look ? doc.getSharedLayerStyleWithID(look.value)?.name : undefined
            return { mark: instance.master?.name.split('/')[1]?.toLowerCase() ?? '', status: style?.split('/')[2]?.toLowerCase() ?? 'primary' }
        }
        // A text in a chart's text style is one of its labels.
        const name = layer.sharedStyle?.name ?? ''
        if (layer.type === 'Text' || kit.styles[name] !== 'Chart Mark') {
            return undefined
        }
        const [, mark = '', status = 'basic'] = name.split('/')
        return { mark: mark.toLowerCase(), status: status.toLowerCase() }
    }
    const everyLayerIn = (layer: sketch.Layer): sketch.Layer[] => childrenOf(layer).flatMap((child) => [child, ...(child.type === 'SymbolInstance' ? [] : everyLayerIn(child))])
    /**
     * A frame a design draws a chart in: named `Chart`, e.g. `Chart: firing curve`, or holding the kit's chart marks,
     * the innermost that holds them all, where no frame in it is named so. Layers are compared by ID, as the API gives
     * a new object each time it gives one.
     */
    const isChart = (layer: sketch.Layer) => {
        if (layer.type !== 'Group') {
            return false
        }
        const styled = layer.sharedStyle ? kit.styles[layer.sharedStyle.name] : undefined
        if (styled && styled !== 'Chart Mark') {
            return false
        }
        if (/^chart\b/i.test(layer.name)) {
            return true
        }
        const inside = everyLayerIn(layer)
        if (inside.some((inner) => inner.type === 'Group' && /^chart\b/i.test(inner.name))) {
            return false
        }
        const marks = new Set(inside.filter((inner) => !!markOf(inner)).map((mark) => mark.id))
        return marks.size >= 2 && !childrenOf(layer).some((child) => child.type === 'Group' && [...marks].every((mark) => everyLayerIn(child).some((inner) => inner.id === mark)))
    }
    /** Whether a page holds notes, e.g. a hand-over's, rather than the design. */
    const isNotes = (name: string) => /^(hand-?over|notes?)\b/i.test(name)
    /** A colour's opacity, from its `#rrggbbaa`. */
    const alphaOf = (colour: string) => (/^#[0-9a-f]{8}$/i.test(colour) ? parseInt(colour.slice(7, 9), 16) / 255 : 1)
    /** The status a colour variable is of, e.g. `State/Primary/Default`'s primary, or the hint's basic. */
    const statusOfSwatch = (name: string | undefined) =>
        name === 'Text/Hint' ? 'basic' : /\b(Primary|Success|Info|Warning|Danger|Basic)\b/.exec(name ?? '')?.[1]?.toLowerCase()
    /** The theme's value of a chart variable as the design last applied it, else nb-chart's default, in pixels. */
    const chartDefaults: Record<string, number> = { 'chart-line-width': 3, 'chart-point-radius': 3, 'chart-grid-width': 1, 'chart-bar-border-radius': 0 }
    const themeLength = (variable: string) => {
        const value = String(applied?.values?.[variable] ?? '')
        const length = parseFloat(value)
        return value && Number.isFinite(length) ? length * (value.endsWith('rem') ? 16 : 1) : chartDefaults[variable] ?? 0
    }
    /** Describes a chart a design draws, as what nb-chart and Chart.js take for it. */
    const describeChart = (chart: sketch.Group) => {
        const layers = everyLayerIn(chart)
        const series = new Map<string, Set<string>>()
        const note = (kind: string, what: string) => series.set(kind, (series.get(kind) ?? new Set()).add(what))
        let gradients = 0
        // A gradient by its stops' colours, e.g. `gradient #d06a2e|#e9b44c`; its own colour is what it'd be without one.
        const paintOf = (paint: sketch.Fill | undefined) => {
            if (paint?.fillType === 'Gradient' && paint.gradient?.stops.length) {
                // Stops of one colour in other opacities, e.g. fading out, name it once.
                const colours = paint.gradient.stops.map((stop) => stop.swatch?.name ?? String(stop.color).toLowerCase().slice(0, 7))
                return `gradient ${colours.filter((colour, index) => colour !== colours[index - 1]).join('|')}`
            }
            return paint ? (paint.swatch?.name ?? String(paint.color).toLowerCase()) : ''
        }
        const statusOrColour = (paint: string) => {
            if (paint.startsWith('gradient ')) {
                gradients++
                const stops = paint.slice('gradient '.length).split('|')
                return `a gradient from ${stops.slice(0, -1).join(', ')} to ${stops[stops.length - 1]}`
            }
            const status = statusOfSwatch(paint)
            // A colour variable by its name, e.g. a design's own; a colour by its hex.
            return status ? `${status}` : paint.startsWith('#') ? `color '${paint.slice(0, 7)}'` : `colour variable ${paint}`
        }
        const statuses = new Set<string>()
        // The bars' colours: several are a series each, or one series' own colour per bar, e.g. the current month's.
        const barColours = new Set<string>()
        let lineWidth: number | undefined
        let pointRadius: number | undefined
        let barRadius: number | undefined
        let grid = 0
        let markers = 0
        // The kit's grid marks' colour, and the loose lines across the chart's, by colour: the grid is theirs, or the
        // colour most lines have; a lone line in another colour, e.g. a coral "now" line, is a marker.
        let markedGrid: string | undefined
        const acrossLines = new Array<string>()
        let dashed = 0
        // Faint rectangles across the plot or down it, e.g. a range's low, medium and high, or a time's window: bands a
        // plugin draws, not bars.
        const bands = new Array<string>()
        let ticks = 0
        // Lines drawn as curves between their points, e.g. a smoothed series: `smooth` in code.
        let curved = 0
        let labels = 0
        const textStyles = new Set<string>()
        // Where a layer is in the chart, through the groups it's in.
        const spotOf = (layer: sketch.Layer) => {
            let [x, y] = [layer.frame.x, layer.frame.y]
            for (let parent = layer.parent as sketch.Layer | undefined; parent && parent.id !== chart.id; parent = parent.parent as sketch.Layer | undefined) {
                x += parent.frame.x
                y += parent.frame.y
            }
            return { x, y, width: layer.frame.width, height: layer.frame.height }
        }
        const texts = layers.filter((layer) => layer.type === 'Text').map(spotOf)
        // A short line or swatch just before a text, e.g. a legend's sample of a series: the legend, not a series.
        const isLegendSample = (layer: sketch.Layer) => {
            if (layer.type === 'Text' || childrenOf(layer).length) {
                return false
            }
            const place = spotOf(layer)
            // A sample is a short line or a swatch, wider than a tick beside its label.
            if (place.width < 6) {
                return false
            }
            const middle = place.y + place.height / 2
            return (
                Math.max(place.width, place.height) <= 40 &&
                texts.some((text) => text.x - (place.x + place.width) >= 0 && text.x - (place.x + place.width) <= 16 && Math.abs(text.y + text.height / 2 - middle) <= 6)
            )
        }
        let legend = 0
        let legendAt: string | undefined
        for (const layer of layers) {
            if (isLegendSample(layer)) {
                legend++
                // Where it is: below or above the plot, or beside it.
                const place = spotOf(layer)
                legendAt ??= place.y > chart.frame.height * 0.7 ? 'bottom' : place.y < chart.frame.height * 0.3 ? 'top' : place.x > chart.frame.width / 2 ? 'right' : 'left'
                continue
            }
            const mark = markOf(layer)
            if (mark) {
                if (mark.mark === 'grid' || mark.mark === 'axis') {
                    grid++
                    if (layer.type !== 'SymbolInstance') {
                        const look = layer.style as sketch.Style
                        markedGrid ??= paintOf(look.fills.find((one) => one.enabled !== false) ?? look.borders.find((one) => one.enabled !== false))
                    }
                    continue
                }
                note(mark.mark, mark.status)
                if (mark.mark !== 'point') {
                    statuses.add(mark.status)
                }
                if (mark.mark === 'bar') {
                    barColours.add(mark.status)
                }
                continue
            }
            if (layer.type === 'Text') {
                labels++
                if (layer.sharedStyle) {
                    textStyles.add(layer.sharedStyle.name)
                }
                continue
            }
            // A shape made of paths, e.g. a grid's lines, is read by its paths.
            if ((layer.type !== 'ShapePath' && layer.type !== 'Shape') || childrenOf(layer).length) {
                continue
            }
            const style = layer.style
            const fill = style.fills.find((one) => one.enabled !== false)
            const border = style.borders.find((one) => one.enabled !== false)
            const { width, height } = layer.frame
            const shape = (layer as unknown as { shapeType?: string }).shapeType
            // A thin line across most of the chart, e.g. a grid line or an axis, in a colour no series has.
            const across = (height <= 2 && width >= chart.frame.width * 0.4) || (width <= 2 && height >= chart.frame.height * 0.4)
            if (across && !statusOfSwatch(paintOf(fill ?? border))?.match(/primary|success|info|warning|danger/)) {
                acrossLines.push(paintOf(fill ?? border))
                continue
            }
            // A short line at an axis's label, e.g. an hour's tick: the axis's ticks.
            const spot = spotOf(layer)
            const short = (width <= 2 && height <= chart.frame.height * 0.2) || (height <= 2 && width <= chart.frame.width * 0.05)
            if (short && texts.some((text) => Math.abs(text.x - (spot.x + spot.width)) <= 12 && text.y < spot.y + spot.height && text.y + text.height > spot.y)) {
                ticks++
                continue
            }
            // A thin line at a point, e.g. a "now" marker: drawn by a plugin, not a series.
            if (Math.min(width, height) <= 3 && !across) {
                markers++
                continue
            }
            // A thin bar in a series' colour, e.g. a "now" line across the chart: a marker, not a series.
            if (fill && !border && Math.min(width, height) <= 3 && /primary|success|info|warning|danger/.test(statusOfSwatch(paintOf(fill)) ?? '')) {
                markers++
                continue
            }
            if (border && !fill) {
                const paint = paintOf(border)
                note('line', statusOrColour(paint))
                statuses.add(statusOrColour(paint))
                lineWidth ??= border.thickness ?? 1
                // A point whose handles reach out of it bends the line through it.
                const points = (layer as unknown as { points?: Array<Record<'point' | 'curveFrom' | 'curveTo', { x: number, y: number }>> }).points ?? []
                const off = (a: { x: number, y: number }, b: { x: number, y: number }) => Math.abs(a.x - b.x) > 0.001 || Math.abs(a.y - b.y) > 0.001
                if (points.some(({ point, curveFrom, curveTo }) => off(point, curveFrom) || off(point, curveTo))) {
                    curved++
                }
                if (style.borderOptions.dashPattern.length) {
                    dashed++
                }
            } else if (fill && shape === 'Oval' && width <= 16) {
                note('point', statusOrColour(paintOf(fill)))
                pointRadius ??= width / 2
            } else if (fill && shape === 'Rectangle' && (width >= chart.frame.width * 0.6 || height >= chart.frame.height * 0.8) && alphaOf(String(fill.color)) < 0.5) {
                bands.push(statusOrColour(paintOf(fill)))
            } else if (fill && shape === 'Rectangle') {
                note('bar', statusOrColour(paintOf(fill)))
                statuses.add(statusOrColour(paintOf(fill)))
                barColours.add(statusOrColour(paintOf(fill)))
                barRadius ??= Math.max(0, ...style.corners.radii)
            } else if (fill) {
                note('area or slice', statusOrColour(paintOf(fill)))
            }
        }
        const lineCounts = new Map<string, number>()
        acrossLines.forEach((paint) => lineCounts.set(paint, (lineCounts.get(paint) ?? 0) + 1))
        const gridColour = markedGrid ?? [...lineCounts].sort((a, b) => b[1] - a[1])[0]?.[0]
        for (const paint of acrossLines) {
            if (paint !== gridColour && (lineCounts.get(paint) ?? 0) === 1) {
                markers++
            } else {
                grid++
            }
        }
        // A filled shape is the area under a line where the chart has lines, else a pie's slice.
        const filled = series.get('area or slice')
        if (filled) {
            series.delete('area or slice')
            filled.forEach((value) => note(series.has('line') ? 'area' : 'slice', value))
        }
        const kinds = [...series].map(([kind, values]) => `${kind}s in ${[...values].join(', ')}`)
        const settings = [
            lineWidth !== undefined && Math.abs(lineWidth - themeLength('chart-line-width')) > 0.25 ? `chart-line-width: ${lineWidth}px` : '',
            pointRadius !== undefined && Math.abs(pointRadius - themeLength('chart-point-radius')) > 0.25 ? `chart-point-radius: ${pointRadius}px` : '',
            barRadius !== undefined && Math.abs(barRadius - themeLength('chart-bar-border-radius')) > 0.25 ? `chart-bar-border-radius: ${barRadius}px` : '',
            gridColour && gridColour !== 'Effect/Divider' ? `chart-grid-color: ${cssVariable(gridColour) ?? gridColour}` : ''
        ].filter(Boolean)
        const lines = series.has('line') && !series.has('bar')
        const area = lines && series.has('area')
        const bandText = bands.length ? `, ${bands.length} band${bands.length > 1 ? 's' : ''} in ${[...new Set(bands)].join(', ')}` : ''
        add(
            'Chart',
            chart,
            `${sizeOf(chart)}: ${kinds.join('; ') || 'no series'}${gridColour ? `, grid in ${gridColour}` : ''}${dashed ? `, ${dashed} dashed (${lines ? '\`dashed: true\`' : 'a line dataset\'s \`borderDash: [6, 4]\`, as nb-line-chart\'s \`dashed\` draws it'})` : ''}${curved ? ', curved' : ''}${lines && !series.has('point') ? ', without points' : ''}, ${grid ? `${grid} grid or axis line${grid > 1 ? 's' : ''}` : 'no grid'}${markers ? `, ${markers} marker line${markers > 1 ? 's' : ''}` : ''}${bandText}${ticks ? `, ${ticks} axis ticks` : ''}${legend ? `, a legend of ${legend}` : ''}, ${labels} texts${textStyles.size ? ` in ${[...textStyles].join(', ')}` : ''}`,
            `Lyra's ${lines && gradients ? 'nb-chart type="line" (nb-line-chart takes no gradient)' : lines ? 'nb-line-chart' : series.has('bar') && !series.has('line') ? 'nb-bar-chart' : series.has('slice') || series.has('area or slice') ? 'nb-pie-chart, or nb-chart' : 'nb-chart'}, series in ${[...statuses].join(', ') || 'the palette'}${area ? ', area' : ''}${lines && curved ? ', smooth (Chart.js\'s tension 0.4, which curves through every point; another tension is its options)' : ''}${lines && !series.has('point') ? ', [points]="false"' : ''}${grid ? '' : ', [grid]="false"'}${legendAt ? `, legend="${legendAt}"` : statuses.size > 1 ? ', legend="none"' : ''}${settings.length ? `, and the theme's ${settings.join(', ')}` : ''}. Anything else it draws, e.g. a second scale, a band${markers ? ', a marker line' : ''} or a label at a point, is Chart.js's options and plugins, which the basic charts take as nb-chart does${bands.length ? ': its bands a plugin that fills between two values of the y scale before the datasets draw (beforeDatasetsDraw, with scales.y.getPixelForValue)' : ''}.${series.has('bar') && series.has('line') ? " Lines over bars, e.g. a target's, are a mixed chart: nb-chart type=\"bar\" with those datasets' own `type: 'line'`, with NB_BAR_CHART_PARTS and NB_LINE_CHART_PARTS registered." : ''}${barColours.size > 1 ? ' Bars in several colours are a series each, or, as values of one series, its `colors`, a colour per bar, e.g. one that stands out.' : ''}${gradients ? " A gradient is a dataset's scriptable backgroundColor, made with the canvas's createLinearGradient; its line still takes the palette's colour, or its own borderColor." : ''}`
        )
    }

    const visit = (layer: sketch.Layer) => {
        if (covered.has(layer.id)) {
            return
        }
        // A logo's symbol, which the app shows as a picture, e.g. an SVG: its instances are the own component.
        if (layer.type === 'SymbolMaster' && isLogo(layer)) {
            return
        }
        if (isChart(layer)) {
            describeChart(layer as sketch.Group)
            // What it draws is the chart's; a component in it, e.g. a button, is checked as usual.
            for (const inner of everyLayerIn(layer)) {
                if (inner.type === 'SymbolInstance' && !markOf(inner)) {
                    visitInstance(inner as sketch.SymbolInstance)
                }
                covered.add(inner.id)
            }
            return
        }
        if (layer.type === 'SymbolInstance') {
            visitInstance(layer as sketch.SymbolInstance)
            return
        }
        // Steps in a frame of their own, with connectors between them, e.g. a piece's five stages: a stepper.
        const steps = layer.type === 'Group' ? (childrenOf(layer).filter((child) => child.type === 'SymbolInstance' && kitSymbols[unmirrored((child as sketch.SymbolInstance).master?.name ?? '')] === 'Stepper Step') as sketch.SymbolInstance[]) : []
        if (steps.length >= 2) {
            // Named by orientation, then state, e.g. Stepper Step/Horizontal/Completed.
            const vertical = steps[0].master?.name.split('/')[1] === 'Vertical'
            const states = steps.sort((a, b) => (vertical ? a.frame.y - b.frame.y : a.frame.x - b.frame.x)).map((step) => step.master?.name.split('/')[2] ?? '')
            const current = states.indexOf('Current')
            const completed = states.flatMap((state, index) => (state === 'Completed' ? [index + 1] : []))
            add(
                'Composed',
                layer,
                `A ${vertical ? 'vertical' : 'horizontal'} stepper of ${steps.length} steps${completed.length ? `, ${completed.length > 1 ? `steps ${completed.slice(0, -1).join(', ')} and ${completed[completed.length - 1]}` : `step ${completed[0]}`} completed` : ''}${current >= 0 ? `, step ${current + 1} current` : ''}`,
                `Lyra's nb-stepper${vertical ? ' orientation="vertical"' : ''} with an nb-step for each, [selectedIndex]="${Math.max(0, current)}"${completed.length ? ' and [completed]="true" on the completed ones' : ''}. Its connectors are the stepper's; one that only shows how far along something is needs no content in its steps.`
            )
            childrenOf(layer)
                .filter((child) => child.type !== 'SymbolInstance' && child.sharedStyle && kit.styles[child.sharedStyle.name] === 'Stepper')
                .forEach((child) => covered.add(child.id))
        }
        // Messages in a frame of their own, one below another: a chat's conversation.
        const messages = layer.type === 'Group' ? (childrenOf(layer).filter((child) => child.type === 'SymbolInstance' && kitSymbols[unmirrored((child as sketch.SymbolInstance).master?.name ?? '')] === 'Chat Message') as sketch.SymbolInstance[]) : []
        if (messages.length >= 2) {
            const replies = messages.filter((message) => message.master?.name.endsWith('/Reply')).length
            add(
                'Composed',
                layer,
                `A conversation of ${messages.length} messages, ${replies} of them replies`,
                'Lyra\'s nb-chat with an nb-chat-message for each, in their order from the top, [reply]="true" on the replies; the chat\'s header and form are its own, e.g. its title and nb-chat-form.'
            )
        }
        // A component's parts set side by side or one below another in a frame of their own, as a design composes
        // as many as it needs: the component they're parts of, which draws them in code.
        const partsOf = (component: string) =>
            layer.type === 'Group' ? (childrenOf(layer).filter((child) => child.type === 'SymbolInstance' && kitSymbols[unmirrored((child as sketch.SymbolInstance).master?.name ?? '')] === component) as sketch.SymbolInstance[]) : []
        const items = partsOf('Accordion Item').sort((a, b) => a.frame.y - b.frame.y)
        if (items.length >= 2) {
            const states = items.map((item) => item.master?.name.split('/')[1] ?? 'Closed')
            const open = states.flatMap((state, index) => (state === 'Open' ? [index + 1] : []))
            const disabled = states.flatMap((state, index) => (state === 'Disabled' ? [index + 1] : []))
            add(
                'Composed',
                layer,
                `An accordion of ${items.length} items${open.length ? `, ${open.length > 1 ? `items ${open.join(', ')}` : `item ${open[0]}`} open` : ''}${disabled.length ? `, ${disabled.length > 1 ? `items ${disabled.join(', ')}` : `item ${disabled[0]}`} disabled` : ''}`,
                `Lyra's nb-accordion${open.length > 1 ? ' multi' : ''} with an nb-accordion-item for each, its nb-accordion-item-header and nb-accordion-item-body${open.length ? ', [expanded]="true" on the open ones' : ''}${disabled.length ? ', [disabled]="true" on the disabled ones' : ''}: it rounds the first and last items' corners and draws the dividers between them.`
            )
        }
        const dots = partsOf('Page Indicator Dot').sort((a, b) => a.frame.x - b.frame.x)
        if (dots.length >= 2) {
            const current = dots.findIndex((dot) => dot.master?.name.endsWith('/Current'))
            add(
                'Composed',
                layer,
                `A page indicator of ${dots.length} dots${current >= 0 ? `, dot ${current + 1} current` : ''}`,
                `Lyra's nb-page-indicator with [count]="${dots.length}" and [page]="${Math.max(0, current)}", in the status of the current dot's style: it draws the dots.`
            )
        }
        // Crumbs side by side: a trail, the last of them the current page.
        const crumbs = partsOf('Breadcrumb').sort((a, b) => a.frame.x - b.frame.x)
        if (crumbs.length >= 2) {
            const links = crumbs.filter((crumb) => unmirrored(crumb.master?.name ?? '').startsWith('Breadcrumb/Link')).length
            add(
                'Composed',
                layer,
                `A trail of ${crumbs.length} breadcrumbs, ${links} of them links`,
                'Lyra\'s nb-breadcrumbs with an nb-breadcrumb for each, in their order, a link\'s holding its <a routerLink>: it draws the separators between them and marks the last as the current page.'
            )
        }
        // Table of contents entries stacked: one list, the nested ones under the entry before them.
        const entries = partsOf('Table of Contents Entry')
        if (entries.length >= 2) {
            const nested = entries.filter((entry) => unmirrored(entry.master?.name ?? '').startsWith('Table of Contents Entry/Nested')).length
            add(
                'Composed',
                layer,
                `A table of contents of ${entries.length} entries, ${nested} of them nested`,
                'Lyra\'s nb-toc over the content whose headings they name, h2s and the h3s under them: it lists them in their order and marks the current one as the page scrolls.'
            )
        }
        // A button group's toggles side by side, e.g. a two-way switch: the group, in their order.
        const toggles = partsOf('Button Group Toggle').sort((a, b) => a.frame.x - b.frame.x)
        if (toggles.length >= 2) {
            // Pressed by its starter's name, or by its `Toggle`'s style, set on the instance or the symbol's own.
            const isPressed = (toggle: sketch.SymbolInstance) => {
                const chosen = toggle.overrides.find((override) => override.property === 'layerStyle' && override.affectedLayer.name === 'Toggle' && !override.isDefault)
                const name = chosen ? doc.getSharedLayerStyleWithID(chosen.value)?.name : toggle.master?.layers.find((part) => part.name === 'Toggle')?.sharedStyle?.name
                return !!name?.startsWith('Button Group Pressed Toggle/') || (!chosen && unmirrored(toggle.master?.name ?? '').includes('/Pressed/'))
            }
            const pressed = toggles.flatMap((toggle, index) => (isPressed(toggle) ? [index + 1] : []))
            add(
                'Composed',
                layer,
                `A button group of ${toggles.length} toggles${pressed.length ? `, ${pressed.length > 1 ? `toggles ${pressed.join(', ')}` : `toggle ${pressed[0]}`} pressed` : ''}`,
                `Lyra's nb-button-group${pressed.length > 1 ? ' multiple' : ''} with a button nbButtonToggle for each, in their order${pressed.length ? ', [pressed]="true" on the pressed ones' : ''}, in the toggles' size, shape, appearance and status: the group draws their corners and dividers.`
            )
        }
        // Buttons side by side, touching, e.g. a segmented choice: a button group of toggles, which joins them.
        const buttons = partsOf('Button').sort((a, b) => a.frame.x - b.frame.x)
        const touching = buttons.length >= 2 && buttons.every((button, index) => index === 0 || (Math.abs(button.frame.y - buttons[index - 1].frame.y) < 1 && button.frame.x - (buttons[index - 1].frame.x + buttons[index - 1].frame.width) < 1.5))
        if (touching) {
            add(
                'Composed',
                layer,
                `${buttons.length} buttons side by side, touching`,
                'Lyra\'s nb-button-group with a button nbButtonToggle for each, [pressed]="true" on the chosen one, in the buttons\' size, shape, appearance and status: the group joins them, squaring the corners between them, and lets one or, with multiple, several be pressed. It draws a divider between filled or ghost buttons, which these don\'t have: the theme\'s divider colour for their appearance and status, e.g. button-group-filled-basic-divider-color, set to transparent hides it.'
            )
        }
        const holder = isShape(layer) ? (layer.parent as sketch.Group | undefined) : undefined
        if (holder && holder.type !== 'Page' && !shapeRuns.has(holder.id)) {
            const siblings = childrenOf(holder).filter(isShape)
            const frames = siblings.map((shape) => {
                const { x, y, width, height } = shape.frame
                return { x, y, width, height }
            })
            // Shapes laid over one another, e.g. a photo, a gradient over it and a wave along its edge, are each described.
            const overlap = (a: (typeof frames)[number], b: (typeof frames)[number]) => {
                const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)
                const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
                return width > 1 && height > 1 && width * height > 0.25 * Math.min(a.width * a.height, b.width * b.height)
            }
            const sideBySide = frames.every((one, index) => frames.slice(index + 1).every((other) => !overlap(one, other)))
            // Many shapes over one another, e.g. a row of hills a design draws as its signature, are one element too;
            // a few, e.g. a photo, a gradient over it and a wave along its edge, are each described.
            const layered = siblings.length >= 5 && !sideBySide
            shapeRuns.set(holder.id, (siblings.length >= 3 && sideBySide) || layered)
            if ((siblings.length >= 3 && sideBySide) || layered) {
                const colours = [...new Set(siblings.flatMap((shape) => {
                    const paint = shape.style as sketch.Style
                    return [
                        ...paint.fills.filter((fill) => fill.enabled !== false && fill.fillType === 'Color').map((fill) => fill.swatch?.name ?? String(fill.color).toLowerCase()),
                        ...paint.borders.filter((border) => border.enabled !== false).map((border) => border.swatch?.name ?? String(border.color).toLowerCase())
                    ]
                }))]
                // Shapes alike in a row or a column, e.g. a battlement's notches, with the numbers to build them by: their
                // size, and how far apart they start, and the room between them, where that's the same each time.
                const [first] = frames
                const alike = !layered && !!first && frames.every((frame) => Math.abs(frame.width - first.width) < 0.5 && Math.abs(frame.height - first.height) < 0.5)
                const spread = (along: 'x' | 'y') => Math.max(...frames.map((frame) => frame[along])) - Math.min(...frames.map((frame) => frame[along]))
                const across = spread('x') >= spread('y') ? 'x' : 'y'
                const starts = frames.map((frame) => frame[across]).sort((a, b) => a - b)
                const gaps = starts.slice(1).map((start, index) => start - (starts[index] ?? 0))
                const [step = 0] = gaps
                const even = gaps.every((other) => Math.abs(other - step) < 0.5)
                const measures =
                    alike && first
                        ? `, each ${Math.round(first.width)} × ${Math.round(first.height)}${even ? `, every ${Math.round(step)} px (${Math.round(step - (across === 'x' ? first.width : first.height))} px between)` : ''}`
                        : ''
                add(
                    'Own drawing',
                    holder,
                    `${describeShapes(siblings)} ${layered ? 'over one another' : 'side by side'}${measures}${colours.length ? `, in ${colours.slice(0, 3).join(', ')}` : ''}`,
                    'The design\'s own element, e.g. an SVG or a CSS pattern, with the theme\'s variables for colours that follow the theme: one component in the app where the design draws it in several places.'
                )
            }
        }
        if (holder && shapeRuns.get(holder.id)) {
            return
        }
        // A group or frame named like a kit symbol, with its parts, is a copy of it, detached from the kit; one of the
        // design's own content that's only named so, e.g. a card's body, isn't.
        const parts = kit.parts[layer.name]
        const named = childrenOf(layer).map((child) => child.name)
        const copied = layer.type === 'Group' && kitSymbols[layer.name] && (!parts || (named.length > 0 && named.every((name) => parts.includes(name)))) ? kitSymbols[layer.name] : undefined
        if (copied) {
            add('Detached', layer, `A detached copy of ${layer.name}`, `Lyra's ${copied} with the inputs the kit's map gives, and custom CSS for what was changed.`)
        }
        // The theme's backdrop under a dialog, as the guide composes one: the dialog's own in the app.
        if (isBackdrop(layer)) {
            add('Composed', layer, 'A backdrop with Effect/Backdrop', 'The backdrop a dialog or a drawer opens over: Lyra draws it, `overlay-backdrop-background-color`.')
            return
        }
        // A frame with a component's style, e.g. a card's, holding the design's content, as the guide composes them: that
        // component in the app.
        const styled = layer.type === 'Group' && !copied && layer.sharedStyle ? kit.styles[layer.sharedStyle.name] : undefined
        if (styled && styled !== 'typography' && styled !== 'the kit' && layer.sharedStyle) {
            // What the frame changes of its style, e.g. a chosen card's thicker border: custom CSS on that one.
            const own = layer.style as sketch.Style
            const changed = own.isOutOfSyncWithSharedStyle(layer.sharedStyle)
                ? [
                    ...own.borders.filter((border) => border.enabled !== false).map((border) => `${border.thickness ?? 1} px border ${border.swatch?.name ?? String(border.color).toLowerCase()}`),
                    ...own.fills.filter((fill) => fill.enabled !== false && fill.fillType === 'Color').map((fill) => `fill ${fill.swatch?.name ?? String(fill.color).toLowerCase()}`)
                ]
                : []
            // Its parts drawn in its own styles, e.g. a card's accent along its top: inputs of the component, not drawings.
            const ownParts = childrenOf(layer).filter((child) => child.type !== 'Text' && child.type !== 'SymbolInstance' && child.sharedStyle && kit.styles[child.sharedStyle.name] === styled)
            const styles = [layer.sharedStyle.name, ...new Set(ownParts.map((part) => part.sharedStyle?.name ?? ''))]
            add(
                'Composed',
                layer,
                `${styled} composed from its parts, with ${styles.join(' and ')}${changed.length ? `, changed to ${changed.join(', ')}` : ''}`,
                `Lyra's ${styled}, with the inputs lyra-kit.json's layerStyles give for ${styles.join(' and ')}, holding the design's content${changed.length ? ', and custom CSS for what the frame changes' : ''}.${styled === 'Popover' ? OVERLAY_LOOK : ''}`
            )
            ownParts.forEach((part) => covered.add(part.id))
            // A list's items in a card, drawn as a list's on its own: code lines them up with the card's header, or, in a
            // card's body, with its text.
            const listItems = styled === 'Card'
                ? childrenOf(layer).filter((child) => child.type === 'SymbolInstance' && /^List Item(\/Start)?(\/Actions)?$/.test(unmirrored((child as sketch.SymbolInstance).master?.name ?? '')))
                : []
            if (listItems.length) {
                add(
                    'Composed',
                    listItems[0],
                    `${listItems.length} list item${listItems.length > 1 ? 's' : ''} in a card, inset as a list on its own`,
                    'An nb-list straight in the nb-card lines its items up with the card\'s header and its dividers reach the card\'s edges, as List Item/In Card draws them; in an nb-card-body, its items and dividers line up with the body\'s text, as List Item/In Card Body draws them in a frame padded as a Card Body.'
                )
            }
            const { header, line } = (styled === 'Card' ? cardHeaderOf(layer as sketch.Group) : undefined) ?? {}
            if (header) {
                // Its texts from the top, e.g. a title over its subtitle.
                const placed = (child: sketch.Layer, top: number): Array<{ text: string, y: number }> =>
                    child.type === 'Text' ? [{ text: (child as sketch.Text).text, y: top + child.frame.y }] : childrenOf(child).flatMap((inner) => placed(inner, top + child.frame.y))
                const texts = childrenOf(header)
                    .flatMap((child) => placed(child, 0))
                    .sort((a, b) => a.y - b.y)
                    .map((entry) => entry.text)
                add(
                    'Composed',
                    header,
                    `A card header drawn on its own, "${texts[0] ?? ''}"${texts.length > 1 ? ` over "${texts[1]}"` : ''}`,
                    'Lyra\'s nb-card-header at the top of that nb-card, holding these texts: the theme\'s card-header-text-* variables set its font, as the kit\'s Card Header shows it, and its divider is the card\'s.'
                )
                covered.add(header.id)
                if (line) {
                    covered.add(line.id)
                }
            }
            childrenOf(layer).forEach(visit)
            return
        }
        // A drawing made of shapes, e.g. a logo, is one element of the design's own, with the colours it uses.
        if (layer.type === 'Group' && !copied && isDrawing(layer)) {
            const data = fileFormatOf(layer)
            // A combined shape is one, as an SVG path is.
            const count = (part: FileLayer): number => (part.layers?.length && part._class !== 'shapeGroup' ? part.layers.reduce((total, child) => total + count(child), 0) : 1)
            const colours = looseColours(data, true)
            const gradients = gradientsOf(data)
            // A colour that is a colour variable's, e.g. a fill picked by its hex code, follows the theme once linked.
            const linkable = colours.flatMap((loose) => {
                const close = nearest(loose.colour, loose.role)
                return close?.color === loose.colour ? [`${loose.layer ?? 'its colour'} to ${close.name}`] : []
            })
            add(
                'Own drawing',
                layer,
                `${sizeOf(layer)}, ${count(data)} shapes${colours.length ? `, in colours not linked to a colour variable: ${colours.slice(0, 4).map(colourText).join('; ')}${colours.length > 4 ? ` and ${colours.length - 4} more` : ''}` : ''}${gradients.length ? `, with ${gradients.slice(0, 2).join('; ')}` : ''}${blendText(data)}${placementOf(layer, data)}`,
                `The design's own element, e.g. an SVG or an image in the app, with the theme's variables for colours that follow the theme.${linkable.length ? ` Link ${linkable.slice(0, 3).join(', ')}, for it to follow the theme in the design too.` : ''}`
            )
            return
        }
        // A shape or a frame that draws something is the design's own, e.g. a top bar or a book cover, however it's
        // coloured: what the app builds as its own markup and CSS.
        const look = layer.style as sketch.Style | undefined
        const draws = !!look && (look.fills.some((fill) => fill.enabled !== false) || look.borders.some((border) => border.enabled !== false))
        if ((layer.type === 'ShapePath' || layer.type === 'Shape' || (layer.type === 'Group' && !copied)) && draws) {
            const radii = look.corners.radii.filter(Boolean)
            const shared = layer.sharedStyle ? `, ${layer.sharedStyle.name}` : ''
            // An image fill, e.g. a texture tiled over a band: the element's background image in the app.
            const pattern = look.fills.find((fill) => fill.enabled !== false && fill.fillType === 'Pattern')?.pattern
            const image = pattern ? `, ${pattern.patternType === 'Tile' ? 'a tiled image fill' : 'an image fill'}` : ''
            const data = fileFormatOf(layer)
            const gradients = gradientsOf({ ...data, layers: [] })
            // Its colours by their colour variables, else as they are, e.g. a rule's `Border/Basic/4`.
            const paints = [
                ...look.fills.filter((fill) => fill.enabled !== false && fill.fillType === 'Color').map((fill) => `fill ${fill.swatch?.name ?? String(fill.color).toLowerCase()}`),
                ...look.borders.filter((border) => border.enabled !== false).map((border) => `${border.thickness ?? 1} px border ${border.swatch?.name ?? String(border.color).toLowerCase()}`)
            ]
            // A layer a pixel or two thick is a line, e.g. a rule between rows.
            const line = Math.min(layer.frame.width, layer.frame.height) <= 2 && Math.max(layer.frame.width, layer.frame.height) > 8
            add(
                'Own drawing',
                layer,
                `${line ? `A ${layer.frame.width < layer.frame.height ? 'vertical' : 'horizontal'} line, ` : ''}${sizeOf(layer)}${radii.length ? `, corners ${radii.join(' ')}` : ''}${paints.length ? `, ${paints.join(', ')}` : ''}${image}${gradients.length ? `, ${gradients.join('; ')}` : ''}${shared}${blendText({ ...data, layers: [] })}${placementOf(layer, data)}`,
                line
                    ? 'A border of the element beside it, or Lyra\'s Divider (`nb-divider`) between blocks, with the theme\'s colour variable.'
                    : pattern
                        ? `The design's own element: markup with the image as its CSS background${pattern.patternType === 'Tile' ? ', repeated' : ''}, and the theme's variables for its colours.`
                        : 'The design\'s own element: markup and CSS in the app, with the theme\'s variables for its colours.'
            )
        }
        if (layer.type === 'Image') {
            add('Own drawing', layer, `An image, ${sizeOf(layer)}${blendText(fileFormatOf(layer))}${placementOf(layer)}`, 'An image in the app.')
        }
        // A text style of the design's own, e.g. a display size or a third typeface: a typography class of the app's own.
        const kitTextStyle = (name: string) => !!ownerOf(name)
        const ownTextStyle = layer.type === 'Text' && layer.sharedStyle && !kitTextStyle(layer.sharedStyle.name) ? layer.sharedStyle : undefined
        if (ownTextStyle) {
            const attributes = fileFormatOf(layer).style?.textStyle?.encodedAttributes
            const font = attributes?.MSAttributedStringFontAttribute?.attributes
            const transform = ['', 'uppercase', 'lowercase'][attributes?.MSAttributedStringTextTransformAttribute ?? 0]
            const textLook = [
                font ? `${font.name} ${Math.round(font.size * 100) / 100} px` : undefined,
                attributes?.paragraphStyle?.minimumLineHeight ? `line ${attributes.paragraphStyle.minimumLineHeight} px` : undefined,
                attributes?.kerning ? `spacing ${Math.round(attributes.kerning * 100) / 100} px` : undefined,
                transform || undefined
            ]
            // A style named for a size, e.g. `Greeting/Phone`, is the class of its name without it, as theme-files.mjs writes.
            const className = ownClassOf(themeId, ownTextStyle.name.replace(/\s*\/\s*(laptop|tablet|phone)\s*$/i, ''))
            // On a board of another size, the class gives that size's look, e.g. a phone's style on a laptop's screen.
            const size = /\/\s*(laptop|tablet|phone)\s*$/i.exec(ownTextStyle.name)?.[1]?.toLowerCase()
            let board: sketch.Layer = layer
            while (board.parent.type !== 'Page') {
                board = board.parent as sketch.Layer
            }
            const boardSize = board.frame.width >= 992 ? 'laptop' : board.frame.width >= 768 ? 'tablet' : 'phone'
            // A screen, with a layout, rather than a board that shows the styles.
            const screen = board.type === 'Artboard' && childrenOf(board).some((child) => child.type === 'SymbolInstance' && SCREEN_LAYOUT.test(unmirrored((child as sketch.SymbolInstance).master?.name ?? '')))
            const elsewhere = size && screen && size !== boardSize ? ` on a ${boardSize}'s screen, where .${className} has the size it has at a ${boardSize}'s width` : ''
            // That size's look where the design has no style for it, e.g. no `Lead/Tablet`: the next wider one's, as
            // theme-files.mjs writes it, unlike the one drawn.
            if (elsewhere && size) {
                const base = ownTextStyle.name.replace(/\s*\/\s*(laptop|tablet|phone)\s*$/i, '')
                const has = (wanted: string) => doc.sharedTextStyles.some((candidate) => !candidate.getLibrary() && candidate.name.replace(/\s*\/\s*/g, '/').toLowerCase() === `${base.replace(/\s*\/\s*/g, '/')}/${wanted}`.toLowerCase())
                const order = ['laptop', 'tablet', 'phone']
                const instead = has(boardSize) ? undefined : order.slice(0, order.indexOf(boardSize)).filter(has).pop()
                if (instead && instead !== size) {
                    const key = `${base}/${boardSize}`
                    const missing = missingSizes.get(key) ?? { base, size: boardSize, instead, drawn: new Set<string>(), layer }
                    missing.drawn.add(ownTextStyle.name)
                    missingSizes.set(key, missing)
                }
            }
            add(
                'Own text style',
                layer,
                `${ownTextStyle.name}${elsewhere}: ${textLook.filter(Boolean).join(', ')}`,
                `A typography class of the app's own, which theme-files.mjs writes with the theme, over its variables: ${elsewhere && size ? `.${className}-${size}, its ${size} look at every width` : `.${className}`}.`
            )
        }
        // A kit text style with its font, size, line height or spacing changed on the text: a size of the design's own.
        // A library's style doesn't give its values, so they're read from a text that has it unchanged, where one does.
        if (layer.type === 'Text' && layer.sharedStyle && kitTextStyle(layer.sharedStyle.name) && layer.style.isOutOfSyncWithSharedStyle(layer.sharedStyle)) {
            const shared = layer.sharedStyle
            const typeOf = (text: sketch.Layer) => {
                const attributes = fileFormatOf(text).style?.textStyle?.encodedAttributes
                const font = attributes?.MSAttributedStringFontAttribute?.attributes
                return {
                    font: font?.name,
                    size: font ? Math.round(font.size * 100) / 100 : undefined,
                    line: attributes?.paragraphStyle?.minimumLineHeight,
                    spacing: attributes?.kerning ? Math.round(attributes.kerning * 100) / 100 : undefined,
                    transform: ['', 'uppercase', 'lowercase'][attributes?.MSAttributedStringTextTransformAttribute ?? 0] || undefined
                }
            }
            const own = typeOf(layer)
            const unchanged = shared.getAllInstancesLayers().find((other) => other.id !== layer.id && !other.style.isOutOfSyncWithSharedStyle(shared))
            const kitType = unchanged ? typeOf(unchanged) : undefined
            const differs = (key: keyof typeof own) => !kitType || own[key] !== kitType[key]
            const changes = [
                own.font && differs('font') ? own.font : undefined,
                own.size && differs('size') ? `${own.size} px` : undefined,
                own.line && differs('line') ? `line ${own.line} px` : undefined,
                differs('spacing') && (own.spacing || kitType) ? `spacing ${own.spacing ?? 0} px` : undefined,
                differs('transform') && (own.transform || kitType) ? own.transform ?? 'no case' : undefined
            ].filter(Boolean)
            if (changes.length) {
                add('Own text style', layer, `${shared.name}, ${kitType ? 'changed to' : 'changed, now'} ${changes.join(', ')}`, 'A typography class of the app\'s own, or the kit\'s with custom CSS for what changed; a text style of the design\'s own keeps it in one place.')
            }
        }
        if (layer.type === 'Text' && !layer.sharedStyle) {
            // By how it looks, so texts that look alike, e.g. every print's frame code, are one style to make.
            const attributes = fileFormatOf(layer).style?.textStyle?.encodedAttributes
            const font = attributes?.MSAttributedStringFontAttribute?.attributes
            const colour = attributes?.MSAttributedStringColorAttribute
            const transform = ['', 'uppercase', 'lowercase'][attributes?.MSAttributedStringTextTransformAttribute ?? 0]
            const textLook = [
                font ? `${font.name} ${Math.round(font.size * 100) / 100} px` : undefined,
                attributes?.paragraphStyle?.minimumLineHeight ? `line ${attributes.paragraphStyle.minimumLineHeight} px` : undefined,
                attributes?.kerning ? `spacing ${Math.round(attributes.kerning * 100) / 100} px` : undefined,
                transform || undefined,
                colour ? hexOf(colour) : undefined
            ]
            add('Text without a style', layer, textLook.filter(Boolean).join(', '), `A text style of the design\'s own, which theme-files.mjs writes as a class for the app, or custom CSS, e.g. for "${String((layer as sketch.Text).text).slice(0, 30)}".`)
        }
        // A layer as the kit's layer style draws it, e.g. a toast's, takes its colours from the style, which the theme
        // sets, even where the theme gives a colour of its own rather than a variable.
        const kitStyled = !!layer.sharedStyle && !!kit.styles[layer.sharedStyle.name] && !layer.style.isOutOfSyncWithSharedStyle(layer.sharedStyle)
        if (layer.type !== 'Artboard' && !kitStyled) {
            for (const loose of looseColours(fileFormatOf(layer))) {
                const close = nearest(loose.colour, loose.role)
                const variable = close && cssVariable(close.name)
                add('Colour', layer, colourText(loose), close?.color === loose.colour && variable ? `${variable}: link it to ${close.name}.` : `A theme colour${variable ? `, e.g. ${variable}` : ''}, or a custom colour in CSS.`)
            }
        }
        childrenOf(layer).forEach(visit)
    }

    /**
     * The texts' dates with weekdays, e.g. `Tue 2 Dec` or `Tuesday, December 2`, checked against the year most of them,
     * and the years the design names, have: the dates that year has on another weekday are listed, once each. A year
     * beside a month, e.g. `December 2026`, names the design's; one alone, e.g. in a title, only if none is. Where the
     * dates cross a new year, e.g. December's and January's, those without a year on the design's other side are in
     * the year beside it.
     */
    /**
     * The text styles of the kit's components' texts on each size of a screen, its boards named alike but for the size,
     * e.g. `The Residency · Laptop` and `The Residency · Phone`: a part whose styles on one size share none with
     * another's, e.g. an accordion item's `Title` in H5 and H6, is one finding, as the app sets it by the screen's
     * width. Parts in some of the same styles on each, e.g. cards of several kinds, aren't.
     */
    function checkTextBySize(screens: sketch.Layer[]) {
        const SIZES = /^(laptop|desktop|tablet|phone|mobile)$/i
        const screenOf = (board: sketch.Layer) =>
            board.name
                .split(' · ')
                .filter((part) => !SIZES.test(part.trim()))
                .join(' · ')
        const sizes = new Map<string, sketch.Layer[]>()
        for (const board of screens) {
            sizes.set(screenOf(board), [...(sizes.get(screenOf(board)) ?? []), board])
        }
        for (const same of [...sizes.values()].filter((group) => group.length > 1)) {
            // Each board's styles by component and part, e.g. `Accordion Item › Title`, with an instance to point at.
            const styles = same.map((board) => {
                const found = new Map<string, { styles: Set<string>, layer: sketch.Layer }>()
                for (const instance of sketch.find('SymbolInstance', board) as sketch.SymbolInstance[]) {
                    const component = instance.master ? kitSymbols[unmirrored(instance.master.name)] : undefined
                    if (!component || instance.hidden) {
                        continue
                    }
                    for (const override of instance.overrides) {
                        if (override.property !== 'textStyle' || override.affectedLayer.hidden) {
                            continue
                        }
                        const style = doc.getSharedTextStyleWithID(override.value)?.name
                        const key = `${component} › ${override.affectedLayer.name.replace(/ \d+$/, '')}`
                        if (style) {
                            const entry = found.get(key) ?? { styles: new Set<string>(), layer: instance }
                            entry.styles.add(style)
                            found.set(key, entry)
                        }
                    }
                }
                return { board, found }
            })
            const keys = new Set(styles.flatMap(({ found }) => [...found.keys()]))
            for (const key of keys) {
                const on = styles.filter(({ found }) => found.has(key)).map(({ board, found }) => ({ board, entry: found.get(key) as { styles: Set<string>, layer: sketch.Layer } }))
                // Two sizes that share no style, e.g. H5 on the laptop's and the tablet's and H6 on the phone's.
                const apart = on.some(({ entry }, index) => on.some((other, at) => at > index && ![...entry.styles].some((style) => other.entry.styles.has(style))))
                if (!apart) {
                    continue
                }
                const [component = '', part = ''] = key.split(' › ')
                const bySize = on.map(({ board, entry }) => `${[...entry.styles].join(' and ')} on ${board.name} (${Math.round(board.frame.width)} px)`)
                add(
                    'Text by size',
                    on[on.length - 1]?.entry.layer ?? same[0],
                    `${component}'s ${part} in ${bySize.join(', ')}`,
                    `The ${component.toLowerCase()}'s text set by the screen's width in code: the other style's \`css\` variables from lyra-kit.json's textStyles, on its part, in a media query between the boards' widths, e.g. \`@media (max-width: 575.98px)\` for a phone's.`
                )
            }
        }
    }

    function checkWeekdays() {
        const texts: Array<{ text: string, layer: sketch.Layer }> = []
        const collectTexts = (layer: sketch.Layer) => {
            if (layer.type === 'Text') {
                texts.push({ text: (layer as sketch.Text).text, layer })
            } else if (layer.type === 'SymbolInstance') {
                ;(layer as sketch.SymbolInstance).overrides
                    .filter((override) => override.property === 'stringValue' && !override.isDefault)
                    .forEach((override) => texts.push({ text: shownText(String(override.value)), layer }))
            }
            childrenOf(layer).forEach(collectTexts)
        }
        // Nor are pages of notes, e.g. a hand-over's.
        for (const page of doc.pages.filter((candidate) => !kit.pages.includes(candidate.name) && !isNotes(candidate.name))) {
            page.layers.filter((layer) => layer.name !== 'Theme' && layer.name !== 'Check' && !isMirroredBoard(layer)).forEach(collectTexts)
        }
        const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
        const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
        const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        const day = '(mon|tue|wed|thu|fri|sat|sun)[a-z]*\\.?,?'
        const month = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?'
        const patterns = [new RegExp(`\\b${day}\\s+(\\d{1,2})(?:st|nd|rd|th)?\\s+${month}(?:\\s+(\\d{4}))?`, 'gi'), new RegExp(`\\b${day}\\s+${month}\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?`, 'gi')]
        const dates: Array<{ phrase: string, weekday: number, month: number, date: number, year?: number, layer: sketch.Layer }> = []
        for (const { text, layer } of texts) {
            for (const [index, pattern] of patterns.entries()) {
                for (const match of text.matchAll(pattern)) {
                    const [weekday, first, second, year] = [match[1], match[2], match[3], match[4]]
                    const [date, monthName] = index === 0 ? [first, second] : [second, first]
                    dates.push({ phrase: match[0], weekday: DAYS.indexOf(weekday.slice(0, 3).toLowerCase()), month: MONTHS.indexOf(monthName.slice(0, 3).toLowerCase()), date: Number(date), ...(year ? { year: Number(year) } : {}), layer })
                }
            }
        }
        if (!dates.length) {
            return
        }
        const weekdayIn = (year: number, entry: (typeof dates)[number]) => new Date(Date.UTC(year, entry.month, entry.date)).getUTCDay()
        // The years the design names, e.g. a calendar's `December 2026`, else any it writes, and the years around today.
        const MONTH_YEAR = new RegExp(`\\b${month}\\s+(?:\\d{1,2}(?:st|nd|rd|th)?,?\\s+)?(20\\d\\d)\\b`, 'gi')
        const besideMonth = texts.flatMap(({ text }) => [...text.matchAll(MONTH_YEAR)].map((match) => ({ month: MONTHS.indexOf(match[1].slice(0, 3).toLowerCase()), year: Number(match[2]) })))
        const named = [...new Set(besideMonth.length ? besideMonth.map((entry) => entry.year) : texts.flatMap(({ text }) => [...text.matchAll(/\b(20\d\d)\b/g)].map((match) => Number(match[1]))))]
        const now = new Date().getFullYear()
        const candidates = [...new Set([...named, now - 1, now, now + 1])]
        // Dates in January or February and in November or December cross a new year: the design is on the side its
        // `December 2026` names, else the side most of them are, and those on the other side are in the year beside it.
        const early = dates.filter((entry) => entry.month <= 1).length
        const late = dates.filter((entry) => entry.month >= 10).length
        const lateDesign = besideMonth.length ? besideMonth[0].month >= 6 : late >= early
        const yearOf = (year: number, entry: (typeof dates)[number]) =>
            entry.year ?? (!early || !late ? year : lateDesign && entry.month <= 1 ? year + 1 : !lateDesign && entry.month >= 10 ? year - 1 : year)
        const fits = (year: number) => dates.filter((entry) => (entry.year ?? year) === year && weekdayIn(yearOf(year, entry), entry) === entry.weekday).length
        // The year the design names beside a month, e.g. on its calendar, that the most dates fit; else the year, of
        // those it writes and those around today, the most fit, e.g. not the 2019 of `Member since 2019`, which none
        // may fit. Of years as good, the design's own come first.
        const designYear = (besideMonth.length ? named : candidates).sort((a, b) => fits(b) - fits(a))[0]
        const reported = new Set<string>()
        for (const entry of dates) {
            const inYear = yearOf(designYear, entry)
            const actual = weekdayIn(inYear, entry)
            if (actual !== entry.weekday && !reported.has(entry.phrase)) {
                reported.add(entry.phrase)
                const other = [inYear - 1, inYear + 1].find((candidate) => weekdayIn(candidate, entry) === entry.weekday)
                add(
                    'Dates',
                    entry.layer,
                    `"${entry.phrase}" is a ${DAY_NAMES[actual]} in ${inYear}${named.includes(inYear) ? ', the year the design names' : ''}${other ? `; a ${DAY_NAMES[entry.weekday]} in ${other}` : ''}`,
                    'An app works out a date\'s weekday: give the text the weekday its date has, or its sample data the year that has it.'
                )
            }
        }
    }

    /** What a frame in a popover's look is in code, when it isn't an overlay. */
    const OVERLAY_LOOK = ' A popover is an overlay `nbPopover` opens beside what it points at, with an arrow, which `popover-arrow-size: 0` leaves out; a panel always shown in the page, e.g. a legend or a docked card, is markup of the app\'s own in the popover\'s look, `popover-background-color`, `popover-border-radius` and `popover-shadow`.'

    /** A layer with `Effect/Backdrop`, as the guide composes a dialog's or a drawer's backdrop. */
    function isBackdrop(layer: sketch.Layer) {
        return layer.sharedStyle?.name === 'Effect/Backdrop' || (layer.style?.fills ?? []).some((fill) => fill.swatch?.name === 'Effect/Backdrop')
    }

    /**
     * A screen's padding, on a board with an Adaptive Layout or a Site Layout: its content's inset from the board's sides, beside the
     * theme's padding of nb-layout-column at its width, `layout-padding` from 992 px, `layout-medium-padding` from 768
     * and `layout-small-padding` below. What spans the board, e.g. a photo, is the page's edge to edge; a frame that
     * does is looked into. Content closer under the layout's header than the padding's top sits lower in code, which
     * pads the page there too.
     */
    function checkPagePadding(board: sketch.Layer) {
        const layout = childrenOf(board).find((layer) => layer.type === 'SymbolInstance' && SCREEN_LAYOUT.test(unmirrored((layer as sketch.SymbolInstance).master?.name ?? '')))
        if (!layout) {
            return
        }
        const width = board.frame.width
        const boxes = new Array<{ left: number, right: number, top: number, name: string, slack: number }>()
        // A big text set a little outside the padding, e.g. a display headline aligned by its letters rather than its
        // box, as its side bearing sets it in the browser too: up to 12 % of its size, as a large serif's round letter
        // can overhang.
        const slackOf = (layer: sketch.Layer) => (layer.type === 'Text' ? (fileFormatOf(layer).style?.textStyle?.encodedAttributes?.MSAttributedStringFontAttribute?.attributes.size ?? 0) * 0.12 : 0)
        const insetsIn = (container: sketch.Layer, offset: number, offsetTop: number) => {
            // What's over a backdrop, e.g. a sheet, is a dialog's or a drawer's, which the page's padding doesn't inset.
            const children = childrenOf(container)
            const backdrop = children.findIndex(isBackdrop)
            // So is what's on a sheet, e.g. its content, which the sheet's card pads, over a page it leaves undimmed.
            const sheets = children.filter((child) => child.type === 'SymbolInstance' && kitSymbols[unmirrored((child as sketch.SymbolInstance).master?.name ?? '')] === 'Sheet')
            const within = (layer: sketch.Layer, sheet: sketch.Layer) =>
                layer.frame.x >= sheet.frame.x - 0.5 &&
                layer.frame.y >= sheet.frame.y - 0.5 &&
                layer.frame.x + layer.frame.width <= sheet.frame.x + sheet.frame.width + 0.5 &&
                layer.frame.y + layer.frame.height <= sheet.frame.y + sheet.frame.height + 0.5
            for (const layer of backdrop < 0 ? children : children.slice(0, backdrop)) {
                const fromLeft = offset + layer.frame.x
                const fromRight = width - fromLeft - layer.frame.width
                const fromTop = offsetTop + layer.frame.y
                if (layer.id === layout.id || layer.hidden === true || sheets.some((sheet) => within(layer, sheet))) {
                    continue
                }
                if (fromLeft > 0.5 && fromRight > 0.5) {
                    boxes.push({ left: fromLeft, right: fromRight, top: fromTop, name: layer.name, slack: slackOf(layer) })
                } else if (layer.type === 'Group' && !isDrawing(layer)) {
                    insetsIn(layer, fromLeft, fromTop)
                }
            }
        }
        insetsIn(board, 0, 0)
        const variable = width < 768 ? 'layout-small-padding' : width < 992 ? 'layout-medium-padding' : 'layout-padding'
        const lengths = String(applied?.values?.[variable] ?? '').trim().split(/\s+/).map((value) => parseFloat(value) * (value.endsWith('rem') ? 16 : 1))
        if (!boxes.length || !lengths.length || lengths.some((length) => !Number.isFinite(length))) {
            return
        }
        // CSS's sides from one to four values: top, right, bottom, left.
        const [top, right = top, bottom = top, left = right] = lengths
        const closestTo = (side: 'left' | 'right') => boxes.reduce((closest, box) => (box[side] < closest[side] ? box : closest))
        const leftmost = closestTo('left')
        const rightmost = closestTo('right')
        const inset = { left: Math.round(leftmost.left), right: Math.round(rightmost.right) }
        if (Math.abs(leftmost.left - left) > 1 + leftmost.slack || Math.abs(rightmost.right - right) > 1 + rightmost.slack) {
            add(
                'Page padding',
                board,
                `Content ${inset.left} px from the left${leftmost.name ? ` ("${leftmost.name}")` : ''} and ${inset.right} px from the right${rightmost.name && rightmost !== leftmost ? ` ("${rightmost.name}")` : ''}; the theme's ${variable} gives ${left} and ${right}`,
                `${variable} in the theme, e.g. \`${[top, inset.right, bottom, inset.left].map((length) => (length ? `${length}px` : '0')).join(' ')}\`, which pads nb-layout-column at this width, or the app's own CSS for this page; a page whose sections run edge to edge sets \`--nb-layout-column-padding: 0\` on the layout and pads them with \`var(--nb-layout-gutter)\`.`
            )
        }
        // The page starts under the header, as tall as the layout's symbol draws it with the theme.
        const headerIn = (container: sketch.Layer, offsetTop: number): { bottom: number, height: number } | undefined => {
            for (const layer of childrenOf(container)) {
                if (layer.name === 'Header') {
                    return { bottom: offsetTop + layer.frame.y + layer.frame.height, height: layer.frame.height }
                }
                const inner = layer.type === 'Group' ? headerIn(layer, offsetTop + layer.frame.y) : undefined
                if (inner) {
                    return inner
                }
            }
            return undefined
        }
        const master = (layout as sketch.SymbolInstance).master
        const header = master ? headerIn(master, 0) : undefined
        const first = boxes.reduce<(typeof boxes)[number] | undefined>((highest, box) => (!highest || box.top < highest.top ? box : highest), undefined)
        if (header && first) {
            const below = Math.round(first.top - (layout.frame.y + header.bottom))
            if (below < top - 1) {
                const where = below < 0 ? `reaches ${-below} px into` : `starts ${below} px below`
                const theme = below < 0 ? '' : `, or set ${variable}'s top, e.g. \`${[below, right, bottom, left].map((length) => (length ? `${length}px` : '0')).join(' ')}\``
                add(
                    'Page padding',
                    board,
                    `${first.name} ${where} the layout's ${header.height} px header; the theme's ${variable} pads the page ${top} px there, so in code it sits ${top - below} px lower`,
                    `Move what's at the top down to ${top} px under the header${theme}; a header of another height is \`header-height\`, and a page that runs edge to edge its own CSS.`
                )
            }
        }
    }

    // The kit's own pages, and its boards elsewhere, e.g. a design's Theme board, aren't the design, nor are the
    // screens mirrored for right to left, copies of the design's.
    // Nor are pages of notes, e.g. a hand-over's.
    const boards = doc.pages
        .filter((candidate) => !kit.pages.includes(candidate.name) && !isNotes(candidate.name))
        .flatMap((page) => page.layers.filter((layer) => layer.name !== 'Theme' && layer.name !== 'Check' && !isMirroredBoard(layer)))
    boards.forEach((board, index) => {
        showProgress({ phase: 'boards', board: board.name, step: index + 1, of: boards.length })
        boardLibrary = libraryOfBoard(board)
        visit(board)
    })
    boardLibrary = undefined
    boards.filter((board) => board.type === 'Artboard').forEach(checkPagePadding)
    showProgress({ phase: 'design' })

    // A component's text in one text style on a screen's laptop board and another on its phone's, e.g. an accordion's
    // titles in H5 and H6: code changes it by the screen's width, which a developer only finds in the overrides.
    if (!isKitDocument) {
        checkTextBySize(boards.filter((board) => board.type === 'Artboard'))
    }

    // A size of a text style of the design's own that a screen of that size shows another size of, e.g. `Lead/Phone`
    // on a tablet's screen without a `Lead/Tablet`: code shows the next wider size's there.
    for (const { base, size, instead, drawn, layer } of missingSizes.values()) {
        const title = (name: string) => `${name[0]?.toUpperCase() ?? ''}${name.slice(1)}`
        const className = ownClassOf(themeId, base)
        add(
            'Missing text size',
            layer,
            `${base} has no ${title(size)} size: on a ${size}'s screen, .${className} has ${base}/${title(instead)}'s look, not ${[...drawn].join(' or ')}'s as drawn`,
            `Add ${base}/${title(size)} to the design, as theme-files.mjs notes, or keep the look drawn with .${className}-${(/(laptop|tablet|phone)\s*$/i.exec([...drawn][0] ?? '')?.[1] ?? '').toLowerCase()} at every width.`
        )
    }

    // Dates with their weekdays, e.g. "Tuesday 2 December": an app works them out, so one the design's year doesn't have
    // on that weekday can't be shown as drawn.
    if (!isKitDocument) {
        checkWeekdays()
    }

    // Colour variables of the design's own, e.g. a palette of categories: colours the app defines, as theme variables or
    // custom properties of its own.
    if (!isKitDocument) {
        for (const swatch of doc.swatches.filter((candidate) => !candidate.getLibrary() && !kit.swatches[candidate.name])) {
            findings.push({
                kind: 'Own colour variable',
                layer: swatch.name,
                id: swatch.id,
                place: 'Colour variables',
                detail: `${swatch.name}: ${String(swatch.color).toLowerCase()}`,
                app: `A colour of the app's own, a CSS custom property beside the theme's, --${cssNameOf(swatch.name)}, which theme-files.mjs writes in the theme's colours file.`
            })
        }
    }

    // A design's own copy of a kit symbol, changed from the kit's: its instances aren't the kit's any more.
    if (!isKitDocument) {
        for (const symbol of doc.getSymbols().filter((candidate) => isLocal(candidate) && kitSymbols[candidate.name])) {
            add('Changed symbol', symbol, `A copy of ${symbol.name} in the design, not the kit's`, `Lyra's ${kitSymbols[symbol.name]}, with custom CSS for what was changed.`)
        }
    }

    // What may be a slip first, e.g. a colour not linked to a colour variable, which a few rows list, then what the
    // design adds on purpose, e.g. its own text styles, which can be hundreds.
    const kindRank = (kind: string) => (KIND_ORDER.includes(kind) ? KIND_ORDER.indexOf(kind) : KIND_ORDER.length)
    findings.sort((a, b) => kindRank(a.kind) - kindRank(b.kind))

    if (options.board !== false) {
        showProgress({ phase: 'Check page' })
        writeCheckPage(doc, findings)
    }

    const counts: Record<string, number> = {}
    for (const finding of findings) {
        counts[finding.kind] = (counts[finding.kind] ?? 0) + 1
    }
    // Every finding, for whoever builds the design, e.g. an agent, in the document's settings, and the rows the Check
    // page lists them in, the same thing on several boards once.
    const rows = [...new Set(findings.map((finding) => finding.kind))].flatMap((kind) => rowsOf(findings.filter((finding) => finding.kind === kind)))
    // Each board's layers, counted as a saved file's are, so a report from the file can tell a board changed since.
    const layersIn = (layer: { layers?: unknown[] }): number =>
        1 + ((layer.layers ?? []) as Array<{ layers?: unknown[] }>).reduce((sum, child) => sum + layersIn(child), 0)
    const checkedBoards = Object.fromEntries(boards.map((board) => [board.id, { name: board.name, layers: layersIn(board as { layers?: unknown[] }) }]))
    const stored: StoredCheck = { counts, total: findings.length, rows, findings, checked: new Date().toISOString(), boards: checkedBoards }
    sketch.Settings.setDocumentSettingForKey(doc, 'lyra-check', stored)
    return pageOf(stored, options)
}

/**
 * The counts and a page of the rows, as the Check page lists them, e.g. a symbol's instances on every board as one, of
 * one kind with `kind`, small enough for a tool's reply; with `each`, the findings one by one. `next` is the `offset`
 * of the page after it, where there's one.
 */
function pageOf(stored: StoredCheck, options: CheckOptions): string {
    const ofKind = <T extends { kind: string }>(items: T[]) => (options.kind ? items.filter((item) => item.kind === options.kind) : items)
    // A check kept before rows were, has its findings alone.
    const rows = stored.rows ?? [...new Set(stored.findings.map((finding) => finding.kind))].flatMap((kind) => rowsOf(stored.findings.filter((finding) => finding.kind === kind)))
    const rowCounts: Record<string, number> = {}
    for (const row of rows) {
        rowCounts[row.kind] = (rowCounts[row.kind] ?? 0) + 1
    }
    const listed = options.each ? ofKind(stored.findings) : ofKind(rows)
    const offset = options.offset ?? 0
    const end = offset + (options.limit ?? 50)
    return JSON.stringify({
        counts: stored.counts,
        rowCounts,
        total: stored.total,
        checked: stored.checked,
        ...(options.kind ? { kind: options.kind, ofKind: listed.length } : {}),
        [options.each ? 'findings' : 'rows']: listed.slice(offset, end),
        ...(end < listed.length ? { next: end } : {})
    })
}

/**
 * The findings of a kind as the Check page lists them: the same thing in the same place on several boards, e.g. a logo
 * on every screen, once, with the boards it's on. Drawings that differ only in their size or a numbered group they're
 * in, e.g. a chart's bars in `Station 01` to `Station 12`, are one row too, with the sizes they come in; so are many
 * drawings in one group, e.g. a map's labels.
 */
function rowsOf(items: CheckFinding[]): CheckRow[] {
    const rows = new Map<string, CheckRow>()
    const sizes = new Map<CheckRow, Set<string>>()
    // A drawing's size, or its shapes' with how far apart they are, e.g. `each 40 × 24, every 80 px (40 px between)`.
    const SIZE = /(each )?\d+ × \d+(, every -?\d+ px \(-?\d+ px between\))?/
    const unnumbered = (where: string) =>
        where
            .split(' › ')
            .map((part) => part.replace(/\s+\d+$/, ' …'))
            .join(' › ')
    for (const item of items) {
        const [board, ...rest] = item.place.split(' › ')
        // Instances of one symbol, e.g. ten book covers, are one row wherever they are, as are texts that look alike.
        const where = ['Own component', 'Text without a style', 'Own text style'].includes(item.kind) ? item.detail : [...rest, item.layer].join(' › ')
        const drawing = item.kind === 'Own drawing'
        const key = drawing ? `${unnumbered(where)}\n${item.detail.replace(SIZE, '')}` : `${where}\n${item.detail}`
        const row = rows.get(key) ?? { kind: item.kind, where, detail: item.detail, app: item.app, boards: [], count: 0, ids: [] }
        if (drawing) {
            if (row.where !== where) {
                row.where = unnumbered(where)
            }
            const size = SIZE.exec(item.detail)?.[0]
            if (size) {
                sizes.set(row, (sizes.get(row) ?? new Set()).add(size))
            }
        }
        row.count++
        if (row.ids.length < 5) {
            row.ids.push(item.id)
        }
        const on = board || item.layer
        if (!row.boards.includes(on)) {
            row.boards.push(on)
        }
        rows.set(key, row)
    }
    for (const [row, found] of sizes) {
        if (found.size > 1) {
            const area = (size: string) => (/(\d+) × (\d+)/.exec(size) ?? []).slice(1).reduce((total, side) => total * Number(side), 1)
            const sorted = [...found].sort((a, b) => area(a) - area(b))
            // Shapes with their spacing in a few sizes, e.g. a battlement's on a laptop and a phone, each with its numbers.
            const spaced = sorted.some((size) => size.includes('every'))
            row.detail = row.detail.replace(SIZE, spaced && found.size <= 4 ? `in ${found.size} sizes: ${sorted.join('; ')}` : `${found.size} sizes, ${sorted[0]} to ${sorted[sorted.length - 1]}`)
        }
    }
    // Many drawings in one group, e.g. a map's labels, are that group's row: one element of the design's own.
    const MANY = 6
    const byGroup = new Map<string, CheckRow[]>()
    for (const row of rows.values()) {
        const group = row.kind === 'Own drawing' ? row.where.split(' › ').slice(0, -1).join(' › ') : ''
        if (group) {
            byGroup.set(group, [...(byGroup.get(group) ?? []), row])
        }
    }
    const merged = new Set<CheckRow>()
    const listed = new Array<CheckRow>()
    for (const row of rows.values()) {
        if (merged.has(row)) {
            continue
        }
        const group = row.kind === 'Own drawing' ? row.where.split(' › ').slice(0, -1).join(' › ') : ''
        const together = group ? byGroup.get(group) ?? [] : []
        if (together.length < MANY) {
            listed.push(row)
            continue
        }
        together.forEach((member) => merged.add(member))
        const count = together.reduce((total, member) => total + member.count, 0)
        listed.push({
            kind: row.kind,
            where: group,
            detail: `${count} drawings, e.g. ${row.where.split(' › ').pop() ?? ''}: ${row.detail}`,
            app: 'One element of the design\'s own, e.g. an SVG, or markup and CSS, with the theme\'s variables for its colours.',
            boards: [...new Set(together.flatMap((member) => member.boards))],
            count,
            ids: together.flatMap((member) => member.ids).slice(0, 5)
        })
    }
    return listed
}

/** The findings on the document's Check page, by kind. */
function writeCheckPage(doc: sketch.Document, findings: CheckFinding[]) {
    const page = doc.pages.find((candidate) => candidate.name === 'Check') ?? new sketch.Page({ name: 'Check', parent: doc })
    page.layers.filter((layer) => layer.name === 'Check' || layer.name === 'Check draft').forEach((layer) => layer.remove())
    const kinds = [...new Set(findings.map((finding) => finding.kind))]
    const LIMIT = 60
    const ROW = 40
    const width = 1400
    // Written on a draft, then moved to a board made at their height: resizing a board scales what's on it.
    const sheet = new sketch.Artboard({ parent: page, name: 'Check draft', frame: { x: 0, y: -100000, width, height: 20000 } })
    const write = (text: string, x: number, top: number, w: number, size: number, weight: number, colour: string) => {
        const made = new sketch.Text({ parent: sheet, text, name: text.slice(0, 40) })
        made.style.fontFamily = 'Inter'
        made.style.fontSize = size
        made.style.fontWeight = weight
        made.style.lineHeight = Math.round(size * 1.45)
        made.style.textColor = colour
        made.fixedWidth = true
        made.frame = { x, y: top, width: w, height: made.frame.height }
        // As tall as its text wraps to at that width.
        made.adjustToFit()
        return made
    }
    write('Check', 64, 64, 1200, 28, 8, '#222b45ff')
    write(
        findings.length
            ? `${findings.length} things in this design go beyond the kit and its theme. Keep them if they're meant: they're what the app builds as the design's own. Link a colour to a colour variable, or give a text a text style, where it should follow the theme.`
            : 'Everything in this design comes from the kit and its theme.',
        64,
        112,
        1200,
        14,
        5,
        '#8f9bb3ff'
    )
    let y = 184
    for (const kind of kinds) {
        const items = findings.filter((finding) => finding.kind === kind)
        write(`${kind} (${items.length})`, 64, y, 1200, 16, 8, '#222b45ff')
        y += ROW
        const rows = rowsOf(items)
        for (const row of rows.slice(0, LIMIT)) {
            const boards = row.boards.length > 2 ? `${row.boards.slice(0, 2).join(', ')} and ${row.boards.length - 2} more` : row.boards.join(', ')
            const texts = [
                write(`${row.where || row.boards[0]}\non ${boards}${row.count > 1 ? ` (${row.count})` : ''}`, 64, y, 420, 12, 6, '#222b45ff'),
                write(row.detail, 500, y, 400, 12, 5, '#2e3a59ff'),
                write(row.app, 920, y, 420, 12, 5, '#8f9bb3ff')
            ]
            // As tall as its longest text, which wraps.
            y += Math.max(ROW, ...texts.map((text) => text.frame.height + 12))
        }
        if (rows.length > LIMIT) {
            write(`And ${rows.length - LIMIT} more: the document's lyra-check setting lists every one.`, 64, y, 1200, 12, 5, '#8f9bb3ff')
            y += ROW
        }
        y += 24
    }
    const board = new sketch.Artboard({ parent: page, name: 'Check', frame: { x: 0, y: 0, width, height: Math.ceil(y + 40) } })
    board.background = { enabled: true, includedInExport: true, color: '#ffffffff' }
    for (const layer of sheet.layers.slice()) {
        const frame = { ...layer.frame }
        layer.parent = board
        layer.frame = frame
    }
    sheet.remove()
}
