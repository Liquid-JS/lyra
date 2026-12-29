import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

import { changedBoards, checkJson, checkMarkdown } from './check-report.ts'
import { bothSchemes, designOverLook, lookBaseName, lookOfBase, LOOKS, lookScss, LOOK_TITLES, type LookName } from './look-code.ts'
import type { StoredCheck } from './kit.ts'
import { cssNameOf, ownClassOf } from './names.ts'
import { readZipEntries } from './zip.ts'
import { weightOfFace } from './sketch/theme/values.ts'

/** The kit's colour variables' CSS variables, by name, e.g. `Text/Hint` → `text-hint-color`, given when it's built. */
declare const KIT_SWATCHES: Record<string, string>
/** The kit's theme's font variables, e.g. `font-family-primary`, given when it's built. */
declare const KIT_FONTS: Record<string, string>
/** Each look's theme's variables that differ from Lyra's theme of its scheme, by its base, e.g. `gnome-dark`, given when it's built. */
declare const LOOK_OWN: Record<string, Record<string, string>>
/**
 * The kit's own text styles and colour variables, by name, given when it's built: a copy of the kit, e.g. a themed one,
 * has them as its own, and they aren't a design's.
 */
declare const KIT_TEXT_STYLES: string[]
declare const KIT_SWATCH_NAMES: string[]

const kitTextStyles = new Set(KIT_TEXT_STYLES)
const kitSwatchNames = new Set(KIT_SWATCH_NAMES)

/** The design's own text styles, not the kit's, which a copy of the kit has too. */
const ownTextStyles = (document: FileDocument): FileTextStyle[] => (document.layerTextStyles?.objects ?? []).filter((style) => !kitTextStyles.has(style.name))

/** The theme as the theme script records it in the document, `lyra-theme`. */
interface RecordedTheme {
    name: string
    id: string
    base: string
    variables: Record<string, string>
    css: string
    scss: string
}

interface FileColour {
    red: number
    green: number
    blue: number
    alpha: number
}

/** A colour as CSS has it, e.g. `#fff7e6`, or `#fff7e6a8` with its alpha. */
function hexOf(colour: FileColour): string {
    const channel = (value: number) => Math.round(value * 255).toString(16).padStart(2, '0')
    return `#${channel(colour.red)}${channel(colour.green)}${channel(colour.blue)}${colour.alpha < 1 ? channel(colour.alpha) : ''}`
}

/** The design's own colour variables, not the kit's, e.g. `Scoreboard/Chalk` → `scoreboard-chalk`, with their colours. */
function ownColours(document: FileDocument): Array<{ id: string, name: string, property: string, value: string }> {
    return (document.sharedSwatches?.objects ?? [])
        .filter((swatch) => swatch.value && !KIT_SWATCHES[swatch.name] && !kitSwatchNames.has(swatch.name))
        .map((swatch) => ({ id: swatch.do_objectID, name: swatch.name, property: cssNameOf(swatch.name), value: hexOf(swatch.value as FileColour) }))
}

/**
 * The design's own colour variables as custom properties, for its own CSS and typography classes; with a dark copy's
 * theme, the dark copy's own colours of the same names under that theme's class, where their colours differ.
 */
function coloursCss(theme: RecordedTheme, colours: ReturnType<typeof ownColours>, dark?: { theme: RecordedTheme, colours: ReturnType<typeof ownColours> }): string {
    const darkByName = new Map(dark?.colours.map((colour) => [colour.name, colour]))
    const darker = colours.flatMap((colour) => {
        const other = darkByName.get(colour.name)
        return other && other.value !== colour.value ? [other] : []
    })
    return [
        `/* ${theme.name}'s own colours, beside its theme's variables: use them in the app's CSS, e.g. color: var(--${colours[0].property}). */`,
        ':root {',
        ...colours.map((colour) => `  --${colour.property}: ${colour.value}; /* ${colour.name} */`),
        '}',
        ...dark && darker.length ? [`.nb-theme-${dark.theme.id} {`, ...darker.map((colour) => `  --${colour.property}: ${colour.value}; /* ${colour.name} */`), '}'] : [],
        ''
    ].join('\n')
}

/** A text style as the file has it, the part of it a class needs. */
interface FileTextStyle {
    name: string
    value: {
        textStyle?: {
            encodedAttributes?: {
                MSAttributedStringFontAttribute?: { attributes?: { name?: string, size?: number } }
                MSAttributedStringColorAttribute?: { red: number, green: number, blue: number, alpha: number, swatchID?: string }
                MSAttributedStringTextTransformAttribute?: number
                kerning?: number
                paragraphStyle?: { maximumLineHeight?: number, alignment?: number }
            }
        }
        /** Its shadows, inner ones too, e.g. a letterpress's light edge under the letters. */
        shadows?: Array<{ isEnabled?: boolean, isInnerShadow?: boolean, offsetX: number, offsetY: number, blurRadius: number, color: FileColour & { swatchID?: string } }>
    }
}

interface FileDocument {
    userInfo?: Record<string, Record<string, unknown>>
    layerTextStyles?: { objects?: FileTextStyle[] }
    sharedSwatches?: { objects?: Array<{ do_objectID: string, name: string, value?: FileColour }> }
    // A library's, e.g. the kit's, with the design's copy of it.
    foreignSwatches?: Array<{ localSwatch?: { do_objectID: string, name: string } }>
    // The kit's text styles the design uses.
    foreignTextStyles?: Array<{ localSharedStyle?: { name: string } }>
}

function readDocument(file: string): FileDocument {
    const document = readZipEntries(readFileSync(file), (name) => name === 'document.json').get('document.json')
    if (!document) {
        throw new Error(`${file} has no document.json, as a saved .sketch file has.`)
    }
    return JSON.parse(document.toString('utf8')) as FileDocument
}

/** A layer as a saved page holds it, with the layers it holds. */
interface FileLayer {
    do_objectID: string
    layers?: FileLayer[]
}

/** Each board's, i.e. each page's top layer's, count of layers, itself among them, by ID, as the kit's check counts them. */
function boardLayers(file: string): Record<string, number> {
    const layersIn = (layer: FileLayer): number => 1 + (layer.layers ?? []).reduce((sum, child) => sum + layersIn(child), 0)
    const pages = readZipEntries(readFileSync(file), (name) => name.startsWith('pages/') && name.endsWith('.json'))
    return Object.fromEntries(
        [...pages.values()].flatMap((page) => ((JSON.parse(page.toString('utf8')) as { layers?: FileLayer[] }).layers ?? []).map((board) => [board.do_objectID, layersIn(board)]))
    )
}

/** The check a design records, as the kit's check stored it, if it was checked. */
function recordedCheck(document: FileDocument): StoredCheck | undefined {
    for (const settings of Object.values(document.userInfo ?? {})) {
        const value = settings['lyra-check']
        if (value) {
            return (typeof value === 'string' ? JSON.parse(value) : value) as StoredCheck
        }
    }
    return undefined
}

/**
 * A face's family as its PostScript name spells it, e.g. `DMMono-Italic` → `DM Mono`, for a family the theme doesn't
 * name. A variable font's instances may name their upright and italic as families of their own, e.g. `BesleyRoman-Regular`
 * and `BesleyItalic-Italic`, which are Besley's.
 */
const familyOfFace = (face: string) =>
    face
        .replace(/-.*/, '')
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .replace(/(.) (Roman|Italic)$/, '$1')

const squeezed = (name: string) => name.replace(/[\s_-]/g, '').toLowerCase()

/** Whether a face is of a family, e.g. `BesleyRoman-SemiBold` of Besley, or `DMMono-Italic` of DM Mono. */
const isOfFamily = (face: string, family: string) => [squeezed(face.split('-')[0]), squeezed(familyOfFace(face))].includes(squeezed(family))

/** A family the app loads: its name, and the weights the design uses it in, upright and italic. */
interface ThemeFont {
    family: string
    weights: number[]
    italic: number[]
}

/**
 * The fonts the app loads for the theme, as Lyra ships none: the families its font variables name, e.g. `font-family-
 * secondary`, unless a stack starts with the system's, e.g. the default monospace one, and those of the design's own text
 * styles, each with the weights and italics the design's texts use it in, by their faces' names, e.g.
 * `HankenGrotesk-SemiBold` for 600.
 */
function themeFonts(file: string, theme: RecordedTheme, document: FileDocument): ThemeFont[] {
    // Over a look, its fonts, e.g. GNOME's Adwaita Sans, rather than Lyra's.
    const lookFonts = Object.fromEntries(Object.entries(LOOK_OWN[theme.base] ?? {}).filter(([name]) => name.startsWith('font-family-')))
    const base: Record<string, string> = { ...KIT_FONTS, ...lookFonts }
    const variables: Record<string, string> = { ...base, ...theme.variables }
    const firstOf = (key: string, values: Record<string, string>) => {
        const resolve = (value: string, depth = 0): string => (depth > 5 ? value : value.replace(/var\(--([\w-]+)\)/g, (whole, name: string) => (values[name] ? resolve(values[name], depth + 1) : whole)))
        return resolve(values[key] ?? '').split(',')[0]?.replace(/["']/g, '').trim() ?? ''
    }
    const families = new Set<string>()
    for (const key of Object.keys(variables).filter((name) => /^font-family-(primary|secondary|mono)$/.test(name))) {
        const first = firstOf(key, variables)
        // The look's own font, which the theme keeps, is the platform's, e.g. GNOME's Adwaita Sans: not one to load.
        const platforms = Object.keys(lookFonts).length > 0 && first === firstOf(key, base)
        if (first && !platforms && !/^(ui-|system-ui|-apple-system|blinkmacsystemfont|monospace|sans-serif|serif)/i.test(first)) {
            families.add(first)
        }
    }
    // The families of the design's own text styles that aren't the theme's, e.g. an italic serif for titles.
    for (const style of ownTextStyles(document)) {
        const face = style.value.textStyle?.encodedAttributes?.MSAttributedStringFontAttribute?.attributes?.name
        if (face && ![...families].some((family) => isOfFamily(face, family))) {
            families.add(familyOfFace(face))
        }
    }
    // The faces the design's texts are in, from its document and pages, but the kit's Theme and Check pages, which show
    // the kit's own.
    const faces = new Set<string>()
    for (const [entry, data] of readZipEntries(readFileSync(file), (name) => name === 'document.json' || name.startsWith('pages/'))) {
        const text = data.toString('utf8')
        if (entry.startsWith('pages/') && ['Theme', 'Check'].includes((JSON.parse(text) as { name?: string }).name ?? '')) {
            continue
        }
        for (const match of text.matchAll(/"MSAttributedStringFontAttribute":\{"_class":"fontDescriptor","attributes":\{"name":"([^"]+)"/g)) {
            faces.add(match[1])
        }
    }
    return [...families].map((family) => {
        const own = [...faces].filter((face) => isOfFamily(face, family))
        const weightsOf = (italic: boolean) => [...new Set(own.filter((face) => /italic|oblique/i.test(face) === italic).map(weightOfFace))].sort((a, b) => a - b)
        return { family, weights: weightsOf(false), italic: weightsOf(true) }
    })
}

/** The fonts as a line, e.g. `Instrument Serif 400, 400 italic`, and as a Google Fonts stylesheet's address. */
function fontsText(fonts: ThemeFont[]): { line: string, googleFonts: string } {
    const line = fonts.map((font) => `${font.family}${[...font.weights.map(String), ...font.italic.map((weight) => `${weight} italic`)].length ? ` ${[...font.weights.map(String), ...font.italic.map((weight) => `${weight} italic`)].join(', ')}` : ''}`).join('; ')
    const query = fonts
        .map((font) => {
            const name = font.family.replace(/ /g, '+')
            if (!font.italic.length) {
                return `family=${name}${font.weights.length ? `:wght@${font.weights.join(';')}` : ''}`
            }
            const pairs = [...font.weights.map((weight) => `0,${weight}`), ...font.italic.map((weight) => `1,${weight}`)]
            return `family=${name}:ital,wght@${pairs.join(';')}`
        })
        .join('&')
    return { line, googleFonts: `https://fonts.googleapis.com/css2?${query}&display=swap` }
}

const rem = (pixels: number) => `${Math.round((pixels / 16) * 10000) / 10000}rem`

/**
 * The design's own text styles, e.g. an eyebrow or a second display size, as CSS classes over the theme: its fonts as
 * the theme's font variables where they're its, its colour variables as theirs, the design's own as the custom
 * properties of the colours file, sizes in rem. A class is the theme's ID and the style's name, e.g. `Eyebrow/Hint` in
 * `acme` → `.acme-eyebrow-hint`.
 */
function typographyCss(document: FileDocument, theme: RecordedTheme, colours: ReturnType<typeof ownColours>): { css: string, notes: string[] } | undefined {
    const styles = ownTextStyles(document)
    // The kit's Display, which has no class of Lyra's as headings have, where the design uses it, and no style of its
    // own takes that class's name, e.g. `Display/Laptop`.
    const display =
        (document.foreignTextStyles ?? []).some((foreign) => foreign.localSharedStyle?.name.startsWith('Display/')) &&
        !styles.some((style) => /^display(\/|$)/i.test(style.name.trim()))
    if (!styles.length && !display) {
        return undefined
    }
    const swatchNames = new Map<string, string>([
        ...(document.sharedSwatches?.objects ?? []).map((swatch) => [swatch.do_objectID, swatch.name] as const),
        ...(document.foreignSwatches ?? []).flatMap((foreign) => (foreign.localSwatch ? [[foreign.localSwatch.do_objectID, foreign.localSwatch.name] as const] : []))
    ])
    // The theme's typefaces, by their first family's name without spaces, as a face's PostScript name starts.
    const families = Object.entries(theme.variables)
        .filter(([key]) => key.startsWith('font-family-'))
        .map(([key, stack]) => ({ key, family: stack.split(',')[0].replace(/["']/g, '').trim() }))
    const lines = [
        `/* ${theme.name}'s own text styles as classes, over its theme's variables: put one on a text, e.g. <span class="${theme.id}-eyebrow">. */`,
        `/* Each starts with the theme's ID, ${theme.id}, so the app's own classes keep their names. */`,
        '/* Styles named for a size, e.g. Greeting/Laptop and Greeting/Phone, are one class that changes at Lyra\'s breakpoints, and a class per size that doesn\'t, e.g. .acme-greeting-phone. */'
    ]
    if (display) {
        const measures = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-transform']
        lines.push(
            '',
            '/* The kit\'s Display, which has no class of Lyra\'s: the theme\'s display variables, its colour by a text class, e.g. text-hint. */',
            `.${theme.id}-display {`,
            ...measures.map((measure) => `  ${measure}: var(--text-display-${measure});`),
            '}'
        )
    }
    const declarationsOf = (style: FileTextStyle): string[] => {
        const attributes = style.value.textStyle?.encodedAttributes
        const font = attributes?.MSAttributedStringFontAttribute?.attributes
        const declarations = new Array<string>()
        if (font?.name) {
            const face = font.name
            const match = families.find((typeface) => isOfFamily(face, typeface.family))
            const named = match ? `var(--${match.key})` : `"${familyOfFace(face)}"`
            declarations.push(`font-family: ${named};`, `font-weight: ${weightOfFace(face)};`)
            if (/italic|oblique/i.test(face)) {
                declarations.push('font-style: italic;')
            }
        }
        if (font?.size) {
            declarations.push(`font-size: ${rem(font.size)};`)
        }
        const lineHeight = attributes?.paragraphStyle?.maximumLineHeight
        if (lineHeight) {
            declarations.push(`line-height: ${rem(lineHeight)};`)
        }
        // Its spacing and case as the style draws them, none included, so an element's own, e.g. a heading's capitals in
        // a theme whose headings have them, don't change it.
        declarations.push(`letter-spacing: ${attributes?.kerning ? rem(attributes.kerning) : '0'};`)
        const transform = attributes?.MSAttributedStringTextTransformAttribute
        declarations.push(`text-transform: ${transform === 1 ? 'uppercase' : transform === 2 ? 'lowercase' : 'none'};`)
        const cssColour = (paint: FileColour & { swatchID?: string }) => {
            const variable = paint.swatchID
                ? (KIT_SWATCHES[swatchNames.get(paint.swatchID) ?? ''] ?? colours.find((own) => own.id === paint.swatchID)?.property)
                : undefined
            const channel = (value: number) => Math.round(value * 255)
            return variable ? `var(--${variable})` : `rgba(${channel(paint.red)}, ${channel(paint.green)}, ${channel(paint.blue)}, ${Math.round(paint.alpha * 100) / 100})`
        }
        const colour = attributes?.MSAttributedStringColorAttribute
        if (colour) {
            declarations.push(`color: ${cssColour(colour)};`)
        }
        // Shadows: text-shadow has no inset, so an inner one is noted for the app to draw as it sees fit.
        const shadows = (style.value.shadows ?? []).filter((shadow) => shadow.isEnabled !== false)
        const px = (value: number) => (value ? `${value}px` : '0')
        const shadowText = (shadow: (typeof shadows)[number]) => `${px(shadow.offsetX)} ${px(shadow.offsetY)} ${px(shadow.blurRadius)} ${cssColour(shadow.color)}`
        const outer = shadows.filter((shadow) => !shadow.isInnerShadow)
        if (outer.length) {
            declarations.push(`text-shadow: ${outer.map(shadowText).join(', ')};`)
        }
        const inner = shadows.filter((shadow) => shadow.isInnerShadow)
        if (inner.length) {
            declarations.push(`/* inner shadow ${inner.map(shadowText).join(', ')}: CSS has none for text */`)
        }
        return declarations
    }
    // A style named for a size, e.g. `Greeting/Phone`: one class, `.acme-greeting`, with each size's in its media query.
    const SIZES = ['laptop', 'tablet', 'phone'] as const
    const QUERIES: Record<(typeof SIZES)[number], string | undefined> = { laptop: undefined, tablet: '(width < 992px)', phone: '(width < 768px)' }
    const groups = new Map<string, Map<string, FileTextStyle>>()
    const notes = new Array<string>()
    for (const style of styles) {
        const parts = style.name.split('/')
        const size = parts.length > 1 ? parts[parts.length - 1].trim().toLowerCase() : ''
        const sized = (SIZES as ReadonlyArray<string>).includes(size)
        const base = sized ? parts.slice(0, -1).join('/') : style.name
        const group = groups.get(base) ?? new Map<string, FileTextStyle>()
        group.set(sized ? size : '', style)
        groups.set(base, group)
    }
    for (const [base, group] of groups) {
        const className = ownClassOf(theme.id, base)
        const plain = group.get('')
        // The widest size's look is the class's own; the narrower ones' follow in their queries.
        const own = plain ?? SIZES.map((size) => group.get(size)).find(Boolean)
        if (!own) {
            continue
        }
        // A size the design has no style for, e.g. a phone's, keeps the next wider one's.
        const missing = plain ? [] : SIZES.filter((size, index) => !group.has(size) && SIZES.slice(0, index).some((wider) => group.has(wider)))
        const kept = missing.map((size) => `on a ${size}, the ${SIZES.slice(0, SIZES.indexOf(size)).filter((wider) => group.has(wider)).pop() ?? ''}'s`)
        if (missing.length) {
            notes.push(`${base} has no ${missing.join(' or ')} size: .${className} is, ${kept.join(', ')}. Add ${missing.map((size) => `${base}/${size[0].toUpperCase()}${size.slice(1)}`).join(' and ')} to the design for its own.`)
        }
        lines.push('', `/* ${base}${plain ? '' : `: ${SIZES.filter((size) => group.has(size)).join(', ')}${kept.length ? `; ${kept.join(', ')}` : ''}`} */`, `.${className} {`, ...declarationsOf(own).map((declaration) => `  ${declaration}`), '}')
        for (const size of SIZES) {
            const style = group.get(size)
            const query = QUERIES[size]
            if (style && style !== own && query) {
                lines.push(`@media ${query} {`, `  .${className} {`, ...declarationsOf(style).map((declaration) => `    ${declaration}`), '  }', '}')
            }
        }
        // Each size's look at every width too, e.g. `.acme-greeting-tablet`, for a text that keeps it on another
        // size's screen.
        for (const size of SIZES) {
            const style = group.get(size)
            if (style) {
                lines.push(`.${className}-${size} {`, ...declarationsOf(style).map((declaration) => `  ${declaration}`), '}')
            }
        }
    }
    return { css: `${lines.join('\n')}\n`, notes }
}

/** The theme a design records: its document's settings hold it under the plugin's identifier, or a script runner's. */
function recordedTheme(file: string, document = readDocument(file)): RecordedTheme {
    const { userInfo = {} } = document
    for (const settings of Object.values(userInfo)) {
        const value = settings['lyra-theme']
        if (value) {
            return (typeof value === 'string' ? JSON.parse(value) : value) as RecordedTheme
        }
    }
    throw new Error(`${file} records no theme: apply one with the kit's theme script, or Lyra › Apply theme, and save it.`)
}

/**
 * Writes the theme a design records, as the kit's theme script applied it, to files: the CSS over Lyra's prebuilt
 * theme, the Sass theme of its own and the variables as JSON, named by the theme's ID, e.g. `acme-theme.css`; the
 * design's own colour variables as custom properties, `acme-colours.css`, and its own text styles as classes,
 * `acme-typography.css`, where it has any; it names the fonts the app loads for
 * it, in the CSS and the JSON, and on the console. The design's last check, if it was checked, goes to
 * `acme-check.md` and `acme-check.json`, with the boards that gained or lost layers since; a design without a theme gets
 * those alone, named after its file. With `--dark` and a dark copy, both themes go in one Sass file too, and the
 * dark copy's own colours of the design's colours' names are their dark values. It reads the saved `.sketch` file, so
 * Sketch needn't run, e.g. for a developer or an agent handed the design:
 *
 * ```sh
 * node theme-files.mjs "Design.sketch" src/theme
 * ```
 */
const USAGE = 'Usage: node theme-files.mjs <design.sketch> [output folder] [--dark <dark copy.sketch>] [--look android|gnome|ios|kde|macos|windows [--keep | --keep=name,…]]'

function main(file: string | undefined, outDir = '.', options: { look?: LookName, keep?: true | string[], dark?: string } = {}) {
    if (!file) {
        console.error(USAGE)
        process.exit(1)
    }
    const document = readDocument(file)
    const check = recordedCheck(document)
    let theme: RecordedTheme
    try {
        theme = recordedTheme(file, document)
    } catch (error) {
        if (!check) {
            throw error
        }
        mkdirSync(outDir, { recursive: true })
        const id = basename(file).replace(/\.sketch$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'design'
        console.log(`${basename(file)}: ${(error as Error).message}`)
        writeCheck(file, outDir, id, check)
        return
    }
    mkdirSync(outDir, { recursive: true })
    const written: { json: string, css: string, scss: string, colours?: string, typography?: string } = {
        json: join(outDir, `${theme.id}-theme.json`),
        css: join(outDir, `${theme.id}-theme.css`),
        scss: join(outDir, `${theme.id}-theme.scss`)
    }
    const fonts = themeFonts(file, theme, document)
    const { line, googleFonts } = fontsText(fonts)
    const colours = ownColours(document)
    const ownVariables = Object.fromEntries(colours.map((colour) => [colour.property, colour.value]))
    // A dark copy's theme, e.g. the kit copied with kit-copy.mjs and themed over Dark, and its own colours, which give
    // the design's own colours of the same names their dark values.
    const darkDocument = options.dark ? readDocument(options.dark) : undefined
    const dark = options.dark && darkDocument ? { theme: recordedTheme(options.dark, darkDocument), colours: ownColours(darkDocument) } : undefined
    const darkVariables = Object.fromEntries((dark?.colours ?? []).filter((colour) => ownVariables[colour.property] !== undefined && ownVariables[colour.property] !== colour.value).map((colour) => [colour.property, colour.value]))
    writeFileSync(written.json, `${JSON.stringify({ name: theme.name, id: theme.id, base: theme.base, variables: theme.variables, ...(colours.length ? { colours: ownVariables } : {}), ...(Object.keys(darkVariables).length ? { darkColours: darkVariables } : {}), fonts }, null, 2)}\n`)
    // Lyra ships no fonts: the app loads the theme's, e.g. from Google Fonts where they're there.
    const fontsComment = fonts.length ? `/* Load these fonts in the app, as Lyra ships none: ${line}. From Google Fonts, if they're there: ${googleFonts}, which serves each family's weights at its default optical size and width, as its static files named after the family alone are */\n` : ''
    writeFileSync(written.css, `${fontsComment}${theme.css.endsWith('\n') ? theme.css : `${theme.css}\n`}`)
    writeFileSync(written.scss, theme.scss.endsWith('\n') ? theme.scss : `${theme.scss}\n`)
    // The design's own colours, if it has any, as custom properties.
    if (colours.length) {
        written.colours = join(outDir, `${theme.id}-colours.css`)
        writeFileSync(written.colours, coloursCss(theme, colours, dark))
    }
    // The design's own text styles, if it has any, as classes for its texts.
    const typography = typographyCss(document, theme, colours)
    if (typography) {
        written.typography = join(outDir, `${theme.id}-typography.css`)
        writeFileSync(written.typography, typography.css)
    }
    console.log(`${theme.name} from ${basename(file)}: ${Object.keys(theme.variables).length} variables → ${Object.values(written).join(', ')}`)
    if (fonts.length) {
        console.log(`Load these fonts in the app, as Lyra ships none: ${line}\nFrom Google Fonts, if they're there: ${googleFonts}`)
    }
    typography?.notes.forEach((note) => console.log(note))
    // The dark copy's theme beside this one's in one file.
    if (dark) {
        if (schemeOf(dark.theme) !== 'dark' || dark.theme.id === theme.id) {
            console.log(`${basename(options.dark ?? '')}'s theme, ${dark.theme.name}, should be a dark one of its own name, over Dark or a look's dark theme: it's over ${dark.theme.base}.`)
        }
        const both = join(outDir, `${theme.id}-themes.scss`)
        writeFileSync(both, bothSchemes(theme.scss, dark.theme.scss))
        console.log(`${theme.name} and ${dark.theme.name}, provideNbTheme({ name: '${theme.id}' }) and '${dark.theme.id}' → ${both}`)
        // The design's own colours the dark copy has none of by the same name keep one value in both schemes.
        const darkNames = new Set(dark.colours.map((colour) => colour.name))
        const lightOnly = colours.filter((colour) => !darkNames.has(colour.name)).map((colour) => colour.name)
        if (colours.length && lightOnly.length) {
            console.log(`${basename(options.dark ?? '')} has no colours named as these, which keep their one value in both schemes: ${lightOnly.join(', ')}. Add each to it by the same name, its dark value, for a dark one.`)
        }
    }
    if (options.look) {
        writeLookTheme(outDir, theme, options.look, options.keep, dark?.theme)
    }
    if (check) {
        writeCheck(file, outDir, theme.id, check, { name: theme.name, id: theme.id, base: theme.base })
    } else {
        console.log(`${basename(file)} records no check: run Lyra › Check design, or the kit's check script, and save it, for the check's files.`)
    }
}

/** Writes a design's check, as `<id>-check.md` and `<id>-check.json`, and says so, and which boards changed since. */
function writeCheck(file: string, outDir: string, id: string, check: StoredCheck, theme?: { name: string, id: string, base: string }) {
    const meta = { design: basename(file), theme, boardsNow: boardLayers(file) }
    const markdown = join(outDir, `${id}-check.md`)
    const json = join(outDir, `${id}-check.json`)
    writeFileSync(markdown, checkMarkdown(check, meta))
    writeFileSync(json, checkJson(check, meta))
    const changed = changedBoards(check, meta.boardsNow)
    console.log(`Check of ${check.checked.slice(0, 10)}: ${check.total} findings → ${markdown}, ${json}${changed.length ? `\nThese boards gained or lost layers since: ${changed.join(', ')}; check the design again and save it.` : ''}`)
}

/** A theme's CSS variables, as its CSS sets them over its base. */
function cssVariables(css: string): Record<string, string> {
    return Object.fromEntries([...css.matchAll(/^\s*--([\w-]+):\s*(.*);\s*$/gm)].map(([, key = '', value = '']) => [key, value]))
}

/** A theme's scheme, by its base: dark for Lyra's dark themes and a look's dark theme, e.g. `gnome-dark`. */
const schemeOf = (theme: RecordedTheme) => lookOfBase(theme.base)?.scheme ?? (/dark|cosmic/.test(theme.base) ? 'dark' : 'light')

/** A theme over a look: the Sass and what went where, and says what the look kept. */
function overLook(theme: RecordedTheme, look: LookName, keep?: true | string[]) {
    const base = lookOfBase(theme.base)
    const scheme = schemeOf(theme)
    if (base && base.look !== look) {
        console.log(`${theme.name} starts from the ${LOOK_TITLES[base.look]} look's theme, not ${LOOK_TITLES[look]}'s: its own values are those over ${LOOK_TITLES[base.look]}'s.`)
    }
    // A design that starts from the look sets its values over the look's on purpose: they're all its own.
    const own = base?.look === look ? {} : (LOOK_OWN[lookBaseName(look, scheme)] ?? {})
    const ownShades = Object.keys(theme.variables).filter((key) => /^color-primary-\d+$/.test(key))
    const sorted = designOverLook(cssVariables(theme.css), own, look, { keep, ownShades })
    // Registered by the theme's ID, as the theme alone is: the app has one or the other.
    const scss = lookScss({ name: theme.name, id: theme.id, look, scheme, brand: sorted.brand, overrides: sorted.overrides, notes: sorted.notes })
    console.log(`${theme.name} over the ${LOOK_TITLES[look]} look: ${Object.keys(sorted.overrides).length} of the design's values, ${Object.keys(sorted.dropped).length} left to the look`)
    for (const [key, { design, look: value }] of Object.entries(sorted.dropped).slice(0, 12)) {
        console.log(`  ${key}: the look's ${value}, not the design's ${design}`)
    }
    if (Object.keys(sorted.dropped).length > 12) {
        console.log(`  and ${Object.keys(sorted.dropped).length - 12} more, in the JSON`)
    }
    sorted.notes.forEach((note) => console.log(note))
    return { scss, report: { name: theme.name, id: theme.id, look, scheme, ...sorted } }
}

/**
 * Writes the theme over a look, `<id>-<look>-look.scss`, with the brand from the design and its values the look
 * doesn't set itself, registered by the theme's ID in place of `<id>-theme.scss`'s, and `<id>-<look>-look.json`, what
 * went where, the look's values the design gives otherwise among them; with a dark copy's theme, both, in one file.
 */
function writeLookTheme(outDir: string, theme: RecordedTheme, look: LookName, keep?: true | string[], dark?: RecordedTheme) {
    const light = overLook(theme, look, keep)
    const darkOne = dark && overLook(dark, look, keep)
    const scss = join(outDir, `${theme.id}-${look}-look.scss`)
    const json = join(outDir, `${theme.id}-${look}-look.json`)
    writeFileSync(scss, darkOne ? bothSchemes(light.scss, darkOne.scss) : light.scss)
    writeFileSync(json, `${JSON.stringify(darkOne ? { light: light.report, dark: darkOne.report } : light.report, null, 2)}\n`)
    console.log(`→ ${scss}, ${json}`)
}

/** The command's arguments: the design, the folder, `--dark` with a dark copy, `--look` with the look and `--keep` with what it keeps. */
function parseArguments(args: string[]): [string | undefined, string | undefined, { look?: LookName, keep?: true | string[], dark?: string }] {
    const positional: string[] = []
    const options: { look?: LookName, keep?: true | string[], dark?: string } = {}
    for (let index = 0; index < args.length; index++) {
        const arg = args[index] ?? ''
        if (arg === '--look') {
            const look = LOOKS.find((candidate) => candidate === args[index + 1])
            if (!look) {
                console.error(`--look takes one of ${LOOKS.join(', ')}`)
                process.exit(1)
            }
            options.look = look
            index++
        } else if (arg === '--dark') {
            options.dark = args[index + 1]
            if (!options.dark) {
                console.error('--dark takes the dark copy\'s .sketch file')
                process.exit(1)
            }
            index++
        } else if (arg === '--keep') {
            options.keep = true
        } else if (arg.startsWith('--keep=')) {
            options.keep = arg.slice('--keep='.length).split(',')
        } else if (arg === '-h' || arg === '--help') {
            console.log(USAGE)
            process.exit(0)
        } else if (arg.startsWith('-')) {
            console.error(`No option ${arg}. ${USAGE}`)
            process.exit(1)
        } else {
            positional.push(arg)
        }
    }
    return [positional[0], positional[1], options]
}

main(...parseArguments(process.argv.slice(2)))
