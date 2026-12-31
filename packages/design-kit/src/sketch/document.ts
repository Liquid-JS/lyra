import sketch = require('sketch')

import type { FileColour, FileLayer } from './file-format.ts'

/**
 * A path as the same file has it however it's reached: Sketch gives a path encoded, e.g. spaces as `%20`, with accented
 * letters, e.g. `å`, as a letter and its accent, and macOS's `/tmp`, `/var` and `/etc` are links to `/private/…`, which
 * Sketch gives either way.
 */
export const samePath = (path: string): string => decodeURIComponent(path).normalize('NFC').replace(/^\/private\/(tmp|var|etc)\//, '/$1/')

/** Whether an item comes from the library, e.g. a design's copy of a kit's symbol; with none, whether it's the design's own. */
export const sameLibrary = (item: { getLibrary(): sketch.Library | null }, library: sketch.Library | null): boolean => (item.getLibrary()?.id ?? null) === (library?.id ?? null)

/** An open document by its path, or by its ID: copies of a file share its ID, so a path finds the right one. */
export function openDocument(pathOrId: string): sketch.Document {
    const opened = sketch.getDocuments()
    const wanted = samePath(pathOrId)
    const found =
        opened.find((candidate) => candidate.path && samePath(String(candidate.path)) === wanted) ??
        opened.find((candidate) => candidate.id === pathOrId)
    if (!found) {
        throw new Error(`No open document ${pathOrId}: open it first, with sketch.Document.open(path, callback)`)
    }
    return found
}

/**
 * The kit's library by its file's path: added to the libraries if it isn't one yet, else the one already added, which
 * Sketch names after the file, as it won't add a library twice.
 */
export function kitLibrary(path: string): sketch.Library {
    try {
        return sketch.Library.getLibraryForDocumentAtPath(path)
    } catch (error) {
        const name = samePath(path).replace(/^.*\//, '').replace(/\.sketch$/, '')
        const added = sketch.getLibraries().find((library) => library.name.normalize('NFC') === name)
        if (!added) {
            throw error
        }
        return added
    }
}

/**
 * A text override's text as Sketch keeps it: Sketch reads an override as Markdown, its emphasis with `*` and `_` and
 * its links with `[` and `]`, e.g. a transcription's `CHOL[ERA]`, which a backslash before them keeps as they are.
 */
export const overrideText = (text: string): string => text.replace(/[*_[\]]/g, '\\$&')

/** An override's text as it shows, without the backslashes `overrideText` gives it, or the blank `setOverrides` gives an empty one. */
export const shownText = (text: string): string => text.replace(/\\([*_[\]])/g, '$1').replace(/\u200b/g, '')

/** How the scripts name a document: by its path, as copies of a file share its ID; by its ID before it's saved. */
export const documentName = (doc: sketch.Document): string => (doc.path ? decodeURIComponent(String(doc.path)) : doc.id)

/**
 * Gives Sketch a turn every quarter of a second, for a long script to await as it goes. Sketch frees what a script's
 * calls leave behind, such as the layouts a change works out, only between its turns: one long turn over the whole kit
 * holds gigabytes until it ends, enough to run a Mac out of memory. `beforeTurn` runs before each, e.g. to record that
 * the script is still going, which another script can read in that turn.
 */
export function pacer(beforeTurn?: () => void): () => Promise<void> {
    let turnStarted = Date.now()
    return async () => {
        if (Date.now() - turnStarted > 250) {
            beforeTurn?.()
            await new Promise<void>((resolve) => setTimeout(resolve, 0))
            turnStarted = Date.now()
        }
    }
}

/**
 * The page a design's symbols mirrored for right to left are on, and the prefix of their names, e.g.
 * `Right to left/Button/Medium/Rectangle`.
 */
export const MIRRORED = 'Right to left'

/**
 * The setting of the kit's symbols and styles a component's rebuild drew in the kit's theme again since a theme was last
 * applied, by name: the next theme changes all of them, and the rest only where a variable moved.
 */
export const REBUILT = 'lyra-theme-rebuilt'
/** Each component's fingerprint of what its last build drew, by its name, which tells a component built from an earlier model. */
export const BUILT = 'lyra-kit-built'

/** The setting of a mirrored copy, a symbol's or a screen's, that says what it mirrors, by its ID. */
export const MIRROR_OF = 'lyra-mirror-of'

/** The end of a mirrored screen's name, e.g. `Home · Phone · RTL`. */
export const MIRRORED_BOARD = ' · RTL'

/** Whether a screen is a mirrored copy of another, for checking right to left rather than a screen of the design. */
/** The setting `makeLogo` marks a logo's symbol with. */
export const LOGO = 'lyra-logo'

/** Whether a symbol is a logo: made by `makeLogo`, or named as a layout's `Brand` takes it, e.g. `Brand/Saltwake`. */
export const isLogo = (master: sketch.Layer): boolean => sketch.Settings.layerSettingForKey(master, LOGO) === true || master.name.startsWith('Brand/')

export const isMirroredBoard = (board: sketch.Layer): boolean => typeof sketch.Settings.layerSettingForKey(board, MIRROR_OF) === 'string' || board.name.endsWith(MIRRORED_BOARD)

/** The kit's symbol a symbol is, or mirrors. */
export const unmirrored = (name: string): string => (name.startsWith(`${MIRRORED}/`) ? name.slice(MIRRORED.length + 1) : name)

/** A layer and everything in it as the file format keeps it, in one call; see file-format.ts. */
export const fileFormatOf = (layer: sketch.Layer): FileLayer => sketch.export(layer, { formats: 'json', output: false }) as FileLayer

export const isStack = (data: FileLayer): boolean => data.groupLayout?._class === 'MSImmutableFlexGroupLayout'

/** A layer's setting as the file format keeps it: under the identifier of the plugin or script that wrote it. */
export function settingOf<T>(data: FileLayer, key: string): T | undefined {
    const info = data.userInfo ?? {}
    const owner = Object.keys(info).find((candidate) => info[candidate]?.[key] !== undefined)
    const value = owner ? info[owner]?.[key] : undefined
    return (typeof value === 'string' ? JSON.parse(value) : value) as T | undefined
}

/** A colour of the file format as `#rrggbbaa`, as the API gives colours. */
export const hexOf = (colour: FileColour): string => `#${[colour.red, colour.green, colour.blue, colour.alpha].map((channel) => Math.round(channel * 255).toString(16).padStart(2, '0')).join('')}`

/** A layer's children, for a layer that has any. */
export const childrenOf = (layer: sketch.Layer | sketch.Page): sketch.Layer[] => (layer as Partial<sketch.Group>).layers ?? []

/**
 * Whether a colour variable, style or symbol is the document's own, rather than a copy of a library's: a design that
 * uses the kit as a library has copies that follow the kit's.
 */
export const isLocal = (item: { getLibrary(): sketch.Library | null }): boolean => !item.getLibrary()

/** An instance's override with the names of the layers on its way, e.g. `Tab 2/Title`; `complete` where each was found. */
export interface NamedOverride {
    override: sketch.Override
    names: string[]
    complete: boolean
}

/**
 * An instance's overrides, each with the names of the layers on its way, through the symbols its overrides swap in:
 * read once, as reading `overrides` makes new objects each time, and each symbol's layers indexed once, rather than
 * searched for every override. With `locked`, its symbol's overrides that the symbol doesn't let change, which an
 * instance's don't list.
 */
export function namedOverrides(doc: sketch.Document, instance: sketch.SymbolInstance, locked = false): NamedOverride[] {
    const own = instance.overrides
    const overrides = locked ? (instance.master?.overrides ?? []).filter((override) => !override.editable) : own
    const swaps = new Map<string, string>()
    for (const override of own) {
        if (override.property === 'symbolID' && !override.isDefault) {
            swaps.set(override.path, String(override.value))
        }
    }
    const indexes = new Map<string, Map<string, sketch.Layer>>()
    const layersOf = (master: sketch.SymbolMaster) => {
        let index = indexes.get(master.id)
        if (!index) {
            const found = new Map<string, sketch.Layer>()
            const visit = (container: sketch.Layer) => {
                for (const child of childrenOf(container)) {
                    found.set(child.id, child)
                    visit(child)
                }
            }
            visit(master)
            indexes.set(master.id, found)
            index = found
        }
        return index
    }
    return overrides.map((override) => {
        const ids = override.path.split('/')
        const names: string[] = []
        let complete = true
        let master: sketch.SymbolMaster | undefined | null = instance.master
        for (let depth = 0; depth < ids.length && master; depth++) {
            const found = layersOf(master).get(ids[depth])
            names.push(found?.name ?? ids[depth])
            complete &&= !!found
            const swap = swaps.get(ids.slice(0, depth + 1).join('/'))
            master = swap ? doc.getSymbolMasterWithID(swap) : (found as sketch.SymbolInstance | undefined)?.master
        }
        return { override, names, complete: complete && names.length === ids.length }
    })
}

/**
 * Which layer an override changes, and what of it, by the names of the layers on its way there, e.g.
 * `Tab 2/Title_stringValue`: the same in a symbol and in a copy or another size of it, whose layers have IDs of their
 * own. Each nested instance's symbol is the one the instance's overrides swap in, if any.
 */
export const keyOf = ({ override, names, complete }: NamedOverride): string | undefined => (complete ? `${names.join('/')}_${override.property}` : undefined)

/** An override as a key and its value, to set on another instance, e.g. one of a copy of its symbol. */
export interface SavedOverride {
    key: string
    property: string
    value: unknown
    swatch?: sketch.Swatch
    depth: number
    /** Sets the symbol's own value instead, e.g. where a style the instance had is one the new symbol has no size of. */
    own?: boolean
}

/** An instance's overrides that aren't its symbol's own values, swaps first, outermost first. */
export function savedOverrides(doc: sketch.Document, instance: sketch.SymbolInstance): SavedOverride[] {
    return namedOverrides(doc, instance)
        .filter(({ override }) => !override.isDefault)
        .map((named) => ({ key: keyOf(named) ?? '', property: named.override.property, value: named.override.value, swatch: named.override.swatchValue, depth: named.override.path.split('/').length }))
        .filter((override) => override.key)
        .sort((a, b) => Number(b.property === 'symbolID') - Number(a.property === 'symbolID') || a.depth - b.depth)
}

/**
 * Sets saved overrides on an instance, where it has a layer by the same names, e.g. after its symbol was swapped; the
 * symbols they swap in through `swapIn`, e.g. mirrored copies.
 */
export function restoreOverrides(doc: sketch.Document, instance: sketch.SymbolInstance, saved: SavedOverride[], swapIn = (master: sketch.SymbolMaster) => master): void {
    // By key, found again after a swap, which brings the swapped symbol's overrides.
    const byKey = () => new Map(namedOverrides(doc, instance).flatMap((named) => (keyOf(named) ? [[keyOf(named), named.override] as const] : [])))
    let targets = byKey()
    for (const { key, property, value, swatch, own } of saved) {
        const target = targets.get(key)
        if (!target || target.property !== property) {
            continue
        }
        if (property === 'symbolID') {
            const swapped = doc.getSymbolMasterWithID(String(value))
            target.value = swapped ? swapIn(swapped).symbolId : value
            targets = byKey()
        } else if (own) {
            // As Sketch keeps an override across a swap by its layer's name, the new symbol's value for the same layer.
            const symbolValue = instance.master?.overrides.find((candidate) => candidate.path === target.path && candidate.property === property)?.value
            if (symbolValue !== undefined) {
                target.value = symbolValue
            }
        } else if (swatch) {
            target.swatchValue = swatch
        } else {
            target.value = value
        }
    }
}

const SIZES = ['Tiny', 'Small', 'Medium', 'Large', 'Giant']
const sizeOf = (name: string | undefined) => name?.split('/').map((part) => part.trim()).find((part) => SIZES.includes(part))

/** A style's name as overrides compare them, without the spaces around its parts, e.g. `Input/Small/Text`. */
const styleName = (name: string) => name.split('/').map((part) => part.trim()).join('/')

/**
 * A document's text and layer styles by ID and by name, and its libraries' styles it can import, found once for many
 * overrides: each list Sketch gives is new, and each of its styles' properties a call into Sketch.
 */
export interface StyleIndex {
    styles(text: boolean): { byId: Map<string, sketch.SharedStyle>, byName: Map<string, sketch.SharedStyle[]> }
    importable(library: sketch.Library, text: boolean): Array<{ readonly name: string, import(): sketch.SharedStyle }>
    /** A style imported into the document, which it has now. */
    add(style: sketch.SharedStyle, text: boolean): void
}

export function styleIndex(doc: sketch.Document): StyleIndex {
    const found = new Map<boolean, { byId: Map<string, sketch.SharedStyle>, byName: Map<string, sketch.SharedStyle[]> }>()
    const references = new Map<string, Array<{ readonly name: string, import(): sketch.SharedStyle }>>()
    const index: StyleIndex = {
        styles: (text) => {
            let styles = found.get(text)
            if (!styles) {
                styles = { byId: new Map(), byName: new Map() }
                found.set(text, styles)
                for (const style of text ? doc.sharedTextStyles : doc.sharedLayerStyles) {
                    index.add(style, text)
                }
            }
            return styles
        },
        importable: (library, text) => {
            const key = `${library.id}/${text}`
            let list = references.get(key)
            if (!list) {
                list = text ? library.getImportableTextStyleReferencesForDocument(doc) : library.getImportableLayerStyleReferencesForDocument(doc)
                references.set(key, list)
            }
            return list
        },
        add: (style, text) => {
            const { byId, byName } = index.styles(text)
            byId.set(style.id, style)
            const name = styleName(style.name)
            byName.set(name, [...(byName.get(name) ?? []), style])
        }
    }
    return index
}

/**
 * Saved overrides for another size of their symbol, e.g. `Select/Tiny/…` for `Select/Medium/…`: a style override is the
 * style of the same name at the new size, e.g. `Input/Small/…` for `Input/Medium/…`, else the new symbol's own one,
 * rather than the old size's type in the new size's box. A text style that has no such style, e.g. a filled
 * select's value in `Basic 800`, which the kit draws in medium alone, leaves its colour as the text's own.
 */
export function overridesForSize(doc: sketch.Document, saved: SavedOverride[], from: string | undefined, to: sketch.SymbolMaster, index = styleIndex(doc)): SavedOverride[] {
    const [was, now] = [sizeOf(from), sizeOf(to.name)]
    if (!was || !now || was === now) {
        return saved
    }
    const coloured = new Set(saved.filter((override) => override.property === 'textColor').map((override) => override.key))
    return saved.flatMap((override): SavedOverride[] => {
        if (override.property !== 'textStyle' && override.property !== 'layerStyle') {
            return [override]
        }
        const text = override.property === 'textStyle'
        const { byId, byName } = index.styles(text)
        const style = byId.get(String(override.value))
        const parts = style?.name.split('/').map((part) => part.trim())
        if (!style || !parts?.includes(was)) {
            return [override]
        }
        const name = parts.map((part) => (part === was ? now : part)).join('/')
        const library = style.getLibrary() ?? to.getLibrary()
        const sameNamed = byName.get(name) ?? []
        const importOne = () => {
            const imported = library ? index.importable(library, text).find((candidate) => styleName(candidate.name) === name)?.import() : undefined
            if (imported) {
                index.add(imported, text)
            }
            return imported
        }
        const resized = sameNamed.find((candidate) => sameLibrary(candidate, library)) ?? importOne() ?? sameNamed[0]
        if (resized) {
            return [{ ...override, value: resized.id }]
        }
        // The new symbol's own style, which Sketch would otherwise keep the old size's override over, as the layer has
        // the same name.
        const own = { ...override, own: true }
        const colourKey = override.key.replace(/_textStyle$/, '_textColor')
        if (!text || coloured.has(colourKey)) {
            return [own]
        }
        return [own, { key: colourKey, property: 'textColor', value: style.style.textColor, swatch: style.style.textSwatch, depth: override.depth }]
    })
}

/**
 * A document setting the kit's scripts record, e.g. `lyra-theme`: an object, which Sketch can give back as its JSON, or
 * nothing.
 */
export function readSetting<T>(doc: sketch.Document, key: string): T | undefined {
    const value = sketch.Settings.documentSettingForKey(doc, key)
    if (typeof value === 'string') {
        try {
            return JSON.parse(value) as T
        } catch {
            return undefined
        }
    }
    return (value ?? undefined) as T | undefined
}
