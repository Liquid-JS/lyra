import { BASIC_SHADES, basicShades, parseHex, SHADES, shades, TRANSPARENCIES, transparencies } from '../../../../docs/src/app/blocks/components/theme-editor-block/palette.ts'
import { atLightness, lightnessOf, oklchOf } from './oklch.ts'

/**
 * A theme's variables worked out as the browser and the Theme Editor work them out, without Sketch: the shades a
 * theme doesn't set, its variables' values, and its values as the Theme board shows them and Sketch takes them.
 */

/** A theme's variables, by name without the `--`: CSS values, which may follow others with `var()`. */
export type Variables = Record<string, string>

/**
 * The theme's values with the shades it doesn't set: a status's shades and transparent shades from its 500 shade, or
 * from what a base's 500 shade that follows the theme's variables comes to, the greys from basic 600 and the base
 * theme's greys, as the Theme Editor makes them.
 */
export function derive(theme: Variables, base: Variables): Variables {
    const values = { ...theme }
    // A status whose 500 shade the base makes from a variable the theme sets, e.g. the Windows look's info from its
    // accent: its shades too, from the colour it comes to.
    const withTheme = valuesOf({ ...base, ...theme })
    const baseOnly = valuesOf(base)
    const followed = (variable: string) => {
        if (!/var\(/.test(base[variable] ?? '')) {
            return undefined
        }
        const colour = colourIn(withTheme(variable))
        return colour && colour !== colourIn(baseOnly(variable)) ? colour.slice(0, 7) : undefined
    }
    for (const status of ['primary', 'success', 'info', 'warning', 'danger']) {
        const own = values[`color-${status}-500`]
        const colour = own ?? followed(`color-${status}-500`)
        if (!colour) {
            continue
        }
        const palette = following(shades(colour), SHADES.map((shade) => values[`color-${status}-${shade}`]))
        const transparent = transparencies(colour)
        SHADES.forEach((shade, index) => {
            // A 500 the base makes keeps following what it follows.
            if (palette[index] && values[`color-${status}-${shade}`] === undefined && (own !== undefined || String(shade) !== '500')) {
                values[`color-${status}-${shade}`] = palette[index]
            }
        })
        TRANSPARENCIES.forEach((shade, index) => {
            if (transparent[index] && values[`color-${status}-transparent-${shade}`] === undefined) {
                values[`color-${status}-transparent-${shade}`] = transparent[index]
            }
        })
    }
    const grey = values['color-basic-600']
    if (grey) {
        const greys = following(
            basicShades(grey, BASIC_SHADES.map((shade) => base[`color-basic-${shade}`] ?? '')),
            BASIC_SHADES.map((shade) => values[`color-basic-${shade}`])
        )
        BASIC_SHADES.forEach((shade, index) => {
            if (greys[index] && values[`color-basic-${shade}`] === undefined) {
                values[`color-basic-${shade}`] = greys[index]
            }
        })
        const transparent = transparencies(grey)
        TRANSPARENCIES.forEach((shade, index) => {
            if (transparent[index] && values[`color-basic-transparent-${shade}`] === undefined) {
                values[`color-basic-transparent-${shade}`] = transparent[index]
            }
        })
    }
    return values
}

/**
 * A ramp's made shades moved to follow the shades a theme sets itself: each moves by how far the set shades on either
 * side are from the made ones there, blended by how near it is to each, and past the last set shade by that one's. So a
 * ramp stays in order around shades a designer picks, e.g. a darker 800 makes the 700 fall between it and the 600, and
 * the 900 darker still. A set shade that isn't a plain colour, e.g. a `var()`, leaves the ramp as made.
 */
export function following(made: string[], set: ReadonlyArray<string | undefined>): string[] {
    const madeRgb = made.map((shade) => parseHex(shade))
    const offsets = set.map((shade, index) => {
        const own = shade ? parseHex(shade) : undefined
        const ramp = madeRgb[index]
        return own && ramp ? own.map((channel, at) => channel - (ramp[at] ?? 0)) : undefined
    })
    // The set shades, the ramp's own colour among them (as made, so with no offset).
    const anchors = offsets.flatMap((offset, index) => (offset ? [index] : []))
    if (!offsets.some((offset) => offset?.some(Boolean))) {
        return made
    }
    return made.map((shade, index) => {
        const rgb = madeRgb[index]
        if (!rgb || offsets[index]) {
            return shade
        }
        const before = anchors.filter((anchor) => anchor < index).pop()
        const after = anchors.find((anchor) => anchor > index)
        const low = before === undefined ? undefined : offsets[before]
        const high = after === undefined ? undefined : offsets[after]
        const offset =
            low && high && before !== undefined && after !== undefined
                ? low.map((channel, at) => channel + ((high[at] ?? 0) - channel) * ((index - before) / (after - before)))
                : (low ?? high ?? [0, 0, 0])
        return `#${rgb.map((channel, at) => Math.round(Math.max(0, Math.min(255, channel + (offset[at] ?? 0)))).toString(16).padStart(2, '0')).join('')}`
    })
}

/** Whether a text is one pair of brackets around the rest. */
function bracketed(text: string): boolean {
    if (!text.startsWith('(') || !text.endsWith(')')) {
        return false
    }
    let depth = 0
    for (let at = 0; at < text.length - 1; at++) {
        depth += text[at] === '(' ? 1 : text[at] === ')' ? -1 : 0
        if (depth === 0) {
            return false
        }
    }
    return true
}

/**
 * A theme value as CSS writes it: a length given as a bare 0, e.g. `card-border-width: 0`, as `0px`, as Lyra's
 * themes write it, since calc() can't take a bare 0 with lengths, e.g. a card's inner corners, its radius less its border.
 */
export function cssValue(key: string, value: string): string {
    return value.trim() === '0' && !key.includes('opacity') && /-(width|radius|padding|margin|gap|height|offset|size|spacing)$/.test(key) ? '0px' : value
}

/**
 * A value as the Theme board shows it: the variables it follows by their names, and its sums as written, e.g.
 * `border-radius * 3` or `control-medium-inset - button-filled-border-width`.
 */
export function display(css: string): string {
    let text = css.replace(/var\(--([\w-]+)\)/g, '$1').replace(/calc\(/g, '(')
    text = text.replace(/\+ \(([^()]*?) \* -1\)/g, '- $1')
    while (bracketed(text)) {
        text = text.slice(1, -1)
    }
    return text
}

/** A value from the Theme board as CSS: the theme's variables it names as `var()`s, a sum in a `calc()`. */
export function cssOf(text: string, formulas: Variables): string {
    const css = text.replace(/(^|[^\w-])([a-z][\w-]*)(?![\w(-])/gi, (whole, before: string, word: string) => (formulas[word] === undefined ? whole : `${before}var(--${word})`))
    return / [-+*/] /.test(css) && !css.startsWith('calc(') ? `calc(${css})` : css
}

/** A value's parts, split at spaces outside brackets, e.g. a padding's vertical and horizontal parts. */
export function partsOf(value: string): string[] {
    const parts: string[] = []
    let depth = 0
    let current = ''
    for (const character of value.trim()) {
        depth += character === '(' ? 1 : character === ')' ? -1 : 0
        if (/\s/.test(character) && depth === 0) {
            if (current) {
                parts.push(current)
            }
            current = ''
        } else {
            current += character
        }
    }
    return current ? parts.concat(current) : parts
}

/** A length or a number as pixels or units: a `calc()` worked out; an `em` or a percentage depends on where it's used. */
export function numberOf(part: string): number | undefined {
    const tokens: string[] = []
    const pattern = /\s*(calc\(|\(|\)|\*|\/|\+|-(?![\d.])|-?[\d.]+(?:e[-+]?\d+)?(?:px|rem|em|%)?)/y
    let match: RegExpExecArray | null
    while (pattern.lastIndex < part.length && (match = pattern.exec(part))) {
        tokens.push(match[1] ?? '')
    }
    if (part.slice(pattern.lastIndex).trim()) {
        return undefined
    }
    let at = 0
    const factor = (): number => {
        const token = tokens[at++]
        if (token === '(' || token === 'calc(') {
            const value = sum()
            at++
            return value
        }
        if (token === '-') {
            return -factor()
        }
        // An `em` or a percentage depends on where it's used; a `rem` doesn't.
        if (token === undefined || /(^|[^r])em$|%$/.test(token)) {
            return NaN
        }
        return parseFloat(token) * (token.endsWith('rem') ? 16 : 1)
    }
    const product = (): number => {
        let value = factor()
        while (tokens[at] === '*' || tokens[at] === '/') {
            value = tokens[at++] === '*' ? value * factor() : value / factor()
        }
        return value
    }
    const sum = (): number => {
        let value = product()
        while (tokens[at] === '+' || tokens[at] === '-') {
            value = tokens[at++] === '+' ? value + product() : value - product()
        }
        return value
    }
    const result = sum()
    return Number.isFinite(result) ? result : undefined
}

/** What a length comes to, in pixels, e.g. `12px` for `border-radius * 3`; else nothing. */
export function pixels(value: string | undefined): string {
    const parts = partsOf(value ?? '').map(numberOf)
    return parts.length && parts.every((part) => part !== undefined) && /rem|px|calc/.test(value ?? '') ? parts.map((part) => `${Math.round(part * 100) / 100}px`).join(' ') : ''
}

/** The variables' values as the browser works them out: each `var()` replaced by its variable's value or fallback. */
export function valuesOf(values: Variables): (name: string) => string | undefined {
    const cache = new Map<string, string>()
    const resolving = new Set<string>()
    const valueOf = (name: string): string | undefined => {
        if (cache.has(name)) {
            return cache.get(name)
        }
        const own = values[name]
        if (resolving.has(name) || own === undefined) {
            return undefined
        }
        resolving.add(name)
        const value = mixed(substitute(String(own)))
        resolving.delete(name)
        cache.set(name, value)
        return value
    }
    const substitute = (text: string): string => {
        let out = ''
        let at = 0
        for (;;) {
            const start = text.indexOf('var(', at)
            if (start < 0) {
                return out + text.slice(at)
            }
            out += text.slice(at, start)
            let depth = 0
            let end = start + 3
            let comma = -1
            for (; end < text.length; end++) {
                const character = text[end]
                if (character === '(') {
                    depth++
                } else if (character === ')' && --depth === 0) {
                    break
                } else if (character === ',' && depth === 1 && comma < 0) {
                    comma = end
                }
            }
            const name = text.slice(start + 4, comma < 0 ? end : comma).trim().replace(/^--/, '')
            const value = valueOf(name)
            out += value !== undefined ? value : comma < 0 ? '' : substitute(text.slice(comma + 1, end).trim())
            at = end + 1
        }
    }
    return valueOf
}

/**
 * The value with its colour functions of plain colours worked out, as `#rrggbbaa`, e.g. a look's colour mixed from the
 * brand's or made at a lightness of it: each `color-mix(in srgb, A p%, B)`, as the browser mixes them, the first colour's
 * share `p`, or half without one, through their alphas, so a mix with `transparent` is the colour at that alpha; and each
 * `oklch(from A <lightness> c h)`, A at an OKLCH lightness, e.g. `min(l, 0.5)`, as Sass's colour functions make it. A
 * function of another's result, e.g. a mix of a mix, is worked out after it.
 */
export function mixed(value: string): string {
    let text = value
    for (let pass = 0; pass < 4; pass++) {
        const next = relativeColours(colourMixes(text))
        if (next === text) {
            break
        }
        text = next
    }
    return text
}

function colourMixes(value: string): string {
    // Of plain colours alone: a mix of a mix waits for the inner one's colour.
    const part = '((?:(?!color-mix\\()[^,()])+(?:\\([^()]*\\))?[^,()]*)'
    return value.replace(new RegExp(`color-mix\\(\\s*in srgb\\s*,\\s*${part}\\s*,\\s*${part}\\s*\\)`, 'g'), (whole, first: string, second: string) => {
        const [a, share] = mixPart(first)
        const [b, rest] = mixPart(second)
        const one = sketchColour(a)
        const two = sketchColour(b)
        if (!one || !two) {
            return whole
        }
        const weight = share ?? (rest === undefined ? 0.5 : 1 - rest)
        const channel = (colour: string, at: number) => parseInt(colour.slice(1 + at * 2, 3 + at * 2), 16)
        const [alphaOne, alphaTwo] = [channel(one, 3) / 255, channel(two, 3) / 255]
        const alpha = alphaOne * weight + alphaTwo * (1 - weight)
        const byte = (number: number) => Math.round(Math.max(0, Math.min(255, number))).toString(16).padStart(2, '0')
        const channels = [0, 1, 2].map((at) => byte(alpha ? (channel(one, at) * alphaOne * weight + channel(two, at) * alphaTwo * (1 - weight)) / alpha : 0))
        return `#${channels.join('')}${byte(alpha * 255)}`
    })
}

function relativeColours(value: string): string {
    return value.replace(/oklch\(\s*from\s+(#[0-9a-f]{3,8}|rgba?\([^()]*\))\s+((?:min|max)\(\s*l\s*,\s*[\d.]+\s*\)|[\d.]+|l)\s+c\s+h\s*\)/gi, (whole, from: string, expression: string) => {
        const colour = sketchColour(from)
        if (!colour) {
            return whole
        }
        const channel = (at: number) => parseInt(colour.slice(1 + at * 2, 3 + at * 2), 16)
        const rgb: [number, number, number] = [channel(0), channel(1), channel(2)]
        const lightness = lightnessOf(expression, oklchOf(rgb)[0])
        if (lightness === undefined) {
            return whole
        }
        return `#${atLightness(rgb, lightness).map((part) => part.toString(16).padStart(2, '0')).join('')}${colour.slice(7, 9)}`
    })
}

/** A `color-mix()` colour and its share, e.g. `#fff 30%` as `#fff` and 0.3. */
function mixPart(part: string): [string, number | undefined] {
    const share = /\s+([\d.]+)%\s*$/.exec(part)
    return share ? [part.slice(0, share.index).trim(), Number(share[1]) / 100] : [part.trim(), undefined]
}

/** A CSS colour as Sketch's `#rrggbbaa`. */
export function sketchColour(value: string): string | undefined {
    const text = value.trim()
    if (text === 'transparent') {
        return '#00000000'
    }
    const hex = /^#([0-9a-f]{3,8})$/i.exec(text)?.[1]
    if (hex) {
        const digits = hex.length <= 4 ? hex.split('').map((digit) => digit + digit).join('') : hex
        return `#${digits.length === 6 ? `${digits}ff` : digits}`.toLowerCase()
    }
    const rgb = /^rgba?\(([^)]*)\)$/i.exec(text)?.[1]
    if (rgb) {
        const [r = '0', g = '0', b = '0', a = '1'] = rgb.split(/[\s,/]+/).filter(Boolean)
        const byte = (number: number) => Math.round(Math.max(0, Math.min(255, number))).toString(16).padStart(2, '0')
        // A channel as a number or a percentage, e.g. Sass's `rgb(28.35%, 47.06%, 83.76%)`.
        const channel = (part: string) => (part.endsWith('%') ? (parseFloat(part) / 100) * 255 : parseFloat(part))
        return `#${byte(channel(r))}${byte(channel(g))}${byte(channel(b))}${byte(parseFloat(a) * (a.endsWith('%') ? 2.55 : 255))}`
    }
    return undefined
}

/** The colour in a value, e.g. a shadow's, as Sketch's `#rrggbbaa`. */
export function colourIn(value: string | undefined): string | undefined {
    const colour = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|transparent/i.exec(mixed(value ?? ''))
    return colour ? sketchColour(colour[0]) : undefined
}

export interface SketchShadow {
    color: string
    x: number
    y: number
    blur: number
    spread: number
    enabled: boolean
}

/** A CSS shadow as Sketch's shadows and inner shadows; `none` as none. */
export function shadowsOf(value: string | undefined): { outer: SketchShadow[], inner: SketchShadow[] } {
    const shadows = { outer: new Array<SketchShadow>(), inner: new Array<SketchShadow>() }
    let depth = 0
    let current = ''
    const parts: string[] = []
    for (const character of value ?? 'none') {
        depth += character === '(' ? 1 : character === ')' ? -1 : 0
        if (character === ',' && depth === 0) {
            parts.push(current)
            current = ''
        } else {
            current += character
        }
    }
    parts.push(current)
    for (const part of parts) {
        const tokens = partsOf(part)
        if (!tokens.length || tokens[0] === 'none') {
            continue
        }
        const colourToken = tokens.find((token) => colourIn(token))
        const lengths = tokens.filter((token) => token !== colourToken && token !== 'inset').map(numberOf)
        if (lengths.some((length) => length === undefined)) {
            continue
        }
        const [x = 0, y = 0, blur = 0, spread = 0] = lengths as number[]
        const shadow = { color: (colourToken && colourIn(colourToken)) ?? '#00000040', x, y, blur, spread, enabled: true }
        ;(tokens.includes('inset') ? shadows.inner : shadows.outer).push(shadow)
    }
    return shadows
}

/** Shadows as one text, to compare them: those that show, by colour, offset, blur and spread. */
export const shadowKey = (list: ReadonlyArray<{ color: string, x: number, y: number, blur: number, spread: number, enabled?: boolean }>): string =>
    JSON.stringify(list.filter((shadow) => shadow.enabled !== false).map((shadow) => [String(shadow.color).toLowerCase(), shadow.x, shadow.y, shadow.blur, shadow.spread]))

/**
 * The variables a typography's measure takes, in order: its own, then, for its font and weight, its category's, e.g.
 * `text-button-font-weight` for a tiny button's, which has none of its own, and a family's first word's.
 */
export function typographyVariables(category: string, suffix: string): string[] {
    if (suffix !== 'font-family' && suffix !== 'font-weight') {
        return [`text-${category}-${suffix}`]
    }
    const base = category.replace(/-(tiny|small|medium|large|giant)$/, '')
    return [...new Set([`text-${category}-${suffix}`, `text-${base}-${suffix}`, ...(suffix === 'font-family' ? [`text-${category.split('-')[0]}-font-family`] : [])])]
}

/** Sketch's font weights are an index of its own, by CSS's weights. */
export const WEIGHT_INDEX: Readonly<Record<number, number>> = { 100: 2, 200: 3, 300: 4, 400: 5, 500: 6, 600: 8, 700: 9, 800: 10, 900: 12 }
/** A CSS weight as Sketch's index, the nearest hundred's. */
export const weightOf = (value: number): number => WEIGHT_INDEX[Math.min(900, Math.max(100, Math.round(value / 100) * 100))] ?? 5

/** CSS weights by the face names fonts give them, e.g. the `ExtraBold` of `BigShouldersDisplay-ExtraBold`. */
const FACE_WEIGHTS: ReadonlyArray<[RegExp, number]> = [
    [/(extra|ultra)light/, 200],
    [/thin|hairline/, 100],
    [/light/, 300],
    [/(semi|demi)bold/, 600],
    [/(extra|ultra)bold|heavy/, 800],
    [/black/, 900],
    [/bold/, 700],
    [/medium/, 500]
]

/** The CSS weight of a font by its PostScript name's face, e.g. 800 for `Inter-ExtraBold`; 400 for a regular one. */
export const weightOfFace = (name: string): number => {
    const face = (name.split('-').slice(1).join('-') || '').toLowerCase().replace(/italic|oblique/g, '')
    return FACE_WEIGHTS.find(([pattern]) => pattern.test(face))?.[1] ?? 400
}

/** Names in a font stack a design tool can't use: CSS's generic families and the system fonts' aliases. */
const UNNAMED_FONTS = new Set(['ui-monospace', 'ui-sans-serif', 'ui-serif', 'ui-rounded', 'system-ui', '-apple-system', 'blinkmacsystemfont', 'sfmono-regular', 'monospace', 'sans-serif', 'serif', 'cursive', 'fantasy', 'math', 'emoji'])

/** Whether a font's name is one a design tool can't use, e.g. `serif` or `system-ui`. */
export const isUnnamedFont = (family: string): boolean => UNNAMED_FONTS.has(family.toLowerCase())

/**
 * A font stack's first font a design tool can use, e.g. `Menlo` of `ui-monospace, SFMono-Regular, Menlo, monospace`;
 * else its first.
 */
export const firstFamily = (value: string): string => namedFamilies(value)[0] ?? ''

/**
 * A font stack's fonts a design tool can use, in order, e.g. `Segoe UI Variable` and `Selawik` of `"Segoe UI Variable",
 * Selawik, system-ui, sans-serif`; else its first, e.g. `system-ui` of `system-ui, sans-serif`.
 */
export const namedFamilies = (value: string): string[] => {
    const families = value.split(',').map((family) => family.replace(/["']/g, '').trim()).filter(Boolean)
    const named = families.filter((family) => !UNNAMED_FONTS.has(family.toLowerCase()))
    return named.length ? named : families.slice(0, 1)
}

/**
 * The variables a theme names that the base theme doesn't have, each with the name it likely meant: one that ends in
 * it, e.g. `text-heading-1-font-size` for `heading-1-font-size`, else the nearest by spelling.
 */
export function unknownVariables(theme: Variables, known: Variables): Array<{ name: string, suggestion?: string }> {
    const names = Object.keys(known)
    return Object.keys(theme)
        .filter((name) => !(name in known))
        .map((name) => {
            const ending = names.filter((candidate) => candidate.endsWith(`-${name}`)).sort((a, b) => a.length - b.length)[0]
            if (ending) {
                return { name, suggestion: ending }
            }
            let best: { name: string, distance: number } | undefined
            for (const candidate of names) {
                const distance = editDistance(name, candidate)
                if (distance <= Math.max(2, Math.floor(name.length / 5)) && (!best || distance < best.distance)) {
                    best = { name: candidate, distance }
                }
            }
            return { name, suggestion: best?.name }
        })
}

/** How many letters to add, remove or change to make one text another. */
function editDistance(a: string, b: string): number {
    if (Math.abs(a.length - b.length) > 8) {
        return Infinity
    }
    let row = Array.from({ length: b.length + 1 }, (_, at) => at)
    for (let i = 1; i <= a.length; i++) {
        const next = [i]
        for (let j = 1; j <= b.length; j++) {
            next[j] = Math.min((row[j] ?? 0) + 1, (next[j - 1] ?? 0) + 1, (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1))
        }
        row = next
    }
    return row[b.length] ?? Infinity
}

/**
 * A colour, `#rrggbbaa`, over another, `#rrggbb`, as it shows, e.g. a see-through header's over the page; an opaque one
 * as itself.
 */
export function over(colour: string, under: string): string {
    const alpha = colour.length >= 9 ? parseInt(colour.slice(7, 9), 16) / 255 : 1
    const channel = (hex: string, at: number) => parseInt(hex.slice(1 + at * 2, 3 + at * 2), 16)
    return `#${[0, 1, 2].map((at) => Math.round(channel(colour, at) * alpha + channel(under, at) * (1 - alpha)).toString(16).padStart(2, '0')).join('')}`
}

/** A colour as the Colors page captions it: `#3469D1`, with its alpha where it isn't opaque, e.g. `#3469D114`. */
export function colourCaption(colour: string): string {
    const alpha = colour.slice(7, 9)
    return `${colour.slice(0, 7)}${alpha && alpha.toLowerCase() !== 'ff' ? alpha : ''}`.toUpperCase()
}
