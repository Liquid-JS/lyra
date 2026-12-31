import { cssNameOf } from './names.ts'

/** A colour as a saved `.sketch` file has it, its channels 0–1. */
export interface FileColour {
    red: number
    green: number
    blue: number
    alpha: number
}

/** A colour variable as the file has it. */
export interface FileSwatch {
    do_objectID: string
    name: string
    value?: FileColour
}

/** A text style as the file has it, the part of it a class needs. */
export interface FileTextStyle {
    name: string
    value: {
        textStyle?: {
            encodedAttributes?: {
                MSAttributedStringFontAttribute?: { attributes?: { name?: string, size?: number } }
                MSAttributedStringColorAttribute?: FileColour & { swatchID?: string }
                MSAttributedStringTextTransformAttribute?: number
                kerning?: number
                paragraphStyle?: { maximumLineHeight?: number, alignment?: number }
            }
        }
        /** Its shadows, inner ones too, e.g. a letterpress's light edge under the letters. */
        shadows?: Array<{ isEnabled?: boolean, isInnerShadow?: boolean, offsetX: number, offsetY: number, blurRadius: number, color: FileColour & { swatchID?: string } }>
    }
}

/** A `.sketch` file's `document.json`, the parts the theme's files are written from. */
export interface FileDocument {
    do_objectID?: string
    userInfo?: Record<string, Record<string, unknown>>
    layerTextStyles?: { objects?: FileTextStyle[] }
    sharedSwatches?: { objects?: FileSwatch[] }
    // A library's, e.g. a kit copy's, the design uses, with the design's copy of each.
    foreignSwatches?: Array<{ libraryID?: string, localSwatch?: FileSwatch }>
    foreignTextStyles?: Array<{ libraryID?: string, localSharedStyle?: FileTextStyle }>
    foreignSymbols?: Array<{ libraryID?: string }>
}

/** The kit's own names, which a copy of the kit has as its own too, and aren't a design's. */
export interface KitNames {
    swatches: ReadonlySet<string>
    textStyles: ReadonlySet<string>
}

/**
 * The libraries a design takes from, the one it takes most from first, those to avoid last, e.g. the dark kit copy
 * given with `--dark`: where two libraries have a colour or a text style of one name, e.g. the light and the dark kit
 * copy, the design's is the first's.
 */
function libraryRank(document: FileDocument, avoid: ReadonlySet<string>): (library?: string) => number {
    const uses = new Map<string, number>()
    for (const { libraryID } of [...(document.foreignSwatches ?? []), ...(document.foreignTextStyles ?? []), ...(document.foreignSymbols ?? [])]) {
        if (libraryID) {
            uses.set(libraryID, (uses.get(libraryID) ?? 0) + 1)
        }
    }
    return (library) => (library && avoid.has(library) ? Number.MAX_SAFE_INTEGER : -(uses.get(library ?? '') ?? 0))
}

/** The first of each name: the document's own, then the libraries' by their rank. */
function ownByName<T extends { name: string }>(own: T[], foreign: Array<{ library?: string, item: T }>, rank: (library?: string) => number): Array<T & { library?: string }> {
    const byName = new Map<string, T & { library?: string }>()
    for (const item of own) {
        if (!byName.has(item.name)) {
            byName.set(item.name, item)
        }
    }
    for (const { library, item } of [...foreign].sort((a, b) => rank(a.library) - rank(b.library))) {
        if (!byName.has(item.name)) {
            byName.set(item.name, { ...item, library })
        }
    }
    return [...byName.values()]
}

/**
 * The design's own text styles, not the kit's: its document's, and those of a library it uses that aren't the kit's,
 * e.g. the ones a designer keeps in a themed kit copy, as the guide says, one of each name.
 */
export function ownTextStyles(document: FileDocument, kit: KitNames, avoid: ReadonlySet<string> = new Set()): FileTextStyle[] {
    const own = (document.layerTextStyles?.objects ?? []).filter((style) => !kit.textStyles.has(style.name))
    const foreign = (document.foreignTextStyles ?? []).flatMap((entry) =>
        entry.localSharedStyle && !kit.textStyles.has(entry.localSharedStyle.name) ? [{ library: entry.libraryID, item: entry.localSharedStyle }] : []
    )
    return ownByName(own, foreign, libraryRank(document, avoid))
}

/** A colour as CSS has it, e.g. `#fff7e6`, or `#fff7e6a8` with its alpha. */
export function hexOf(colour: FileColour): string {
    const channel = (value: number) => Math.round(value * 255).toString(16).padStart(2, '0')
    return `#${channel(colour.red)}${channel(colour.green)}${channel(colour.blue)}${colour.alpha < 1 ? channel(colour.alpha) : ''}`
}

/** A design's own colour variable: its name, its CSS custom property's, e.g. `scoreboard-chalk`, and its colour. */
export interface OwnColour {
    name: string
    property: string
    value: string
    /** The library it comes from, if it isn't the document's own. */
    library?: string
}

/**
 * The design's own colour variables, not the kit's, e.g. `Scoreboard/Chalk` → `scoreboard-chalk`, with their colours:
 * its document's, and those of a library it uses that aren't the kit's, e.g. the ones a designer keeps in a themed kit
 * copy, as the guide says, one of each name.
 */
export function ownColours(document: FileDocument, kit: KitNames, avoid: ReadonlySet<string> = new Set()): OwnColour[] {
    const isOwn = (swatch: FileSwatch): swatch is FileSwatch & { value: FileColour } => !!swatch.value && !kit.swatches.has(swatch.name)
    const own = (document.sharedSwatches?.objects ?? []).filter(isOwn)
    const foreign = (document.foreignSwatches ?? []).flatMap((entry) => (entry.localSwatch && isOwn(entry.localSwatch) ? [{ library: entry.libraryID, item: entry.localSwatch }] : []))
    return ownByName(own, foreign, libraryRank(document, avoid)).map((swatch) => ({ name: swatch.name, property: cssNameOf(swatch.name), value: hexOf(swatch.value), ...(swatch.library ? { library: swatch.library } : {}) }))
}

/** The colour variables' names by the IDs the design's texts and its libraries' text styles name them by. */
export function swatchNamesOf(document: FileDocument): Map<string, string> {
    return new Map<string, string>([
        ...(document.sharedSwatches?.objects ?? []).map((swatch) => [swatch.do_objectID, swatch.name] as const),
        ...(document.foreignSwatches ?? []).flatMap((foreign) => (foreign.localSwatch ? [[foreign.localSwatch.do_objectID, foreign.localSwatch.name] as const] : []))
    ])
}

/**
 * A text style's alignment as CSS, where it isn't the start a text has anyway: Sketch's right as `end`, so a class
 * keeps it in a right-to-left page, centred and justified as theirs.
 */
export function textAlignOf(alignment?: number): string | undefined {
    return alignment === 1 ? 'end' : alignment === 2 ? 'center' : alignment === 3 ? 'justify' : undefined
}
