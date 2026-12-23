import { join } from 'node:path'

import * as sass from 'sass'

import { lookBaseName, LOOKS } from './look-code.ts'
import { ROOT } from './paths.ts'

/** Lyra's primary colour, which a look takes without a brand, and two others to see which colours follow it. */
const LYRA_PRIMARY = [0x34, 0x69, 0xd1]
const PROBES = [
    [0x20, 0xc0, 0x40],
    [0xd0, 0x30, 0xb0]
]

/**
 * Every look's light and dark theme's variables as the compiled CSS defines them, e.g. `var(--color-primary-500)`, by
 * the look's base name, e.g. `gnome-dark`: compiled from lyr-native's Sass without a brand, as the theme functions
 * give them. A colour the look mixes from the brand's, e.g. GNOME's hovered accent, is that mix of
 * `color-primary-500`, as `color-mix()`, so it follows the brand a design sets as the look's own code does.
 */
export function lookThemes(): Record<string, Record<string, string>> {
    const lyra = compiled()
    const probes = PROBES.map((primary) => compiled(`(primary: ${hex(primary)})`))
    return Object.fromEntries(
        Object.entries(lyra).map(([base, variables]) => [
            base,
            Object.fromEntries(
                Object.entries(variables).map(([variable, value]) => {
                    const probed = probes.map((theme) => theme[base]?.[variable] ?? '')
                    return [variable, probed.every((other) => other === value) ? value : (brandMix(value, probed) ?? value)]
                })
            )
        ])
    )
}

/** The looks' themes compiled with the brand given, as Sass's map, by base name. */
function compiled(brand = '()'): Record<string, Record<string, string>> {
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
 * The value with each opaque colour that follows the brand written as its mix of `color-primary-500`, from the value
 * with Lyra's primary and with each probe's: a share of the primary and a colour of its own, the same in each, as
 * Sass's `color.mix` gives. Undefined where a colour follows the brand otherwise, e.g. a shade of its palette, or the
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
        if (seen.some((colour) => (colour as number[])[3] !== 1)) {
            return undefined
        }
        // The primary's share from the two probes, each channel's alike, and the colour it's mixed with.
        const [one, two] = others
        const shares = [0, 1, 2].map((at) => (one[at] - two[at]) / (PROBES[0][at] - PROBES[1][at]))
        const share = shares.reduce((sum, each) => sum + each, 0) / 3
        if (shares.some((each) => Math.abs(each - share) > 0.01) || share <= 0 || share > 1.001) {
            return undefined
        }
        if (share > 0.999) {
            return 'var(--color-primary-500)'
        }
        const base = [0, 1, 2].map((at) => (one[at] - share * PROBES[0][at]) / (1 - share))
        // Lyra's own primary must come out as the look gives it, too.
        const fits = seen.every((colour, which) => [0, 1, 2].every((at) => Math.abs(share * primaries[which][at] + (1 - share) * base[at] - (colour as number[])[at]) < 1))
        if (!fits || base.some((channel) => channel < -1 || channel > 256)) {
            return undefined
        }
        return `color-mix(in srgb, var(--color-primary-500) ${Math.round(share * 10000) / 100}%, ${hex(base)})`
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
