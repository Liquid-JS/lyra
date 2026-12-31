/**
 * OKLCH as Sass works it out, for a look's colours made at a lightness of the brand's, e.g. the Windows look's accent
 * text, `-at-lightness($primary, …)`: the colour in OKLCH, its lightness changed, mapped into sRGB as Sass's
 * `color.to-gamut($method: local-minde)` maps it, CSS Color 4's way, and rounded to whole channels.
 */

type Triple = [number, number, number]

const toLinear = (channel: number) => {
    const value = channel / 255
    return Math.abs(value) <= 0.04045 ? value / 12.92 : Math.sign(value) * ((Math.abs(value) + 0.055) / 1.055) ** 2.4
}
const fromLinear = (value: number) => 255 * (Math.abs(value) <= 0.0031308 ? value * 12.92 : Math.sign(value) * (1.055 * Math.abs(value) ** (1 / 2.4) - 0.055))

/** sRGB channels, 0–255, as OKLab. */
function oklabOf([r, g, b]: Triple): Triple {
    const [lr, lg, lb] = [r, g, b].map(toLinear) as Triple
    const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
    const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
    const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}

/** OKLab as sRGB channels, 0–255, out of gamut too. */
function rgbOfOklab([L, a, b]: Triple): Triple {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(fromLinear) as Triple
}

const oklabOfLch = ([L, C, h]: Triple): Triple => [L, C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)]

/** sRGB channels' OKLCH: lightness 0–1, chroma, hue in degrees. */
export function oklchOf(rgb: Triple): Triple {
    const [L, a, b] = oklabOf(rgb)
    return [L, Math.hypot(a, b), ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360]
}

const inGamut = (rgb: Triple) => rgb.every((channel) => channel >= -0.0001 * 255 && channel <= 255 * 1.0001)
const clip = (rgb: Triple): Triple => rgb.map((channel) => Math.max(0, Math.min(255, channel))) as Triple
const deltaEOK = (one: Triple, other: Triple) => {
    const [a, b] = [oklabOf(one), oklabOf(other)]
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

/** An OKLCH colour in sRGB, mapped into its gamut as CSS Color 4 and Sass's `local-minde` map it. */
function toGamut(lch: Triple): Triple {
    const [L, C, h] = lch
    if (L >= 1) {
        return [255, 255, 255]
    }
    if (L <= 0) {
        return [0, 0, 0]
    }
    const origin = rgbOfOklab(oklabOfLch(lch))
    if (inGamut(origin)) {
        return origin
    }
    const JND = 0.02
    const EPSILON = 0.0001
    let clipped = clip(origin)
    if (deltaEOK(clipped, origin) < JND) {
        return clipped
    }
    let [min, max, minInGamut] = [0, C, true]
    while (max - min > EPSILON) {
        const chroma = (min + max) / 2
        const current = rgbOfOklab(oklabOfLch([L, chroma, h]))
        if (minInGamut && inGamut(current)) {
            min = chroma
            continue
        }
        clipped = clip(current)
        const error = deltaEOK(clipped, current)
        if (error < JND) {
            if (JND - error < EPSILON) {
                return clipped
            }
            minInGamut = false
            min = chroma
        } else {
            max = chroma
        }
    }
    return clipped
}

/** A colour, sRGB channels 0–255, at another OKLCH lightness, 0–1, its chroma and hue kept as far as sRGB shows them. */
export function atLightness(rgb: Triple, lightness: number): Triple {
    const [, C, h] = oklchOf(rgb)
    return toGamut([lightness, C, h]).map((channel) => Math.round(channel)) as Triple
}

/** The lightness a relative colour's `l` expression gives, e.g. `min(l, 0.5)`, `max(l, 0.76)` or `0.5`, for a colour's `l`. */
export function lightnessOf(expression: string, l: number): number | undefined {
    const text = expression.replace(/\s+/g, '')
    const bound = /^(min|max)\(l,([\d.]+)\)$/.exec(text)
    if (bound) {
        return (bound[1] === 'min' ? Math.min : Math.max)(l, Number(bound[2]))
    }
    return /^[\d.]+$/.test(text) ? Number(text) : text === 'l' ? l : undefined
}
