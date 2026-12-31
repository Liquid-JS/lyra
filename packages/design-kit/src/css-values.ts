import type { Paint } from './kit.ts'

/** A length in pixels, as the browser computes it, e.g. `12px`; `normal` as none. */
export const px = (value: string | undefined) => (value === undefined || value === 'normal' ? 0 : parseFloat(value))

/** Splits a CSS value at its top-level commas, or spaces. */
export function split(value: string, separator: ',' | ' '): string[] {
    const parts: string[] = []
    let depth = 0
    let current = ''
    for (const char of value) {
        if (char === '(') {
            depth++
        } else if (char === ')') {
            depth--
        }
        if (char === separator && depth === 0) {
            parts.push(current.trim())
            current = ''
        } else {
            current += char
        }
    }
    if (current.trim()) {
        parts.push(current.trim())
    }
    return parts.filter(Boolean)
}

/** A hard-edged gradient band, e.g. a card's accent: a colour up to a length, then transparent. */
export interface Band {
    side: 'top' | 'bottom' | 'left' | 'right'
    size: number
    paint: Paint
    /** How far in from its side it's drawn, e.g. a tabset's divider 2px up from the bottom. */
    offset?: number
}

/** A length along a box's side: a share of it, e.g. `100%`, else pixels. */
const lengthIn = (value: string, total: number) => (value.endsWith('%') ? (parseFloat(value) / 100) * total : px(value))

/**
 * Where a background image of a size of its own sits along one side of its box: how far from its start, of the room
 * there is, `free`, from a keyword, a share, a length or a share and a length, e.g. `calc(100% - 2px)`.
 */
function placeAlong(value: string | undefined, free: number): number {
    const keyword = ({ left: 0, top: 0, center: 0.5, right: 1, bottom: 1 } as Record<string, number | undefined>)[value ?? '']
    if (keyword !== undefined) {
        return keyword * free
    }
    const calc = /^calc\(([\d.]+)%\s*([+-])\s*([\d.]+)px\)$/.exec(value ?? '')
    if (calc) {
        return (Number(calc[1]) / 100) * free + (calc[2] === '-' ? -1 : 1) * Number(calc[3])
    }
    return value ? lengthIn(value, free) : 0
}

/** A `background-position`'s horizontal and vertical places, e.g. `left 0px bottom 2px`, of the room there is. */
function positionOf(value: string, freeX: number, freeY: number): { x: number, y: number } {
    const parts = split(value, ' ')
    const vertical = (part: string | undefined) => part === 'top' || part === 'bottom'
    // With offsets from sides, e.g. `left 0px bottom 2px`: each from its side.
    if (parts.length === 4) {
        const [[edgeX, offsetX], [edgeY, offsetY]] = vertical(parts[0]) ? [parts.slice(2), parts.slice(0, 2)] : [parts.slice(0, 2), parts.slice(2)]
        const from = (edge: string | undefined, offset: string | undefined, free: number) => (edge === 'right' || edge === 'bottom' ? free - lengthIn(offset ?? '0', free) : lengthIn(offset ?? '0', free))
        return { x: from(edgeX, offsetX, freeX), y: from(edgeY, offsetY, freeY) }
    }
    const [first, second = 'center'] = parts
    const [x, y] = vertical(first) || second === 'left' || second === 'right' ? [second, first] : [first, second]
    return { x: placeAlong(x, freeX), y: placeAlong(y, freeY) }
}

/**
 * A background image drawn at a size of its own, not repeated, e.g. a tabset's divider, `100% 1px` 2px up from the
 * bottom: a band along the side it spans, at its place, or nothing where it has no width or height, e.g. a divider
 * 0px thick. Undefined where it fills the box, or can't be drawn as a band, as a fill draws it.
 */
export function sizedBand(size: string | undefined, position: string | undefined, repeat: string | undefined, width: number, height: number): { band?: Omit<Band, 'paint'> } | undefined {
    const parts = split(size ?? 'auto', ' ')
    if (!parts.length || parts.some((part) => ['auto', 'cover', 'contain'].includes(part)) || !(repeat ?? '').split(' ').every((part) => part === 'no-repeat')) {
        return undefined
    }
    const [w, h] = [lengthIn(parts[0] ?? '', width), lengthIn(parts[1] ?? parts[0] ?? '', height)]
    if (w <= 0 || h <= 0) {
        return {}
    }
    const at = positionOf(position ?? '0% 0%', width - w, height - h)
    const round = (value: number) => Math.round(value * 100) / 100
    if (w >= width - 0.5 && h < height - 0.5) {
        return at.y + h / 2 <= height / 2 ? { band: { side: 'top', size: h, ...(at.y > 0 ? { offset: round(at.y) } : {}) } } : { band: { side: 'bottom', size: h, ...(height - h - at.y > 0 ? { offset: round(height - h - at.y) } : {}) } }
    }
    if (h >= height - 0.5 && w < width - 0.5) {
        return at.x + w / 2 <= width / 2 ? { band: { side: 'left', size: w, ...(at.x > 0 ? { offset: round(at.x) } : {}) } } : { band: { side: 'right', size: w, ...(width - w - at.x > 0 ? { offset: round(width - w - at.x) } : {}) } }
    }
    return undefined
}

