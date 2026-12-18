import sketch = require('sketch')

import type { InspectOptions, InspectedLayer } from '../kit.ts'
import { cssNameOf } from '../names.ts'
import type { FileLayer } from './file-format.ts'
import { childrenOf, fileFormatOf, isLocal, namedOverrides, openDocument, shownText, unmirrored } from './document.ts'

/**
 * A design's screens as JSON, for whoever builds them, e.g. an agent: each layer's place in its screen, its frame's
 * stack, its styles and colour variables, and each instance's symbol, the kit's component it is, and its overrides by
 * the names of the layers they change, e.g. `Label` or `Input/Body`, with styles, colour variables and symbols by name.
 * Instances aren't opened up: their symbols are the kit's, which `lyra-kit.json` maps to code.
 */

const DIRECTIONS = ['row', 'column']
const ALIGN = ['start', 'center', 'end', 'stretch']
const JUSTIFY = ['start', 'center', 'end', 'between', 'around', 'evenly']

const round = (value: number) => Math.round(value * 100) / 100

/** How an image fill covers its layer, as CSS: Sketch's `Fill` centres the picture and crops what's past the layer. */
const PICTURE_FIT: Record<string, string> = {
    Fill: 'object-fit: cover',
    Fit: 'object-fit: contain',
    Stretch: 'object-fit: fill',
    Tile: 'background-repeat: repeat, at its own size'
}

/** A screen's name without its punctuation, so `Project – Home` finds `Project: Home`, e.g. from an export's file name. */
const looseName = (name: string) => name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function inspectDesign(components: string[], options: InspectOptions, swatches: Record<string, string> = {}): string {
    const doc = openDocument(options.document)
    const componentOf = (name: string) => {
        const kitName = unmirrored(name)
        return name.startsWith('Icon/') ? 'Icon' : name.startsWith('Flag/') ? 'Flag' : components.filter((component) => kitName === component || kitName.startsWith(`${component}/`)).sort((a, b) => b.length - a.length)[0]
    }

    /** The colour variable a paint is linked to, else its colour; a gradient as CSS, an image fill as `image`. */
    const paintOf = (paint: sketch.Fill, layer?: sketch.Layer) => {
        if (paint.fillType === 'Gradient' && paint.gradient) {
            const { from, to, stops } = paint.gradient
            const colours = stops.map((stop) => `${stop.swatch?.name ?? stop.color} ${round(stop.position * 100)}%`).join(', ')
            if (paint.gradient.gradientType === 'Radial') {
                return `radial-gradient(${colours})`
            }
            if (paint.gradient.gradientType === 'Angular') {
                return `conic-gradient(${colours})`
            }
            // CSS's angle: 0 points up, 90 right, from the gradient's start to its end in the layer's box.
            const angle = Math.round(((Math.atan2(to.x - from.x, from.y - to.y) * 180) / Math.PI + 360) % 360)
            return `linear-gradient(${angle}deg, ${colours})`
        }
        if (paint.fillType === 'Pattern') {
            return pictureOf(paint, layer) ?? `image, ${PICTURE_FIT[paint.pattern?.patternType ?? ''] ?? 'object-fit: cover'}`
        }
        return paint.swatch ? paint.swatch.name : paint.color
    }
    // The pictures fills show, each written once for each size it's shown at, e.g. a photo used on several screens,
    // which a smaller layer crops otherwise.
    const pictures = new Map<string, string>()
    /**
     * An image fill's picture, written to the `svg` folder as its layer shows it, at 2×, named by the first layer that
     * shows it at that size: `image <file>`. Sketch's API doesn't give a fill's original file.
     */
    const pictureOf = (paint: sketch.Fill, layer: sketch.Layer | undefined): string | undefined => {
        const image = paint.pattern?.image
        const folder = options.svg
        if (!folder || !image || !('id' in image) || !layer) {
            return undefined
        }
        const key = `${image.id} ${round(layer.frame.width)}×${round(layer.frame.height)}`
        let file = pictures.get(key)
        if (!file) {
            const base = cssNameOf(layer.name) || 'picture'
            let name = base
            for (let count = 2; files.has(name); count++) {
                name = `${base}-${count}`
            }
            files.add(name)
            const filename = `${name}@2x.png`
            sketch.export(layer, { formats: 'png', output: folder, overwriting: true, filename, scales: '2' })
            file = `${folder.replace(/\/$/, '')}/${filename}`
            pictures.set(key, file)
        }
        return `image ${file}`
    }

    /** An override's value as a designer reads it: a style's, a colour variable's or a symbol's name, or the value. */
    const valueOf = (override: sketch.Override): unknown => {
        if (override.property === 'layerStyle') {
            return doc.getSharedLayerStyleWithID(override.value)?.name ?? override.value
        }
        if (override.property === 'textStyle') {
            return doc.getSharedTextStyleWithID(override.value)?.name ?? override.value
        }
        if (override.property === 'symbolID') {
            return doc.getSymbolMasterWithID(String(override.value))?.name ?? override.value
        }
        if (override.swatchValue) {
            return override.swatchValue.name
        }
        if (override.property === 'stringValue') {
            return shownText(String(override.value))
        }
        return typeof override.value === 'object' ? undefined : override.value
    }

    /** Whether a layer is a drawing and nothing else: a shape or a picture, or a group of them, e.g. a logo. */
    const isDrawing = (layer: sketch.Layer): boolean =>
        layer.type === 'ShapePath' || layer.type === 'Shape' || layer.type === 'Image' || (layer.type === 'Group' && childrenOf(layer).length > 0 && childrenOf(layer).every(isDrawing))
    // The files written, so two drawings of one name, e.g. two screens' contours, get a file each.
    const files = new Set<string>()
    /** A drawing of the design's own, written to the `svg` folder by its name: one with a picture as PNG, the others as SVG. */
    const exported = (layer: sketch.Layer): string | undefined => {
        const folder = options.svg
        if (!folder || !isDrawing(layer)) {
            return undefined
        }
        // A picture, or a drawing with one, e.g. a photo in a shape: an SVG would hold it as a picture too, many times larger.
        const pictured = (inner: sketch.Layer): boolean =>
            inner.type === 'Image' || (inner.style?.fills ?? []).some((fill) => fill.enabled !== false && fill.fillType === 'Pattern') || childrenOf(inner).some(pictured)
        const format = pictured(layer) ? 'png' : 'svg'
        const base = cssNameOf(layer.name) || 'drawing'
        let name = base
        for (let count = 2; files.has(name); count++) {
            name = `${base}-${count}`
        }
        files.add(name)
        const filename = `${name}${format === 'png' ? '@2x' : ''}.${format}`
        sketch.export(layer, { formats: format, output: folder, overwriting: true, filename, ...(format === 'png' ? { scales: '2' } : {}) })
        return `${folder.replace(/\/$/, '')}/${filename}`
    }
    /** The drawings in a layer not read, beyond `depth`, written to the `svg` folder: their files. */
    const drawingsIn = (layer: sketch.Layer): string[] =>
        childrenOf(layer).filter((child) => !child.hidden).flatMap((child) => {
            const file = exported(child)
            return file ? [file] : drawingsIn(child)
        })
    /**
     * A drawing's colours that are colour variables, as its SVG writes them, e.g. `#A8BAE8`, with the variable as CSS:
     * the theme's, e.g. `var(--color-primary-500)`, or the design's own, e.g. `var(--sodalite-wash)`.
     */
    const coloursOf = (layer: sketch.Layer): Record<string, string> => {
        const colours: Record<string, string> = {}
        const note = (paint: sketch.Fill) => {
            const swatch = paint.swatch
            if (!swatch || paint.fillType !== 'Color') {
                return
            }
            const hex = String(paint.color).slice(0, 7).toUpperCase()
            colours[hex] ??= `var(--${swatches[swatch.name] ?? cssNameOf(swatch.name)})`
        }
        const walk = (inner: sketch.Layer) => {
            const look = inner.style as sketch.Style | undefined
            ;[...(look?.fills ?? []), ...(look?.borders ?? [])].filter((paint) => paint.enabled !== false).forEach(note)
            childrenOf(inner).forEach(walk)
        }
        walk(layer)
        return colours
    }

    // Each layer's corners and tilt as the file has them: the API's `style.corners` gives a layer without corners some
    // of its own, which changes the document, and Sketch saves it, though the design is only read; its
    // `transform.rotation` reads nothing. A layer read first, e.g. a screen, has its layers' read with it.
    const filed = new Map<string, { radii?: number[], rotation?: number }>()
    const filedOf = (layer: sketch.Layer) => {
        if (!filed.has(layer.id)) {
            const note = (data: FileLayer) => {
                filed.set(data.do_objectID, { radii: data.style?.corners?.radii, rotation: data.rotation })
                data.layers?.forEach(note)
            }
            note(fileFormatOf(layer))
        }
        return filed.get(layer.id)
    }

    const visit = (layer: sketch.Layer, origin: { x: number, y: number }, depth = 0): InspectedLayer | undefined => {
        if (layer.hidden) {
            return undefined
        }
        const frame = { x: round(origin.x + layer.frame.x), y: round(origin.y + layer.frame.y), width: round(layer.frame.width), height: round(layer.frame.height) }
        const inspected: InspectedLayer = { name: layer.name, type: layer.type, frame }
        if (layer.sharedStyle) {
            inspected.style = layer.sharedStyle.name
        }
        const look = layer.style as sketch.Style | undefined
        const fills = (look?.fills ?? []).filter((fill) => fill.enabled !== false).map((fill) => paintOf(fill, layer))
        const borders = (look?.borders ?? []).filter((border) => border.enabled !== false).map((border) => ({ paint: paintOf(border), width: border.thickness }))
        if (fills.length && layer.type !== 'Text') {
            inspected.fills = fills
        }
        if (borders.length && layer.type !== 'Text') {
            inspected.borders = borders
        }
        const { radii, rotation } = filedOf(layer) ?? {}
        if (radii?.some(Boolean)) {
            inspected.radius = radii
        }
        // Clockwise, as CSS turns it: the file's is anticlockwise.
        if (rotation) {
            inspected.rotate = -round(rotation)
        }
        if (look && look.opacity < 1) {
            inspected.opacity = round(look.opacity)
        }
        if (look?.blendingMode && look.blendingMode !== 'Normal') {
            inspected.blend = look.blendingMode.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
        }
        if (layer.type === 'Text') {
            const text = layer as sketch.Text
            inspected.text = text.text
            inspected.color = text.style.textSwatch?.name ?? text.style.textColor
            // As the file has it: the API's size and weight can read null, e.g. for a style's text.
            const attributes = fileFormatOf(layer).style?.textStyle?.encodedAttributes
            const font = attributes?.MSAttributedStringFontAttribute?.attributes
            const transform = ['', 'uppercase', 'lowercase'][attributes?.MSAttributedStringTextTransformAttribute ?? 0]
            inspected.font = {
                family: text.style.fontFamily,
                ...(font ? { postscript: font.name, size: round(font.size) } : {}),
                ...(text.style.fontWeight ? { weight: text.style.fontWeight } : {}),
                ...(attributes?.paragraphStyle?.minimumLineHeight ? { lineHeight: attributes.paragraphStyle.minimumLineHeight } : {}),
                ...(attributes?.kerning ? { letterSpacing: round(attributes.kerning) } : {}),
                ...(transform ? { transform } : {}),
                alignment: text.style.alignment
            }
            return inspected
        }
        if (layer.type === 'SymbolInstance') {
            const instance = layer as sketch.SymbolInstance
            const name = instance.master?.name ?? ''
            inspected.symbol = name
            const component = componentOf(name)
            if (component) {
                inspected.component = component
            }
            const overrides: NonNullable<InspectedLayer['overrides']> = {}
            const looks: NonNullable<InspectedLayer['looks']> = {}
            for (const { override, names } of namedOverrides(doc, instance)) {
                if (override.isDefault) {
                    // Its look as the symbol gives it, e.g. an alert's status, two levels deep at most.
                    if (override.property === 'layerStyle' && override.path.split('/').length <= 2 && Object.keys(looks).length < 4) {
                        const style = valueOf(override)
                        if (typeof style === 'string') {
                            looks[`${names.join('/')} layerStyle`] = style
                        }
                    }
                    continue
                }
                const value = valueOf(override)
                if (value !== undefined) {
                    overrides[`${names.join('/')} ${override.property}`] = value
                }
            }
            if (Object.keys(overrides).length) {
                inspected.overrides = overrides
            }
            if (Object.keys(looks).length) {
                inspected.looks = looks
            }
            return inspected
        }
        const stack = layer.stackLayout
        if (stack) {
            const direction = DIRECTIONS[stack.direction] ?? String(stack.direction)
            const align = ALIGN[stack.alignItems] ?? String(stack.alignItems)
            const justify = JUSTIFY[stack.justifyContent] ?? String(stack.justifyContent)
            const padding = typeof stack.padding === 'number' ? `${stack.padding}px` : [stack.padding.top, stack.padding.right, stack.padding.bottom, stack.padding.left].map((side) => `${side}px`).join(' ')
            const flexValue = (value: string) => (value === 'start' || value === 'end' ? `flex-${value}` : ['between', 'around', 'evenly'].includes(value) ? `space-${value}` : value)
            inspected.stack = {
                direction,
                gap: stack.gap,
                padding: stack.padding,
                align,
                justify,
                css: `display: flex; flex-direction: ${direction}; gap: ${stack.gap}px; padding: ${padding}; align-items: ${flexValue(align)}; justify-content: ${flexValue(justify)}`
            }
        }
        // A picture bigger than its parent, which crops it, by its place in the parent.
        const parent = layer.parent as sketch.Layer | undefined
        if (layer.type === 'Image' && parent && parent.type !== 'Page' && parent.frame.width > 0 && parent.frame.height > 0) {
            const { x, y, width, height } = layer.frame
            const box = parent.frame
            if (x < -0.5 || y < -0.5 || x + width > box.width + 0.5 || y + height > box.height + 0.5) {
                const percent = (value: number, of: number) => Math.round((value / of) * 1000) / 10
                const left = percent(x, box.width)
                const top = percent(y, box.height)
                const wide = percent(width, box.width)
                const tall = percent(height, box.height)
                inspected.crop = { left, top, width: wide, height: tall, css: `position: absolute; left: ${left}%; top: ${top}%; width: ${wide}%; height: ${tall}%` }
            }
        }
        const file = depth > 0 ? exported(layer) : undefined
        if (file) {
            inspected.file = file
            const colours = coloursOf(layer)
            if (Object.keys(colours).length) {
                inspected.colours = colours
            }
            return inspected
        }
        // A drawing, e.g. a pattern of a hundred lines, is one layer unless its shapes are asked for.
        const shapes = (candidate: sketch.Layer): number | undefined => {
            if (candidate.type === 'ShapePath' || candidate.type === 'Shape') {
                return 1
            }
            if (candidate.type !== 'Group') {
                return undefined
            }
            let count = 0
            for (const child of childrenOf(candidate)) {
                const inner = shapes(child)
                if (inner === undefined) {
                    return undefined
                }
                count += inner
            }
            return count
        }
        // A compound shape, e.g. a ring of a thousand ticks, is one layer too, with its number of paths.
        const drawn = !options.shapes && depth > 0 && (layer.type === 'Group' || layer.type === 'Shape') ? (layer.type === 'Shape' ? childrenOf(layer).length : shapes(layer)) : undefined
        if (drawn !== undefined && drawn > 1) {
            inspected.shapes = drawn
            return inspected
        }
        if (options.depth !== undefined && depth >= options.depth) {
            const count = childrenOf(layer).length
            if (count) {
                inspected.more = count
            }
            // Its drawings are written all the same, as `svg` asks for every drawing.
            const deeper = options.svg ? drawingsIn(layer) : []
            if (deeper.length) {
                inspected.deeper = deeper
            }
            return inspected
        }
        const children = childrenOf(layer)
            .map((child) => visit(child, layer.type === 'Artboard' || layer.type === 'SymbolMaster' ? { x: 0, y: 0 } : frame, depth + 1))
            .filter((child): child is InspectedLayer => !!child)
        if (children.length) {
            inspected.layers = children
        }
        return inspected
    }

    // A layer in a screen, in the screen's coordinates, or in a symbol, in the symbol's.
    if (options.layer) {
        const layer = doc.getLayerWithID(options.layer)
        if (!layer) {
            throw new Error(`No layer ${options.layer} in the document`)
        }
        let origin = { x: 0, y: 0 }
        for (let at = layer.parent as sketch.Layer | sketch.Page; at.type !== 'Page' && at.type !== 'Artboard' && at.type !== 'SymbolMaster'; at = at.parent as sketch.Layer) {
            origin = { x: origin.x + at.frame.x, y: origin.y + at.frame.y }
        }
        const inspected = visit(layer, origin, 1)
        return options.outline ? (inspected ? outlineOf(inspected, 0, options.fullTexts) : '') : JSON.stringify(inspected ?? null)
    }
    const screens = doc.pages
        .filter((page) => page.name !== 'Symbols' && page.name !== 'Theme' && page.name !== 'Check' && page.name !== 'Right to left')
        .flatMap((page) => page.layers.filter((layer) => layer.type === 'Artboard').map((board) => ({ page: page.name, board })))
    // A name that isn't a screen's or a symbol's exactly finds the one it is but for punctuation, else stops the read.
    const wanted = options.boards?.map((name) => {
        if (screens.some(({ board }) => board.name === name || board.id === name) || doc.getSymbols().some((master) => master.name === name || master.id === name)) {
            return name
        }
        const near = screens.filter(({ board }) => looseName(board.name) === looseName(name))
        if (near.length === 1) {
            return near[0].board.name
        }
        throw new Error(`No screen ${name} in the design; its screens: ${screens.map(({ board }) => board.name).join(', ')}`)
    })
    const boards = screens.filter(({ board }) => !wanted || wanted.includes(board.name) || wanted.includes(board.id))
    // The design's own symbols it names, e.g. its logo, as screens are read.
    const symbols = wanted
        ? doc.getSymbols()
            .filter((master) => isLocal(master) && (wanted.includes(master.name) || wanted.includes(master.id)))
            .map((board) => ({ page: (board.parent as sketch.Page | undefined)?.name ?? 'Symbols', board: board as sketch.Layer }))
        : []
    boards.push(...symbols)
    const read = boards.map(({ page, board }) => ({ page, ...visit(board, { x: 0, y: 0 }) }))
    return options.outline ? read.map((board) => outlineOf(board as InspectedLayer, 0, options.fullTexts)).join('\n') : JSON.stringify(read)
}

/**
 * A layer and what's in it as lines, indented by depth: its name and type, its frame, its style or symbol with its
 * overrides, its text and font, and its stack as CSS, e.g. `Card · Group · 24,120 384×260 · Card/Outline`.
 */
function outlineOf(layer: InspectedLayer, depth = 0, fullTexts = false): string {
    // A text's first words, e.g. a paragraph's, unless asked for whole: the JSON has it whole.
    const shortText = (text: string) => {
        const flat = text.replace(/\s+/g, ' ')
        return flat.length > 60 && !fullTexts ? `${flat.slice(0, 60)}…` : flat
    }
    const parts = [
        `${layer.name} · ${layer.type}`,
        `${layer.frame.x},${layer.frame.y} ${layer.frame.width}×${layer.frame.height}`,
        layer.symbol,
        layer.style,
        layer.fills?.length ? `fills ${layer.fills.join(', ')}` : undefined,
        layer.blend ? `blend ${layer.blend}` : undefined,
        layer.rotate ? `rotate ${layer.rotate}deg` : undefined,
        layer.text !== undefined ? `"${shortText(layer.text)}"` : undefined,
        layer.font ? [layer.font.postscript ?? layer.font.family, layer.font.size && `${layer.font.size}px`, layer.font.lineHeight && `/${layer.font.lineHeight}`, layer.font.transform].filter(Boolean).join(' ') : undefined,
        layer.color,
        layer.stack?.css,
        layer.overrides ? Object.entries(layer.overrides).map(([key, value]) => `${key}=${String(value)}`).join('; ') : undefined,
        layer.looks ? `as drawn: ${Object.entries(layer.looks).map(([key, value]) => `${key}=${value}`).join('; ')}` : undefined,
        layer.more ? `${layer.more} more` : undefined,
        layer.deeper ? `drawings in it written to ${layer.deeper.join(', ')}` : undefined,
        layer.crop ? `cropped by its parent: ${layer.crop.css}` : undefined,
        layer.shapes ? `a drawing of ${layer.shapes} shapes` : undefined,
        layer.file,
        layer.colours ? `colours ${Object.entries(layer.colours).map(([hex, css]) => `${hex} ${css}`).join(', ')}` : undefined
    ]
    const line = `${'  '.repeat(depth)}${parts.filter(Boolean).join(' · ')}`
    return [line, ...(layer.layers ?? []).map((child) => outlineOf(child, depth + 1, fullTexts))].join('\n')
}
