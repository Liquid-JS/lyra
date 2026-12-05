import sketch = require('sketch')

import type { ActiveTabOptions, CalendarMonthOptions, LogoOptions, OverridesOptions, PlaceManyOptions, PlaceOptions, PressedOptions, ResizeOptions } from '../kit.ts'
import { childrenOf, openDocument, overridePathOf, overrideText, samePath, shownText, unmirrored } from './document.ts'

/**
 * Resizes a board or a frame without scaling what's in it, as Sketch does when a script sets its frame: its layers
 * keep their places and sizes, e.g. a screen made taller for a longer page. Any other layer, e.g. an instance, takes
 * the size as setting its frame gives it, an instance's laid out as its symbol lays it out.
 */
export function resizeLayer(options: ResizeOptions): string {
    const doc = openDocument(options.document)
    const layer = doc.getLayerWithID(options.layer)
    if (!layer) {
        throw new Error(`No layer ${options.layer} in the document`)
    }
    if (layer.type !== 'Artboard' && layer.type !== 'Group') {
        layer.frame = { ...layer.frame, width: options.width ?? layer.frame.width, height: options.height ?? layer.frame.height }
        return JSON.stringify({ layer: layer.name, width: layer.frame.width, height: layer.frame.height, kept: 0 })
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
    if (!current) {
        throw new Error(`No tab beside ${target.title} has the active look to swap with: give one of them its link's …/Active style, e.g. as the symbol draws it`)
    }
    if (current === target) {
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

/** A button group's toggle by its layer's name, e.g. `Pressed Toggle` or `Toggle 2`, and its text's. */
const TOGGLE = /^(?:Pressed )?Toggle(?: \d+)?$/
const toggleTextOf = (toggle: string) => toggle.replace(/Toggle( \d+)?$/, 'Toggle Text$1')

/**
 * Presses another of a button group instance's toggles, by its text or its number from the start: the pressed
 * toggle's look, its style and its text's style and colour, swaps with the toggle named, as code presses any of them.
 * Each keeps its own text.
 */
export function setPressed(options: PressedOptions): string {
    const doc = openDocument(options.document)
    const instance = doc.getLayerWithID(options.layer) as sketch.SymbolInstance | undefined
    if (instance?.type !== 'SymbolInstance' || !unmirrored(instance.master?.name ?? '').startsWith('Button Group/')) {
        throw new Error(`${options.layer} isn't a button group's instance`)
    }
    const styleOf = (override: sketch.Override | undefined) => (override ? (doc.getSharedLayerStyleWithID(String(override.value))?.name ?? '') : '')
    // Read once: each read gives new overrides, which aren't the same objects.
    const overrides = instance.overrides
    // Each of the symbol's layers' place from its start, also in a starter's group; an override's layer has no parent
    // to work it out from.
    const xs = new Map<string, number>()
    const measure = (container: sketch.Layer, offset: number) => {
        for (const child of childrenOf(container)) {
            xs.set(child.id, offset + child.frame.x)
            const master = child.type === 'SymbolInstance' ? (child as sketch.SymbolInstance).master : undefined
            measure(master ?? child, offset + child.frame.x)
        }
    }
    if (instance.master) {
        measure(instance.master, 0)
    }
    const xOf = (layer: sketch.Layer) => xs.get(layer.id) ?? layer.frame.x
    // Its toggles from the start, each with its overrides and its text's, and whether it has the pressed look now.
    const toggles = overrides
        .filter((override) => override.property === 'layerStyle' && TOGGLE.test(override.affectedLayer.name))
        .map((body) => {
            const text = toggleTextOf(body.affectedLayer.name)
            const looks = overrides.filter((override) => LOOK_PROPERTIES.includes(override.property) && (override === body || override.affectedLayer.name === text))
            const title = overrides.find((override) => override.property === 'stringValue' && override.affectedLayer.name === text)
            return { body, looks, title: String(title?.value ?? ''), pressed: styleOf(body).startsWith('Button Group Pressed Toggle/') }
        })
        .sort((a, b) => xOf(a.body.affectedLayer) - xOf(b.body.affectedLayer))
    // A mirrored symbol's, right to left, start at the right.
    if (unmirrored(instance.master?.name ?? '') !== instance.master?.name) {
        toggles.reverse()
    }
    const target = typeof options.toggle === 'number' ? toggles[options.toggle - 1] : toggles.find((toggle) => toggle.title === options.toggle)
    if (!target) {
        throw new Error(`No toggle ${String(options.toggle)} in ${instance.name}: its toggles are ${toggles.map((toggle) => toggle.title).join(', ')}`)
    }
    const current = toggles.find((toggle) => toggle.pressed)
    if (!current) {
        throw new Error(`No toggle in ${instance.name} has the pressed look: give one its Button Group Pressed Toggle style`)
    }
    let changed = 0
    for (const from of current === target ? [] : current.looks) {
        const to = target.looks.find((override) => override.property === from.property && (override === target.body) === (from === current.body))
        if (to) {
            const value = from.value
            from.value = to.value
            to.value = value
            changed++
        }
    }
    // The dividers at the pressed toggle's sides take its divider's look, as its border goes over its neighbours' in
    // code, and the others a plain divider's, by where each is in the group.
    const dividers = overrides.filter((override) => override.property === 'layerStyle' && /^Button Group (?:Pressed Toggle Right|Toggle Left)\//.test(styleOf(override)))
    const pressedLook = dividers.find((override) => styleOf(override).startsWith('Button Group Pressed Toggle Right/'))?.value
    const plainLook = dividers.find((override) => styleOf(override).startsWith('Button Group Toggle Left/'))?.value
    const sides = [xOf(target.body.affectedLayer), xOf(target.body.affectedLayer) + target.body.affectedLayer.frame.width - 1]
    if (pressedLook && plainLook) {
        for (const divider of dividers) {
            const look = sides.some((side) => Math.abs(xOf(divider.affectedLayer) - side) <= 1.5) ? pressedLook : plainLook
            if (divider.value !== look) {
                divider.value = look
                changed++
            }
        }
    }
    return JSON.stringify({ from: current.title, pressed: target.title, changed })
}

/**
 * The kit's library by its file's path: added to the libraries if it isn't one yet, else the one already added, which
 * Sketch names after the file, as it won't add a library twice.
 */
function kitLibrary(path: string): sketch.Library {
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

/** A kind of item a library has, by the reference list it gives a document. */
type LibraryKind = 'symbols' | 'layerStyles' | 'textStyles' | 'swatches'

/**
 * What a call finds in the design's libraries by name, looked up once: the libraries the design uses, collected only
 * when a name isn't the design's own, with `kit` among them, and each library's items of a kind, listed once and kept
 * by name. A table's cells placed in one call, e.g., list the kit's symbols once rather than for each.
 */
function lookupIn(doc: sketch.Document, kit?: string) {
    let libraries: sketch.Library[] | undefined
    const listed = new Map<string, Map<string, { import(): unknown }>>()
    const used = () => {
        if (!libraries) {
            const found = new Map<string, sketch.Library>()
            for (const item of [...doc.swatches, ...doc.sharedLayerStyles, ...doc.sharedTextStyles, ...doc.getSymbols()]) {
                const library = item.getLibrary()
                if (library && !found.has(library.id)) {
                    found.set(library.id, library)
                }
            }
            if (kit) {
                const library = kitLibrary(kit)
                found.set(library.id, library)
            }
            libraries = [...found.values()]
        }
        return libraries
    }
    const referencesOf = (library: sketch.Library, kind: LibraryKind) => {
        const key = `${library.id} ${kind}`
        let byName = listed.get(key)
        if (!byName) {
            byName = new Map()
            // A library that can't list them, e.g. a stale one, has none.
            try {
                const references =
                    kind === 'symbols'
                        ? library.getImportableSymbolReferencesForDocument(doc)
                        : kind === 'layerStyles'
                            ? library.getImportableLayerStyleReferencesForDocument(doc)
                            : kind === 'textStyles'
                                ? library.getImportableTextStyleReferencesForDocument(doc)
                                : library.getImportableSwatchReferencesForDocument(doc)
                for (const reference of references) {
                    if (!byName.has(reference.name)) {
                        byName.set(reference.name, reference)
                    }
                }
            } catch {
                // None.
            }
            listed.set(key, byName)
        }
        return byName
    }
    /** The design's own item of the name, else the first of `from`'s, the libraries it uses by default, imported. */
    return <T extends { name: string }>(kind: LibraryKind, local: T[], name: string, from?: sketch.Library[]): T | undefined =>
        local.find((item) => item.name === name) ??
        ((from ?? used()).map((library) => referencesOf(library, kind).get(name)).find(Boolean)?.import() as T | undefined)
}

/**
 * Places a symbol, e.g. a starter, in a frame at a place and size, with its overrides by name, as `setOverrides` sets
 * them, in one call: the design's copy of it, or the kit's from its library, which `kit`, the kit's path, names for a
 * symbol the design doesn't use yet. Returns the instance's ID, and what `setOverrides` returns.
 */
export function placeSymbol(options: PlaceOptions): string {
    const doc = openDocument(options.document)
    return JSON.stringify(place(doc, options, lookupIn(doc, options.kit)))
}

/**
 * Places several symbols, e.g. a table's cells, as `placeSymbol` places each, in one call that looks the kit up once:
 * each item has its `symbol`, `parent`, `frame`, and its `overrides` and `name` if any. Returns each one's result in
 * order; an item that fails has its `error`, and the others are placed.
 */
export function placeSymbols(options: PlaceManyOptions): string {
    const doc = openDocument(options.document)
    const find = lookupIn(doc, options.kit)
    return JSON.stringify({
        placed: options.items.map((item) => {
            try {
                return place(doc, { ...item, document: options.document, kit: options.kit }, find)
            } catch (error) {
                return { symbol: item.symbol, error: String(error) }
            }
        })
    })
}

function place(doc: sketch.Document, options: PlaceOptions, find: ReturnType<typeof lookupIn>): object {
    const parent = doc.getLayerWithID(options.parent) as sketch.Group | undefined
    if (!parent) {
        throw new Error(`No layer ${options.parent} in the document to place it in`)
    }
    const master = find('symbols', doc.getSymbols(), options.symbol)
    if (!master) {
        throw new Error(`No symbol ${options.symbol} in the design${options.kit ? ' or the kit' : ': name the kit\'s path as `kit` for one the design doesn\'t use yet'}`)
    }
    const instance = master.createNewInstance()
    instance.parent = parent
    instance.name = options.name ?? master.name
    instance.frame = { x: options.frame.x, y: options.frame.y, width: options.frame.width ?? master.frame.width, height: options.frame.height ?? master.frame.height }
    const set = options.overrides ? overridesOf(doc, instance, { document: options.document, layer: instance.id, overrides: options.overrides, markdown: options.markdown }, find) : {}
    return { id: instance.id, symbol: master.name, ...set }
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
    return JSON.stringify(overridesOf(doc, instance, options, lookupIn(doc)))
}

function overridesOf(doc: sketch.Document, instance: sketch.SymbolInstance, options: OverridesOptions, find: ReturnType<typeof lookupIn>): object {
    // The instance's library, else those the design already uses, e.g. the kit for a symbol of the design's own: not
    // every library the app has, whose names can be alike.
    const master = instance.master?.getLibrary()
    const from = master ? [master] : undefined
    const valueOf = (property: string, value: string): { value?: unknown, swatch?: sketch.Swatch, unknown?: true } => {
        // A fill's or a border's colour, e.g. `color:fill-0`, is a colour variable, as a text's is.
        if (property.startsWith('color:')) {
            property = 'fillColor'
        }
        switch (property) {
            case 'layerStyle': {
                const style = find('layerStyles', doc.sharedLayerStyles, value, from)
                return style ? { value: style.id } : { unknown: true }
            }
            case 'textStyle': {
                const style = find('textStyles', doc.sharedTextStyles, value, from)
                return style ? { value: style.id } : { unknown: true }
            }
            case 'symbolID': {
                const symbol = find('symbols', doc.getSymbols(), value, from)
                return symbol ? { value: symbol.symbolId } : { unknown: true }
            }
            case 'fillColor':
            case 'textColor': {
                const swatch = find('swatches', doc.swatches, value, from)
                return swatch ? { swatch } : { unknown: true }
            }
            case 'image':
                // A file's path; Sketch takes an image's data, which a layer made from the file has.
                return { value: new sketch.Image({ image: value }).image }
            case 'stringValue':
                return { value: options.markdown ? value : overrideText(value) }
            default:
                return { value }
        }
    }
    const nameOf = (override: sketch.Override) => `${overridePathOf(doc, instance, override)} ${override.property}`
    if (options.list) {
        return { overrides: Object.fromEntries(instance.overrides.filter((override) => override.editable).map((override) => [nameOf(override), describeValue(doc, override)])) }
    }
    const entries = Object.entries(options.overrides ?? {}).sort(([a], [b]) => Number(b.endsWith(' symbolID')) - Number(a.endsWith(' symbolID')))
    const set: string[] = []
    const missing: string[] = []
    // Values found nowhere, e.g. a colour variable's name mistyped, by their overrides.
    const unknown: Record<string, string> = {}
    // Keys that name the end of several overrides' paths, with those overrides.
    const ambiguous: Record<string, string[]> = {}
    for (const [key, value] of entries) {
        // `text` is the instance's one text, whatever its layer's name.
        const at = key === 'text' ? -1 : key.lastIndexOf(' ')
        const [path, property] = at < 0 ? ['', 'stringValue'] : [key.slice(0, at), key.slice(at + 1)]
        // The paths change as symbols are swapped, so each is found again. A path's end, e.g. `Label Text`, names the
        // one override whose path ends so, e.g. a starter's `Checkbox/Medium/Checked/Label Text`.
        const candidates = instance.overrides.filter((candidate) => candidate.property === property && candidate.editable)
        const exact = path ? candidates.find((candidate) => overridePathOf(doc, instance, candidate) === path) : undefined
        const ending = exact ? [exact] : path ? candidates.filter((candidate) => overridePathOf(doc, instance, candidate).endsWith(`/${path}`)) : candidates
        const override = ending.length === 1 ? ending[0] : undefined
        if (!override) {
            if (ending.length > 1) {
                ambiguous[key] = ending.map(nameOf)
            } else {
                missing.push(key)
            }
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
    // As Sketch resizes an instance whose texts change in the app, so a script reads its new size, e.g. a list item's
    // that grows with a longer description.
    if (set.length && typeof instance.resizeWithSmartLayout === 'function') {
        instance.resizeWithSmartLayout()
    }
    const notFound = { ...(Object.keys(unknown).length ? { unknown } : {}), ...(Object.keys(ambiguous).length ? { ambiguous } : {}) }
    if (missing.length) {
        const available = instance.overrides.filter((override) => override.editable).map(nameOf)
        return { set, missing, ...notFound, available: available.slice(0, 80) }
    }
    return { set, ...notFound }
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
        case 'stringValue':
            return shownText(String(value))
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
    // The layers scaled to the height asked for, if any.
    const scale = options.height ? options.height / Math.max(...layers.map((layer) => layer.frame.height)) : 1
    const sizeOf = (layer: sketch.Layer) => ({ width: layer.frame.width * scale, height: layer.frame.height * scale })
    const width = layers.reduce((total, layer) => total + sizeOf(layer).width, 0) + (options.gap ?? 8) * (layers.length - 1)
    const height = Math.max(...layers.map((layer) => sizeOf(layer).height))
    const page = sketch.Page.getSymbolsPage(doc) ?? new sketch.Page({ name: 'Symbols', parent: doc })
    const bottom = Math.max(0, ...page.layers.map((layer) => layer.frame.y + layer.frame.height))
    const master = new sketch.SymbolMaster({ name: options.name, parent: page, frame: { x: 0, y: bottom + 48, width, height } })
    // A new frame has a fill of its own, which a logo's frames don't.
    const row = new sketch.Group.Frame({ name: 'Logo', parent: master, frame: { x: 0, y: 0, width, height } })
    row.style.fills = []
    // A stack lays out its top layer first, so the parts go in from the end, each under the one before it.
    let x = width
    for (const layer of [...layers].reverse()) {
        const size = sizeOf(layer)
        x -= size.width
        // Each part keeps its size, in a frame of its own: a stack sizes a drawing's frame, not what's drawn in it.
        const box = new sketch.Group.Frame({ name: layer.name, parent: row, frame: { x, y: 0, ...size } })
        box.style.fills = []
        const copy = layer.duplicate()
        copy.parent = box
        // A drawing scales with its frame.
        copy.frame = { x: 0, y: 0, ...size }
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
