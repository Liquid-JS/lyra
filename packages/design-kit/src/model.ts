import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import { TYPOGRAPHY, TYPOGRAPHY_COLOURS, iconSymbol, title, typographyTransform, variableName } from '../../docs/src/design-kit-names.ts'
import type { BoundMeasure, Captured, CapturedNode } from './capture.ts'
import { COMPONENTS, type ComponentSpec, heldTall, isSized } from './components.ts'
import { type Band, px, sizedBand, split } from './css-values.ts'
import type { Binding, Gradient, Kit, KitComponent, KitSymbol, Layer, LayerBindings, LayerStyle, Paint, Shadow, Starter, StyleBinding, StyleBindings, StyleMeasure, TextStyle } from './kit.ts'

/**
 * Turns the captured components into the design kit's model, the same for every design tool: symbols (one per
 * combination of the inputs that change a component's layout) as trees of layers, the layer and text styles their
 * overrides choose between, and the starter set. Run it after `capture.ts`:
 *
 *   yarn design-kit:model
 *
 * It checks what the kits rely on: that a symbol's combinations share one layout, and that each style's name, made of
 * the inputs that change it, always means the same look; it stops with the combinations that don't.
 */

const root = resolve(import.meta.dirname, '..', '..', '..')
const kitDir = join(root, 'dist', 'design-kit')
// Every component; those another holds are built first.
const chosen = Object.keys(COMPONENTS)

// ---- Reading the captured styles ----

const keyOf = (value: unknown) => JSON.stringify(value)

function hex(rgb: string): string | undefined {
    const match = /^rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\s*\)$/.exec(rgb)
    if (!match) {
        return undefined
    }
    const channels = [match[1], match[2], match[3]].map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0'))
    const alpha = match[4] === undefined ? 1 : Number(match[4])
    return `#${channels.join('')}${alpha === 1 ? '' : Math.round(alpha * 255).toString(16).padStart(2, '0')}`
}

/** A colour as captured: `var(color-primary-default, rgb(…))` or a plain `rgb(…)`. */
function paintOf(value: string | undefined): Paint | undefined {
    if (!value) {
        return undefined
    }
    const named = /^var\(([\w-]+), (.+)\)$/.exec(value.trim())
    const color = hex(named ? named[2] : value.trim())
    if (!color) {
        return undefined
    }
    const variable = named ? variableName(named[1]) : undefined
    return variable ? { color, variable } : { color }
}

const transparent = (paint: Paint | undefined) => !paint || (paint.color.length === 9 && paint.color.endsWith('00'))

/**
 * Colour variables of backgrounds a theme colours though they're transparent by default: a tab's in each state, and a
 * checked radio's circle, which a look fills, e.g. macOS's.
 */
const THEMED_BACKGROUNDS = /^((route-)?tabset-tab(-selected|-disabled)?|radio-[a-z]+(-[a-z]+)?-checked)-background-color$/

function shadowsOf(value: string | undefined): Shadow[] {
    if (!value || value === 'none') {
        return []
    }
    return split(value, ',').flatMap((shadow) => {
        const parts = split(shadow, ' ')
        const colour = parts.find((part) => /^(var|rgba?)\(/.test(part))
        const lengths = parts.filter((part) => /^-?[\d.]+px$/.test(part)).map(px)
        const paint = paintOf(colour)
        if (!paint || transparent(paint)) {
            return []
        }
        const [x = 0, y = 0, blur = 0, spread = 0] = lengths
        // A shadow of no size, e.g. a hero button's bevel in a theme without one, draws nothing in the browser; a
        // design tool draws its edge around rounded corners.
        if (!x && !y && !blur && !spread) {
            return []
        }
        return [{ x, y, blur, spread, paint, ...(parts.includes('inset') ? { inset: true } : {}) }]
    })
}

/** The captured colour variable of a band's side. */
const BAND_BORDERS = { top: 'borderTop', right: 'borderRight', bottom: 'borderBottom', left: 'borderLeft' } as const

/** A conic gradient as an angular one: its stops' positions in turns, a stop at 0 where the one before it is. */
function conicOf(value: string): Gradient | undefined {
    const match = /^conic-gradient\((.+)\)$/.exec(value)
    if (!match) {
        return undefined
    }
    const args = split(match[1], ',')
    let angle = 0
    const from = /^from (-?[\d.]+)deg$/.exec(args[0])
    if (from) {
        args.shift()
        angle = Number(from[1])
    }
    let previous = 0
    const stops = args.flatMap((stop, index) => {
        const parts = split(stop, ' ')
        const paint = paintOf(parts[0])
        const at = parts[1]
        const position = at === undefined ? index / Math.max(1, args.length - 1) : at.endsWith('%') ? px(at) / 100 : at.endsWith('deg') ? px(at) / 360 : px(at)
        previous = Math.max(previous, Math.min(1, position))
        return paint ? [{ paint, position: previous }] : []
    })
    // The first colour runs from the start, the last to the end.
    if (stops.length && stops[0].position > 0) {
        stops.unshift({ paint: stops[0].paint, position: 0 })
    }
    if (stops.length && stops[stops.length - 1].position < 1) {
        stops.push({ paint: stops[stops.length - 1].paint, position: 1 })
    }
    return { angle, stops, angular: true }
}

/**
 * A background image's gradient, in a box of the element's size: a linear one's angle from a side, a corner, e.g.
 * `to right top`, or degrees, and its stops' positions along it, a length or a share, e.g. `calc(50% - 2px)`.
 */
function backgroundImageOf(value: string | undefined, width = 0, height = 0): { gradient?: Gradient, band?: Band } {
    const conic = value ? conicOf(value) : undefined
    if (conic) {
        return { gradient: conic }
    }
    const match = value ? /^linear-gradient\((.+)\)$/.exec(value) : null
    if (!match) {
        return {}
    }
    const args = split(match[1], ',')
    let angle = 180
    const direction = /^to (top|bottom|left|right)$/.exec(args[0]) ?? /^(-?[\d.]+)deg$/.exec(args[0])
    // A corner: the angle whose middle line runs through the other two corners, 45° in a square.
    const corner = /^to (top|bottom|left|right) (top|bottom|left|right)$/.exec(args[0])
    if (direction) {
        args.shift()
        angle = { top: 0, right: 90, bottom: 180, left: 270 }[direction[1]] ?? Number(direction[1])
    } else if (corner) {
        args.shift()
        const sides = new Set([corner[1], corner[2]])
        const slant = width && height ? (Math.atan(width / height) * 180) / Math.PI : 45
        angle = sides.has('top') ? (sides.has('right') ? slant : 360 - slant) : sides.has('right') ? 180 - slant : 180 + slant
    }
    // How long the gradient line is, for a stop's length along it.
    const radians = (angle * Math.PI) / 180
    const length = Math.abs(width * Math.sin(radians)) + Math.abs(height * Math.cos(radians))
    // A share of the line, from a share, a length, or a share and a length, e.g. `calc(50% - 2px)`.
    const shareOf = (position: string | undefined): number | undefined => {
        if (!position) {
            return undefined
        }
        if (position.endsWith('%') && !position.startsWith('calc')) {
            return px(position) / 100
        }
        const calc = /^calc\(([\d.]+)%\s*([+-])\s*([\d.]+)px\)$/.exec(position)
        if (calc && length) {
            return Number(calc[1]) / 100 + (calc[2] === '-' ? -1 : 1) * (Number(calc[3]) / length)
        }
        return position.endsWith('px') && length ? px(position) / length : undefined
    }
    const stops = args.map((stop) => {
        const parts = split(stop, ' ')
        const position = parts.length > 1 ? parts[parts.length - 1] : undefined
        return { paint: paintOf(parts[0]), position }
    })
    const side = ({ 180: 'top', 0: 'bottom', 90: 'left', 270: 'right' } as const)[angle]
    if (stops.length === 2 && side && stops[0].position?.endsWith('px') && stops[0].position === stops[1].position && transparent(stops[1].paint) && stops[0].paint) {
        return { band: { side, size: px(stops[0].position), paint: stops[0].paint } }
    }
    return {
        gradient: {
            angle,
            stops: stops.flatMap((stop, index) =>
                stop.paint ? [{ paint: stop.paint, position: shareOf(stop.position) ?? index / Math.max(1, stops.length - 1) }] : []
            )
        }
    }
}

const SIDES = ['Top', 'Right', 'Bottom', 'Left'] as const

/** What an element draws itself: fills, a border if it's even all round, shadows; uneven borders become bands. */
/**
 * What an element draws itself: fills, a border all round, shadows. A side whose border differs from the others', or
 * that is the only one drawn, is a band of its own, as is every side in `bandSides`: a part has the same bands in
 * every combination, so its symbol keeps one structure, e.g. a toggle's divider that only shows in some states.
 */
/** A pseudo-element's box once its parent's turn, about the parent's centre, is applied to where its styles put it. */
function turnedWithin(node: CapturedNode, parent: CapturedNode, turn: number): CapturedNode {
    const angle = (turn * Math.PI) / 180
    const dx = node.x + node.width / 2 - (parent.x + parent.width / 2)
    const dy = node.y + node.height / 2 - (parent.y + parent.height / 2)
    const x = parent.x + parent.width / 2 + dx * Math.cos(angle) - dy * Math.sin(angle)
    const y = parent.y + parent.height / 2 + dx * Math.sin(angle) + dy * Math.cos(angle)
    const quarter = Math.round(turn / 90) % 2 !== 0
    const width = quarter ? node.height : node.width
    const height = quarter ? node.width : node.height
    return { ...node, x: x - width / 2, y: y - height / 2, width, height }
}

/** An element's rotation in degrees, clockwise, from its computed transform, e.g. `matrix(-1, 0, 0, -1, 0, 0)`. */
function turnOf(transform: string | undefined): number {
    const matrix = /^matrix\(([^,]+),\s*([^,]+)/.exec(transform ?? '')
    return matrix ? (Math.atan2(parseFloat(matrix[2]), parseFloat(matrix[1])) * 180) / Math.PI : 0
}

/**
 * A box of borders alone, with one coloured side between transparent ones, e.g. a tooltip's arrow: the shape the
 * browser paints for that side, a triangle or a trapezoid, turned as the element is.
 */
function borderShapeOf(node: CapturedNode, turn: number): { path: string, paint: Paint } | undefined {
    const background = paintOf(node.style.backgroundColor)
    if ((background && !transparent(background)) || (node.style.backgroundImage ?? 'none') !== 'none') {
        return undefined
    }
    const widths = SIDES.map((edge) => ((node.style[`border${edge}Style`] ?? 'none') === 'none' ? 0 : px(node.style[`border${edge}Width`])))
    const paints = SIDES.map((edge) => paintOf(node.style[`border${edge}Color`]))
    const shown = SIDES.map((_, index) => index).filter((index) => widths[index] > 0 && !transparent(paints[index]))
    const [side] = shown
    const paint = paints[side]
    // Its neighbours cut the side's ends at an angle only where they're there, if unseen: both, a triangle or a
    // trapezoid, e.g. an arrow; one, a right triangle, e.g. half a two-colour swatch.
    if (shown.length !== 1 || !paint || (!widths[(side + 1) % 4] && !widths[(side + 3) % 4])) {
        return undefined
    }
    const [top, right, bottom, left] = widths
    // Its own box, before it's turned: a quarter turn swaps its sides.
    const quarter = Math.round(turn / 90) % 2 !== 0
    const w = quarter ? node.height : node.width
    const h = quarter ? node.width : node.height
    // Nothing inside the borders.
    if (Math.abs(w - left - right) > 0.5 && Math.abs(h - top - bottom) > 0.5) {
        return undefined
    }
    const corners: Array<Array<[number, number]>> = [
        [[0, 0], [w, 0], [w - right, top], [left, top]],
        [[w, 0], [w, h], [w - right, h - bottom], [w - right, top]],
        [[w, h], [0, h], [left, h - bottom], [w - right, h - bottom]],
        [[0, h], [0, 0], [left, top], [left, h - bottom]]
    ]
    const angle = (turn * Math.PI) / 180
    const points = corners[side]
        .map(([x, y]): [number, number] => {
            const dx = x - w / 2
            const dy = y - h / 2
            return [node.width / 2 + dx * Math.cos(angle) - dy * Math.sin(angle), node.height / 2 + dx * Math.sin(angle) + dy * Math.cos(angle)]
        })
        .map(([x, y]) => `${round(x)} ${round(y)}`)
        .filter((point, index, all) => point !== all[(index + all.length - 1) % all.length])
    return { path: `M ${points.join(' L ')} Z`, paint }
}

function drawingOf(node: CapturedNode, bandSides: ReadonlySet<string> = new Set()): { style: LayerStyle, bands: Band[] } {
    const style: LayerStyle = { fills: [], shadows: shadowsOf(node.style.boxShadow) }
    const bands: Band[] = []
    const background = paintOf(node.style.backgroundColor)
    // A tab's transparent background is a fill too, linked to its colour variable, e.g. `route-tabset-tab-background-color`,
    // as a theme colours a site's navigation that way, e.g. as signs, and so is a checked radio's: other parts'
    // transparent backgrounds aren't drawn.
    const themed = THEMED_BACKGROUNDS.test(node.colourVariables?.fill ?? '')
    if (background && (!transparent(background) || themed)) {
        style.fills.push(background)
    }
    // Each gradient of a background image is a fill, over the background colour, the first one on top as in CSS;
    // images, e.g. an alpha slider's checkerboard, aren't drawn.
    // One drawn at a size of its own, not repeated, e.g. a tabset's divider, is a band along its side, or nothing.
    const layers = node.style.backgroundImage && node.style.backgroundImage !== 'none' ? split(node.style.backgroundImage, ',') : []
    const listed = (value: string | undefined, index: number) => {
        const values = split(value ?? '', ',')
        return values.length ? values[index % values.length] : undefined
    }
    const images = layers.map((layer, index) => {
        const sized = sizedBand(listed(node.style.backgroundSize, index), listed(node.style.backgroundPosition, index), listed(node.style.backgroundRepeat, index), node.width, node.height)
        const image = backgroundImageOf(layer, node.width, node.height)
        // Its colour where it's one, e.g. `linear-gradient(divider 0 0)`: the first stop's.
        const paint = image.gradient?.stops[0]?.paint ?? image.band?.paint
        return !sized ? image : sized.band && paint ? { band: { ...sized.band, paint } } : {}
    })
    for (const image of images.reverse()) {
        if (image.gradient) {
            style.fills.push(image.gradient)
        }
        if (image.band) {
            bands.push(image.band)
        }
    }
    const sides = SIDES.map((side) => ({
        side: side.toLowerCase() as Band['side'],
        width: (node.style[`border${side}Style`] ?? 'none') === 'none' ? 0 : px(node.style[`border${side}Width`]),
        paint: paintOf(node.style[`border${side}Color`])
    }))
    const shows = (side: (typeof sides)[number]) => side.width > 0 && !!side.paint && !transparent(side.paint)
    const sideKey = (side: (typeof sides)[number]) => keyOf([side.width, side.paint])
    // A circle, not a line, with sides of different colours, e.g. a spinner's arc, as a ring whose quarters have the
    // sides' colours: an angular gradient, the top side's quarter centred at the top.
    const circular = radiusOf(node, 'TopLeft') > 0 && radiusOf(node, 'TopLeft') >= Math.min(node.width, node.height) / 2 - 0.5
    const drawn = sides.filter(shows)
    const width = Math.max(...sides.map((side) => side.width))
    if (circular && drawn.length && drawn.length < 4 && width > 0 && drawn[0].paint) {
        const clear: Paint = { color: '#00000000' }
        const colour = (side: (typeof sides)[number]) => (shows(side) && side.paint ? side.paint : clear)
        const [top, right, bottom, left] = sides.map(colour)
        const quarters: Array<[Paint, number, number]> = [
            [top, 0, 0.125],
            [right, 0.125, 0.375],
            [bottom, 0.375, 0.625],
            [left, 0.625, 0.875],
            [top, 0.875, 1]
        ]
        const stops = quarters.flatMap(([paint, from, to]) => [
            { paint, position: from },
            { paint, position: to }
        ])
        style.border = { width, paint: drawn[0].paint, gradient: { angle: 0, stops, angular: true } }
        return finish()
    }
    // The border all round, where every side is drawn: the look most sides have.
    let common: (typeof sides)[number] | undefined
    if (sides.every(shows)) {
        const counts = new Map<string, number>()
        sides.forEach((side) => counts.set(sideKey(side), (counts.get(sideKey(side)) ?? 0) + 1))
        common = sides.reduce((most, side) => ((counts.get(sideKey(side)) ?? 0) > (counts.get(sideKey(most)) ?? 0) ? side : most))
        if (common.paint) {
            const dashed = ['dashed', 'dotted'].includes(node.style.borderTopStyle ?? '')
            style.border = { width: common.width, paint: common.paint, ...(dashed ? { dashed } : {}) }
        }
    }
    for (const side of sides) {
        const differs = shows(side) && (!common || sideKey(side) !== sideKey(common))
        if ((differs || (bandSides.has(side.side) && side.width > 0)) && side.paint) {
            bands.push({ side: side.side, size: side.width, paint: side.paint })
        }
    }
    return finish()

    function finish() {
        // A ring cut by a mask, e.g. a progress ring: its fill is the ring's border, as thick as the mask leaves it.
        const ring = /radial-gradient\(.*?calc\(100% - ([\d.]+)px\)/.exec(node.style.maskImage ?? '')
        const gradient = style.fills.find((fill): fill is Gradient => 'stops' in fill)
        if (ring && gradient) {
            style.border = { width: Number(ring[1]), paint: gradient.stops[0].paint, gradient }
            style.fills = style.fills.filter((fill) => fill !== gradient)
        }
        const opacity = node.style.opacity === undefined ? 1 : Number(node.style.opacity)
        if (opacity !== 1) {
            style.opacity = opacity
        }
        return { style, bands }
    }
}

/**
 * A ring whose border is two colours split at a share of it, e.g. a progress ring's value: its arc, as a shape from
 * the top round clockwise that far, `width` thick, and the colour it's in; the ring's border keeps the track's colour
 * all round. A shape's outline holds the value, so a style of the status's colours it at any value, as code does,
 * where a gradient in the style would hold its value too. Undefined for a ring of another kind, or an empty one.
 */
function arcOf(node: CapturedNode, style: LayerStyle): { path: string, paint: Paint } | undefined {
    const border = style.border
    const stops = border?.gradient?.angular ? border.gradient.stops : undefined
    if (!border || !stops?.length || !node.style.maskImage || Math.abs(node.width - node.height) > 0.5) {
        return undefined
    }
    const paints = [...new Map(stops.map((stop) => [keyOf(stop.paint), stop.paint])).values()]
    if (paints.length !== 2) {
        return undefined
    }
    const [fill, track] = paints
    // Where the track's colour starts.
    const share = Math.min(0.9999, stops.find((stop) => keyOf(stop.paint) === keyOf(track))?.position ?? 0)
    style.border = { width: border.width, paint: track }
    if (share <= 0) {
        return undefined
    }
    const outer = node.width / 2
    const inner = outer - border.width
    const angle = share * 2 * Math.PI
    const at = (radius: number, turn: number) => `${round(outer + radius * Math.sin(turn))} ${round(outer - radius * Math.cos(turn))}`
    const large = share > 0.5 ? 1 : 0
    const path = `M ${at(outer, 0)} A ${outer} ${outer} 0 ${large} 1 ${at(outer, angle)} L ${at(inner, angle)} A ${inner} ${inner} 0 ${large} 0 ${at(inner, 0)} Z`
    return { path, paint: fill }
}

/** A corner's radius in pixels, a percentage of the element's size worked out. */
function radiusOf(node: CapturedNode, corner: 'TopLeft' | 'TopRight' | 'BottomRight' | 'BottomLeft'): number {
    return cornerLength(node.style[`border${corner}Radius`] ?? '0', Math.min(node.width, node.height))
}

/**
 * A corner's length in pixels, a percentage of `whole`; and one the styles cap, e.g. a checkbox's `min(3px, 25%)`, as
 * the browser reports it, worked out.
 */
function cornerLength(value: string, whole: number): number {
    const capped = /^(min|max)\((.*)\)$/.exec(value.trim())
    if (capped) {
        const lengths = (capped[2] ?? '').split(',').map((part) => cornerLength(part, whole))
        return capped[1] === 'min' ? Math.min(...lengths) : Math.max(...lengths)
    }
    return value.endsWith('%') ? (px(value) / 100) * whole : px(value)
}

const draws = (style: LayerStyle) => style.fills.length > 0 || !!style.border || style.shadows.length > 0

// ---- Typography ----

interface TokenNode {
    $type?: string
    $value?: unknown
    [key: string]: unknown
}

const tokens = JSON.parse(readFileSync(join(kitDir, 'tokens.json'), 'utf8')) as Record<string, Record<string, TokenNode>>
// The theme's variables as it defines them, e.g. `var(--text-subtitle-font-size)`, which capture wrote.
const { formulas } = JSON.parse(readFileSync(join(kitDir, 'theme.json'), 'utf8')) as { formulas: Record<string, string> }

/** A text token's value as CSS reports it, following aliases. */
function tokenValue(group: string, name: string): string | undefined {
    let token = tokens[group]?.[name]
    while (typeof token?.$value === 'string' && token.$value.startsWith('{')) {
        const [aliasGroup, aliasName] = token.$value.slice(1, -1).split('.')
        token = tokens[aliasGroup]?.[aliasName]
    }
    const value = token?.$value
    if (value && typeof value === 'object' && 'unit' in value && 'value' in value) {
        return `${Number(value.value) * (value.unit === 'rem' ? 16 : 1)}px`
    }
    return Array.isArray(value) ? value.join(', ') : value === undefined ? undefined : String(value)
}

/** The typography category a font is, if it's exactly one of the theme's. */
function typographyOf(font: TextStyle['font']): string | undefined {
    return Object.keys(TYPOGRAPHY).find((category) => {
        // A size's category shares the rest with its base, e.g. button-tiny's weight is button's.
        const value = (property: string) => tokenValue('text', `${category}-${property}`) ?? tokenValue('text', `${category.split('-')[0]}-${property}`)
        return (
            px(value('font-size')) === font.size &&
            Number(value('font-weight')) === font.weight &&
            px(value('line-height')) === font.lineHeight &&
            typographyTransform(category) === (font.transform ?? 'none')
        )
    })
}

/** The typography variable each text measure has, by its suffix, e.g. `text-heading-6-font-size`. */
const TYPOGRAPHY_SUFFIXES: Partial<Record<BoundMeasure, string>> = {
    fontSize: 'font-size',
    lineHeight: 'line-height',
    fontWeight: 'font-weight',
    fontFamily: 'font-family',
    letterSpacing: 'letter-spacing',
    textTransform: 'text-transform'
}

/**
 * Whether a text's font follows a typography's variables, through its component's, e.g. a card's text through
 * `card-text-font-size`, which is `var(--text-paragraph-font-size)`: then a theme that changes the typography changes
 * the text, and only then the text is the typography's. A font that only looks like it, e.g. a giant input's, whose
 * size is heading 6's but whose family is the subtitle's, or with a text case of its own, e.g. a tab's, has a style of
 * its own, so the theme can change each apart, as in the app.
 */
function followsTypography(node: CapturedNode, category: string): boolean {
    const reaches = (variable: string, wanted: string[]) => {
        const seen = new Set<string>()
        for (let name: string | undefined = variable; name && !seen.has(name);) {
            if (wanted.includes(name)) {
                return true
            }
            seen.add(name)
            name = /^var\(--([\w-]+)\)$/.exec((formulas[name] ?? '').trim())?.[1]
        }
        return false
    }
    return TEXT_MEASURES.every(([, measure]) => {
        const binding = node.bindings?.[measure]
        if (!binding) {
            return true
        }
        const suffix = TYPOGRAPHY_SUFFIXES[measure]
        const variables = binding.variable ? [binding.variable] : (binding.terms ?? []).map((term) => term.variable)
        // A size's category shares the rest with its base, e.g. button-tiny's weight is button's.
        const wanted = suffix ? [`text-${category}-${suffix}`, `text-${category.split('-')[0]}-${suffix}`] : []
        return variables.length > 0 && variables.every((variable) => reaches(variable, wanted))
    })
}

function textStyleOf(node: CapturedNode): TextStyle {
    const transform = node.style.textTransform
    const font = {
        family: (node.style.fontFamily ?? '').split(',')[0].replace(/["']/g, '').trim(),
        size: px(node.style.fontSize),
        weight: Number(node.style.fontWeight ?? 400),
        lineHeight: px(node.style.lineHeight) || Math.round(px(node.style.fontSize) * 1.2),
        letterSpacing: px(node.style.letterSpacing),
        // Design tools set text in capitals or small letters; capitalised words are written so, see the text's layer.
        ...(transform === 'uppercase' || transform === 'lowercase' ? { transform } : {})
    }
    const paint = paintOf(node.style.color) ?? { color: '#000000' }
    const matching = typographyOf(font)
    // A card header's text, wherever a card is drawn, e.g. in a dialog, has one style of its own, which follows the card
    // header's font variables, as a brand often sets its headers in a font of its own, e.g. a serif: a typography's style
    // stands for every part with that font, so the kit couldn't show it.
    const cardHeader = node.bindings?.fontFamily?.variable === 'card-header-text-font-family'
    // A menu's items too, wherever a menu is drawn, e.g. a layout's or a phone's folded tabs: a site often sets its
    // menus in its display font, or larger, with `menu-text-*`.
    // Not a shortcut, in a size and a line of its own, which has a style of its own.
    const menu = node.bindings?.fontFamily?.variable === 'menu-text-font-family' && !node.bindings.fontSize?.terms?.some((term) => term.variable.startsWith('menu-item-shortcut-'))
    // A form control's text, e.g. an input's value or a select's option, has styles of its own too: a theme often sets
    // its controls apart, e.g. lighter, and the typography's style would change every text in it.
    const formControl = TEXT_MEASURES.some(([, measure]) => /^(input|select|option)-/.test(node.bindings?.[measure]?.variable ?? ''))
    // A calendar's weekdays too, which a theme sets apart with `calendar-weekday-text-*`, e.g. in capitals.
    const weekday = node.bindings?.fontFamily?.variable === 'calendar-weekday-text-font-family'
    // A checkbox's, radio's or toggle's label too, in each size, as a button's: a look sets them apart with
    // `checkbox-medium-text-*` and the like, e.g. regular where the subtitle is semibold.
    const choice = TEXT_MEASURES.some(([, measure]) => /^(checkbox|radio|toggle)-/.test(node.bindings?.[measure]?.variable ?? ''))
    const category = matching && !cardHeader && !menu && !formControl && !weekday && !choice && followsTypography(node, matching) ? matching : undefined
    const colour = paint.variable ? TYPOGRAPHY_COLOURS[paint.variable] : undefined
    const shadows = shadowsOf(node.style.textShadow)
    return {
        font,
        paint,
        shadows,
        ...(category && colour && !shadows.length ? { typography: `${TYPOGRAPHY[category]}/${colour}` } : {}),
        ...(cardHeader && colour && !shadows.length ? { shared: `Card Header Text/${colour}` } : {}),
        ...(menu && colour && !shadows.length ? { shared: `Menu Text/${colour}` } : {})
    }
}

// ---- Layers ----

/** A captured node's layers: itself as a layer, with its bands as layers of their own under its content. */
interface Draft {
    layer: Layer
    /** The look of each layer of the draft, by its path, to name styles by what changes them. */
    looks: Map<string, { kind: 'layer' | 'text', look: LayerStyle | TextStyle, part: string, bindings?: StyleBindings }>
    /**
     * Each icon's and text's colour, by its layer's name: a tint, not a style, so a look's colours carry over when a
     * symbol is swapped for another size, whose texts have their own fonts.
     */
    tints: Map<string, { part: string, paint: Paint, symbol?: string, follows?: string }>
    /** The sides each part has bands on. */
    bandSides: Map<string, Set<string>>
}

/** Whether the spec names an element's part, by its tag or a class, so it's kept even where it wraps another. */
function namedPart(spec: ComponentSpec, node: CapturedNode): boolean {
    const parts = spec.parts ?? {}
    return (
        !!parts[node.tag] ||
        Object.keys(parts).some(
            (key) => key.startsWith('.') && node.classes.some((name) => (key.endsWith('*') ? name.startsWith(key.slice(1, -1)) : name === key.slice(1)))
        )
    )
}

function partName(spec: ComponentSpec, node: CapturedNode, parent: string | undefined, isRoot: boolean): string {
    const parts = spec.parts ?? {}
    // A class says more than a tag, e.g. a pressed toggle among a group's buttons; `.name-*` matches a class
    // starting with `name-`, e.g. a size's.
    const classKey = Object.keys(parts).find(
        (key) => key.startsWith('.') && node.classes.some((name) => (key.endsWith('*') ? name.startsWith(key.slice(1, -1)) : name === key.slice(1)))
    )
    // `{parent}` stands for the parent's part, e.g. each kind of calendar cell's content.
    if (classKey) {
        return parts[classKey].replace('{parent}', parent ?? '')
    }
    if (parts[node.tag]) {
        return parts[node.tag].replace('{parent}', parent ?? '')
    }
    if (isRoot) {
        return parts['root'] ?? 'Body'
    }
    if (node.tag === '#text') {
        return parent && parent !== (parts['root'] ?? 'Body') ? `${parent} Text` : 'Text'
    }
    // A pseudo-element by its element's part, e.g. a tab's underline as Tab Before.
    if (node.tag.startsWith('::')) {
        return `${parent ?? ''} ${title(node.tag.slice(2))}`.trim()
    }
    if (node.tag === 'nb-icon') {
        return 'Icon'
    }
    if (node.ref) {
        // A component of the kit by its name, e.g. Input; a button by what it's for, e.g. Close Button.
        return COMPONENTS[node.ref.component]?.name ?? `${title(node.classes[0] ?? node.ref.component)} Button`
    }
    const prefix = `nb-${Object.keys(COMPONENTS).find((key) => COMPONENTS[key] === spec)}-`
    if (node.tag.startsWith(prefix)) {
        return node.tag.slice(prefix.length).split('-').map(title).join(' ')
    }
    // Else its first class that says what it is, not what inputs it has, or its tag, in words: `days-container` is
    // Days Container, `nb-calendar-days-names` Calendar Days Names.
    const named = node.classes.find((name) => !/^(appearance|size|status|shape|position|nb-overlay)-|^nb-transition$/.test(name)) ?? node.tag
    return named.replace(/^nb-/, '').split(/[-_]+/).filter(Boolean).map(title).join(' ')
}

const round = (value: number) => Math.round(value * 100) / 100

/**
 * Whether a grid's parts are all on one row: each overlaps the first down the page. A part over another, e.g. a
 * button in a field's corner, is placed on its own already.
 */
function oneGridRow(children: CapturedNode[]): boolean {
    const parts = children.filter((child) => child.style.position !== 'absolute' && child.tag[0] !== ':' && child.tag !== '#text' && child.height > 0)
    const [first] = parts
    return !!first && parts.every((part) => part.y < first.y + first.height && part.y + part.height > first.y)
}

/** Whether a flex row wraps its parts onto lines of their own, each a line, e.g. a closable alert's actions under its text. */
function wrapsLines(node: CapturedNode, flowing: CapturedNode[]): boolean {
    const parts = flowing.filter((child) => child.tag[0] !== ':' && child.tag !== '#text' && child.height > 0)
    return (
        ['flex', 'inline-flex'].includes(node.style.display ?? '') &&
        !node.style.flexDirection?.startsWith('column') &&
        !!node.style.flexWrap?.startsWith('wrap') &&
        parts.length > 1 &&
        parts.every((part, index) => index === 0 || part.y >= parts[index - 1].y + parts[index - 1].height - 0.5)
    )
}

/**
 * Whether an element is laid out in its parent's flow: not positioned, and a pseudo-element only where it's a flex item,
 * e.g. a divider's lines either side of its label; another, e.g. an underline, is drawn on its own.
 */
function flows(child: CapturedNode, parent: CapturedNode | undefined): boolean {
    return child.style.position !== 'absolute' && (child.tag[0] !== ':' || /flex/.test(parent?.style.display ?? ''))
}

function layoutOf(node: CapturedNode, children: CapturedNode[], lines = false): Layer['layout'] {
    // A field lays its value out as a row, centred across; so does a block of one line of text and inline elements,
    // e.g. a label and its required mark.
    const field = node.tag === 'input' || node.tag === 'textarea'
    // A table cell lays its content out as a block does, e.g. a sortable header's button and arrow in a row.
    // So does a block that holds its floats, e.g. a validation error's, and a list's item, e.g. a menu's row with its
    // divider, which grows with its item.
    const shown = ['table-cell', 'flow-root', 'list-item'].includes(node.style.display ?? '') ? 'block' : node.style.display
    // A grid of one row, e.g. a chat form's field with its send button, lays its parts out as a row, its widest taking
    // the room, as a `1fr` column does: a design tool's stack can't draw a grid's tracks.
    const gridRow = shown === 'grid' && oneGridRow(children)
    const flowing = children.filter((child) => flows(child, node))
    // A block button keeps its content in the middle, as a field does, e.g. a select's value.
    const middled = field || (node.tag === 'button' && shown === 'block' && flowing.length === 1)
    const display = middled || gridRow ? 'flex' : shown ?? 'block'
    if (!['flex', 'block', 'inline-flex'].includes(display)) {
        return undefined
    }
    const inline =
        display === 'block' &&
        flowing.length > 1 &&
        flowing.every((child) => child.tag === '#text' || (child.style.display ?? '').startsWith('inline')) &&
        flowing.every((child) => Math.abs(child.y - flowing[0].y) < 4 && (child.lines ?? 1) === 1)
    // A row that wraps its parts onto lines of their own, e.g. a closable alert's actions under its text, is a column.
    const wrapped = lines && wrapsLines(node, flowing)
    const direction = wrapped || (!middled && !inline && display !== 'block' && node.style.flexDirection?.startsWith('column')) ? 'column' : middled || inline || display !== 'block' ? 'row' : 'column'
    const padding = (['Top', 'Right', 'Bottom', 'Left'] as const).map(
        (side) => px(node.style[`padding${side}`]) + ((node.style[`border${side}Style`] ?? 'none') === 'none' ? 0 : px(node.style[`border${side}Width`]))
    ) as [number, number, number, number]
    // An inline row's spacing is its elements' margins, read from where they are, if it's even.
    const spaces = inline ? flowing.slice(1).map((child, index) => child.x - (flowing[index].x + flowing[index].width)) : []
    const evenSpace = spaces.length && spaces.every((space) => Math.abs(space - spaces[0]) < 0.5) ? Math.max(0, round(spaces[0])) : 0
    const gap = inline ? evenSpace : px(direction === 'row' ? node.style.columnGap : node.style.rowGap)
    const inFlow = children.filter((child) => flows(child, node))
    if (!inFlow.length) {
        return undefined
    }
    const flexValue = (value: string | undefined, fallback: string) =>
        !value || value === 'normal' ? fallback : value.replace(/^(flex|flow|self)-/, '').replace('space-between', 'between')
    // A reversed row or column is laid out from its end: its children are drafted in reverse, packed at the other end.
    const reversed = !middled && !inline && display !== 'block' && !!node.style.flexDirection?.endsWith('-reverse')
    // Children that grow take the room the justification would spread, e.g. a stepper's connectors.
    // A table cell centres its content in a taller row, as a cell's `vertical-align: middle` does, e.g. a text beside a
    // tag a row of tags makes taller.
    const cellMiddle = node.style.display === 'table-cell' && node.style.verticalAlign === 'middle'
    const justify = flowing.some((child) => Number(child.style.flexGrow) > 0) ? 'start' : cellMiddle && direction === 'column' ? 'center' : flexValue(node.style.justifyContent, 'start')
    const packed = reversed ? ({ start: 'end', end: 'start' } as Record<string, string>)[justify] ?? justify : justify
    // A block of centred (or end-aligned) text alone, e.g. an avatar's initials, centres it.
    const textAlign = node.style.textAlign ?? 'start'
    const aligned = display === 'block' && flowing.length > 0 && flowing.every((child) => child.tag === '#text') && /center|end|right/.test(textAlign)
    // Inline elements of different heights line up on their middles, e.g. a sortable header's button and arrow.
    const middle = (child: CapturedNode) => child.y + child.height / 2
    const centredLine = inline && flowing.every((child) => Math.abs(middle(child) - middle(flowing[0])) < 1)
    const align = wrapped
        ? 'stretch'
        : middled
            ? node.tag === 'textarea'
                ? 'start'
                : 'center'
            : inline
                ? centredLine ? 'center' : 'start'
                : aligned
                    ? textAlign === 'center'
                        ? 'center'
                        : 'end'
                    : display === 'block'
                        ? // A block lays inline boxes out on a line, at their own widths, e.g. a checkbox's label; inline text, e.g.
                    // a title's, flows across it.
                        flowing.every((child) => child.style.display === 'inline-flex' || child.style.display === 'inline-grid')
                            ? 'start'
                            : 'stretch'
                        : flexValue(node.style.alignItems, 'stretch')
    return {
        direction,
        gap,
        padding,
        align,
        justify: middled || inline || wrapped ? 'start' : packed,
        hug: { width: false, height: false },
        ...(middled ? { fixed: true } : {}),
        ...(cellMiddle ? { cell: true } : {})
    }
}

/**
 * Whether a frame's layout puts its children where the browser did: a design tool's stack has no negative margins
 * or overlaps, e.g. a card's status header drawn over the card's border, so such a frame keeps them where they are.
 */
/** The texts the browser wraps over more than one line, which keep the width they wrap at. */
const wrapping = new WeakSet<Layer>()

/** Layers of fixed elements, which no frame they're in clips, e.g. a drawer's backdrop over the page. */
const fixedLayers = new WeakSet<Layer>()
/** The fixed layers a clipping frame let out, which its parent places beside it. */
const escaping = new WeakMap<Layer, Layer[]>()
/** Fixed layers' z-indexes, by which a fixed part goes over or under another, e.g. a drawer over a fixed header. */
const fixedZ = new WeakMap<Layer, number>()

/**
 * A row that sizes to its content can't stretch what's in it, so a column in it sizes to its content too, e.g. a
 * user's name and title: its children don't stretch, and its texts of one line grow with their words.
 */
function hugInHuggingRows(layer: Layer, inHuggingRow = false) {
    const layout = layer.layout
    if (inHuggingRow && layout?.direction === 'column') {
        layout.hug.width = true
        // Its children keep their own widths, which its width comes from: stretched to it, they'd wrap at it.
        if (layout.align === 'stretch') {
            layout.align = 'start'
        }
        for (const child of layer.children.filter((candidate) => !candidate.absolute)) {
            delete child.fill
            if (child.kind === 'text' && child.textSizing === 'fixed' && !wrapping.has(child)) {
                child.textSizing = 'auto'
            }
        }
    }
    const hugsRow = layout?.direction === 'row' && layout.hug.width
    const contentSized = hugsRow || (inHuggingRow && layout?.direction === 'column')
    layer.children.forEach((child) => hugInHuggingRows(child, !child.absolute && contentSized))
}

/**
 * Neighbours in a stack that overlap, e.g. a button group's buttons, which share a border: a design tool's stack draws
 * the first on top, where the browser draws the later one, unless the first is raised, e.g. a pressed toggle. The
 * later one's lines in the overlap, e.g. its divider, are drawn in the one before too, at its end, under what it draws
 * itself: they show as in the browser, and a raised one's own line, e.g. a pressed toggle's end, still covers them.
 * Every combination has them, so a symbol keeps one structure.
 */
function showCoveredBands(layer: Layer, looks: Draft['looks']) {
    const layout = layer.layout
    if (!layout || layout.gap > -0.5) {
        return
    }
    const row = layout.direction === 'row'
    const inFlow = layer.children.filter((child) => !child.absolute)
    for (let at = 0; at < inFlow.length - 1; at++) {
        const [before, after] = [inFlow[at], inFlow[at + 1]]
        const end = row ? before.x + before.width : before.y + before.height
        if (end - (row ? after.x : after.y) < 0.5) {
            continue
        }
        const covered = after.children.filter((band) => band.band && (row ? after.x + band.x + band.width : after.y + band.y + band.height) <= end + 0.5)
        const shown = covered.map((band): Layer => ({
            ...band,
            name: `${band.name} Shown`,
            x: round(after.x + band.x - before.x),
            y: round(after.y + band.y - before.y),
            children: []
        }))
        shown.forEach((copy, index) => {
            const look = looks.get(covered[index].name)
            if (look) {
                looks.set(copy.name, look)
            }
        })
        before.children.unshift(...shown)
    }
}

/**
 * A design tool's stack draws its first layer on top, where the browser draws a later sibling over the one before it,
 * unless that one is raised, e.g. a fixed header. A stack in which a later layer's shadow reaches back over the one
 * before it, e.g. a footer's line over the column above it, draws its last on top, where none before is raised.
 */
function drawLastOnTop(layer: Layer, nodes: Map<Layer, CapturedNode>, looks: Draft['looks']) {
    const layout = layer.layout
    if (!layout) {
        return
    }
    const row = layout.direction === 'row'
    const raised = (node?: CapturedNode) => !!node && ((node.style.position ?? 'static') !== 'static' || Number(node.style.zIndex) > 0)
    const inFlow = layer.children.filter((child) => !child.absolute)
    const pairs = inFlow.slice(1).map((after, at) => [inFlow[at], after] as const)
    const reachesBack = ([before, after]: readonly [Layer, Layer]) => {
        const look = looks.get(after.name)
        const shadows = look?.kind === 'layer' ? (look.look as LayerStyle).shadows : []
        const backwards = row ? before.x < after.x : before.y < after.y
        return shadows.some((shadow) => {
            const offset = row ? shadow.x : shadow.y
            const reach = shadow.blur + shadow.spread
            return !shadow.inset && (backwards ? offset - reach < 0 : offset + reach > 0)
        })
    }
    if (pairs.some(reachesBack) && !pairs.some(([before, after]) => raised(nodes.get(before)) && !raised(nodes.get(after)))) {
        layout.lastOnTop = true
    }
}

/**
 * Siblings in the flow that overlap, e.g. a form field's addons over its input, as the browser draws them: the smaller
 * is placed on its own, so a stack doesn't lay it out beside the other, and it keeps to the edge it's at.
 */
function placeOverlaps(node: CapturedNode) {
    const flowing = node.children.filter((child) => flows(child, node) && child.tag !== '#text' && child.width > 0 && child.height > 0)
    for (const a of flowing) {
        for (const b of flowing) {
            const across = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)
            const down = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
            if (a !== b && across > 1 && down > 1) {
                const smaller = a.width * a.height <= b.width * b.height ? a : b
                smaller.style = { ...smaller.style, position: 'absolute' }
            }
        }
    }
}

/**
 * Lines placed side by side that meet and look alike, e.g. a plain divider's two halves, as one: halves can't keep
 * meeting when the frame is resized, as a layer keeps to its edges.
 */
function mergeMeetingLines(layer: Layer, looks: Draft['looks']) {
    const look = (part: Layer): string => keyOf([part.y, part.height, looks.get(part.name)?.look ?? null, part.children.map(look)])
    const placed = layer.children.filter((child) => child.absolute).sort((a, b) => a.x - b.x)
    for (let at = 0; at < placed.length - 1; at++) {
        const [first, next] = [placed[at], placed[at + 1]]
        if (Math.abs(first.x + first.width - next.x) < 0.5 && look(first) === look(next)) {
            const width = first.width
            first.width = round(first.width + next.width)
            first.children.filter((child) => Math.abs(child.width - width) < 0.5).forEach((child) => (child.width = first.width))
            layer.children = layer.children.filter((child) => child !== next)
            placed.splice(at + 1, 1)
            at--
        }
    }
}

/**
 * A child that grows takes the room its parent leaves; a parent that sizes to its content along its layout leaves none,
 * e.g. a card that's as tall as its header, body and footer, so its body's `flex: 1` does nothing there. A row that
 * stretches across its column, though, has the room its children grow into, e.g. a stepper's steps' connectors, which
 * shrink with a narrower stepper; so does one its parent places where it is, at its width, e.g. a menu's link in its
 * item, which its title fills.
 */
function growOnlyWithRoom(layer: Layer, placed = false) {
    const layout = layer.layout
    if (layout?.direction === 'row' && layout.hug.width && (layer.fill || placed) && layer.children.some((child) => child.grow && !child.absolute)) {
        layout.hug.width = false
    }
    // A frame whose parts all grow along it, apart from empty ones, takes its size from where it's placed, e.g. a
    // vertical divider's lines, as tall as the row it's in: grown parts only have a meaning there.
    const along = layout?.direction === 'row' ? 'width' : 'height'
    const parts = layer.children.filter((child) => !child.absolute && child.width > 0 && child.height > 0)
    if (layout && layout.hug[along] && parts.length > 1 && parts.every((child) => child.grow)) {
        layout.hug[along] = false
    }
    const sized = layout && (layout.direction === 'row' ? layout.hug.width : layout.hug.height)
    for (const child of layer.children) {
        if (sized || !layout) {
            delete child.grow
        }
        growOnlyWithRoom(child, !layout && !child.absolute)
    }
}

/**
 * Makes the texts in a part wrap in the room the component gives it, as code wraps a longer text, e.g. a toast's
 * message: the part takes the room its row leaves, or its column's width, and its columns and texts their width.
 */
function wrapIn(layer: Layer, part: string, ancestors: Layer[] = []) {
    // The part and each numbered copy of it, e.g. a list's `Item Title 2`.
    const isPart = (name: string) => name === part || (name.startsWith(`${part} `) && /^\d+$/.test(name.slice(part.length + 1)))
    const parts = layer.children.filter((child) => isPart(child.name))
    if (!parts.length) {
        layer.children.forEach((child) => wrapIn(child, part, [...ancestors, layer]))
        return
    }
    parts.forEach((found) => wrapPart(layer, found, ancestors))
}

/**
 * Makes a part take the room its row leaves, or its column's width, and its texts wrap there; the frames it's in take
 * their columns' widths, so it has a width to wrap at, e.g. a reply's bubble, which its column aligns to the end.
 */
function wrapPart(layer: Layer, found: Layer, ancestors: Layer[] = []) {
    const chain = [...ancestors, layer]
    for (let at = 0; at < chain.length - 1; at++) {
        const [outer, inner] = [chain[at], chain[at + 1]]
        if (outer.layout?.direction === 'column' && !inner.absolute && !inner.fill) {
            inner.fill = true
            if (inner.layout?.direction === 'column') {
                inner.layout.hug.width = false
            }
        }
    }
    if (layer.layout?.direction === 'row') {
        found.grow = true
    } else if (layer.layout) {
        found.fill = true
    }
    // A text on its own, e.g. a textarea's value, wraps at the width it takes.
    if (found.kind === 'text') {
        found.textSizing = 'fixed'
    }
    const spread = (frame: Layer) => {
        if (!frame.layout || frame.layout.direction !== 'column') {
            return
        }
        frame.layout.hug.width = false
        for (const child of frame.children.filter((candidate) => !candidate.absolute)) {
            child.fill = true
            if (child.kind === 'text') {
                child.textSizing = 'fixed'
                child.width = round(frame.width - frame.layout.padding[1] - frame.layout.padding[3])
            }
            spread(child)
        }
    }
    spread(found)
}

/**
 * Makes the texts in a part, and in each numbered copy of it, e.g. `Text 2`, wrap at the width they're drawn at, and the
 * frames around it, up to `stop`, grow down with them: a row's parts keep their own heights, and a frame without a
 * layout that holds the part alone lays it out where it is.
 */
function wrapAsDrawn(layer: Layer, part: string, stop?: string, around: Layer[] = []) {
    const isPart = layer.name === part || (layer.name.startsWith(`${part} `) && /^\d+$/.test(layer.name.slice(part.length + 1)))
    if (!isPart) {
        layer.children.forEach((child) => wrapAsDrawn(child, part, stop, layer.name === stop ? [] : [...around, layer]))
        return
    }
    const fix = (inner: Layer) => {
        if (inner.kind === 'text') {
            inner.textSizing = 'fixed'
        }
        inner.children.forEach(fix)
    }
    fix(layer)
    for (const frame of [layer, ...around].reverse()) {
        const inFlow = frame.children.filter((child) => !child.absolute)
        if (!frame.layout && inFlow.length === 1) {
            const [only] = inFlow
            frame.layout = {
                direction: 'row',
                gap: 0,
                padding: [only.y, round(frame.width - only.x - only.width), round(frame.height - only.y - only.height), only.x],
                align: 'start',
                justify: 'start',
                hug: { width: false, height: true }
            }
        }
        if (frame.layout) {
            frame.layout.hug.height = true
            if (frame.layout.direction === 'row') {
                inFlow.forEach((child) => (child.fill = false))
            }
        }
    }
}

/**
 * The part named `name`, e.g. a chat's messages or a layout's column, takes the height the component is given, and each
 * frame around it with it, so an instance drawn taller grows that part, e.g. a layout's on a long screen.
 */
function takeHeight(top: Layer, name: string, where = false) {
    const pathTo = (layer: Layer): Layer[] | undefined => {
        if (layer.name === name) {
            return [layer]
        }
        for (const child of layer.children.filter((candidate) => !candidate.absolute)) {
            const below = pathTo(child)
            if (below) {
                return [layer, ...below]
            }
        }
        return undefined
    }
    const path = pathTo(top)
    if (!path) {
        if (where) {
            return
        }
        throw new Error(`No part ${name} scrolls: it isn't in the component`)
    }
    // The part itself takes the height too, e.g. a chat's messages drawn as tall as they are.
    const part = path[path.length - 1]
    if (part.layout) {
        part.layout.hug.height = false
    }
    for (let index = 1; index < path.length; index++) {
        const parent = path[index - 1]
        const child = path[index]
        if (!parent.layout) {
            return
        }
        parent.layout.hug.height = false
        // Along a column it takes the room its siblings leave; across a row, the row's height, as do its siblings where
        // the row stretches them, e.g. a layout's sidebar beside its column.
        if (parent.layout.direction === 'column') {
            child.grow = true
        } else if (parent.layout.align === 'stretch') {
            parent.children.filter((candidate) => !candidate.absolute).forEach((sibling) => (sibling.fill = true))
        } else {
            child.fill = true
        }
    }
}

/**
 * Makes the part `name` take the room its row leaves, and the frames around it, up to `top`, the width they're given,
 * e.g. an audio player's position, which code's `flex: 1` lengthens as the player widens: what it holds stretches across.
 */
function takeWidth(top: Layer, name: string) {
    const pathTo = (layer: Layer): Layer[] | undefined => {
        if (layer.name === name) {
            return [layer]
        }
        for (const child of layer.children.filter((candidate) => !candidate.absolute)) {
            const below = pathTo(child)
            if (below) {
                return [layer, ...below]
            }
        }
        return undefined
    }
    const path = pathTo(top)
    if (!path) {
        throw new Error(`No part ${name} grows: it isn't in the component`)
    }
    for (let index = 1; index < path.length; index++) {
        const parent = path[index - 1]
        const child = path[index]
        if (!parent.layout) {
            return
        }
        parent.layout.hug.width = false
        if (parent.layout.direction === 'row') {
            child.grow = true
        } else {
            child.fill = true
        }
    }
    const part = path[path.length - 1]
    if (part.layout) {
        part.layout.hug.width = false
        for (const child of part.children.filter((candidate) => !candidate.absolute && candidate.kind !== 'text')) {
            child.fill = true
        }
    }
}

/**
 * Rows named `name`, e.g. a calendar's weeks, whose parts share their width alike: drawn narrower or wider, each part
 * takes its share, as code's cells shrink to fit a narrower calendar. Parts spread apart touch, as their shares hold
 * the room between them; a gap between them stays, e.g. a footer's columns of links.
 */
function shareRows(layer: Layer, name: string) {
    if (layer.layout?.direction === 'row' && (layer.name === name || new RegExp(`^${name} \\d+$`).test(layer.name))) {
        if (layer.layout.justify !== 'start') {
            layer.layout.gap = 0
        }
        layer.layout.justify = 'start'
        layer.layout.hug.width = false
        for (const child of layer.children.filter((candidate) => !candidate.absolute)) {
            child.grow = true
            if (child.ref) {
                child.ref.hug = { width: false, height: child.ref.hug?.height ?? false }
            }
        }
    }
    layer.children.forEach((child) => shareRows(child, name))
}

/**
 * A screen's blocks take the width they're given: columns don't size to their content, their parts stretch across
 * them, and their texts wrap at that width, as in the browser; rows keep their parts' own sizes.
 */
function spreadFluid(layer: Layer, inRow = false, shrinkWrapped = false) {
    const layout = layer.layout
    // A column that holds its parts at its start, each narrower than it, e.g. a footer's links, keeps their sizes.
    const inner = layer.width - (layout?.padding[1] ?? 0) - (layout?.padding[3] ?? 0)
    const inFlow = layer.children.filter((child) => !child.absolute)
    const holdsAtStart = layout?.direction === 'column' && layout.align === 'start' && inFlow.length > 0 && inFlow.every((child) => child.width < inner - 0.5)
    // A column in a row, e.g. a header's brand, sizes to its content, and one that centres its parts, e.g. a tab's icon
    // and title, keeps their sizes, as does one a column holds at its start, e.g. a footer's link, as wide as its text.
    if (layout?.direction === 'column' && !inRow && !shrinkWrapped && !holdsAtStart && layout.align !== 'center') {
        layout.hug.width = false
        for (const child of layer.children.filter((candidate) => !candidate.absolute && candidate.kind !== 'ref')) {
            child.fill = true
            if (child.kind === 'text') {
                child.textSizing = 'fixed'
                child.width = round(layer.width - layout.padding[1] - layout.padding[3])
            }
        }
        if (layout.align === 'start' && layer.children.some((child) => child.fill)) {
            layout.align = 'stretch'
        }
    } else if (layout?.direction === 'row' && layout.hug.width && ((layer.fill && !inRow) || layer.grow)) {
        // A row as wide as its container, e.g. a layout's, takes its width, as does one that grows in a row, e.g. a
        // footer's columns of links; its parts that grow take the room left. A row inside another, e.g. a header's user,
        // keeps sizing to its parts: it fills that row's height, not its width.
        layout.hug.width = false
    }
    // Parts narrower than a column that doesn't stretch them keep their sizes; one as wide as the column is stretched
    // across it, e.g. a footer's link, whose text wraps at the column's width.
    const keepsSizes = layout?.direction === 'column' && layout.align !== 'stretch'
    layer.children.forEach((child) => spreadFluid(child, layout?.direction === 'row', keepsSizes && !child.fill && child.width < inner - 0.5))
}

/**
 * A row stretched across its container whose parts are far apart, e.g. a calendar's title and its arrows, which an auto
 * margin keeps at the ends: they stay at the ends of whatever width it's given.
 */
function spreadApart(layer: Layer) {
    const layout = layer.layout
    const inFlow = layer.children.filter((child) => !child.absolute)
    // Parts that both grow take the room themselves, e.g. a footer's columns, with the gap between them.
    // Not where one is a part a design shows or hides, e.g. a menu item's shortcut: the other then has the row.
    if (layout?.direction === 'row' && layer.fill && inFlow.length === 2 && layout.gap >= 24 && layout.justify === 'start' && !inFlow.every((child) => child.grow) && !inFlow.some((child) => isPartIn(child, drafting.shown))) {
        layout.justify = 'between'
        layout.gap = 0
        layout.hug.width = false
    }
    layer.children.forEach(spreadApart)
}

/** Whether a layer is a field, e.g. an input, or holds one. */
const holdsField = (layer: Layer): boolean => !!layer.layout?.fixed || layer.children.some(holdsField)

/**
 * A component that stretches like its field: it takes its container's width, and the part that holds the field, e.g.
 * a form field's control, the room its other parts leave, with the field stretched across it.
 */
function stretchToField(top: Layer) {
    if (!top.layout) {
        return
    }
    top.layout.hug.width = false
    for (const part of top.children.filter((child) => !child.absolute && holdsField(child))) {
        part.grow = true
        if (part.layout) {
            part.layout.hug.width = false
            part.layout.align = 'stretch'
            part.children.filter((child) => !child.absolute && child.kind !== 'text').forEach((child) => (child.fill = true))
            stretchInside(part)
        }
    }
}

/** The frames deeper in that hold a field, e.g. a search's form field and its control: each takes its parent's room. */
function stretchInside(layer: Layer) {
    if (!layer.layout || layer.layout.fixed) {
        return
    }
    for (const part of layer.children.filter((child) => !child.absolute && holdsField(child))) {
        if (layer.layout.direction === 'row') {
            part.grow = true
        } else {
            part.fill = true
        }
        if (part.layout && !part.layout.fixed) {
            part.layout.hug.width = false
        }
        stretchInside(part)
    }
}

/** Whether a layer is a part of the spec's list, or another of its kind, e.g. `Label 2`. */
const isPartIn = (layer: Layer, parts: ReadonlyArray<string>) => parts.some((part) => layer.name === part || new RegExp(`^${part} \\d+$`).test(layer.name))

/** The side of a frame's padding a child reaches into, e.g. a removable tag's button, which follows no variable alone. */
const reachedInto = new WeakMap<Layer, number>()

/** The room a bare box of no size that its parts end at or are centred on takes for them, e.g. a slider's end label. */
const ANCHOR_ROOM = 160

function stacks(layer: Layer, retried = false, bare = false): boolean {
    const layout = layer.layout
    if (!layout) {
        return false
    }
    // Spread around or evenly, which a design tool's stack can't: spread apart, the room before the first and after
    // the last as its padding, e.g. a full-width tabset's tabs, so they move apart or together as it's resized.
    const spread = layer.children.filter((child) => !child.absolute)
    if ((layout.justify === 'space-around' || layout.justify === 'space-evenly') && spread.length > 1) {
        const firstPart = spread[0]
        const lastPart = spread[spread.length - 1]
        if (layout.direction === 'row') {
            layout.padding = [layout.padding[0], round(layer.width - lastPart.x - lastPart.width), layout.padding[2], round(firstPart.x)]
        } else {
            layout.padding = [round(firstPart.y), layout.padding[1], round(layer.height - lastPart.y - lastPart.height), layout.padding[3]]
        }
        layout.justify = 'between'
    }
    const [top, right, bottom, left] = layout.padding
    const row = layout.direction === 'row'
    const inFlow = layer.children.filter((child) => !child.absolute)
    // Children stretch across, except text that sizes to its words, as in a badge.
    for (const child of inFlow) {
        child.fill = layout.align === 'stretch' && !(child.kind === 'text' && child.textSizing === 'auto')
    }
    const innerCross = row ? layer.height - top - bottom : layer.width - left - right
    const startCross = row ? top : left
    const mainSize = inFlow.reduce((total, child) => total + (row ? child.width : child.height), 0) + layout.gap * (inFlow.length - 1)
    const innerMain = row ? layer.width - left - right : layer.height - top - bottom
    // A box of no size that its parts are centred on or end at, e.g. a slider's end label, a box at the track's end
    // whose text ends there: a design tool's stack lays them out from its start, so the box takes room on the side
    // they grow to, where a longer text, e.g. `£50,000` for `100`, still ends at the same place.
    const growsAlong = row ? layout.hug.width : layout.hug.height
    if (bare && !growsAlong && (layout.justify === 'end' || layout.justify === 'center') && inFlow.length && innerMain < 1 && mainSize > innerMain + 0.6) {
        const room = ANCHOR_ROOM - innerMain
        const before = layout.justify === 'end' ? room : room / 2
        if (row) {
            layer.x = round(layer.x - before)
            layer.width = round(layer.width + room)
        } else {
            layer.y = round(layer.y - before)
            layer.height = round(layer.height + room)
        }
        for (const child of layer.children) {
            if (row) {
                child.x = round(child.x + before)
            } else {
                child.y = round(child.y + before)
            }
        }
        layer.anchored = { along: row ? 'x' : 'y', at: layout.justify }
        return stacks(layer, retried, bare)
    }
    const offsets: Record<string, number> = { center: (innerMain - mainSize) / 2, end: innerMain - mainSize }
    let main = (row ? left : top) + (offsets[layout.justify] ?? 0)
    // Spread out, e.g. a select's value and its chevron: the space left over between each two.
    const between = layout.justify === 'between' && inFlow.length > 1
    const spacing = between ? (innerMain - (mainSize - layout.gap * (inFlow.length - 1))) / (inFlow.length - 1) : layout.gap
    const fits = inFlow.every((child) => {
        // Text is placed by its line box, which the browser's glyph box only approximates.
        const tolerance = child.kind === 'text' ? 1.1 : 0.6
        const size = row ? child.width : child.height
        const cross = row ? child.y : child.x
        const crossSize = row ? child.height : child.width
        const expectedCross =
            layout.align === 'center' ? startCross + (innerCross - crossSize) / 2 : layout.align === 'end' ? startCross + innerCross - crossSize : startCross
        // A part of its own size across isn't stretched, e.g. a chat message's avatar beside its taller bubble.
        if (child.fill && child.kind !== 'text' && Math.abs(crossSize - innerCross) >= tolerance && Math.abs(cross - startCross) < tolerance) {
            child.fill = false
        }
        const placed =
            Math.abs((row ? child.x : child.y) - main) < tolerance &&
            Math.abs(cross - expectedCross) < tolerance &&
            (!child.fill || Math.abs(crossSize - innerCross) < tolerance)
        main += size + spacing
        return placed
    })
    if (!fits) {
        for (const child of inFlow) {
            delete child.fill
        }
        // Parts off the row's line across, e.g. a stepper's connectors level with its steps' numbers: each in a box as
        // tall as the row, where it keeps its place, so the row can stack the boxes.
        const crossAt = (child: Layer) => (row ? child.y : child.x)
        // An icon lined up with a text's first line, e.g. an alert's, below the row's top: as tall as that line, its
        // glyph in the middle of it, as a design tool draws an icon in a box of another shape.
        const lowered = row && layout.align === 'start' ? inFlow.filter((child) => child.kind === 'icon' && crossAt(child) - startCross > 0.6) : []
        if (!retried && lowered.length) {
            const before = lowered.map((child) => ({ y: child.y, height: child.height, bindings: child.bindings }))
            for (const child of lowered) {
                child.height = round(child.height + 2 * (child.y - startCross))
                child.y = startCross
                if (child.bindings?.height) {
                    const { height: _height, ...others } = child.bindings
                    child.bindings = others
                }
            }
            if (stacks(layer, false)) {
                return true
            }
            lowered.forEach((child, index) => Object.assign(child, before[index]))
        }
        const offLine = inFlow.filter((child) => child.kind !== 'text' && !child.fill && layout.align === 'start' && Math.abs(crossAt(child) - startCross) > 0.6)
        const within = offLine.every((child) => crossAt(child) > startCross && crossAt(child) + (row ? child.height : child.width) <= startCross + innerCross + 0.6)
        if (!retried && offLine.length && within && !layer.children.some((child) => child.name.endsWith(' Box'))) {
            const children = layer.children
            layer.children = children.map((child) => {
                if (!offLine.includes(child)) {
                    return child
                }
                const box: Layer = {
                    name: `${child.name} Box`,
                    kind: 'frame',
                    x: row ? child.x : startCross,
                    y: row ? startCross : child.y,
                    width: row ? child.width : innerCross,
                    height: row ? innerCross : child.height,
                    children: [{ ...child, x: row ? 0 : round(child.x - startCross), y: row ? round(child.y - startCross) : 0, grow: false }],
                    ...(child.grow ? { grow: true } : {})
                }
                return box
            })
            if (stacks(layer, false)) {
                return true
            }
            layer.children = children
        }
        // Room before the first child, e.g. a validation message's top margin, as the frame's padding.
        // Not where something grows into that room, e.g. a divider's line before its label.
        const lead = inFlow.length && layout.justify === 'start' && !layer.children.some((child) => child.absolute && child.grow) && inFlow[0].width > 0 && inFlow[0].height > 0 ? (row ? inFlow[0].x - left : inFlow[0].y - top) : 0
        if (lead > 0.6) {
            const padding = [...layout.padding] as [number, number, number, number]
            layout.padding[row ? 3 : 0] = round(layout.padding[row ? 3 : 0] + lead)
            if (stacks(layer, retried)) {
                return true
            }
            layout.padding = padding
        }
        // Room after the last child of a frame packed at its end, e.g. a reply's bubble kept from the chat's edge in a
        // reversed row, as its padding there.
        const lastChild = inFlow[inFlow.length - 1]
        const tail = lastChild && layout.justify === 'end' ? (row ? layer.width - right - (lastChild.x + lastChild.width) : layer.height - bottom - (lastChild.y + lastChild.height)) : 0
        if (tail > 0.6) {
            const padding = [...layout.padding] as [number, number, number, number]
            layout.padding[row ? 1 : 2] = round(layout.padding[row ? 1 : 2] + tail)
            if (stacks(layer, retried)) {
                return true
            }
            layout.padding = padding
        }
        // Spacing from margins, e.g. a button's icon's, as a stack's gap, where it's even between the children.
        const spaces = inFlow.slice(1).map((child, index) => (row ? child.x - (inFlow[index].x + inFlow[index].width) : child.y - (inFlow[index].y + inFlow[index].height)))
        // Overlapping by a border at most, e.g. a button group's buttons, not laid over one another.
        if (!retried && layout.justify !== 'between' && spaces.length && spaces[0] > -2.1 && spaces.every((space) => Math.abs(space - spaces[0]) < 0.6) && Math.abs(spaces[0] - layout.gap) > 0.5) {
            const gap = layout.gap
            layout.gap = round(spaces[0])
            if (stacks(layer, true)) {
                return true
            }
            layout.gap = gap
        }
        // Uneven spacing, e.g. a field's label's margin above its input: the smallest as the gap, and the rest as the
        // padding at the end of the frame before it, or else at the start of the frame after it, e.g. a menu item's
        // title between its icon and a badge that touches it, where that's a frame with a layout of its own.
        const base = Math.max(0, Math.min(...spaces))
        const extra = spaces.map((space) => space - base)
        const laidOut = (child: Layer | undefined) => child?.kind === 'frame' && !!child.layout
        const absorbs = extra.every((space, index) => space < 0.6 || laidOut(inFlow[index]) || laidOut(inFlow[index + 1]))
        if (!retried && spaces.length && spaces.every((space) => space > -0.6) && absorbs && extra.some((space) => space >= 0.6)) {
            const before = inFlow.map((child) => ({ x: child.x, y: child.y, width: child.width, height: child.height, padding: child.layout ? ([...child.layout.padding] as [number, number, number, number]) : undefined }))
            const gap = layout.gap
            layout.gap = round(base)
            extra.forEach((space, index) => {
                const previous = inFlow[index]
                const next = inFlow[index + 1]
                if (space < 0.6) {
                    return
                }
                // Room before a part a design shows or hides, e.g. a menu item's shortcut's margin, goes with it.
                if (previous.layout && !(next?.layout && isPartIn(next, drafting.shown))) {
                    previous.layout.padding[row ? 1 : 2] = round(previous.layout.padding[row ? 1 : 2] + space)
                    if (row) {
                        previous.width = round(previous.width + space)
                    } else {
                        previous.height = round(previous.height + space)
                    }
                } else if (next?.layout) {
                    next.layout.padding[row ? 3 : 0] = round(next.layout.padding[row ? 3 : 0] + space)
                    if (row) {
                        next.x = round(next.x - space)
                        next.width = round(next.width + space)
                    } else {
                        next.y = round(next.y - space)
                        next.height = round(next.height + space)
                    }
                }
            })
            if (stacks(layer, true)) {
                return true
            }
            layout.gap = gap
            inFlow.forEach((child, index) => {
                child.x = before[index].x
                child.y = before[index].y
                child.width = before[index].width
                child.height = before[index].height
                if (child.layout && before[index].padding) {
                    child.layout.padding = before[index].padding
                }
            })
        }
        // A part that covers its parent's border, e.g. a status card's header: the column's padding as far as its
        // children reach, and the others a pixel or so inside it stretched to the same edges, so it stays a stack.
        if (!retried && !row && inFlow.length > 1 && layout.align === 'stretch') {
            const reachLeft = Math.min(...inFlow.map((child) => child.x))
            const reachRight = layer.width - Math.max(...inFlow.map((child) => child.x + child.width))
            const reachTop = inFlow[0].y
            const covers = reachLeft < left - 0.5 || reachRight < right - 0.5 || reachTop < top - 0.5
            const close = inFlow.every((child) => child.x - reachLeft <= 1.5 && layer.width - reachRight - (child.x + child.width) <= 1.5)
            if (covers && close && reachLeft >= 0 && reachRight >= 0 && reachTop >= 0) {
                const before = { padding: [...layout.padding] as [number, number, number, number], frames: inFlow.map((child) => ({ x: child.x, width: child.width })) }
                layout.padding = [round(reachTop), round(reachRight), bottom, round(reachLeft)]
                inFlow.forEach((child) => {
                    child.x = round(reachLeft)
                    child.width = round(layer.width - reachLeft - reachRight)
                })
                if (stacks(layer, true)) {
                    return true
                }
                layout.padding = before.padding
                inFlow.forEach((child, index) => Object.assign(child, before.frames[index]))
            }
        }
        // A row of parts each centred across, e.g. a tab's title and its count, rather than stretched.
        const middle = (child: Layer) => child.y + child.height / 2
        const centre = startCross + innerCross / 2
        const centred = inFlow.every((child) => Math.abs(middle(child) - centre) < 1) && inFlow.some((child) => Math.abs(child.height - innerCross) > 0.6)
        if (!retried && row && layout.align === 'stretch' && inFlow.length > 1 && centred) {
            layout.align = 'center'
            if (stacks(layer, false)) {
                return true
            }
            layout.align = 'stretch'
        }
        return false
    }
    // Room after the last child where children grow, e.g. a stepper's last step's margin, as the frame's padding: else
    // they'd grow into it.
    const last = inFlow[inFlow.length - 1]
    const trailing = last ? (row ? layer.width - right - (last.x + last.width) : layer.height - bottom - (last.y + last.height)) : 0
    if (inFlow.some((child) => child.grow) && trailing > 0.6) {
        layout.padding[row ? 1 : 2] = round(layout.padding[row ? 1 : 2] + trailing)
    }
    // And room before the first of a frame packed at its end, e.g. a reply's bubble kept from the avatars' side.
    const leading = inFlow[0] && layout.justify === 'end' ? (row ? inFlow[0].x - left : inFlow[0].y - top) : 0
    if (inFlow.some((child) => child.grow) && leading > 0.6) {
        layout.padding[row ? 3 : 0] = round(layout.padding[row ? 3 : 0] + leading)
    }
    // A last child that reaches into the padding at the end, e.g. a removable tag's button with a negative margin: the
    // padding as far as it reaches, so the frame still sizes to its content.
    const end = row ? 1 : 2
    const reached = layout.justify === 'start' && trailing < -0.6 && layout.padding[end] + trailing >= 0
    if (reached) {
        layout.padding[end] = round(layout.padding[end] + trailing)
        // It no longer follows the padding's variable alone, but the child's margin too.
        reachedInto.set(layer, end)
    }
    // A frame hugs its content where its size is its padding and its content's, unless children stretch to it.
    const along = mainSize + (row ? left : top) + (reached ? layout.padding[end] : row ? right : bottom)
    const across = Math.max(0, ...inFlow.map((child) => (row ? child.height : child.width))) + (row ? top + bottom : left + right)
    // A row whose one part is stretched to its own height, e.g. a tab's title, centres it instead, which the browser
    // draws alike: as its text grows, e.g. with a taller line, it stays in the middle, as beside a tab's badge, rather
    // than growing down from the top. The row sizes to it, so a theme's padding sizes it too, e.g. a tab's.
    const only = inFlow.length === 1 ? inFlow[0] : undefined
    const centresOnly = row && !!only?.fill && !only.grow && layout.align === 'stretch' && !!only.layout?.hug.height && Math.abs(only.height - (layer.height - top - bottom)) < 0.6
    if (centresOnly && only) {
        layout.align = 'center'
        only.fill = false
    }
    // A part stretched across a row where it's the tallest, e.g. a chat message's bubble beside its avatar, is what sizes
    // the row: it sizes to its content, and the row to it, as it grows, e.g. with a longer message. Not in a screen,
    // whose frames take its height.
    const fills = inFlow.filter((child) => child.fill)
    if (row && !drafting.screen && !centresOnly && fills.length === 1 && fills[0].layout?.hug.height && Math.abs(fills[0].height - (layer.height - top - bottom)) < 0.6) {
        fills[0].fill = false
    }
    const stretched = inFlow.some((child) => child.fill) || centresOnly
    if (layout.align === 'stretch' && (!stretched || inFlow.some((child) => !child.fill && child.kind !== 'text'))) {
        // Nothing stretches, e.g. a badge's text that sizes to its words: stretching it would wrap it at a rounding. Or
        // a part keeps its own size, e.g. a chat message's avatar: the parts that stretch fill across instead.
        layout.align = 'start'
    }
    // Parts spread apart, e.g. a calendar's title and its arrows, keep to the ends of whatever width it's given.
    const hugsMain = layout.justify !== 'between' && !(layout.cell && !row) && Math.abs(along - (row ? layer.width : layer.height)) < 0.6
    const hugsCross = (!stretched || centresOnly) && Math.abs(across - (row ? layer.height : layer.width)) < 0.6
    layout.hug = layout.fixed ? { width: false, height: false } : row ? { width: hugsMain, height: hugsCross } : { width: hugsCross, height: hugsMain }
    return true
}

/** The SVG images of the component being built, by their URLs. */
let capturedImages: Record<string, string> = {}

/**
 * The image a background shows, stretched over the element, as the kit's images keep it: a flag, not a tiled
 * pattern such as a checkerboard, which isn't drawn.
 */
function imageOf(node: CapturedNode, kit: Kit): string | undefined {
    // A picture element's own picture, e.g. a QR code's SVG, or the image it or a background shows.
    const own = node.picture ?? (node.pictureUrl ? capturedImages[node.pictureUrl] : undefined)
    if (own) {
        const ownKey = createHash('sha256').update(own).digest('hex').slice(0, 12)
        kit.images[ownKey] = own
        return ownKey
    }
    const url = /url\("([^"]+)"\)/.exec(node.style.backgroundImage ?? '')?.[1]
    const svg = url ? capturedImages[url] : undefined
    const size = node.style.backgroundSize ?? 'auto'
    const fits = ['cover', 'contain', '100% 100%'].includes(size) || node.style.backgroundRepeat === 'no-repeat' || size === 'auto'
    const tiled = node.style.backgroundRepeat !== 'no-repeat' && !['cover', 'contain', '100% 100%'].includes(size) && /\d/.test(size)
    if (!url || !svg || !fits || tiled) {
        return undefined
    }
    const key = createHash('sha256').update(svg).digest('hex').slice(0, 12)
    kit.images[key] = svg
    return key
}

/** Where a component of the kit inside another was captured, and its part there, to draw it in place if need be. */
const refSources = new WeakMap<Layer, { node: CapturedNode, part: string }>()

const TEXT_MEASURES: Array<[StyleMeasure, BoundMeasure]> = [
    ['size', 'fontSize'],
    ['lineHeight', 'lineHeight'],
    ['weight', 'fontWeight'],
    ['letterSpacing', 'letterSpacing'],
    ['transform', 'textTransform'],
    ['family', 'fontFamily']
]

/** A style's measures as the kit draws them. */
function measuresOfStyle(look: LayerStyle | TextStyle): StyleBinding['at'] {
    if ('font' in look) {
        const { size, lineHeight, weight, letterSpacing, transform, family } = look.font
        return { size, lineHeight, weight, letterSpacing, transform: transform ?? 'none', family }
    }
    return look.border ? { borderWidth: look.border.width } : {}
}

/** Texts whose font follows no variable, by component, which a theme's font then wouldn't change. */
const familyless = new Set<string>()

/** How a text's font follows theme variables, as its text style's. */
function textBindingsOf(node: CapturedNode): StyleBindings | undefined {
    const bindings: StyleBindings = {}
    for (const [measure, bound] of TEXT_MEASURES) {
        const binding = node.bindings?.[bound]
        if (binding) {
            bindings[measure] = [binding]
        }
    }
    return Object.keys(bindings).length ? bindings : undefined
}

/**
 * How a layer style follows theme variables: its border width, as its sides' does, the first that follows any; its
 * fill's and border's colours, where a component's colour variable sets them, e.g. `header-background-color`; and its
 * shadow, e.g. `card-shadow`, even where the theme has none.
 */
function layerBindingsOfStyle(node: CapturedNode, style: LayerStyle): StyleBindings | undefined {
    const bindings: StyleBindings = {}
    const width = style.border ? SIDES.map((side) => node.bindings?.[`border${side}Width`]).find(Boolean) : undefined
    if (width) {
        bindings.borderWidth = [width]
    }
    const fill = style.fills[0]
    if (node.colourVariables?.fill && fill && 'color' in fill) {
        bindings.fill = [{ variable: node.colourVariables.fill }]
    }
    if (node.colourVariables?.border && style.border && !style.border.gradient) {
        bindings.borderColor = [{ variable: node.colourVariables.border }]
    }
    if (node.bindings?.boxShadow) {
        bindings.shadow = [node.bindings.boxShadow]
    }
    return Object.keys(bindings).length ? bindings : undefined
}

const CORNERS = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'] as const
const INSETS = ['insetTop', 'insetRight', 'insetBottom', 'insetLeft'] as const

/**
 * How a frame's corners, padding and gap follow theme variables. A corner follows only where the frame has the
 * radius the browser drew, not a percentage or a pill's radius capped at half its height.
 */
function layerBindingsOf(node: CapturedNode, layer: Layer, sized: ReadonlyArray<string> = [], along?: 'row' | 'column', parentNode?: CapturedNode): LayerBindings | undefined {
    const bound = node.bindings
    if (!bound) {
        return undefined
    }
    const bindings: LayerBindings = {}
    CORNERS.forEach((corner, index) => {
        const binding = bound[`border${corner}Radius`]
        const value = node.style[`border${corner}Radius`] ?? '0'
        // A frame without corners has a radius of 0, which a theme can round, e.g. a menu item's.
        if (binding && !value.endsWith('%') && (layer.radius ?? [0, 0, 0, 0])[index] === round(px(value))) {
            bindings.radius = { ...bindings.radius, [index]: binding }
        }
    })
    // A layer placed on its own, or one whose size the theme sets where the layout places it, e.g. a progress bar's track,
    // or a pseudo-element's in a row, e.g. a page indicator's dot; one that grows, e.g. a divider's line, takes its length
    // from the row or column it's in.
    const drawnMark = node.tag[0] === ':' && !node.children.length
    const grows = drawnMark && !layer.absolute && !!layer.grow
    if (layer.absolute || isSized(node, sized, parentNode) || drawnMark) {
        if (bound.width && !(grows && along === 'row')) {
            bindings.width = bound.width
        }
        if (bound.height && !(grows && along === 'column')) {
            bindings.height = bound.height
        }
    } else if (bound.height && heldTall(node)) {
        // As tall as its minimum height, e.g. a button: its height, its parts centred in it by its layout. That's a
        // height or a size variable, e.g. control-medium-height, whose value a theme gives with what it's made of; a
        // nudge of another, e.g. a border width a control height adds, would count it twice, or show a nudge that
        // broke the minimum height.
        const terms = bound.height.terms?.filter((term) => /-(height|size)$/.test(term.variable) && !term.variable.endsWith('font-size'))
        if (!bound.height.terms) {
            bindings.height = bound.height
        } else if (terms?.length) {
            bindings.height = { ...bound.height, terms }
        }
    }
    if (layer.layout) {
        INSETS.forEach((inset, index) => {
            const binding = bound[inset]
            if (binding && reachedInto.get(layer) !== index) {
                bindings.padding = { ...bindings.padding, [index]: binding }
            }
        })
        const gap = bound[layer.layout.direction === 'row' ? 'columnGap' : 'rowGap']
        if (gap) {
            bindings.gap = gap
        }
    }
    return Object.keys(bindings).length ? bindings : undefined
}

/** What the component being drafted is: a screen, whose frames take the screen's size rather than their content's. */
const drafting = { screen: false, shown: new Array<string>() }

function draftOf(
    spec: ComponentSpec,
    node: CapturedNode,
    bandSides: ReadonlyMap<string, ReadonlySet<string>> = new Map(),
    drawingParts: ReadonlySet<string> = new Set(),
    inlineParts: ReadonlySet<string> = new Set()
): Draft {
    drafting.screen = !!spec.fluid
    drafting.shown = [...(spec.hideable ?? []), ...(spec.optional ?? [])]
    const looks: Draft['looks'] = new Map()
    const tints: Draft['tints'] = new Map()
    const sidesBanded = new Map<string, Set<string>>()
    const names = new Map<string, number>()
    const unique = (name: string) => {
        const count = (names.get(name) ?? 0) + 1
        names.set(name, count)
        return count === 1 ? name : `${name} ${count}`
    }

    // How far each element is turned, with those it's in, e.g. a popover's arrow's inner triangle with the arrow.
    const turns = new Map<CapturedNode, number>()
    const visit = (element: CapturedNode, parent: CapturedNode | undefined, parentLayer: Layer | undefined, parentPart: string | undefined): Layer => {
        const parentTurn = (parent && turns.get(parent)) ?? 0
        // A pseudo-element is placed by its styles, in its turned parent's box as it was before turning.
        const current = element.tag[0] === ':' && parent && parentTurn ? turnedWithin(element, parent, parentTurn) : element
        const turn = parentTurn + turnOf(current.style.transform)
        turns.set(current, turn)
        // A wrapper that draws nothing and holds one element in its own box is that element, e.g. a select's spans
        // around its text, or its host around its button. On a screen, an open overlay over it goes with that element,
        // e.g. a site layout's open menu; a control keeps its own frame around it and its overlay, e.g. an open select.
        const overlays = spec.fluid ? current.children.filter((child) => child.overlay) : []
        const held = current.children.filter((child) => !overlays.includes(child))
        const only = held.length === 1 ? held[0] : undefined
        // A component inside another isn't, but the root is, as it is when drafted on its own.
        if (
            only &&
            (!current.ref || !parent) &&
            !namedPart(spec, current) &&
            !current.icon &&
            current.style.position !== 'absolute' &&
            ['x', 'y', 'width', 'height'].every((key) => Math.abs(only[key as 'x'] - current[key as 'x']) < 0.5) &&
            !draws(drawingOf(current).style) &&
            drawingOf(current).bands.length === 0
        ) {
            return visit(overlays.length ? { ...only, children: [...only.children, ...overlays] } : only, parent, parentLayer, parentPart)
        }
        // Content, e.g. markdown, repeats an element with different looks: there each element is a part of its own.
        const named = partName(spec, current, parentPart, !parent)
        const name = unique(named)
        const part = spec.uniqueParts ? name : named
        const origin = { x: parent?.x ?? current.x, y: parent?.y ?? current.y }
        const base = { name, x: round(current.x - origin.x), y: round(current.y - origin.y), width: round(current.width), height: round(current.height), children: [] as Layer[] }
        if (current.tag === '#text') {
            const textStyle = textStyleOf(current)
            looks.set(name, { kind: 'text', look: textStyle, part, bindings: textBindingsOf(current) })
            if (!textStyle.typography && !current.bindings?.fontFamily) {
                familyless.add(`${spec.name} › ${part}`)
            }
            // The component's colour variable it's in, which its element's parent records.
            const follows = (current.colourVariables ?? parent?.colourVariables)?.text
            tints.set(name, { part, paint: textStyle.paint, ...(follows ? { follows } : {}) })
            const lineHeight = textStyle.font.lineHeight
            const lines = current.lines ?? 1
            const height = lineHeight * lines
            // Text wraps at its container's width, unless the container is as wide as the text, e.g. a badge's.
            const inner = parentLayer?.layout ? parentLayer.width - parentLayer.layout.padding[1] - parentLayer.layout.padding[3] : current.width
            const centred = /center|end|right/.test(current.style.textAlign ?? '') && lines === 1
            const fixed = lines > 1 || (parentLayer?.layout?.direction === 'column' && inner - current.width > 1 && !centred)
            const textLayer: Layer = {
                ...base,
                kind: 'text',
                // The line box, centred on the glyphs the browser measured.
                y: round(base.y + current.height / 2 - height / 2),
                height,
                // Capitalised words, e.g. a tree grid's headers, written so: design tools can't capitalise.
                text: current.style.textTransform === 'capitalize' ? (current.text ?? '').replace(/(^|\s)(\S)/g, (_, space: string, letter: string) => space + letter.toUpperCase()) : current.text,
                textSizing: fixed ? 'fixed' : 'auto',
                ...(fixed && parentLayer?.layout ? { width: round(parentLayer.width - parentLayer.layout.padding[1] - parentLayer.layout.padding[3]), x: parentLayer.layout.padding[3] } : {})
            }
            if (lines > 1) {
                wrapping.add(textLayer)
            }
            return textLayer
        }
        if (current.flag && !current.ref) {
            return { ...base, kind: 'flag', flag: `Flag/${current.flag.toUpperCase()}` }
        }
        if (current.icon && !current.ref) {
            const paint = paintOf(current.style.color) ?? { color: '#000000' }
            const symbol = iconSymbol(current.icon.name)
            const follows = current.colourVariables?.text
            tints.set(name, { part, paint, symbol, ...(follows ? { follows } : {}) })
            const turned = Math.round(turn) % 360
            // An icon's size, where the theme sets it, e.g. a menu item's, `menu-item-icon-width`, or a checkbox's mark, a
            // share of its box: its glyph follows it.
            // A glyph scales evenly, so where both its sides follow variables, each follows those that move both: a
            // squeeze on one side, e.g. a compacted sidebar's icon in a row its padding narrows, isn't its size.
            const { width, height } = current.bindings ?? {}
            const both = (side: Binding, other?: Binding): Binding => {
                const shared = side.terms?.filter((term) => other?.terms?.some((each) => each.variable === term.variable))
                return other?.terms && shared?.length ? { ...side, terms: shared } : side
            }
            const sizedIcon = { ...(width ? { width: both(width, height) } : {}), ...(height ? { height: both(height, width) } : {}) }
            return { ...base, kind: 'icon', icon: { symbol, paint, ...(turned ? { turn: turned } : {}) }, ...(Object.keys(sizedIcon).length ? { bindings: sizedIcon } : {}) }
        }
        // A component inside this one is an instance of its symbol, unless it's drawn in place as part of this one; the
        // root is always drawn, e.g. when a nested component is drafted on its own to check it fits its symbol.
        if (current.ref && parentLayer && !inlineParts.has(part)) {
            const { component, inputs, text, texts, icon } = current.ref
            const iconName = icon ?? current.icon?.name
            // An element that draws nothing and stretches around its one child, e.g. a user as wide as a drawer's
            // header: its symbol is at the child's box, as drafting the component on its own draws the child alone.
            const inner = current.children.length === 1 ? current.children[0] : undefined
            const { style: hostStyle, bands: hostBands } = drawingOf(current)
            const stretched = inner && inner.tag !== '#text' && !inner.icon && !draws(hostStyle) && hostBands.length === 0 && inner.width < current.width - 0.5 ? inner : undefined
            const box = stretched ?? current
            const refLayer: Layer = {
                ...base,
                ...(stretched ? { x: round(box.x - origin.x), y: round(box.y - origin.y), width: round(box.width), height: round(box.height) } : {}),
                kind: 'ref',
                ref: { component, inputs, ...(text !== undefined ? { text } : {}), ...(texts ? { texts } : {}), ...(iconName ? { icon: iconSymbol(iconName) } : {}) },
                absolute: current.style.position === 'absolute'
            }
            refSources.set(refLayer, { node: box, part })
            if (Number(current.style.flexGrow) > 0) {
                refLayer.grow = true
            }
            return refLayer
        }
        const shape = borderShapeOf(current, turn)
        if (shape) {
            const placed = !flows(current, parent) ? { absolute: true } : {}
            const look = { fills: [shape.paint], shadows: [] }
            if (!current.children.length) {
                looks.set(name, { kind: 'layer', look, part })
                return { ...base, kind: 'path', path: shape.path, ...placed }
            }
            // A shape can't hold layers, so one that holds elements, e.g. a popover's arrow its inner triangle, is
            // a frame with the shape under them.
            const shapeName = unique(`${named} Shape`)
            looks.set(shapeName, { kind: 'layer', look, part: `${part} Shape` })
            const holder: Layer = { ...base, kind: 'frame', ...placed }
            holder.children = [
                { name: shapeName, kind: 'path', path: shape.path, x: 0, y: 0, width: base.width, height: base.height, absolute: true, children: [] },
                ...current.children.map((child) => visit(child, current, holder, part))
            ]
            return holder
        }
        const { style, bands } = drawingOf(current, bandSides.get(part))
        const arc = arcOf(current, style)
        for (const band of bands) {
            sidesBanded.set(part, (sidesBanded.get(part) ?? new Set()).add(band.side))
        }
        const radius = (['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'] as const).map((corner) => round(radiusOf(current, corner))) as Layer['radius']
        const layer: Layer = {
            ...base,
            kind: 'frame',
            ...(radius?.some(Boolean) ? { radius } : {}),
            ...(!flows(current, parent) ? { absolute: true } : {}),
            ...(current.style.overflow && current.style.overflow !== 'visible' ? { clip: true } : {})
        }
        const image = imageOf(current, result)
        if (image) {
            layer.image = image
        }
        if (Number(current.style.flexGrow) > 0) {
            layer.grow = true
        }
        // A part that draws in any combination has a style in all of them, so choosing one undoes the others',
        // e.g. a pressed ghost toggle's, which draws nothing, the filled one's.
        if (draws(style) || drawingParts.has(part)) {
            looks.set(name, { kind: 'layer', look: style, part, bindings: layerBindingsOfStyle(current, style) })
        }
        placeOverlaps(current)
        const inLines = !!spec.lines?.includes(part)
        layer.layout = layoutOf(current, current.children, inLines)
        // Children are drawn in the order the browser stacks them: by z-index, then as they come.
        const z = (child: CapturedNode) => (child.style.zIndex === undefined ? 0 : Number(child.style.zIndex) || 0)
        if (current.style.position === 'fixed' && parent) {
            fixedLayers.add(layer)
            fixedZ.set(layer, z(current))
            layer.absolute = true
        }
        const drafted = current.children.map((child, index) => ({ z: z(child), index, layer: visit(child, current, layer, part) }))
        // A positioned child's z-index, kept by the layer it became, which may not be the one its visit started with.
        drafted.forEach((entry, index) => ['fixed', 'absolute'].includes(current.children[index]?.style.position ?? '') && entry.z && fixedZ.set(entry.layer, entry.z))
        layer.children = drafted.map((entry) => entry.layer)
        // Lines of a wrapping row, now a column's rows, across its width: a part an auto margin moved along its line,
        // e.g. a closable alert's actions, at the end, spans the row, keeping its content where it was.
        if (inLines && layer.layout?.direction === 'column' && wrapsLines(current, current.children.filter((child) => flows(child, current)))) {
            const [, right, , left] = layer.layout.padding
            const end = layer.width - right
            for (const child of layer.children.filter((each) => !each.absolute && each.kind === 'frame')) {
                if (child.x > left + 0.5 || Math.abs(child.x + child.width - end) > 0.5) {
                    const shift = child.x - left
                    child.children.forEach((grandchild) => (grandchild.x = round(grandchild.x + shift)))
                    child.x = left
                    child.width = round(end - left)
                }
            }
        }
        // A block button's text takes its width, e.g. a select's value, whatever it says.
        const buttonLayout = current.tag === 'button' ? layer.layout : undefined
        if (buttonLayout?.fixed) {
            for (const child of layer.children.filter((candidate) => !candidate.absolute && candidate.kind === 'text')) {
                child.grow = true
                child.textSizing = 'fixed'
                child.width = round(layer.width - buttonLayout.padding[1] - buttonLayout.padding[3])
            }
        }
        // A ring's arc over its track, e.g. a progress ring's value.
        if (arc) {
            const arcName = unique(`${named} Arc`)
            looks.set(arcName, { kind: 'layer', look: { fills: [arc.paint], shadows: [] }, part: `${part} Arc` })
            const arcLayer: Layer = { name: arcName, kind: 'path', path: arc.path, x: 0, y: 0, width: layer.width, height: layer.height, absolute: true, children: [] }
            layer.children.unshift(arcLayer)
            drafted.unshift({ z: 0, index: -1, layer: arcLayer })
        }
        // A grid of one row's widest part, where it spans the row, takes the room its `1fr` column leaves, e.g. a chat
        // form's field; one centred in it, e.g. a play button's icon, keeps its size.
        if (current.style.display === 'grid' && layer.layout?.direction === 'row') {
            const widest = layer.children.filter((child) => !child.absolute).reduce<Layer | undefined>((most, child) => (!most || child.width > most.width ? child : most), undefined)
            const inner = layer.width - layer.layout.padding[1] - layer.layout.padding[3]
            if (widest && widest.width >= inner - 0.5) {
                widest.grow = true
            }
        }
        // A fixed part that a child clipping its content let out goes beside that child, just before it, e.g. a
        // drawer's backdrop: over the page, under the drawer.
        for (const entry of [...drafted]) {
            const out = escaping.get(entry.layer) ?? []
            if (out.length) {
                out.forEach((escaped) => Object.assign(escaped, { x: round(escaped.x + entry.layer.x), y: round(escaped.y + entry.layer.y), absolute: true }))
                // In the stacking of the part it belongs to, e.g. a drawer's backdrop goes where the drawer does.
                out.forEach((escaped) => fixedZ.set(escaped, Math.max(fixedZ.get(escaped) ?? 0, fixedZ.get(entry.layer) ?? entry.z)))
                const at = layer.children.indexOf(entry.layer)
                layer.children.splice(at, 0, ...out)
                drafted.splice(drafted.indexOf(entry), 0, ...out.map((escaped) => ({ z: entry.z, index: entry.index, layer: escaped })))
            }
        }
        if (layer.clip) {
            const out = layer.children.filter((child) => fixedLayers.has(child))
            if (out.length) {
                escaping.set(layer, out)
                layer.children = layer.children.filter((child) => !out.includes(child))
                drafted.splice(0, drafted.length, ...drafted.filter((entry) => !out.includes(entry.layer)))
            }
        }
        // A fixed part over a fixed sibling of the frame it's in, e.g. an open drawer over a fixed header, is drawn over it:
        // beside it, in front, where a design tool's order can put it.
        const front = Math.max(-Infinity, ...drafted.filter((entry) => entry.layer.absolute && entry.z > 0 && layer.children.includes(entry.layer)).map((entry) => entry.z))
        if (front > -Infinity) {
            for (const holder of layer.children.filter((child) => !child.absolute)) {
                const over = holder.children.filter((child) => (fixedZ.get(child) ?? 0) > front)
                if (over.length) {
                    holder.children = holder.children.filter((child) => !over.includes(child))
                    over.forEach((lifted) => Object.assign(lifted, { x: round(lifted.x + holder.x), y: round(lifted.y + holder.y) }))
                    layer.children.push(...over)
                    drafted.push(...over.map((lifted) => ({ z: fixedZ.get(lifted) ?? 0, index: drafted.length, layer: lifted })))
                }
            }
        }
        // A reversed row or column, e.g. a chat's reply, lists its children as they show.
        if (layer.layout && current.style.flexDirection?.endsWith('-reverse') && ['flex', 'inline-flex'].includes(current.style.display ?? '')) {
            layer.children.reverse()
        }
        // As do parts a CSS `order` shows in another order than the markup's, e.g. a header's folded menu button after
        // its actions: listed along the row or column where they show.
        if (layer.layout && ['flex', 'inline-flex'].includes(current.style.display ?? '') && !current.style.flexWrap?.startsWith('wrap')) {
            const along = layer.layout.direction === 'row' ? 'x' : 'y'
            const inFlow = layer.children.filter((child) => !child.absolute)
            const shown = [...inFlow].sort((a, b) => a[along] - b[along])
            if (shown.some((child, index) => child !== inFlow[index])) {
                let next = 0
                layer.children = layer.children.map((child) => (child.absolute ? child : shown[next++]))
            }
        }
        // An inline element of one line of text, e.g. a toast's title, is as tall as its line, as its block lays it out,
        // not as its glyphs: else a column can't stack it.
        const lineBox = Math.max(0, ...layer.children.map((child) => (child.kind === 'text' ? child.height : 0)))
        if (current.style.display === 'inline' && layer.children.length && layer.children.every((child) => child.kind === 'text' && !wrapping.has(child)) && lineBox > layer.height) {
            const y = round(layer.y + layer.height / 2 - lineBox / 2)
            layer.children.forEach((child) => (child.y = round(child.y + layer.y - y)))
            layer.y = y
            layer.height = lineBox
        }
        // A shadow on a part that draws nothing else, over its parent's box that does, e.g. a layout header's bar: the
        // parent's, as a design tool draws a shadow only under what a layer draws.
        const own = looks.get(name)
        for (const child of layer.children) {
            const childLook = looks.get(child.name)
            const sameBox = Math.abs(child.x) < 0.5 && Math.abs(child.y) < 0.5 && Math.abs(child.width - layer.width) < 0.5 && Math.abs(child.height - layer.height) < 0.5
            if (own?.kind !== 'layer' || childLook?.kind !== 'layer' || child.kind !== 'frame' || !sameBox) {
                continue
            }
            const [parentStyle, childStyle] = [own.look as LayerStyle, childLook.look as LayerStyle]
            if (childStyle.shadows.length && !childStyle.fills.length && !childStyle.border && parentStyle.fills.length && !parentStyle.shadows.length) {
                parentStyle.shadows = childStyle.shadows
                childStyle.shadows = []
                if (childLook.bindings?.shadow) {
                    own.bindings = { ...own.bindings, shadow: childLook.bindings.shadow }
                    delete childLook.bindings.shadow
                }
                if (!draws(childStyle)) {
                    looks.delete(child.name)
                }
            }
        }
        // A part at a share of its parent's width scales with it, which a design tool does outside a stack only.
        for (const child of layer.children) {
            if (spec.relative?.some((relative) => child.name === relative || new RegExp(`^${relative} \\d+$`).test(child.name))) {
                child.relative = true
                delete layer.layout
                // A design tool doesn't lay out a stack its share resizes: what it centres floats at its middle instead,
                // e.g. a progress bar's value in its fill.
                if (child.layout && child.layout.direction === 'row' && child.layout.justify === 'center') {
                    delete child.layout
                    child.children.filter((grandchild) => !grandchild.absolute).forEach((grandchild) => (grandchild.floats = true))
                }
            }
            if (spec.floats?.some((floating) => child.name === floating || child.name.startsWith(`${floating} `))) {
                child.floats = true
            }
        }
        // A box that draws nothing and clips nothing, e.g. a label's anchor, can take room it doesn't show.
        if (layer.layout && !stacks(layer, false, !layer.clip && looks.get(layer.name)?.kind !== 'layer')) {
            delete layer.layout
        }
        showCoveredBands(layer, looks)
        drawLastOnTop(layer, new Map(drafted.map((entry) => [entry.layer, current.children[entry.index]])), looks)
        // A row of icons whose size the theme sets, e.g. a tab's icon box, sizes to them, as the browser's does: an icon
        // has a height of its own, which a row's stretch doesn't change, so a theme's smaller icons don't stretch to it.
        const rowParts = layer.children.filter((child) => !child.absolute)
        if (layer.layout?.direction === 'row' && layer.layout.align === 'stretch' && rowParts.length && rowParts.every((child) => child.kind === 'icon' && child.bindings?.height)) {
            layer.layout.align = 'center'
            layer.layout.hug.height = true
            rowParts.forEach((child) => delete child.fill)
        }
        // In a stack the order is the layout; else children are reordered as they're stacked, e.g. a form field's
        // addons over its input.
        if (!layer.layout) {
            layer.children = drafted.sort((a, b) => a.z - b.z || a.index - b.index).map((entry) => entry.layer)
        }
        if (!layer.layout) {
            mergeMeetingLines(layer, looks)
        }
        const layerBindings = layerBindingsOf(current, layer, spec.sized, parentLayer?.layout?.direction, parent)
        if (layerBindings) {
            layer.bindings = layerBindings
        }
        // Bands under the element's content, as the browser paints a border under its children, e.g. a tabset's line
        // under the active tab's, over its fill; clipped to its corners where they run along a rounded edge, e.g. a
        // round button group's first toggle's divider, which would stand out past its curve.
        const bandLayers: Layer[] = []
        for (const band of bands) {
            const bandName = unique(`${part} ${title(band.side)}`)
            const horizontal = band.side === 'top' || band.side === 'bottom'
            const sizeBinding = current.bindings?.[`border${title(band.side)}Width` as BoundMeasure]
            const r = layer.radius ?? [0, 0, 0, 0]
            const bandRadius: Layer['radius'] =
                band.side === 'top' ? [r[0], r[1], 0, 0] : band.side === 'bottom' ? [0, 0, r[2], r[3]] : band.side === 'left' ? [r[0], 0, 0, r[3]] : [0, r[1], r[2], 0]
            if (bandRadius.some((corner) => corner > band.size)) {
                layer.clip = true
            }
            bandLayers.push({
                name: bandName,
                kind: 'frame',
                x: band.side === 'right' ? round(current.width - band.size - (band.offset ?? 0)) : band.side === 'left' ? (band.offset ?? 0) : 0,
                y: band.side === 'bottom' ? round(current.height - band.size - (band.offset ?? 0)) : band.side === 'top' ? (band.offset ?? 0) : 0,
                width: horizontal ? round(current.width) : band.size,
                height: horizontal ? band.size : round(current.height),
                ...(bandRadius.some(Boolean) ? { radius: bandRadius.map((corner) => Math.min(corner, band.size)) as Layer['radius'] } : {}),
                // As thick as its border, e.g. an accent alert's, which follows `alert-border-radius`.
                ...(sizeBinding ? { bindings: horizontal ? { height: sizeBinding } : { width: sizeBinding } } : {}),
                absolute: true,
                band: true,
                children: []
            })
            // Its own side's, e.g. a grouped button's divider, which can follow another variable than its other sides.
            const colour = current.colourVariables?.[BAND_BORDERS[band.side]] ?? current.colourVariables?.border
            looks.set(bandName, {
                kind: 'layer',
                look: { fills: [band.paint], shadows: [] },
                part: `${part} ${title(band.side)}`,
                ...(colour ? { bindings: { fill: [{ variable: colour }] } } : {})
            })
        }
        layer.children.push(...bandLayers)
        return layer
    }
    const top = visit(node, undefined, undefined, undefined)
    // A component wider than its content takes its container's width, e.g. a list item or a form field: it doesn't
    // size to its content, whatever its content's sizes add up to.
    if (top.layout && node.contentWidth !== undefined && node.width - node.contentWidth > 0.6) {
        top.layout.hug.width = false
    }
    // Room after a root column's last part, e.g. a dialog's card's margin, as its padding: it's as tall as its
    // content then, and grows with it. Not after text, where it's a minimum height, e.g. an alert's.
    const flowing = top.children.filter((child) => !child.absolute)
    const last = flowing[flowing.length - 1]
    // Below a box on a line of its own, e.g. a checkbox's label in its host, the room is the line's, under the box's
    // baseline, which an inline host doesn't have: it's as tall as the box, as code lays it out.
    const flowingNodes = node.children.filter((child) => flows(child, node))
    const onLine = node.style.display === 'block' && flowing.length === 1 && flowingNodes.length === 1 && (flowingNodes[0].style.display ?? '').startsWith('inline-')
    if (top.layout && top.layout.direction === 'column' && top.layout.justify === 'start' && !top.layout.fixed && !top.layout.hug.height && last && last.kind !== 'text') {
        const room = top.height - top.layout.padding[2] - (last.y + last.height)
        if (room > 0.5 && Math.abs(flowing[0].y - top.layout.padding[0]) < 0.6) {
            if (onLine) {
                top.height = round(top.height - room)
            } else {
                top.layout.padding[2] = round(top.layout.padding[2] + room)
            }
            top.layout.hug.height = true
        }
    }
    // A screen shows what's in the window, e.g. not the end of a drawer taller than it.
    spreadApart(top)
    if (spec.fluid) {
        spreadFluid(top)
        top.clip = true
    }
    hugInHuggingRows(top)
    growOnlyWithRoom(top)
    for (const part of spec.wraps ?? []) {
        wrapIn(top, part)
    }
    for (const part of spec.wrapsAsDrawn ?? []) {
        wrapAsDrawn(top, part, spec.scrolls)
    }
    if (spec.scrolls) {
        takeHeight(top, spec.scrolls)
    }
    if (spec.takesHeight) {
        takeHeight(top, spec.takesHeight, true)
    }
    for (const part of spec.grows ?? []) {
        takeWidth(top, part)
    }
    for (const rows of spec.shares ?? []) {
        shareRows(top, rows)
    }
    for (const [overlay, host] of Object.entries(spec.hangs ?? {})) {
        hangFrom(top, overlay, host)
    }
    if (spec.stretches && top.layout) {
        stretchToField(top)
    }
    // A container for a design's own content, e.g. a layout's footer, resizes freely, its parts with it.
    if (spec.container && top.layout) {
        top.layout.hug = { width: false, height: false }
        for (const child of top.children.filter((candidate) => !candidate.absolute)) {
            child.fill = true
            child.grow = true
        }
    }
    // The root is the symbol itself, never placed on its own, even where it's an overlay, e.g. a spinner's.
    delete top.absolute
    return { layer: top, looks, tints, bandSides: sidesBanded }
}

// ---- Comparing combinations ----

/** A text style's colour as it reads in its name: as typography's, else its variable's, e.g. `Basic 800`. */
function colourLabel(look: TextStyle): string {
    const variable = look.paint.variable
    const colour = variable ? TYPOGRAPHY_COLOURS[variable] ?? variable.replace(/^(Palette|State|Text)\//, '').split('/').join(' ') : look.paint.color
    return look.shadows.length ? `${colour} Shadow` : colour
}

function labelOf(spec: ComponentSpec, input: string, value: unknown): string {
    const label = spec.labels?.[input]?.[String(value)]
    if (label !== undefined) {
        return label
    }
    // A symbol input that changes a style reads as it does in the symbol's name, e.g. `Closable`.
    if (spec.symbol[input] && !spec.style.includes(input)) {
        return spec.symbol[input](value)
    }
    return String(value).split('-').map(title).join(' ')
}

/** The layer of a tree with the name, if any. */
function layerNamed(layer: Layer | undefined, name: string): Layer | undefined {
    if (!layer || layer.name === name) {
        return layer
    }
    for (const child of layer.children) {
        const found = layerNamed(child, name)
        if (found) {
            return found
        }
    }
    return undefined
}

/**
 * An overlay of the root's, e.g. a site's open menu, kept under the part it opens from, e.g. its menu button: the way to
 * that part by names, and where the overlay is from its bottom, and from its end where their ends line up.
 */
function hangFrom(top: Layer, overlayName: string, hostName: string): void {
    const overlay = top.children.find((child) => child.absolute && child.name === overlayName)
    // The way down to the part, with where each frame on it is in the root.
    const pathTo = (layer: Layer, x: number, y: number, names: string[]): { names: string[], x: number, y: number, layer: Layer } | undefined => {
        for (const child of layer.children) {
            const at = { x: x + child.x, y: y + child.y }
            if (child.name === hostName) {
                return { names: [...names, child.name], ...at, layer: child }
            }
            const found = child !== overlay ? pathTo(child, at.x, at.y, [...names, child.name]) : undefined
            if (found) {
                return found
            }
        }
        return undefined
    }
    const host = pathTo(top, 0, 0, [])
    if (!overlay || !host) {
        return
    }
    const hostEnd = host.x + host.layer.width
    const end = Math.abs(overlay.x + overlay.width - hostEnd) < 0.5
    overlay.hangs = { from: host.names, x: round(end ? overlay.x + overlay.width - hostEnd : overlay.x - host.x), y: round(overlay.y - (host.y + host.layer.height)), end }
}

/** A layer tree's icons' symbols, by their layers' names. */
function iconsOf(layer: Layer | undefined, icons = new Map<string, string>()): Map<string, string> {
    if (layer?.icon) {
        icons.set(layer.name, layer.icon.symbol)
    }
    layer?.children.forEach((child) => iconsOf(child, icons))
    return icons
}

/** The names of a layer tree's texts in parts drawn hidden, e.g. a menu item's shortcut. */
function hiddenTexts(layer: Layer, hidden = false, found = new Set<string>()): Set<string> {
    const inHidden = hidden || !!layer.hidden
    if (inHidden && layer.kind === 'text') {
        found.add(layer.name)
    }
    layer.children.forEach((child) => hiddenTexts(child, inHidden, found))
    return found
}

/** A layer tree's texts, by their layers' names. */
function textsOf(layer: Layer | undefined, texts = new Map<string, string>()): Map<string, string> {
    if (layer?.kind === 'text' && layer.text !== undefined) {
        texts.set(layer.name, layer.text)
    }
    layer?.children.forEach((child) => textsOf(child, texts))
    return texts
}

/** Differences in layout between two drafts of one symbol, as paths, or none. */
function layoutDifferences(a: Layer, b: Layer, path = a.name, resized = false, reflowed = false, centred = false, parent?: Layer): string[] {
    const differences: string[] = []
    // A part drawn hidden that the other hasn't, e.g. a menu item's shortcut where a menu's item shows none, is as though
    // it weren't there.
    const children = a.children.filter((child) => !child.hidden || b.children.some((other) => other.name === child.name))
    if (a.kind !== b.kind || children.length !== b.children.length) {
        return [`${path}: ${a.kind}/${children.length} vs ${b.kind}/${b.children.length}`]
    }
    // An instance with another text, in a row that sizes to its content, e.g. a button's label, lays its row out again:
    // the row's width and its children's places along it follow the text.
    // So does a column that sizes to its one line of text, e.g. a badge's count.
    const textColumn = a.layout?.direction === 'column' && a.children.filter((child) => !child.absolute).every((child) => child.kind === 'text' && child.textSizing === 'auto')
    const reflows = resized && path === a.name && (a.layout?.direction === 'row' || textColumn) && !!a.layout?.hug.width
    for (const property of ['x', 'y', 'width', 'height'] as const) {
        // An instance drawn larger or smaller than its symbol, where the symbol doesn't hug its content, e.g. a
        // full-width input, lays out alike if its text starts where it did: a text that sizes to its words needn't match.
        const sized = property === 'width' || property === 'height'
        // Nor need a part that sizes to its content, e.g. a step's label, where the text is another.
        // Nor a layer placed over its parent that spans half of it or more, e.g. a tab's underline: it's pinned to both
        // sides, so it stretches with it.
        const spans = !!a.absolute && !!parent && a[property] >= (property === 'width' ? parent.width : parent.height) / 2 - 0.5
        // A text that sizes to its words, or one that takes the room it's given, e.g. a textarea's value, needn't either.
        const textSizes = a.kind === 'text' && (a.textSizing === 'auto' || !!a.grow || !!a.fill)
        // Nor a part that takes the room its row leaves, e.g. a menu item's title beside a shortcut drawn hidden.
        const grows = !!a.grow && (parent?.layout?.direction === 'row' ? property === 'width' : property === 'height')
        const stretched = resized && sized && (path === a.name ? !a.layout?.hug?.[property] : textSizes || !!a.layout?.hug?.[property] || spans || grows)
        // A text centred across its row, e.g. a calendar cell's day, starts where its words' width puts it.
        const centredText = centred && property === 'x' && ((a.kind === 'text' && a.textSizing === 'auto') || !!a.layout?.hug?.width)
        const followsText = (reflows && property === 'width') || (reflowed && property === 'x') || centredText
        if (!stretched && !followsText && Math.abs(a[property] - b[property]) > 0.6) {
            differences.push(`${path}.${property}: ${a[property]} vs ${b[property]}`)
        }
    }
    // Children by their names, as their order can change with how they're stacked, e.g. a raised toggle's.
    children.forEach((child, index) => {
        const other = b.children.find((candidate) => candidate.name === child.name) ?? b.children[index]
        const centres = !!a.layout && (a.layout.direction === 'row' ? a.layout.justify === 'center' : a.layout.align === 'center')
        differences.push(...layoutDifferences(child, other, `${path}/${child.name}`, resized, reflows, centres, a))
    })
    return differences
}

/**
 * Marks the parts a design shows or hides, `hideable` and `optional`, the optional ones hidden; a part code drops its row's
 * end padding with, `endRoom`, takes that padding, with what it follows, so hiding it drops it too, e.g. a radio's room
 * after its text.
 */
function markShown(spec: ComponentSpec, layer: Layer, looks: Draft['looks']) {
    const hideable = [...(spec.hideable ?? []), ...(spec.optional ?? [])]
    // A text that is the part, in a box that draws nothing and only holds it, e.g. an alert's title in its element, is
    // the part alone, in the box's place, so hiding it leaves nothing behind.
    layer.children = layer.children.map((child) => {
        const [text] = child.children
        const bare = child.kind === 'frame' && child.children.length === 1 && !looks.has(child.name) && !child.bindings && (child.layout?.padding ?? [0, 0, 0, 0]).every((side) => side === 0)
        return bare && text.kind === 'text' && isPartIn(text, hideable)
            ? { ...text, x: child.x, y: round(child.y + text.y), width: child.width, textSizing: 'fixed', fill: child.fill, grow: child.grow }
            : child
    })
    for (const child of layer.children) {
        if (isPartIn(child, hideable)) {
            child.hideable = true
            if (isPartIn(child, spec.optional ?? [])) {
                child.hidden = true
            }
            // A box that only holds its text, in a row that grows with its content, e.g. a tooltip's shortcut after its
            // text: it grows with its text too, as a design changes it.
            const [text] = child.children
            if (!child.layout && child.kind === 'frame' && child.children.length === 1 && text.kind === 'text' && text.textSizing === 'auto' && layer.layout?.direction === 'row' && layer.layout.hug.width) {
                child.layout = { direction: 'column', gap: 0, padding: [0, 0, 0, 0], align: 'start', justify: 'start', hug: { width: true, height: true } }
                text.x = 0
                text.y = 0
            }
        }
        const inFlow = layer.children.filter((each) => !each.absolute)
        const row = layer.layout
        if (isPartIn(child, spec.endRoom ?? []) && row?.direction === 'row' && child.layout && inFlow.at(-1) === child && row.padding[1] > 0) {
            const room = row.padding[1]
            child.layout.padding[1] = round(child.layout.padding[1] + room)
            child.width = round(child.width + room)
            row.padding[1] = 0
            const binding = layer.bindings?.padding?.[1]
            if (binding && layer.bindings?.padding) {
                child.bindings = { ...child.bindings, padding: { ...child.bindings?.padding, 1: binding } }
                delete layer.bindings.padding[1]
            }
        }
        overhangEnd(spec, layer, child)
        markShown(spec, child, looks)
    }
}

/**
 * A root whose one part, stretched across it, is as wide as its content and holds a part drawn hidden, e.g. a tooltip's
 * text and its shortcut: it's as wide as that part, so as wide as its content without what's hidden, as code draws it
 * without, and it grows as a design shows it.
 */
function hugAroundHidden(top: Layer) {
    const layout = top.layout
    const inFlow = top.children.filter((child) => !child.absolute)
    const [only] = inFlow
    const holdsHidden = (layer: Layer): boolean => layer.children.some((child) => !!child.hidden || holdsHidden(child))
    if (layout?.direction !== 'column' || layout.hug.width || inFlow.length !== 1 || !only.layout?.hug.width || !holdsHidden(only)) {
        return
    }
    if (Math.abs(layout.padding[1] + layout.padding[3] + only.width - top.width) > 0.6) {
        return
    }
    layout.hug.width = true
    layout.align = 'start'
    delete only.fill
}

/**
 * A part drawn hidden at a row's end whose one component runs past it into the row's end padding, e.g. a plain alert's
 * ghost action, its label lined up with the text's edge: a row of its own that grows with its component, as wide as it,
 * with the row's end padding less what it runs past, and the part before it as much more room at its end, so the text
 * keeps its edge while the part is hidden. That room stands for the gap between them, as near as it can, which is what
 * a design tool's stack can't make smaller than none.
 */
function overhangEnd(spec: ComponentSpec, row: Layer, part: Layer) {
    const layout = row.layout
    const inFlow = row.children.filter((each) => !each.absolute)
    const [inside] = part.children
    const before = inFlow.at(-2)
    if (!isPartIn(part, spec.optional ?? []) || layout?.direction !== 'row' || inFlow.at(-1) !== part || part.layout || part.children.length !== 1 || !before?.layout) {
        return
    }
    const overhang = round(inside.x + inside.width - part.width)
    if (Math.abs(inside.x) > 0.5 || overhang < 0.5 || overhang > layout.padding[1]) {
        return
    }
    part.layout = { direction: 'row', gap: 0, padding: [0, 0, 0, 0], align: 'center', justify: 'start', hug: { width: true, height: false } }
    part.width = inside.width
    part.x = round(part.x)
    layout.padding[1] = round(layout.padding[1] - overhang)
    delete row.bindings?.padding?.[1]
    before.layout.padding[1] = round(before.layout.padding[1] + overhang)
    // The gap the room before it stands for, where they're the row's only parts.
    const gap = inFlow.length === 2 ? Math.min(layout.gap, overhang) : 0
    layout.gap = round(layout.gap - gap)
    if (gap) {
        delete row.bindings?.gap
    }
    before.width = round(before.width + gap)
    narrow(before, overhang - gap, before.layout.direction)
}

/** A layer's parts that take its width, e.g. a column's texts, made narrower by as much as it gave its padding. */
function narrow(layer: Layer, by: number, direction: 'row' | 'column') {
    for (const child of layer.children.filter((each) => !each.absolute && (direction === 'row' ? each.grow : each.fill))) {
        child.width = round(child.width - by)
        if (child.layout) {
            narrow(child, by, child.layout.direction)
        }
    }
}

/** How a component of the kit inside another is placed: its symbol and the overrides that give it its look. */
type Resolver = (inputs: Record<string, string>, text?: string, icon?: string, texts?: string[]) => { symbol: string, overrides: Starter['overrides'], layer: Layer } | undefined

/** The layers in a tree that are components of the kit, not inside one another. */
function refsOf(layer: Layer, found: Layer[] = []): Layer[] {
    if (layer.kind === 'ref') {
        found.push(layer)
    }
    layer.children.forEach((child) => refsOf(child, found))
    return found
}

function build(component: string, spec: ComponentSpec, captured: Captured[], kit: Kit, known: ReadonlyMap<string, Resolver>): Omit<KitComponent, 'follows'> & { resolve: Resolver } {
    const symbolInputs = Object.keys(spec.symbol)
    // Drafted twice: a part gets a band on every side it has one in any combination, so its symbol has one structure,
    // and a style in every combination where it draws in any.
    // The parts drawn in place are each variant's own, e.g. a phone's compact steps, which a laptop's stepper doesn't
    // share; the symbols of a variant share their structure, e.g. a form field's with an icon at either end.
    const variantInputs = [...new Set((spec.variants ?? []).flatMap((variant) => variant.split('&').map((pair) => pair.split('=')[0])))]
    const symbolOf = (capture: Captured) => keyOf(variantInputs.map((input) => capture.inputs[input]))
    const draftAll = (inline: ReadonlyMap<string, ReadonlySet<string>>) => {
        const inlineParts = (capture: Captured) => inline.get(symbolOf(capture)) ?? new Set<string>()
        const bandSides = new Map<string, Set<string>>()
        const drawingParts = new Set<string>()
        for (const capture of captured) {
            const first = draftOf(spec, capture.node, new Map(), new Set(), inlineParts(capture))
            for (const [part, sides] of first.bandSides) {
                sides.forEach((side) => bandSides.set(part, (bandSides.get(part) ?? new Set()).add(side)))
            }
            first.looks.forEach(({ kind, part }) => kind === 'layer' && drawingParts.add(part))
        }
        return captured.map((capture) => {
            const draft = draftOf(spec, capture.node, bandSides, drawingParts, inlineParts(capture))
            markShown(spec, draft.layer, draft.looks)
            hugAroundHidden(draft.layer)
            return { capture, draft }
        })
    }
    // Components of the kit inside this one are instances of their symbols, with the look they had, where the symbol
    // lays out as the component did; else they're drawn in place, e.g. an input a form field pads for its icons.
    const resolveAll = (drafts: ReturnType<typeof draftAll>) => {
        const found = new Map<string, Map<string, string>>()
        for (const { capture, draft } of drafts) {
            for (const layer of refsOf(draft.layer)) {
                const resolver = layer.ref && known.get(layer.ref.component)
                const resolved = layer.ref && resolver?.(layer.ref.inputs, layer.ref.text, layer.ref.icon, layer.ref.texts)
                const source = refSources.get(layer)
                if (!layer.ref || !resolved || !source) {
                    continue
                }
                const inPlace = draftOf(COMPONENTS[layer.ref.component], source.node).layer
                if (layoutDifferences(resolved.layer, inPlace, resolved.layer.name, true).length) {
                    const symbol = symbolOf(capture)
                    found.set(symbol, (found.get(symbol) ?? new Map<string, string>()).set(source.part, layer.ref.component))
                }
                layer.ref.symbol = resolved.symbol
                if (resolved.layer.layout) {
                    layer.ref.hug = { ...resolved.layer.layout.hug }
                }
                layer.ref.overrides = resolved.overrides
            }
        }
        return found
    }
    let entries = draftAll(new Map())
    const misfits = resolveAll(entries)
    if (misfits.size) {
        entries = draftAll(new Map([...misfits].map(([symbol, misfit]) => [symbol, new Set(misfit.keys())])))
        resolveAll(entries)
    }
    // Rows of symbols as tall as their content, stretched across the row, drawn at the symbols' own height, which a
    // design tool's stack lets the row grow with, e.g. a bar's tabs in a theme with taller ones.
    const ownHeights = (layer: Layer) => {
        const inFlow = layer.children.filter((child) => !child.absolute)
        if (
            spec.ownHeights?.includes(layer.name) &&
            layer.layout?.direction === 'row' &&
            layer.layout.align === 'stretch' &&
            inFlow.length > 0 &&
            inFlow.every((child) => child.kind === 'ref' && child.ref?.hug?.height && Math.abs(child.height - inFlow[0].height) < 0.5)
        ) {
            layer.layout.align = 'start'
            layer.layout.hug.height = true
            inFlow.forEach((child) => (child.fill = false))
        }
        layer.children.forEach(ownHeights)
    }
    entries.forEach(({ draft }) => ownHeights(draft.layer))
    // A part of the kit's with no symbol for its inputs would be drawn as no symbol at all: the kit's captures lack it.
    const unresolved = entries.flatMap(({ draft }) => refsOf(draft.layer)).filter((layer) => layer.ref && known.has(layer.ref.component) && !layer.ref.symbol)
    if (unresolved.length) {
        throw new Error(`${component}: no ${unresolved[0].ref?.component} symbol for ${[...new Set(unresolved.map((layer) => `${layer.name} ${JSON.stringify(layer.ref?.inputs)}`))].join('; ')}; capture one`)
    }
    // Components drawn in place keep their own styles where they look the same, e.g. a form field's input.
    // A component whose every element is a part of its own, e.g. a chart's sample cards, shares its own styles too,
    // so cards that look alike are one style, not `Chart Card 2`, `3` and `4`.
    const owners = [
        ...[...new Set([...[...misfits.values()].flatMap((misfit) => [...misfit.values()]), ...(spec.sharesStyles ? [spec.sharesStyles] : [])])].map((key) => COMPONENTS[key].name),
        ...(spec.uniqueParts ? [spec.name] : [])
    ]
    // One that follows other colour variables isn't the same, e.g. a header's actions' divider, which looks like a
    // tabset's line but follows `actions-divider-color`: a theme can set them apart.
    const sameColours = (name: string, bindings: StyleBindings | undefined) =>
        (['fill', 'borderColor'] as const).every((measure) => {
            const own = (bindings?.[measure] ?? []).map((binding) => binding.variable)
            const theirs = new Set((kit.styleBindings[name]?.follows[measure] ?? []).map((binding) => binding.variable))
            return own.every((variable) => theirs.has(variable))
        })
    const reuse = (kind: 'layer' | 'text', look: LayerStyle | TextStyle, bindings?: StyleBindings): string | undefined => {
        const store: Record<string, LayerStyle | TextStyle> = kind === 'layer' ? kit.layerStyles : kit.textStyles
        const wanted = keyOf(look)
        return Object.keys(store).find(
            (name) =>
                owners.some((owner) => name.startsWith(`${owner}/`) || name.startsWith(`${owner} `)) && keyOf(store[name]) === wanted && sameColours(name, bindings)
        )
    }
    // An empty label leaves its input out of the name, e.g. a closed select's state.
    const symbolName = (inputs: Record<string, unknown>) =>
        [spec.name, ...symbolInputs.map((input) => spec.symbol[input](inputs[input]))].filter(Boolean).join('/')

    // Every look a part has, by the combination it was captured in: a style is named by the inputs that change it.
    const parts = new Map<string, { kind: 'layer' | 'text', looks: Array<{ inputs: Record<string, unknown>, look: LayerStyle | TextStyle, bindings?: StyleBindings }> }>()
    for (const { capture, draft } of entries) {
        for (const { kind, look, part, bindings } of draft.looks.values()) {
            const entry = parts.get(part) ?? { kind, looks: [] }
            entry.looks.push({ inputs: capture.inputs, look, bindings })
            parts.set(part, entry)
        }
    }
    const register = (kind: 'layer' | 'text', name: string, look: LayerStyle | TextStyle, combination: Record<string, unknown>, bindings?: StyleBindings) => {
        const store = (kind === 'layer' ? kit.layerStyles : kit.textStyles) as Record<string, LayerStyle | TextStyle>
        if (store[name] && keyOf(store[name]) !== keyOf(look)) {
            throw new Error(`${component}: the style "${name}" looks different in ${keyOf(combination)}; an input that changes it is missing from its name`)
        }
        store[name] = look
        bindStyle(name, look, bindings)
    }
    /** Adds every way a style's measures follow the theme, e.g. a label's text case in each appearance. */
    const bindStyle = (name: string, look: LayerStyle | TextStyle, bindings: StyleBindings | undefined) => {
        for (const [measure, list] of Object.entries(bindings ?? {}) as Array<[StyleMeasure, Binding[]]>) {
            const merged = (kit.styleBindings[name] ??= { at: measuresOfStyle(look), follows: {} })
            const listed = (merged.follows[measure] ??= [])
            listed.push(...list.filter((binding) => !listed.some((other) => keyOf(other) === keyOf(binding))))
        }
    }
    // Style inputs read first in a style's name, e.g. Select/Outline/Basic/Default, then those that only make symbols.
    const allInputs = [...new Set([...spec.style, ...symbolInputs])]
    const styleNames = new Map<string, (combination: Record<string, unknown>, look: LayerStyle | TextStyle) => string>()
    for (const [part, { kind, looks: allLooks }] of parts) {
        // Typography text styles have names of their own, so a part's own styles are named by what changes them alone.
        const own = allLooks.filter(({ look }) => !(look as TextStyle).typography && !(look as TextStyle).shared)
        const looks = own.length ? own : allLooks
        // A text's own styles are named by what changes its font and by its colour, as typography's are, so texts
        // that look alike share a style; a layer's by what changes its look, or the variables it follows, as a theme
        // can set those apart, e.g. a toggle's knob on and off.
        const aspect = ({ look, bindings }: (typeof looks)[number]) => (kind === 'text' ? (look as TextStyle).font : { look, bindings })
        const changing = allInputs.filter((input) =>
            looks.some((a) =>
                looks.some(
                    (b) =>
                        a.inputs[input] !== b.inputs[input] &&
                        allInputs.every((other) => other === input || a.inputs[other] === b.inputs[other]) &&
                        keyOf(aspect(a)) !== keyOf(aspect(b))
                )
            )
        )
        // A word once where the component's and the part's names meet, e.g. a calendar's `Calendar View Mode Text`.
        const base = part === (spec.main ?? spec.parts?.['root'] ?? 'Body') ? spec.name : `${spec.name} ${part}`.replace(/\b(\w+)( \1\b)+/g, '$1')
        styleNames.set(part, (combination, look) =>
            [base, ...changing.map((input) => labelOf(spec, input, combination[input])), ...(kind === 'text' ? [colourLabel(look as TextStyle)] : [])]
                .filter(Boolean)
                .join('/')
        )
        // A text's styles are made as the symbols and looks use them: its colour in other looks is a tint.
        for (const { inputs: combination, look, bindings } of kind === 'layer' ? allLooks : []) {
            register(kind, reuse(kind, look, bindings) ?? styleNames.get(part)?.(combination, look) ?? base, look, combination, bindings)
        }
    }
    // Parts styled by the style inputs are the symbols' parameters: a text's font and shadow, as its colour is a tint.
    const lookKey = (kind: 'layer' | 'text', look: LayerStyle | TextStyle) => (kind === 'text' ? keyOf({ font: (look as TextStyle).font, shadows: (look as TextStyle).shadows }) : keyOf(look))
    const styled = new Set(
        [...parts]
            .filter(([, { kind, looks }]) => spec.style.some((input) => new Set(looks.map((look) => keyOf(look.inputs[input]))).size > 1 && new Set(looks.map((look) => lookKey(kind, look.look))).size > 1))
            .map(([part]) => part)
    )

    // Icons and texts whose colour the style inputs change are tinted by the symbols' overrides.
    const tintsByPart = new Map<string, Array<{ inputs: Record<string, unknown>, paint: Paint }>>()
    for (const { capture, draft } of entries) {
        draft.tints.forEach(({ part, paint }) => tintsByPart.set(part, [...(tintsByPart.get(part) ?? []), { inputs: capture.inputs, paint }]))
    }
    const tinted = new Set(
        [...tintsByPart]
            .filter(([, tints]) => spec.style.some((input) => new Set(tints.map((tint) => keyOf(tint.inputs[input]))).size > 1) && new Set(tints.map((tint) => keyOf(tint.paint))).size > 1)
            .map(([part]) => part)
    )

    const styleFor = (draft: Draft, combination: Record<string, unknown>, layerName: string) => {
        const entry = draft.looks.get(layerName)
        if (!entry) {
            return {}
        }
        const text = entry.look as TextStyle
        const name = entry.kind === 'text' && (text.typography ?? text.shared) ? (text.typography ?? text.shared ?? '') : reuse(entry.kind, entry.look, entry.bindings) ?? styleNames.get(entry.part)?.(combination, entry.look) ?? spec.name
        if (entry.kind === 'text' && !text.typography) {
            register('text', name, entry.look, combination, entry.bindings)
        } else if (entry.kind === 'text') {
            // A typography style is the theme's, made once; how its measures follow the theme comes from its texts.
            bindStyle(name, entry.look, entry.bindings)
        }
        return entry.kind === 'layer' ? { layerStyle: name } : { textStyle: name }
    }
    // An icon in its text's colour, e.g. a button's, takes the text's colour in every look: the specimens needn't
    // show each look with an icon.
    const followersOf = (draft: Draft) => {
        const texts = [...draft.tints].filter(([, tint]) => !tint.symbol)
        const followers = new Map<string, string>()
        for (const [layerName, tint] of draft.tints) {
            const text = tint.symbol ? texts.find(([, candidate]) => keyOf(candidate.paint) === keyOf(tint.paint) && tinted.has(candidate.part)) : undefined
            if (text) {
                followers.set(layerName, text[0])
            }
        }
        return followers
    }
    const applyStyles = (layer: Layer, draft: Draft, combination: Record<string, unknown>, followers = followersOf(draft)) => {
        Object.assign(layer, styleFor(draft, combination, layer.name))
        const entry = draft.looks.get(layer.name)
        const tint = draft.tints.get(layer.name)
        if (layer.kind === 'text') {
            if (entry && styled.has(entry.part)) {
                layer.styled = true
            }
            if (tint && tinted.has(tint.part)) {
                layer.tinted = true
            } else if (tint?.follows && !/^text-/.test(tint.follows)) {
                // A component's colour that no input changes, e.g. a chat message's, which its text style's colour
                // stands for only at the kit's theme: the theme colours the text so.
                layer.colour = { variable: tint.follows, ...(tint.paint.variable ? { swatch: tint.paint.variable } : {}) }
            }
        } else if ((entry && styled.has(entry.part)) || (tint && (tinted.has(tint.part) || followers.has(layer.name)))) {
            layer.styled = true
        }
        layer.children.forEach((child) => applyStyles(child, draft, combination, followers))
    }

    // One symbol per combination of the symbol inputs, drawn in the starter's style where it has it.
    const groups = new Map<string, typeof entries>()
    for (const entry of entries) {
        const name = symbolName(entry.capture.inputs)
        groups.set(name, [...(groups.get(name) ?? []), entry])
    }
    // An input can make symbols and name styles too, e.g. an appearance that changes a border's width.
    const ownStyleInputs = spec.style.filter((input) => !symbolInputs.includes(input))
    const ownSymbolInputs = symbolInputs.filter((input) => !spec.style.includes(input))
    const matchesStarter = (inputs: Record<string, unknown>) => ownStyleInputs.every((input) => inputs[input] === spec.starter[input])
    const symbols: KitSymbol[] = []
    const templates = new Map<string, Draft>()
    for (const [name, group] of groups) {
        const template = group.find((entry) => matchesStarter(entry.capture.inputs)) ?? group[0]
        for (const entry of group) {
            const differences = layoutDifferences(template.draft.layer, entry.draft.layer)
            if (differences.length) {
                throw new Error(`${component}: ${name} lays out differently in ${keyOf(entry.capture.inputs)} than in ${keyOf(template.capture.inputs)}, so an input that changes the layout is missing from the symbol inputs:\n  ${differences.slice(0, 8).join('\n  ')}`)
            }
        }
        const layer = template.draft.layer
        templates.set(name, template.draft)
        applyStyles(layer, template.draft, template.capture.inputs)
        // A root that draws nothing covers what's placed on its own around it, e.g. an open select's option list, so
        // the symbol is the whole of what shows.
        if (!layer.layerStyle) {
            const left = Math.min(0, ...layer.children.map((child) => child.x))
            const top = Math.min(0, ...layer.children.map((child) => child.y))
            const right = Math.max(layer.width, ...layer.children.map((child) => child.x + child.width))
            const bottom = Math.max(layer.height, ...layer.children.map((child) => child.y + child.height))
            // A column of centred parts that one overruns on both sides alike, e.g. a step's label wider than its number,
            // keeps its size, as the component does, so it fits where another holds it.
            const centred = layer.layout?.direction === 'column' && layer.layout.align === 'center' && Math.abs(-left - (right - layer.width)) < 1 && top > -0.5 && bottom < layer.height + 0.5
            if (!centred && (left < -0.5 || top < -0.5 || right > layer.width + 0.5 || bottom > layer.height + 0.5)) {
                // An overlay can open to the left or above, e.g. a datepicker's calendar: everything moves with it.
                for (const child of layer.children) {
                    child.x = round(child.x - left)
                    child.y = round(child.y - top)
                }
                layer.width = round(right - left)
                layer.height = round(bottom - top)
                if (layer.layout) {
                    // In a stack the children's places come from the stack, so it's kept only where nothing moved.
                    if (left < -0.5 || top < -0.5) {
                        delete layer.layout
                    } else {
                        layer.layout.hug = { width: false, height: false }
                    }
                }
            }
        }
        symbols.push({ name, inputs: Object.fromEntries(symbolInputs.map((input) => [input, template.capture.inputs[input]])), width: layer.width, height: layer.height, layer })
    }

    // The starters: each style combination, at the starter's symbol inputs where it was captured there.
    const starters: Starter[] = []
    const seen = new Set<string>()
    const atStarter = (inputs: Record<string, unknown>) => Number(ownSymbolInputs.every((input) => inputs[input] === spec.starter[input]))
    const ordered = [...entries].sort((a, b) => atStarter(b.capture.inputs) - atStarter(a.capture.inputs))
    /**
     * The overrides that give a symbol a combination's look: its styles, icon colours and texts, and those of the
     * components of the kit inside it, by their layers' names, e.g. `Input/Body`.
     */
    // A symbol's icons that follow a text's colour take the colour a look gives that text.
    const follow = (overrides: Starter['overrides'], symbol: string) => {
        const template = templates.get(symbol)
        for (const [icon, text] of template ? followersOf(template) : []) {
            const colour = overrides[text]?.tint
            const follows = overrides[text]?.follows
            if (colour && !overrides[icon]?.tint) {
                overrides[icon] = { ...overrides[icon], tint: colour, ...(follows ? { follows } : {}) }
            }
        }
    }
    const overridesOf = (capture: Captured, draft: Draft) => {
        const overrides: Starter['overrides'] = {}
        const own = templates.get(symbolName(capture.inputs))
        for (const [layerName, entry] of draft.looks) {
            // A text's style only where its font or shadow isn't the symbol's, e.g. a hero button's shadowed label: a
            // look's colour is a tint, so it stays when the symbol is swapped for another size.
            const symbolLook = own?.looks.get(layerName)?.look
            const sameFont = entry.kind === 'text' && symbolLook && lookKey('text', symbolLook) === lookKey('text', entry.look)
            if (styled.has(entry.part) && !sameFont) {
                overrides[layerName] = styleFor(draft, capture.inputs, layerName)
            } else if (sameFont) {
                // The symbol's text style stands for this text too, so it follows its variables as well, e.g. an
                // outline button's text case as well as a filled one's.
                const textStyle = layerNamed(symbols.find((symbol) => symbol.name === symbolName(capture.inputs))?.layer, layerName)?.textStyle
                if (textStyle) {
                    bindStyle(textStyle, entry.look, entry.bindings)
                }
            }
        }
        // Colours: icons' and texts', and the icons that follow their text's.
        // Icons the combination shows another of, e.g. each toast status's, by their glyph's layer.
        const symbolIcons = iconsOf(symbols.find((symbol) => symbol.name === symbolName(capture.inputs))?.layer)
        for (const [layerName, { part, paint, symbol, follows }] of draft.tints) {
            if (tinted.has(part)) {
                overrides[layerName] = { ...overrides[layerName], tint: paint, ...(follows ? { follows } : {}) }
            }
            if (symbol && symbolIcons.get(layerName) && symbolIcons.get(layerName) !== symbol) {
                overrides[`${layerName} Glyph`] = { symbol }
            }
        }
        follow(overrides, symbolName(capture.inputs))
        // Texts that differ from the symbol's, e.g. an input's value where the symbol shows its placeholder.
        const symbolTexts = textsOf(symbols.find((symbol) => symbol.name === symbolName(capture.inputs))?.layer)
        for (const [layerName, text] of textsOf(draft.layer)) {
            if (symbolTexts.get(layerName) !== text) {
                overrides[layerName] = { ...overrides[layerName], text }
            }
        }
        for (const layer of refsOf(draft.layer)) {
            if (layer.ref?.symbol) {
                overrides[layer.name] = { symbol: layer.ref.symbol }
                for (const [inner, choice] of Object.entries(layer.ref.overrides ?? {})) {
                    overrides[`${layer.name}/${inner}`] = choice
                }
            }
        }
        return overrides
    }
    // A component without style inputs, e.g. a calendar, is its symbols alone.
    for (const { capture, draft } of spec.style.length ? ordered : []) {
        const styleKey = keyOf(spec.style.map((input) => capture.inputs[input]))
        if (seen.has(styleKey)) {
            continue
        }
        seen.add(styleKey)
        const overrides = overridesOf(capture, draft)
        starters.push({
            name: [spec.name, ...spec.style.map((input) => labelOf(spec, input, capture.inputs[input]))].join('/'),
            symbol: symbolName(capture.inputs),
            inputs: capture.inputs,
            labels: Object.fromEntries(spec.style.map((input) => [input, labelOf(spec, input, capture.inputs[input])])),
            overrides
        })
    }
    // Where another component holds this one: the captured combination that has its inputs, as a symbol and overrides.
    const resolveRef: Resolver = (inputs, text, icon, texts) => {
        const fits = (capture: Captured, keys: string[]) => keys.every((input) => inputs[input] === undefined || String(capture.inputs[input]) === inputs[input])
        // The symbol of the captured combination with its symbol inputs, and the look of the one with its style
        // inputs: the specimens needn't capture every combination of both, e.g. buttons' sizes only at rest.
        const shape = entries.find(({ capture }) => fits(capture, [...symbolInputs, ...spec.style])) ?? entries.find(({ capture }) => fits(capture, symbolInputs))
        const look = entries.find(({ capture }) => fits(capture, [...symbolInputs, ...spec.style])) ?? entries.find(({ capture }) => fits(capture, ownStyleInputs)) ?? shape
        if (!shape || !look) {
            return undefined
        }
        const overrides = overridesOf(look.capture, look.draft)
        // Those it shows: a part drawn hidden, e.g. a menu item's shortcut, isn't among the texts code shows.
        const hiddenNames = hiddenTexts(shape.draft.layer)
        const textLayers = [...textsOf(shape.draft.layer)].filter(([name]) => !hiddenNames.has(name))
        const textLayer = textLayers[0]?.[0]
        if (text !== undefined && textLayer) {
            overrides[textLayer] = { ...overrides[textLayer], text }
        }
        // All its texts, where it shows as many as its symbol, e.g. a calendar cell's day, also those its symbol shows
        // too: a symbol swapped for another state, e.g. a stepper's step for the current one, keeps them, as overrides.
        if (texts?.length === textLayers.length) {
            textLayers.forEach(([layerName], index) => {
                overrides[layerName] = { ...overrides[layerName], text: texts[index] }
            })
        }
        const iconLayer = [...iconsOf(shape.draft.layer).keys()][0]
        if (icon && iconLayer) {
            overrides[`${iconLayer} Glyph`] = { symbol: icon }
        }
        follow(overrides, symbolName(shape.capture.inputs))
        return { symbol: symbolName(shape.capture.inputs), overrides, layer: shape.draft.layer }
    }
    // Parts whose fill colour a design sets, e.g. a swatch's.
    const recolour = new Set(spec.recolour ?? [])
    const markRecolour = (layer: Layer) => {
        if (recolour.has(layer.name)) {
            layer.recolour = true
        }
        layer.children.forEach(markRecolour)
    }
    symbols.forEach((symbol) => markRecolour(symbol.layer))
    // Parts whose look a design chooses, e.g. a stepper's connectors, which follow its steps, or a table cell's text in
    // another typography: their style is a parameter.
    const restyle = spec.restyle ?? []
    const markRestyle = (layer: Layer) => {
        if ((layer.layerStyle || layer.textStyle) && restyle.some((name) => layer.name === name || new RegExp(`^${name} \\d+$`).test(layer.name))) {
            layer.styled = true
        }
        layer.children.forEach(markRestyle)
    }
    symbols.forEach((symbol) => markRestyle(symbol.layer))
    // A slot is a symbol of its own, placed in the others, for a design to swap for its own, e.g. its logo: drawn as
    // the narrowest of them, before the symbols that hold it, and its layers' overrides go through it.
    for (const slot of spec.slots ?? []) {
        const name = `${spec.name}/${slot}`
        const found = symbols.map((symbol) => layerNamed(symbol.layer, slot)).filter((layer): layer is Layer => !!layer)
        const narrowest = found.sort((a, b) => a.width - b.width)[0]
        if (!narrowest) {
            throw new Error(`${component}: no symbol has the slot ${slot}`)
        }
        const { absolute: _absolute, fill: _fill, grow: _grow, ...own } = narrowest
        const made: KitSymbol = { name, inputs: {}, width: narrowest.width, height: narrowest.height, layer: { ...own, x: 0, y: 0 } }
        const inSlot = new Set<string>()
        const visit = (inner: Layer) => {
            for (const child of inner.children) {
                inSlot.add(child.name)
                visit(child)
            }
        }
        visit(narrowest)
        // Each place it's in, e.g. a site's brand in its header and its footer, as `Brand` and `Brand 2`.
        const isSlot = (layer: Layer) => layer.name === slot || new RegExp(`^${slot} \\d+$`).test(layer.name)
        const replace = (layer: Layer): Layer => {
            if (!isSlot(layer)) {
                return { ...layer, children: layer.children.map(replace) }
            }
            const { x, y, width, height, absolute, fill } = layer
            const hug = layer.layout?.hug ?? { width: true, height: true }
            // Wider than the symbol where it takes the room its row leaves, e.g. a phone's brand before the actions.
            const grow = layer.grow || width > made.width + 0.5
            // Stretched only where it's wider than its content, e.g. not a footer's brand in a column that stretches its text.
            const stretched = fill && width > made.width + 0.5
            return { name: layer.name, kind: 'ref', x, y, width, height, absolute, fill: stretched, grow, ref: { component, inputs: {}, symbol: name, hug: { width: hug.width && !grow, height: hug.height } }, children: [] }
        }
        for (const symbol of symbols) {
            symbol.layer = replace(symbol.layer)
        }
        symbols.unshift(made)
        for (const starter of starters) {
            starter.overrides = Object.fromEntries(Object.entries(starter.overrides).map(([layer, choice]) => [inSlot.has(layer) ? `${slot}/${layer}` : layer, choice]))
        }
    }
    // A starter named like a symbol would replace it and hold an instance of itself, which draws nothing.
    const clash = starters.find((starter) => symbols.some((symbol) => symbol.name === starter.name))
    if (clash) {
        throw new Error(`${component}: the starter "${clash.name}" has a symbol's name; label its inputs apart`)
    }
    return { name: spec.name, key: component, symbols, starters, resolve: resolveRef }
}

/** The theme variables a component's own nodes follow, as captured; not those of the components it holds. */
function followsOfCaptured(captured: Captured[]): string[] {
    const followed = new Set<string>()
    const visit = (node: CapturedNode) => {
        if (node.ref) {
            return
        }
        for (const binding of Object.values(node.bindings ?? {})) {
            ;(binding.variable ? [binding.variable] : (binding.terms ?? []).map((term) => term.variable)).forEach((variable) => followed.add(variable))
        }
        node.children.forEach(visit)
    }
    captured.forEach((entry) => visit(entry.node))
    return [...followed].sort()
}

const kitFile = join(kitDir, 'kit.json')
const resolvers = new Map<string, Resolver>()
const result: Kit = { theme: '', images: {}, layerStyles: {}, textStyles: {}, styleBindings: {}, components: [] }
const captures = new Map(
    chosen.map((component) => [
        component,
        JSON.parse(readFileSync(join(kitDir, 'components', `${component}.json`), 'utf8')) as { theme: string, captured: Captured[], images?: Record<string, string> }
    ])
)
// The components of the kit a component holds, e.g. a layout's users.
const holds = (component: string) => {
    const found = new Set<string>()
    const visit = (node: CapturedNode) => {
        if (node.ref && node.ref.component !== component) {
            found.add(node.ref.component)
        }
        node.children.forEach(visit)
    }
    captures.get(component)?.captured.forEach((entry) => visit(entry.node))
    return found
}
// Each component after those it holds, so they're its symbols' instances; else in the order components.ts lists them.
const buildOrder: string[] = []
const enqueue = (component: string, path: string[] = []) => {
    if (buildOrder.includes(component)) {
        return
    }
    if (path.includes(component)) {
        throw new Error(`Components hold each other: ${[...path, component].join(' → ')}`)
    }
    holds(component).forEach((held) => COMPONENTS[held] && enqueue(held, [...path, component]))
    buildOrder.push(component)
}
chosen.forEach((component) => enqueue(component))
for (const component of buildOrder) {
    const spec = COMPONENTS[component]
    const { theme, captured, images = {} } = captures.get(component) ?? { theme: '', captured: [] }
    result.theme = theme
    capturedImages = images
    // A page can show other components too, e.g. the menu's a context menu.
    const own = captured.filter((entry) => entry.component === component)
    const { resolve: resolver, ...built } = build(component, spec, own, result, resolvers)
    resolvers.set(component, resolver)
    result.components.push({ ...built, follows: followsOfCaptured(own) })
    console.log(`${spec.name}: ${built.symbols.length} symbols, ${built.starters.length} starters`)
}
writeFileSync(kitFile, JSON.stringify(result, null, 1))
if (familyless.size) {
    console.warn(`Texts whose font follows no theme variable, which a theme's font won't change:\n  ${[...familyless].join('\n  ')}`)
}
console.log(`${Object.keys(result.layerStyles).length} layer styles, ${Object.keys(result.textStyles).length} text styles → ${kitFile}`)
