import { join } from 'node:path'

import * as sass from 'sass'

import { lookBaseName, lookOfBase, LOOKS } from './look-code.ts'
import { ROOT } from './paths.ts'
import { atLightness, lightnessOf, oklchOf } from './sketch/theme/oklch.ts'

/** Lyra's primary colour, which a look takes without a brand, and two others to see which colours follow it. */
const LYRA_PRIMARY = [0x34, 0x69, 0xd1]
const PROBES = [
    [0x20, 0xc0, 0x40],
    [0xd0, 0x30, 0xb0]
]
/**
 * A dark and a light primary besides, to tell a colour made at a lightness of the primary's own, kept between bounds,
 * e.g. the Windows look's accent text, no lighter than 50%, from one made at a lightness of its own.
 */
const LIGHTNESS_PROBES = [
    [0x1e, 0x2c, 0x50],
    [0xb8, 0xe0, 0xff]
]

/**
 * A status's shades and transparent shades but its 500, which the theme script makes from its 500 shade, as the Theme
 * Editor does, and the greys': a look's are left as they are.
 */
const DERIVED_SHADES = /^color-(primary|success|info|warning|danger|basic)-(transparent-\d+|(?!500$)\d+)$/

/**
 * Each look's light and dark theme, as {@link lookThemes} gives them, and by base the variables that follow the brand's
 * primary in the look's code in a way the kit can't write, e.g. the Windows look's text on its accent, black or white
 * by contrast: a theme over the look sets them itself.
 */
export interface LookThemes {
    themes: Record<string, Record<string, string>>
    unfollowed: Record<string, string[]>
}

/**
 * Every look's light and dark theme's variables as the compiled CSS defines them, e.g. `var(--color-primary-500)`, by
 * the look's base name, e.g. `gnome-dark`: compiled from lyr-native's Sass without a brand, as the theme functions
 * give them. A colour the look mixes from the brand's, e.g. GNOME's hovered accent, is that mix of
 * `color-primary-500`, as `color-mix()`, so it follows the brand a design sets as the look's own code does.
 */
export function lookThemes(): Record<string, Record<string, string>> {
    return lookThemesFollowingBrand().themes
}

/**
 * Every look's themes, as {@link lookThemes}, with a colour the look makes at a lightness of the primary's, e.g. the
 * Windows look's accent text, as OKLCH relative to `color-primary-500`, and the variables that follow the primary in a
 * way the kit can't write.
 */
export function lookThemesFollowingBrand(): LookThemes {
    const lyra = compiled()
    const probes = PROBES.map((primary) => compiled(`(primary: ${hex(primary)})`))
    const lightnessProbes = LIGHTNESS_PROBES.map((primary) => compiled(`(primary: ${hex(primary)})`))
    const unfollowed: Record<string, string[]> = {}
    const themes = Object.fromEntries(
        Object.entries(lyra).map(([base, variables]) => [
            base,
            Object.fromEntries(
                Object.entries(variables).map(([variable, value]) => {
                    const probed = probes.map((theme) => theme[base]?.[variable] ?? '')
                    if (probed.every((other) => other === value)) {
                        return [variable, value]
                    }
                    const formula = DERIVED_SHADES.test(variable) ? value : (brandMix(value, probed) ?? atBrandLightness(value, [...probed, ...lightnessProbes.map((theme) => theme[base]?.[variable] ?? '')]))
                    // The Android look's colours are Material's roles, made from the primary: the kit keeps Lyra's,
                    // as its guide says.
                    if (formula === undefined && lookOfBase(base)?.look !== 'android') {
                        unfollowed[base] = [...(unfollowed[base] ?? []), variable]
                    }
                    return [variable, formula ?? value]
                })
            )
        ])
    )
    return { themes, unfollowed }
}

/**
 * A colour the look makes at an OKLCH lightness of the primary's, e.g. the Windows look's accent text, no lighter than
 * 50%, from the colours it makes for Lyra's primary and each probe's, as a relative colour, e.g. `oklch(from
 * var(--color-primary-500) min(l, 0.5) c h)`; undefined where none fits them all.
 */
export function atBrandLightness(value: string, probed: string[]): string | undefined {
    const colours = [value, ...probed].map((text) => (/^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i.test(text.trim()) ? rgbaOf(text.trim()) : undefined))
    const primaries = [LYRA_PRIMARY, ...PROBES, ...LIGHTNESS_PROBES]
    if (colours.length !== primaries.length || colours.some((colour) => !colour || colour[3] !== 1)) {
        return undefined
    }
    // Bounds at the lightness of each colour made, e.g. 0.5 for a text kept no lighter than 50%.
    const bounds = [...new Set(colours.map((colour) => Math.round(oklchOf(colour as [number, number, number])[0] * 100) / 100))]
    const expressions = bounds.flatMap((bound) => [`min(l, ${bound})`, `max(l, ${bound})`, String(bound)])
    const fits = (candidate: string) =>
        primaries.every((primary, index) => {
            const triple = primary as [number, number, number]
            const lightness = lightnessOf(candidate, oklchOf(triple)[0])
            const made = lightness === undefined ? undefined : atLightness(triple, lightness)
            return !!made && made.every((channel, at) => Math.abs(channel - (colours[index]?.[at] ?? NaN)) <= 1)
        })
    const expression = expressions.find(fits)
    return expression ? `oklch(from var(--color-primary-500) ${expression} c h)` : undefined
}

/** The looks' themes compiled with the brand given, as Sass's map, by base name. */
export function compiled(brand = '()'): Record<string, Record<string, string>> {
    const bases = LOOKS.flatMap((look) => (['light', 'dark'] as const).map((scheme) => ({ look, scheme, name: lookBaseName(look, scheme) })))
    const source = [
        '@use "@liquid-js/lyr-core/styles/theming" as *;',
        '@use "@liquid-js/lyr-core/styles/themes/default";',
        '@use "@liquid-js/lyr-core/styles/themes/dark";',
        ...LOOKS.map((look) => `@use "@liquid-js/lyr-native/styles/${look}";`),
        ...bases.map(({ look, scheme, name }) => `$nb-themes: nb-register-theme(${look}.nb-${look}-theme(${brand}, ${scheme}), ${name}, ${scheme === 'dark' ? 'dark' : 'default'});`),
        `$nb-enabled-themes: (${bases.map(({ name }) => name).join(', ')});`,
        '@include nb-install;'
    ].join('\n')
    const { css } = sass.compileString(source, {
        loadPaths: [join(ROOT, 'node_modules', '.lyra-styles'), join(ROOT, 'node_modules')],
        quietDeps: true,
        logger: sass.Logger.silent
    })
    const themes: Record<string, Record<string, string>> = {}
    // A comment before a rule would read as part of its selectors.
    const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '')
    for (const { name } of bases) {
        // Its rules of custom properties, in order: its own, and those it shares with the other looks, whose selectors
        // list it among theirs, e.g. the label weights every look sets alike, which no look's own rule repeats.
        const found: Record<string, string> = {}
        for (const [, selectors = '', block = ''] of withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
            if (!selectors.split(',').some((selector) => selector.trim() === `.nb-theme-${name}`)) {
                continue
            }
            for (const declaration of block.split(';')) {
                const at = declaration.indexOf(':')
                if (declaration.trim().startsWith('--') && at > 0) {
                    found[declaration.slice(0, at).trim().slice(2)] = declaration.slice(at + 1).trim()
                }
            }
        }
        if (Object.keys(found).length < 100) {
            throw new Error(`The ${name} look's theme compiled to ${Object.keys(found).length} variables`)
        }
        themes[name] = found
    }
    return themes
}

const COLOUR = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi

/**
 * The value with each colour that follows the brand written as its mix of `color-primary-500`, from the value with
 * Lyra's primary and with each probe's: a share of the primary and a colour of its own, the same in each, as Sass's
 * `color.mix` gives, and a see-through one's alpha, the same in each, e.g. KDE's hovered accent, the primary at 30%, as
 * a mix with `transparent`. Undefined where a colour follows the brand otherwise, e.g. a shade of its palette, or the
 * rest of the value changes too.
 */
export function brandMix(value: string, probed: string[]): string | undefined {
    const rest = (text: string) => text.replace(COLOUR, '·')
    if (probed.some((other) => rest(other) !== rest(value))) {
        return undefined
    }
    const colours = [value, ...probed].map((text) => [...text.matchAll(COLOUR)].map(([colour]) => rgbaOf(colour)))
    const primaries = [LYRA_PRIMARY, ...PROBES]
    const mixes = colours[0].map((_, position) => {
        const seen = colours.map((list) => list[position])
        if (seen.some((colour) => !colour)) {
            return undefined
        }
        const [own, ...others] = seen as number[][]
        if (others.every((colour) => colour.every((channel, at) => Math.abs(channel - own[at]) < 0.5))) {
            return 'same'
        }
        // A see-through colour, e.g. KDE's hovered accent, the primary at 30%, keeps one alpha whatever the primary.
        const alpha = own[3] ?? 1
        if (seen.some((colour) => Math.abs((colour as number[])[3] - alpha) > 0.005)) {
            return undefined
        }
        const translucent = (colour: string) => (alpha < 1 ? `color-mix(in srgb, ${colour} ${Math.round(alpha * 10000) / 100}%, transparent)` : colour)
        // The primary's share from the two probes, each channel's alike, and the colour it's mixed with.
        const [one, two] = others
        const shares = [0, 1, 2].map((at) => (one[at] - two[at]) / (PROBES[0][at] - PROBES[1][at]))
        const share = shares.reduce((sum, each) => sum + each, 0) / 3
        if (shares.some((each) => Math.abs(each - share) > 0.01) || share <= 0 || share > 1.001) {
            return undefined
        }
        if (share > 0.999) {
            return translucent('var(--color-primary-500)')
        }
        const base = [0, 1, 2].map((at) => (one[at] - share * PROBES[0][at]) / (1 - share))
        // Lyra's own primary must come out as the look gives it, too.
        const fits = seen.every((colour, which) => [0, 1, 2].every((at) => Math.abs(share * primaries[which][at] + (1 - share) * base[at] - (colour as number[])[at]) < 1))
        if (!fits || base.some((channel) => channel < -1 || channel > 256)) {
            return undefined
        }
        return translucent(`color-mix(in srgb, var(--color-primary-500) ${Math.round(share * 10000) / 100}%, ${hex(base)})`)
    })
    if (mixes.some((mix) => mix === undefined)) {
        return undefined
    }
    let index = 0
    return value.replace(COLOUR, (colour) => {
        const mix = mixes[index++]
        return mix === 'same' || !mix ? colour : mix
    })
}

/** A CSS colour's channels, 0–255, and its alpha, 0–1. */
function rgbaOf(colour: string): number[] | undefined {
    const hexDigits = /^#([0-9a-f]{3,8})$/i.exec(colour)?.[1]
    if (hexDigits) {
        const digits = hexDigits.length <= 4 ? hexDigits.split('').map((digit) => digit + digit).join('') : hexDigits
        const [r, g, b, a = 255] = (digits.match(/../g) ?? []).map((pair) => parseInt(pair, 16))
        return [r, g, b, a / 255]
    }
    const parts = /^rgba?\(([^)]*)\)$/i.exec(colour)?.[1]?.split(/[\s,/]+/).filter(Boolean)
    if (!parts || parts.length < 3) {
        return undefined
    }
    const channel = (text: string) => (text.endsWith('%') ? (parseFloat(text) / 100) * 255 : parseFloat(text))
    const alpha = parts[3] === undefined ? 1 : parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])
    return [channel(parts[0]), channel(parts[1]), channel(parts[2]), alpha]
}

function hex(channels: number[]): string {
    return `#${channels.slice(0, 3).map((channel) => Math.round(Math.max(0, Math.min(255, channel))).toString(16).padStart(2, '0')).join('')}`
}
