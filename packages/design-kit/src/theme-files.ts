import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { inflateRawSync } from 'node:zlib'

import { weightOfFace } from './sketch/theme/values.ts'

/** The kit's colour variables' CSS variables, by name, e.g. `Text/Hint` → `text-hint-color`, given when it's built. */
declare const KIT_SWATCHES: Record<string, string>
/** The kit's theme's font variables, e.g. `font-family-primary`, given when it's built. */
declare const KIT_FONTS: Record<string, string>

/** The theme as the theme script records it in the document, `lyra-theme`. */
interface RecordedTheme {
    name: string
    id: string
    base: string
    variables: Record<string, string>
    css: string
    scss: string
}

/** The files in a ZIP archive whose names pass `wanted`, e.g. a `.sketch` document's pages, read from its central directory. */
function readZipEntries(archive: Buffer, wanted: (name: string) => boolean): Map<string, Buffer> {
    // The end of the central directory: its signature, within the last 64 KiB and 22 bytes, its comment's room.
    let end = -1
    for (let candidate = archive.length - 22; candidate >= Math.max(0, archive.length - 65_557); candidate--) {
        if (archive.readUInt32LE(candidate) === 0x06054b50) {
            end = candidate
            break
        }
    }
    if (end < 0) {
        throw new Error('Not a ZIP archive, as a .sketch file is.')
    }
    const entries = new Map<string, Buffer>()
    const count = archive.readUInt16LE(end + 10)
    let at = archive.readUInt32LE(end + 16)
    for (let index = 0; index < count; index++) {
        const method = archive.readUInt16LE(at + 10)
        const compressed = archive.readUInt32LE(at + 20)
        const nameLength = archive.readUInt16LE(at + 28)
        const extraLength = archive.readUInt16LE(at + 30)
        const commentLength = archive.readUInt16LE(at + 32)
        const local = archive.readUInt32LE(at + 42)
        const entryName = archive.toString('utf8', at + 46, at + 46 + nameLength)
        if (wanted(entryName)) {
            const dataAt = local + 30 + archive.readUInt16LE(local + 26) + archive.readUInt16LE(local + 28)
            const data = archive.subarray(dataAt, dataAt + compressed)
            entries.set(entryName, method === 8 ? inflateRawSync(data) : Buffer.from(data))
        }
        at += 46 + nameLength + extraLength + commentLength
    }
    return entries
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

/** A name as a class or a custom property has it, e.g. `Eyebrow/Hint` → `eyebrow-hint`. */
const cssNameOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** The design's own colour variables, not the kit's, e.g. `Scoreboard/Chalk` → `scoreboard-chalk`, with their colours. */
function ownColours(document: FileDocument): Array<{ id: string, name: string, property: string, value: string }> {
    return (document.sharedSwatches?.objects ?? [])
        .filter((swatch) => swatch.value && !KIT_SWATCHES[swatch.name])
        .map((swatch) => ({ id: swatch.do_objectID, name: swatch.name, property: cssNameOf(swatch.name), value: hexOf(swatch.value as FileColour) }))
}

/** The design's own colour variables as custom properties, for its own CSS and typography classes. */
function coloursCss(theme: RecordedTheme, colours: ReturnType<typeof ownColours>): string {
    return [
        `/* ${theme.name}'s own colours, beside its theme's variables: use them in the app's CSS, e.g. color: var(--${colours[0].property}). */`,
        ':root {',
        ...colours.map((colour) => `  --${colour.property}: ${colour.value}; /* ${colour.name} */`),
        '}',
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
    }
}

interface FileDocument {
    userInfo?: Record<string, Record<string, unknown>>
    layerTextStyles?: { objects?: FileTextStyle[] }
    sharedSwatches?: { objects?: Array<{ do_objectID: string, name: string, value?: FileColour }> }
    // A library's, e.g. the kit's, with the design's copy of it.
    foreignSwatches?: Array<{ localSwatch?: { do_objectID: string, name: string } }>
}

function readDocument(file: string): FileDocument {
    const document = readZipEntries(readFileSync(file), (name) => name === 'document.json').get('document.json')
    if (!document) {
        throw new Error(`${file} has no document.json, as a saved .sketch file has.`)
    }
    return JSON.parse(document.toString('utf8')) as FileDocument
}

/** A family the app loads: its name, and the weights the design uses it in, upright and italic. */
interface ThemeFont {
    family: string
    weights: number[]
    italic: number[]
}

/**
 * The fonts the app loads for the theme, as Lyra ships none: the families its font variables name, e.g. `font-family-
 * secondary`, unless a stack starts with the system's, e.g. the default monospace one, each with the weights and italics
 * the design's texts use it in, by their faces' names, e.g. `HankenGrotesk-SemiBold` for 600.
 */
function themeFonts(file: string, theme: RecordedTheme): ThemeFont[] {
    const variables: Record<string, string> = { ...KIT_FONTS, ...theme.variables }
    const resolve = (value: string, depth = 0): string => (depth > 5 ? value : value.replace(/var\(--([\w-]+)\)/g, (whole, name: string) => (variables[name] ? resolve(variables[name], depth + 1) : whole)))
    const families = new Set<string>()
    for (const key of Object.keys(variables).filter((name) => /^font-family-(primary|secondary|mono)$/.test(name))) {
        const first = resolve(variables[key]).split(',')[0]?.replace(/["']/g, '').trim() ?? ''
        if (first && !/^(ui-|system-ui|-apple-system|blinkmacsystemfont|monospace|sans-serif|serif)/i.test(first)) {
            families.add(first)
        }
    }
    // The faces the design's texts are in, from its document and pages.
    const faces = new Set<string>()
    for (const data of readZipEntries(readFileSync(file), (name) => name === 'document.json' || name.startsWith('pages/')).values()) {
        for (const match of data.toString('utf8').matchAll(/"MSAttributedStringFontAttribute":\{"_class":"fontDescriptor","attributes":\{"name":"([^"]+)"/g)) {
            faces.add(match[1])
        }
    }
    const squeezed = (name: string) => name.replace(/[\s_-]/g, '').toLowerCase()
    return [...families].map((family) => {
        const own = [...faces].filter((face) => squeezed(face.split('-')[0]) === squeezed(family))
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
 * properties of the colours file, sizes in rem. A class is the style's name, e.g. `Eyebrow/Hint` → `.eyebrow-hint`.
 */
function typographyCss(document: FileDocument, theme: RecordedTheme, colours: ReturnType<typeof ownColours>): string | undefined {
    const styles = document.layerTextStyles?.objects ?? []
    if (!styles.length) {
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
        `/* ${theme.name}'s own text styles as classes, over its theme's variables: put one on a text, e.g. <span class="eyebrow">. */`,
        '/* Styles named for a size, e.g. Greeting/Laptop and Greeting/Phone, are one class that changes at Lyra\'s breakpoints. */'
    ]
    const declarationsOf = (style: FileTextStyle): string[] => {
        const attributes = style.value.textStyle?.encodedAttributes
        const font = attributes?.MSAttributedStringFontAttribute?.attributes
        const declarations = new Array<string>()
        if (font?.name) {
            const face = font.name
            const match = families.find((typeface) => face.replace(/-.*/, '').toLowerCase() === typeface.family.replace(/\s/g, '').toLowerCase())
            const named = match ? `var(--${match.key})` : `"${face.replace(/-.*/, '').replace(/([a-z])([A-Z])/g, '$1 $2')}"`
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
        if (attributes?.kerning) {
            declarations.push(`letter-spacing: ${rem(attributes.kerning)};`)
        }
        const transform = attributes?.MSAttributedStringTextTransformAttribute
        if (transform === 1 || transform === 2) {
            declarations.push(`text-transform: ${transform === 1 ? 'uppercase' : 'lowercase'};`)
        }
        const colour = attributes?.MSAttributedStringColorAttribute
        if (colour) {
            const variable = colour.swatchID
                ? (KIT_SWATCHES[swatchNames.get(colour.swatchID) ?? ''] ?? colours.find((own) => own.id === colour.swatchID)?.property)
                : undefined
            const channel = (value: number) => Math.round(value * 255)
            declarations.push(`color: ${variable ? `var(--${variable})` : `rgba(${channel(colour.red)}, ${channel(colour.green)}, ${channel(colour.blue)}, ${Math.round(colour.alpha * 100) / 100})`};`)
        }
        return declarations
    }
    // A style named for a size, e.g. `Greeting/Phone`: one class, `.greeting`, with each size's in its media query.
    const SIZES = ['laptop', 'tablet', 'phone'] as const
    const QUERIES: Record<(typeof SIZES)[number], string | undefined> = { laptop: undefined, tablet: '(width < 992px)', phone: '(width < 768px)' }
    const groups = new Map<string, Map<string, FileTextStyle>>()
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
        const className = cssNameOf(base)
        const plain = group.get('')
        // The widest size's look is the class's own; the narrower ones' follow in their queries.
        const own = plain ?? SIZES.map((size) => group.get(size)).find(Boolean)
        if (!own) {
            continue
        }
        lines.push('', `/* ${base}${plain ? '' : `: ${SIZES.filter((size) => group.has(size)).join(', ')}`} */`, `.${className} {`, ...declarationsOf(own).map((declaration) => `  ${declaration}`), '}')
        for (const size of SIZES) {
            const style = group.get(size)
            const query = QUERIES[size]
            if (style && style !== own && query) {
                lines.push(`@media ${query} {`, `  .${className} {`, ...declarationsOf(style).map((declaration) => `    ${declaration}`), '  }', '}')
            }
        }
    }
    return `${lines.join('\n')}\n`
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
 * it, in the CSS and the JSON, and on the console. It reads the saved `.sketch` file, so Sketch needn't run, e.g. for a developer or an agent handed the design:
 *
 * ```sh
 * node theme-files.mjs "Design.sketch" src/theme
 * ```
 */
function main(file: string | undefined, outDir = '.') {
    if (!file) {
        console.error('Usage: node theme-files.mjs <design.sketch> [output folder]')
        process.exit(1)
    }
    const document = readDocument(file)
    const theme = recordedTheme(file, document)
    mkdirSync(outDir, { recursive: true })
    const written: { json: string, css: string, scss: string, colours?: string, typography?: string } = {
        json: join(outDir, `${theme.id}-theme.json`),
        css: join(outDir, `${theme.id}-theme.css`),
        scss: join(outDir, `${theme.id}-theme.scss`)
    }
    const fonts = themeFonts(file, theme)
    const { line, googleFonts } = fontsText(fonts)
    const colours = ownColours(document)
    const ownVariables = Object.fromEntries(colours.map((colour) => [colour.property, colour.value]))
    writeFileSync(written.json, `${JSON.stringify({ name: theme.name, id: theme.id, base: theme.base, variables: theme.variables, ...(colours.length ? { colours: ownVariables } : {}), fonts }, null, 2)}\n`)
    // Lyra ships no fonts: the app loads the theme's, e.g. from Google Fonts where they're there.
    const fontsComment = fonts.length ? `/* Load these fonts in the app, as Lyra ships none: ${line}. From Google Fonts, if they're there: ${googleFonts} */\n` : ''
    writeFileSync(written.css, `${fontsComment}${theme.css.endsWith('\n') ? theme.css : `${theme.css}\n`}`)
    writeFileSync(written.scss, theme.scss.endsWith('\n') ? theme.scss : `${theme.scss}\n`)
    // The design's own colours, if it has any, as custom properties.
    if (colours.length) {
        written.colours = join(outDir, `${theme.id}-colours.css`)
        writeFileSync(written.colours, coloursCss(theme, colours))
    }
    // The design's own text styles, if it has any, as classes for its texts.
    const typography = typographyCss(document, theme, colours)
    if (typography) {
        written.typography = join(outDir, `${theme.id}-typography.css`)
        writeFileSync(written.typography, typography)
    }
    console.log(`${theme.name} from ${basename(file)}: ${Object.keys(theme.variables).length} variables → ${Object.values(written).join(', ')}`)
    if (fonts.length) {
        console.log(`Load these fonts in the app, as Lyra ships none: ${line}\nFrom Google Fonts, if they're there: ${googleFonts}`)
    }
}

main(process.argv[2], process.argv[3])
