import sketch = require('sketch')

import type { ActiveTabOptions, CalendarMonthOptions, LogoOptions, OverridesOptions, PlaceOptions, ResizeOptions } from '../kit.ts'
import { childrenOf, openDocument, overridePathOf } from './document.ts'

/**
 * Resizes a board or a frame without scaling what's in it, as Sketch does when a script sets its frame: its layers
 * keep their places and sizes, e.g. a screen made taller for a longer page.
 */
export function resizeLayer(options: ResizeOptions): string {
    const doc = openDocument(options.document)
    const layer = doc.getLayerWithID(options.layer)
    if (!layer || (layer.type !== 'Artboard' && layer.type !== 'Group')) {
        throw new Error(`No board or frame ${options.layer} in the document`)
    }
    // Everything in it, outermost first, but inside instances, which their symbols lay out.
    const kept = new Array<{ layer: sketch.Layer, frame: sketch.Rectangle }>()
    const keep = (container: sketch.Layer) => {
        for (const child of childrenOf(container)) {
            kept.push({ layer: child, frame: { ...child.frame } })
            if (child.type !== 'SymbolInstance') {
                keep(child)
            }
        }
    }
    keep(layer)
    layer.frame = { ...layer.frame, width: options.width ?? layer.frame.width, height: options.height ?? layer.frame.height }
    for (const { layer: child, frame } of kept) {
        child.frame = frame
    }
    return JSON.stringify({ layer: layer.name, width: layer.frame.width, height: layer.frame.height, kept: kept.length })
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

/**
 * Sets a calendar instance to a month: its title, its weekdays from `firstDay`, and each cell's day, the days of the
 * months before and after as `Other Month`, with the days given as `selected`, `today` and `disabled` in those looks,
 * and those `marked` with a dot, as the kit's cell symbols draw them. A month whose days take six weeks gets the
 * calendar's `…/6 Weeks` symbol, and one that takes five the calendar without it, as code shows each.
 */
export function setCalendarMonth(options: CalendarMonthOptions): string {
    const doc = openDocument(options.document)
    const instance = doc.getLayerWithID(options.layer) as sketch.SymbolInstance | undefined
    if (instance?.type !== 'SymbolInstance' || !instance.master?.name.startsWith('Calendar/')) {
        throw new Error(`${options.layer} isn't an instance of one of the kit's calendars`)
    }
    const [year, month] = options.month.split('-').map(Number)
    if (!year || !month) {
        throw new Error(`The month is a year and a month, e.g. 2026-11, not ${options.month}`)
    }
    const firstDay = options.firstDay ?? 0
    const warnings: string[] = []

    // Five weeks or six, as the month takes: the calendar's symbol with them, at its height, keeping its width.
    const first = new Date(year, month - 1, 1)
    const offset = (first.getDay() - firstDay + 7) % 7
    const length = new Date(year, month, 0).getDate()
    const weeks = Math.ceil((offset + length) / 7)
    const fiveWeeks = instance.master.name.replace(/\/6 Weeks$/, '')
    const wantedName = weeks > 5 ? `${fiveWeeks}/6 Weeks` : fiveWeeks
    if (wantedName !== instance.master.name) {
        const masterLibrary = instance.master.getLibrary()
        const wanted = doc.getSymbols().find((master) => master.name === wantedName) ?? masterLibrary?.getImportableSymbolReferencesForDocument(doc).find((reference) => reference.name === wantedName)?.import()
        if (wanted) {
            instance.symbolId = wanted.symbolId
            instance.frame = { ...instance.frame, height: wanted.frame.height }
        }
    }

    // The cells, in order, each a swap of its symbol: their symbols' names, e.g. Calendar Cell/Single/Medium/Today.
    const isCell = (override: sketch.Override) => override.property === 'symbolID' && !override.path.includes('/') && /Cell( \d+)?$/.test(override.affectedLayer.name)
    const cells = instance.overrides.filter(isCell)
    const current = cells[0] ? doc.getSymbolMasterWithID(String(cells[0].value)) : undefined
    if (!current) {
        throw new Error(`${instance.master.name} has no cells to set`)
    }
    // A cell's name without its look, e.g. `Calendar Cell/Single/Medium/` of `…/Today/Marked`.
    const unmarked = current.name.replace(/\/Marked$/, '')
    const prefix = unmarked.slice(0, unmarked.lastIndexOf('/') + 1)
    const library = current.getLibrary()
    const symbols = new Map<string, sketch.SymbolMaster | undefined>()
    const symbolOf = (state: string) => {
        if (!symbols.has(state)) {
            const name = `${prefix}${state}`
            const found = doc.getSymbols().find((master) => master.name === name) ?? library?.getImportableSymbolReferencesForDocument(doc).find((reference) => reference.name === name)?.import()
            if (!found) {
                warnings.push(`No symbol ${name}`)
            }
            symbols.set(state, found)
        }
        return symbols.get(state)
    }

    if (offset + length > cells.length) {
        warnings.push(`${MONTHS[month - 1]} ${year} takes ${weeks} weeks; the calendar shows ${cells.length / 7}, so its last days are left out.`)
    }
    const days = cells.map((_, index) => {
        const date = new Date(year, month - 1, 1 - offset + index)
        const inMonth = date.getMonth() === month - 1
        const day = date.getDate()
        const state = !inMonth ? 'Other Month' : options.selected?.includes(day) ? 'Selected' : options.today === day ? 'Today' : options.disabled?.includes(day) ? 'Disabled' : 'Default'
        const marked = inMonth && state !== 'Disabled' && !!options.marked?.includes(day)
        return { day, state: marked ? `${state}/Marked` : state }
    })
    // The cells' looks first: swapping a cell's symbol changes the paths of the overrides inside it.
    cells.forEach((cell, index) => {
        const symbol = symbolOf(days[index]?.state ?? 'Default')
        if (symbol) {
            cell.value = symbol.symbolId
        }
    })
    const swapped = instance.overrides.filter(isCell)
    swapped.forEach((cell, index) => {
        const text = instance.overrides.find((override) => override.property === 'stringValue' && override.path.startsWith(`${cell.path}/`))
        if (text) {
            text.value = String(days[index]?.day ?? '')
        }
    })
    const title = instance.overrides.find((override) => override.property === 'stringValue' && override.affectedLayer.name === 'Calendar View Mode Text Text')
    if (title) {
        title.value = `${MONTHS[month - 1]} ${year}`
    }
    instance.overrides
        .filter((override) => override.property === 'stringValue' && /^Day Text( \d+)?$/.test(override.affectedLayer.name))
        .forEach((override, index) => {
            override.value = DAYS[(index + firstDay) % 7] ?? ''
        })
    return JSON.stringify({ calendar: instance.name, symbol: instance.master.name, month: `${MONTHS[month - 1]} ${year}`, cells: days.length, warnings })
}

/** The layers whose looks make a tab the active one: its link's styles and its title's and icon's colours. */
const TAB_LOOK_LAYERS = ['Link', 'Link Before', 'Title Text', 'Icon', 'Icon Glyph']
const LOOK_PROPERTIES = ['layerStyle', 'textStyle', 'textColor', 'fillColor']

/**
 * Makes one of an instance's tabs the active one, e.g. in a header or a phone's tab bar: the active tab's look, its
 * link's `…/Active` styles and its title's and icon's colours, swaps with the tab named, by its title or its number
 * from the start. Each keeps its own title, icon and badge; tabs in another row, e.g. a drawer's, stay as they are.
 */
export function setActiveTab(options: ActiveTabOptions): string {
    const doc = openDocument(options.document)
    const instance = doc.getLayerWithID(options.layer) as sketch.SymbolInstance | undefined
    if (instance?.type !== 'SymbolInstance') {
        throw new Error(`${options.layer} isn't an instance`)
    }
    // Each tab's overrides, by the nested instance they're in, and its row, the instance that one is in.
    const byTab = new Map<string, sketch.Override[]>()
    for (const override of instance.overrides) {
        const at = override.path.lastIndexOf('/')
        if (at > 0) {
            const tab = override.path.slice(0, at)
            byTab.set(tab, [...(byTab.get(tab) ?? []), override])
        }
    }
    const styleOf = (override: sketch.Override | undefined) => (override ? (doc.getSharedLayerStyleWithID(String(override.value))?.name ?? '') : '')
    const tabs = [...byTab].flatMap(([path, overrides]) => {
        const link = overrides.find((override) => override.property === 'layerStyle' && override.affectedLayer.name === 'Link')
        if (!link) {
            return []
        }
        const title = overrides.find((override) => override.property === 'stringValue' && override.affectedLayer.name === 'Title Text')
        return [{ path, row: path.slice(0, Math.max(0, path.lastIndexOf('/'))), overrides, title: String(title?.value ?? ''), active: styleOf(link).endsWith('/Active') }]
    })
    const target = typeof options.tab === 'number' ? tabs[options.tab - 1] : tabs.find((tab) => tab.title === options.tab)
    if (!target) {
        throw new Error(`No tab ${String(options.tab)} in ${instance.name}: its tabs are ${tabs.map((tab) => tab.title).join(', ')}`)
    }
    const current = tabs.find((tab) => tab.active && tab.row === target.row)
    if (!current || current === target) {
        return JSON.stringify({ active: target.title, changed: 0 })
    }
    const set = (override: sketch.Override, value: unknown, swatch: sketch.Swatch | undefined) => {
        if (swatch) {
            override.swatchValue = swatch
        } else {
            override.value = value as string
        }
    }
    let changed = 0
    for (const from of current.overrides.filter((override) => LOOK_PROPERTIES.includes(override.property) && TAB_LOOK_LAYERS.includes(override.affectedLayer.name))) {
        const to = target.overrides.find((override) => override.property === from.property && override.affectedLayer.name === from.affectedLayer.name)
        if (to) {
            const [value, swatch] = [from.value, from.swatchValue]
            set(from, to.value, to.swatchValue)
            set(to, value, swatch)
            changed++
        }
    }
    return JSON.stringify({ from: current.title, active: target.title, changed })
}

/**
 * Places a symbol, e.g. a starter, in a frame at a place and size, with its overrides by name, as `setOverrides` sets
 * them, in one call: the design's copy of it, or the kit's from its library, which `kit`, the kit's path, names for a
 * symbol the design doesn't use yet. Returns the instance's ID, and what `setOverrides` returns.
 */
export function placeSymbol(options: PlaceOptions): string {
    const doc = openDocument(options.document)
    const parent = doc.getLayerWithID(options.parent) as sketch.Group | undefined
    if (!parent) {
        throw new Error(`No layer ${options.parent} in the document to place it in`)
    }
    const libraries = new Map<string, sketch.Library>()
    for (const item of [...doc.swatches, ...doc.sharedLayerStyles, ...doc.sharedTextStyles, ...doc.getSymbols()]) {
        const library = item.getLibrary()
        if (library && !libraries.has(library.id)) {
            libraries.set(library.id, library)
        }
    }
    if (options.kit) {
        const kit = sketch.Library.getLibraryForDocumentAtPath(options.kit)
        libraries.set(kit.id, kit)
    }
    const master =
        doc.getSymbols().find((symbol) => symbol.name === options.symbol) ??
        [...libraries.values()]
            .map((library) => {
                try {
                    return library.getImportableSymbolReferencesForDocument(doc).find((reference) => reference.name === options.symbol)
                } catch {
                    return undefined
                }
            })
            .find(Boolean)
            ?.import()
    if (!master) {
        throw new Error(`No symbol ${options.symbol} in the design${options.kit ? ' or the kit' : ': name the kit\'s path as `kit` for one the design doesn\'t use yet'}`)
    }
    const instance = master.createNewInstance()
    instance.parent = parent
    instance.name = options.name ?? master.name
    instance.frame = { x: options.frame.x, y: options.frame.y, width: options.frame.width ?? master.frame.width, height: options.frame.height ?? master.frame.height }
    const set = options.overrides ? JSON.parse(setOverrides({ document: options.document, layer: instance.id, overrides: options.overrides })) as object : {}
    return JSON.stringify({ id: instance.id, symbol: master.name, ...set })
}

/**
 * Sets an instance's overrides by the names of the layers they change, as `inspect.js` names them, e.g. `Tabs/Tab
 * 2/Title Text stringValue`, rather than by the IDs Sketch keeps them by. A style, a symbol or a colour variable is
 * given by its name; the kit's are imported from its library if the design hasn't one yet, and an image by its file's
 * path. Swaps go first, as they change the overrides inside them. With `list`, it returns the instance's overrides by
 * those names, with their values.
 */
export function setOverrides(options: OverridesOptions): string {
    const doc = openDocument(options.document)
    const instance = doc.getLayerWithID(options.layer) as sketch.SymbolInstance | undefined
    if (instance?.type !== 'SymbolInstance') {
        throw new Error(`${options.layer} isn't an instance`)
    }
    // The instance's library, else those the design already uses, e.g. the kit for a symbol of the design's own: not
    // every library the app has, whose names can be alike.
    const master = instance.master?.getLibrary()
    const used = new Map<string, sketch.Library>()
    for (const item of [...doc.swatches, ...doc.sharedLayerStyles, ...doc.sharedTextStyles, ...doc.getSymbols()]) {
        const library = item.getLibrary()
        if (library && !used.has(library.id)) {
            used.set(library.id, library)
        }
    }
    const libraries = master ? [master] : [...used.values()]
    // A library that can't list them, e.g. a stale one, has none.
    const referencesIn = <T>(library: sketch.Library, references: (library: sketch.Library) => Array<{ name: string, import(): T }>) => {
        try {
            return references(library)
        } catch {
            return []
        }
    }
    const byName = <T extends { name: string }>(local: T[], references: (library: sketch.Library) => Array<{ name: string, import(): T }>, name: string) =>
        local.find((item) => item.name === name) ??
        libraries.map((library) => referencesIn(library, references).find((reference) => reference.name === name)).find(Boolean)?.import()
    const valueOf = (property: string, value: string): { value?: unknown, swatch?: sketch.Swatch, unknown?: true } => {
        // A fill's or a border's colour, e.g. `color:fill-0`, is a colour variable, as a text's is.
        if (property.startsWith('color:')) {
            property = 'fillColor'
        }
        switch (property) {
            case 'layerStyle': {
                const style = byName(doc.sharedLayerStyles, (library) => library.getImportableLayerStyleReferencesForDocument(doc), value)
                return style ? { value: style.id } : { unknown: true }
            }
            case 'textStyle': {
                const style = byName(doc.sharedTextStyles, (library) => library.getImportableTextStyleReferencesForDocument(doc), value)
                return style ? { value: style.id } : { unknown: true }
            }
            case 'symbolID': {
                const symbol = byName(doc.getSymbols(), (library) => library.getImportableSymbolReferencesForDocument(doc), value)
                return symbol ? { value: symbol.symbolId } : { unknown: true }
            }
            case 'fillColor':
            case 'textColor': {
                const swatch = byName(doc.swatches, (library) => library.getImportableSwatchReferencesForDocument(doc), value)
                return swatch ? { swatch } : { unknown: true }
            }
            case 'image':
                // A file's path; Sketch takes an image's data, which a layer made from the file has.
                return { value: new sketch.Image({ image: value }).image }
            default:
                return { value }
        }
    }
    const nameOf = (override: sketch.Override) => `${overridePathOf(doc, instance, override)} ${override.property}`
    if (options.list) {
        return JSON.stringify({ overrides: Object.fromEntries(instance.overrides.filter((override) => override.editable).map((override) => [nameOf(override), describeValue(doc, override)])) })
    }
    const entries = Object.entries(options.overrides ?? {}).sort(([a], [b]) => Number(b.endsWith(' symbolID')) - Number(a.endsWith(' symbolID')))
    const set: string[] = []
    const missing: string[] = []
    // Values found nowhere, e.g. a colour variable's name mistyped, by their overrides.
    const unknown: Record<string, string> = {}
    for (const [key, value] of entries) {
        const at = key.lastIndexOf(' ')
        const [path, property] = [key.slice(0, at), key.slice(at + 1)]
        // The paths change as symbols are swapped, so each is found again.
        const override = instance.overrides.find((candidate) => candidate.property === property && candidate.editable && overridePathOf(doc, instance, candidate) === path)
        if (!override) {
            missing.push(key)
            continue
        }
        const resolved = valueOf(property, value)
        if (resolved.unknown) {
            unknown[key] = value
            continue
        }
        if (resolved.swatch) {
            override.swatchValue = resolved.swatch
        } else {
            override.value = resolved.value as string
        }
        set.push(key)
    }
    const notFound = Object.keys(unknown).length ? { unknown } : {}
    if (missing.length) {
        const available = instance.overrides.filter((override) => override.editable).map(nameOf)
        return JSON.stringify({ set, missing, ...notFound, available: available.slice(0, 80) })
    }
    return JSON.stringify({ set, ...notFound })
}

/** An override's value as it's set: a style's, a symbol's or a colour variable's name, a text, or `image`. */
function describeValue(doc: sketch.Document, override: sketch.Override): string {
    const value = override.value as unknown
    if (override.property.startsWith('color:')) {
        return override.swatchValue?.name ?? String(value)
    }
    switch (override.property) {
        case 'layerStyle':
            return doc.getSharedLayerStyleWithID(String(value))?.name ?? String(value)
        case 'textStyle':
            return doc.getSharedTextStyleWithID(String(value))?.name ?? String(value)
        case 'symbolID':
            return doc.getSymbolMasterWithID(String(value))?.name ?? String(value)
        case 'fillColor':
        case 'textColor':
            return override.swatchValue?.name ?? String(value)
        case 'image':
            return 'image'
        default:
            return String(value)
    }
}

/**
 * Makes a logo's symbol from its layers, e.g. a mark and a wordmark, as `Adaptive Layout/Brand` is made: a stack sized
 * to fit, holding one frame, also a stack sized to fit, with each layer in a frame of its own size, so the stacks
 * don't squeeze a drawing. Swapped into a layout's `Brand`, it takes its own size there. Returns its `symbolId`.
 */
export function makeLogo(options: LogoOptions): string {
    const doc = openDocument(options.document)
    const layers = options.layers.map((id) => {
        const layer = doc.getLayerWithID(id)
        if (!layer) {
            throw new Error(`No layer ${id} in the document`)
        }
        return layer
    })
    const width = layers.reduce((total, layer) => total + layer.frame.width, 0) + (options.gap ?? 8) * (layers.length - 1)
    const height = Math.max(...layers.map((layer) => layer.frame.height))
    const page = sketch.Page.getSymbolsPage(doc) ?? new sketch.Page({ name: 'Symbols', parent: doc })
    const bottom = Math.max(0, ...page.layers.map((layer) => layer.frame.y + layer.frame.height))
    const master = new sketch.SymbolMaster({ name: options.name, parent: page, frame: { x: 0, y: bottom + 48, width, height } })
    // A new frame has a fill of its own, which a logo's frames don't.
    const row = new sketch.Group.Frame({ name: 'Logo', parent: master, frame: { x: 0, y: 0, width, height } })
    row.style.fills = []
    // A stack lays out its top layer first, so the parts go in from the end, each under the one before it.
    let x = width
    for (const layer of [...layers].reverse()) {
        x -= layer.frame.width
        // Each part keeps its size, in a frame of its own: a stack sizes a drawing's frame, not what's drawn in it.
        const box = new sketch.Group.Frame({ name: layer.name, parent: row, frame: { x, y: 0, width: layer.frame.width, height: layer.frame.height } })
        box.style.fills = []
        const copy = layer.duplicate()
        copy.parent = box
        copy.frame = { x: 0, y: 0, width: layer.frame.width, height: layer.frame.height }
        box.horizontalSizing = sketch.FlexSizing.Fixed
        box.verticalSizing = sketch.FlexSizing.Fixed
        x -= options.gap ?? 8
    }
    // The stacks after their content, then their sizing, then they lay out, as the kit's symbols are built.
    row.stackLayout = { direction: sketch.StackLayout.Direction.Row, alignItems: sketch.StackLayout.AlignItems.Center, padding: 0, gap: options.gap ?? 8 } as sketch.StackLayout
    master.stackLayout = { direction: sketch.StackLayout.Direction.Column, alignItems: 0, padding: 0, gap: 0 } as sketch.StackLayout
    row.horizontalSizing = sketch.FlexSizing.Fit
    row.verticalSizing = sketch.FlexSizing.Fit
    master.horizontalSizing = sketch.FlexSizing.Fit
    master.verticalSizing = sketch.FlexSizing.Fit
    row.stackLayout.apply()
    master.stackLayout.apply()
    return JSON.stringify({ name: master.name, symbolId: master.symbolId, width: master.frame.width, height: master.frame.height })
}
