/**
 * A design's theme as code over one of Lyra's platform looks: the look's theme from the brand, with the design's own
 * values merged over it. Plain functions, for the theme script in Sketch and for `theme-files.mjs` in Node alike.
 */

/** Lyra's platform looks, as lyr-native's Sass modules name them. */
export const LOOKS = ['android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

export type LookName = (typeof LOOKS)[number]

/** Each look's name as its pages give it, e.g. `GNOME`. */
export const LOOK_TITLES: Record<LookName, string> = { android: 'Android', gnome: 'GNOME', ios: 'iOS', kde: 'KDE', macos: 'macOS', windows: 'Windows' }

/** A look's theme in a scheme, e.g. `gnome-dark`, as a theme the kit's theme script starts from. */
export const lookBaseName = (look: LookName, scheme: 'light' | 'dark') => (scheme === 'dark' ? `${look}-dark` : look)

/** A base theme's look and scheme, e.g. `gnome-dark` → GNOME's dark theme; none for Lyra's own themes. */
export function lookOfBase(base: string): { look: LookName, scheme: 'light' | 'dark' } | undefined {
    const [name = '', dark] = base.split(/-(?=dark$)/)
    const look = LOOKS.find((candidate) => candidate === name)
    return look ? { look, scheme: dark ? 'dark' : 'light' } : undefined
}

/** Whether a value is a list at its top level, e.g. a font stack or several shadows, which Sass would split. */
export function hasTopLevelComma(value: string): boolean {
    let depth = 0
    for (const char of value) {
        depth += char === '(' ? 1 : char === ')' ? -1 : 0
        if (char === ',' && depth === 0) {
            return true
        }
    }
    return false
}

/**
 * A theme map's entry as Sass reads it: a font's name, or a list, e.g. a font stack or several shadows, which a Sass
 * map would read as its own entries, as a string the CSS gets as it is.
 */
export const sassEntry = (key: string, value: string) =>
    key.includes('font-family') || hasTopLevelComma(value) ? `${key}: string.unquote('${value.replace(/'/g, '\\\'')}')` : `${key}: ${value}`

/** What a look takes from the product: its accent and its fonts, as `$brand` has them. */
export interface LookBrand {
    primary?: string
    /** A font stack, e.g. `'Fraunces', serif`. */
    displayFont?: string
    textFont?: string
}

/** A design over a look, as code: its name, the ID the Sass registers it by, the look, the brand and its own values. */
export interface LookCode {
    name: string
    id: string
    look: LookName
    scheme: 'light' | 'dark'
    brand: LookBrand
    overrides: Record<string, string>
    /** Lines the Sass starts with, as comments, e.g. what was left to the look. */
    notes?: string[]
}

/**
 * The app's `themes.scss` for a design over a look: the brand, the design's own values, and the look's theme from the
 * brand with them merged over it, registered by the design's ID over Lyra's default or dark theme.
 */
export function lookScss({ name, id, look, scheme, brand, overrides, notes = [] }: LookCode): string {
    const brandEntries = [
        ...(brand.primary ? [`primary: ${brand.primary}`] : []),
        ...(brand.displayFont ? [`display-font: (${brand.displayFont})`] : []),
        ...(brand.textFont ? [`text-font: (${brand.textFont})`] : [])
    ]
    const entries = Object.entries(overrides).sort(([a], [b]) => (a < b ? -1 : 1))
    const theme = `${look}.nb-${look}-theme($brand${scheme === 'dark' ? ', dark' : ''})`
    return [
        `// ${name} over Lyra's ${LOOK_TITLES[look]} look${scheme === 'dark' ? ', dark' : ''}: the app's themes.scss, with provideNbTheme({ name: '${id}' }), and`,
        `// @include ${look}.nb-${look}-look after nb-install for the look's structure CSS.`,
        ...notes.map((note) => `// ${note}`),
        '@use \'sass:map\';',
        '@use \'sass:string\';',
        '@forward \'@liquid-js/lyr-core/styles/theming\';',
        '@use \'@liquid-js/lyr-core/styles/theming\' as *;',
        `@use '@liquid-js/lyr-core/styles/themes/${scheme === 'dark' ? 'dark' : 'default'}';`,
        `@use '@liquid-js/lyr-native/styles/${look}';`,
        '',
        `$brand: (${brandEntries.join(', ')});`,
        '',
        entries.length ? ['$overrides: (', ...entries.map(([key, value]) => `  ${sassEntry(key, value)},`), ');'].join('\n') : '$overrides: ();',
        '',
        `$nb-themes: nb-register-theme(map.merge(${theme}, $overrides), ${id}, ${scheme === 'dark' ? 'dark' : 'default'});`,
        ''
    ].join('\n')
}

/** A system font stack's start, which a look's own text font stands for, e.g. San Francisco on Apple's platforms. */
const SYSTEM_FONT = /^\s*(-apple-system|system-ui|BlinkMacSystemFont)\b/

/** A value to compare by, as CSS reads it: `rgb(0 0 6 / 0.03)` as `rgba(0, 0, 6, 0.03)`, without case or spaces. */
const comparable = (value: string) =>
    value
        .toLowerCase()
        .replace(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+%?))?\s*\)/g, (_, r: string, g: string, b: string, a?: string) => `rgb(${r},${g},${b},${a ?? '1'})`)
        .replace(/\s+/g, '')

/** A design's values sorted over a look: the brand, the values of its own, and the look's it left to the look. */
export interface DesignOverLook {
    brand: LookBrand
    overrides: Record<string, string>
    /** The look's own values the design gives otherwise, which the look keeps unless they're kept: each with both. */
    dropped: Record<string, { design: string, look: string }>
    notes: string[]
}

/**
 * Sorts a design's theme for a look: its primary's main shade and its fonts are the brand, from which the look makes
 * its own shades and type; what the look sets itself, e.g. its surfaces, sizes and corners, is the look's, unless the
 * design's value is kept, by name or all with `true`; the rest are the design's own, merged over the look's theme.
 *
 * `values` are the design's, e.g. its theme's CSS variables, its primary's shades among them; `ownShades` the primary's
 * shades the design set itself, which the look makes from the brand rather; `own` the look's values that differ from
 * Lyra's theme of its scheme.
 */
export function designOverLook(values: Record<string, string>, own: Record<string, string>, look: LookName, options: { keep?: true | string[], ownShades?: string[] } = {}): DesignOverLook {
    const brand: LookBrand = {}
    const overrides: Record<string, string> = {}
    const dropped: Record<string, { design: string, look: string }> = {}
    const notes: string[] = []
    const kept = (key: string) => options.keep === true || !!options.keep?.includes(key)
    for (const [key, value] of Object.entries(values)) {
        if (key === 'color-primary-500') {
            brand.primary = value
        } else if (key === 'font-family-secondary') {
            brand.displayFont = value
        } else if (key === 'font-family-primary') {
            if (SYSTEM_FONT.test(value)) {
                notes.push(`The text font, ${value}, starts with the system's: the look's own text font stays.`)
            } else {
                brand.textFont = value
            }
        } else if (/^color-primary-(\d+|transparent-\d+)$/.test(key)) {
            // The look makes the primary's shades from the brand.
        } else if (key in own && !kept(key)) {
            if (comparable(own[key] ?? '') !== comparable(value)) {
                dropped[key] = { design: value, look: own[key] ?? '' }
            }
        } else {
            overrides[key] = value
        }
    }
    const shades = (options.ownShades ?? []).filter((shade) => shade !== 'color-primary-500')
    if (shades.length) {
        notes.push(`The design sets the primary's shades one by one (${shades.join(', ')}): the look makes them from the brand's primary, ${brand.primary ?? 'its own'}.`)
    }
    if (brand.displayFont) {
        notes.push('The look puts the display font on its own roles, e.g. large titles; `display-font-on` in $brand chooses others.')
    }
    if (look === 'android' && Object.keys(dropped).some((key) => /color|background/.test(key))) {
        notes.push('The Android look makes its colours from Material roles: give the design\'s surfaces as `$roles` to nb-android-theme, e.g. `(surface-container: …)`, rather than one variable at a time.')
    }
    if (Object.keys(dropped).length) {
        notes.push(`${Object.keys(dropped).length} of the design's values are the look's own and left to it; --keep keeps them all, or --keep=name,… those named.`)
    }
    return { brand, overrides, dropped, notes }
}

/**
 * Two themes' Sass as one file, e.g. a design's light theme and its dark copy's: their `@use` and `@forward` rules
 * first, once, as Sass takes them only there, then each theme's registration, the light one's first.
 */
export function bothSchemes(light: string, dark: string): string {
    const isRule = (line: string) => /^\s*@(use|forward)\b/.test(line)
    const [lightLines, darkLines] = [light, dark].map((scss) => scss.trimEnd().split('\n'))
    const rules = [...new Set([...(lightLines ?? []), ...(darkLines ?? [])].filter(isRule))]
    const rest = (lines: string[] = []) => lines.filter((line) => !isRule(line))
    return [...rules, '', ...rest(lightLines), '', ...rest(darkLines), ''].join('\n').replace(/\n{3,}/g, '\n\n')
}
