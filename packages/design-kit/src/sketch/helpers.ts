import sketch = require('sketch')

import { themeVariableOf } from '../../../docs/src/design-kit-names.ts'
import type { ActiveTabOptions, CalendarMonthOptions, LogoOptions, OverridesOptions, PictureOptions, PlaceManyOptions, PlaceOptions, PressedOptions, ProgressOptions, ResizeOptions, TextStyleSizeOptions, WeightOptions } from '../kit.ts'
import { childrenOf, fileFormatOf, LOGO, namedOverrides, openDocument, overrideText, sameLibrary, samePath, shownText, unmirrored } from './document.ts'
import { weightOf, weightOfFace } from './theme/values.ts'

/**
 * Resizes a board or a frame without scaling what's in it, as Sketch does when a script sets its frame: its layers
 * keep their places and sizes, e.g. a screen made taller for a longer page. Any other layer, e.g. an instance, takes
 * the size as setting its frame gives it, an instance's laid out as its symbol lays it out. A group fits what's in it,
 * so it throws for one, as it does for a size that one hugging its content, e.g. a button, wouldn't keep.
 */
export function resizeLayer(options: ResizeOptions): string {
    const doc = openDocument(options.document)
    const layer = doc.getLayerWithID(options.layer)
    if (!layer) {
        throw new Error(`No layer ${options.layer} in the document`)
    }
    if (layer.type === 'Group' && !(layer as sketch.Group).isFrame && !(layer as sketch.Group).isGraphicFrame) {
        throw new Error(`${layer.name} is a group, which fits what's in it: resize the frame it's in, or move its layers`)
    }
    // One that hugs what's in it, e.g. a button as wide as its label, as in code, takes that size back as Sketch lays it
    // out after the script: say so, rather than report a size it won't keep. One whose content fills it, e.g. a
    // calendar's card, keeps the size. Only the file format has their sizing.
    const changes = { width: options.width !== undefined && options.width !== layer.frame.width, height: options.height !== undefined && options.height !== layer.frame.height }
    const format = layer.type !== 'Artboard' && (changes.width || changes.height) ? fileFormatOf(layer) : undefined
    const fits = { width: changes.width && format?.horizontalSizing === sketch.FlexSizing.Fit, height: changes.height && format?.verticalSizing === sketch.FlexSizing.Fit }
    const master = layer.type === 'SymbolInstance' ? (layer as sketch.SymbolInstance).master : undefined
    const content = fits.width || fits.height ? ((master ? fileFormatOf(master) : format)?.layers ?? []) : []
    const filled = { width: content.some((child) => child.horizontalSizing === sketch.FlexSizing.Fill), height: content.some((child) => child.verticalSizing === sketch.FlexSizing.Fill) }
    const hugs = [fits.width && !filled.width ? 'width' : undefined, fits.height && !filled.height ? 'height' : undefined].filter(Boolean)
    if (hugs.length) {
        throw new Error(`${layer.name} fits its content's ${hugs.join(' and ')}, as its component does in code, so Sketch would set it back: for a button or a field as wide as its container, place its …/Full Width symbol, or unwrap its starter with a width; else size the frame it's in`)
    }
    if (layer.type !== 'Artboard' && layer.type !== 'Group') {
        layer.frame = { ...layer.frame, width: options.width ?? layer.frame.width, height: options.height ?? layer.frame.height }
        return JSON.stringify({ layer: layer.name, width: layer.frame.width, height: layer.frame.height, kept: 0 })
    }
    // Everything in it, outermost first, but inside instances, which their symbols lay out, and shapes, whose paths
    // follow them.
    const kept = new Array<{ layer: sketch.Layer, frame: sketch.Rectangle }>()
    const keep = (container: sketch.Layer) => {
        for (const child of childrenOf(container)) {
            kept.push({ layer: child, frame: { ...child.frame } })
            if (child.type !== 'SymbolInstance' && child.type !== 'Shape') {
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
 * a range calendar's `range` from its first day to its last, and those `marked` with a dot, as the kit's cell symbols
 * draw them. A month whose days take six weeks gets the
 * calendar's `…/6 Weeks` symbol, one that takes four its `…/4 Weeks`, and one that takes five the calendar without
 * either, as code shows each.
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

    // Four weeks, five or six, as the month takes: the calendar's symbol with them, at its height, keeping its width.
    const first = new Date(year, month - 1, 1)
    const offset = (first.getDay() - firstDay + 7) % 7
    const length = new Date(year, month, 0).getDate()
    const weeks = Math.ceil((offset + length) / 7)
    const fiveWeeks = instance.master.name.replace(/\/[46] Weeks$/, '')
    const wantedName = weeks === 5 ? fiveWeeks : `${fiveWeeks}/${String(weeks)} Weeks`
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
    // The cells' symbols the design has, and the library's, each listed once.
    let own: sketch.SymbolMaster[] | undefined
    let importable: ReturnType<sketch.Library['getImportableSymbolReferencesForDocument']> | undefined
    const symbolOf = (state: string) => {
        if (!symbols.has(state)) {
            const name = `${prefix}${state}`
            own ??= doc.getSymbols().filter((master) => master.name.startsWith(prefix))
            const found = own.find((master) => master.name === name) ?? (importable ??= library?.getImportableSymbolReferencesForDocument(doc))?.find((reference) => reference.name === name)?.import()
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
        // A range's first and last days and those between, as a range calendar's cells draw them.
        const [rangeStart, rangeEnd] = options.range ? [Math.min(...options.range), Math.max(...options.range)] : [0, -1]
        const inRange = inMonth && day >= rangeStart && day <= rangeEnd
        const ranged = inRange ? (day === rangeStart ? 'Range Start' : day === rangeEnd ? 'Range End' : 'In Range') : undefined
        const state = !inMonth ? 'Other Month' : ranged ?? (options.selected?.includes(day) ? 'Selected' : options.today === day ? 'Today' : options.disabled?.includes(day) ? 'Disabled' : 'Default')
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
    // The title, the label of the button that changes the view: the month's name, then its year in a text of its own,
    // which keeps the space before it.
    const monthName = new RegExp(`^(${MONTHS.join('|')})$`)
    const titleMonth = instance.overrides.find((override) => override.property === 'stringValue' && override.affectedLayer.name === 'Span Text' && monthName.test(String(override.value)))
    const titleYear = instance.overrides.find((override) => override.property === 'stringValue' && override.affectedLayer.name === 'Calendar View Mode Year Text')
    if (titleMonth && titleYear) {
        titleMonth.value = MONTHS[month - 1] ?? ''
        titleYear.value = String(titleYear.value).replace(/\d+/, String(year))
    } else {
        warnings.push(`${instance.master.name} has no title with a month and a year, e.g. March 2026, to set`)
    }
    instance.overrides
        .filter((override) => override.property === 'stringValue' && /^Day Text( \d+)?$/.test(override.affectedLayer.name))
        .forEach((override, index) => {
            override.value = DAYS[(index + firstDay) % 7] ?? ''
        })
    return JSON.stringify({ calendar: instance.name, symbol: instance.master.name, month: `${MONTHS[month - 1]} ${year}`, cells: days.length, warnings })
}

/** The instance's setting with the selected look of each row of tabs that `setSelectedTab` left with none. */
const ACTIVE_LOOK = 'lyra-active-tab-look'

/** A selected tab's look as it's kept: each override by its layer's name and property, its colour variable by ID. */
interface KeptLook {
    layer: string
    property: string
    value: string
    swatch?: string
}

/** The layers whose looks make a tab the selected one: its link's styles and its title's and icon's colours. */
const TAB_LOOK_LAYERS = ['Link', 'Link Before', 'Title Text', 'Icon', 'Icon Glyph']
const LOOK_PROPERTIES = ['layerStyle', 'textStyle', 'textColor', 'fillColor']

/**
 * Makes one of an instance's tabs the selected one, e.g. in a header or a phone's tab bar: the selected tab's look, its
 * link's `…/Selected` styles and its title's and icon's colours, swaps with the tab named, by its title or its number
 * from the start. Each keeps its own title, icon and badge; tabs in another row, e.g. a drawer's, stay as they are.
 * With no tab, `null`, each row's selected tab takes the look of another tab beside it, as code shows a page that isn't
 * one of the sections.
 */
export function setSelectedTab(options: ActiveTabOptions): string {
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
        return [{ path, row: path.slice(0, Math.max(0, path.lastIndexOf('/'))), overrides, title: String(title?.value ?? ''), active: /\/(Selected|Active)$/.test(styleOf(link)) }]
    })
    const lookOf = (tab: (typeof tabs)[number]) => tab.overrides.filter((override) => LOOK_PROPERTIES.includes(override.property) && TAB_LOOK_LAYERS.includes(override.affectedLayer.name))
    const set = (override: sketch.Override, value: unknown, swatch: sketch.Swatch | undefined) => {
        if (swatch) {
            override.swatchValue = swatch
        } else {
            override.value = value as string
        }
    }
    // The active look of each row that has none now, kept on the instance for the tab made active next.
    const kept = (sketch.Settings.layerSettingForKey(instance, ACTIVE_LOOK) ?? {}) as Record<string, KeptLook[]>
    if (options.tab === null) {
        const cleared: string[] = []
        let reset = 0
        for (const active of tabs.filter((tab) => tab.active)) {
            const other = tabs.find((tab) => !tab.active && tab.row === active.row)
            if (!other) {
                continue
            }
            kept[active.row] = lookOf(active).map((override) => ({ layer: override.affectedLayer.name, property: override.property, value: String(override.value), swatch: override.swatchValue?.id }))
            for (const override of lookOf(active)) {
                const to = other.overrides.find((candidate) => candidate.property === override.property && candidate.affectedLayer.name === override.affectedLayer.name)
                if (to) {
                    set(override, to.value, to.swatchValue)
                    reset++
                }
            }
            cleared.push(active.title)
        }
        sketch.Settings.setLayerSettingForKey(instance, ACTIVE_LOOK, kept)
        return JSON.stringify({ from: cleared, active: null, changed: reset })
    }
    const target = typeof options.tab === 'number' ? tabs[options.tab - 1] : tabs.find((tab) => tab.title === options.tab)
    if (!target) {
        throw new Error(`No tab ${String(options.tab)} in ${instance.name}: its tabs are ${tabs.map((tab) => tab.title).join(', ')}`)
    }
    const current = tabs.find((tab) => tab.active && tab.row === target.row)
    const look = kept[target.row]
    if (!current && look) {
        let given = 0
        for (const { layer, property, value, swatch } of look) {
            const to = target.overrides.find((override) => override.property === property && override.affectedLayer.name === layer)
            if (to) {
                set(to, value, swatch ? doc.swatches.find((candidate) => candidate.id === swatch) : undefined)
                given++
            }
        }
        delete kept[target.row]
        sketch.Settings.setLayerSettingForKey(instance, ACTIVE_LOOK, kept)
        return JSON.stringify({ from: null, active: target.title, changed: given })
    }
    if (!current) {
        throw new Error(`No tab beside ${target.title} has the active look to swap with: give one of them its link's …/Active style, e.g. as the symbol draws it`)
    }
    if (current === target) {
        return JSON.stringify({ active: target.title, changed: 0 })
    }
    let changed = 0
    for (const from of lookOf(current)) {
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

/** `setSelectedTab`'s name before the kit named a tab's look Selected, kept for scripts that call it. */
export const setActiveTab = setSelectedTab

/** A progress bar's or ring's symbol by its name: its shape and size, its value, and whether it shows it. */
const PROGRESS = /^(Progress Bar\/(?:Bar|Ring)\/[^/]+\/)(\d+)%(\/Value)?$/

/**
 * Sets a progress bar or ring, or a starter holding one, to a value from 0 to 100: the kit draws them in steps of 10,
 * so it takes the symbol of the nearest, keeping its look and size, and one that shows its value shows the value
 * given, e.g. `37%` on the 40% bar, as code draws `value` exactly.
 */
export function setProgress(options: ProgressOptions): string {
    const doc = openDocument(options.document)
    const instance = doc.getLayerWithID(options.layer) as sketch.SymbolInstance | undefined
    if (instance?.type !== 'SymbolInstance' || !instance.master) {
        throw new Error(`${options.layer} isn't an instance`)
    }
    if (!Number.isFinite(options.value) || options.value < 0 || options.value > 100) {
        throw new Error(`The value is from 0 to 100, not ${String(options.value)}`)
    }
    const nameOf = (id: unknown) => doc.getSymbolMasterWithID(String(id))?.name ?? ''
    // The bar itself, or the one a starter holds, as its one swap.
    const own = PROGRESS.test(unmirrored(instance.master.name))
    const held = own ? undefined : instance.overrides.find((override) => override.property === 'symbolID' && !override.path.includes('/') && PROGRESS.test(unmirrored(nameOf(override.value))))
    const currentName = own ? instance.master.name : nameOf(held?.value)
    const match = PROGRESS.exec(unmirrored(currentName))
    if (!match) {
        throw new Error(`${instance.name} isn't one of the kit's progress bars or rings, or a starter with one`)
    }
    const [, base, , shows = ''] = match
    const step = Math.round(options.value / 10) * 10
    const mirrored = currentName.slice(0, currentName.length - unmirrored(currentName).length)
    const wantedName = `${mirrored}${base}${String(step)}%${shows}`
    if (wantedName !== currentName) {
        const current = own ? instance.master : doc.getSymbolMasterWithID(String(held?.value))
        const library = current?.getLibrary()
        const wanted = doc.getSymbols().find((master) => master.name === wantedName) ?? library?.getImportableSymbolReferencesForDocument(doc).find((reference) => reference.name === wantedName)?.import()
        if (!wanted) {
            throw new Error(`No ${wantedName} in the design or the kit's library`)
        }
        if (own) {
            // A bar keeps the width it's drawn at; a ring is the size its symbol is.
            const { width, height } = instance.frame
            instance.symbolId = wanted.symbolId
            instance.frame = { ...instance.frame, width, height }
        } else if (held) {
            held.value = wanted.symbolId
        }
    }
    // The value it shows, in each text of the bar's own, e.g. `Span Text`.
    let texts = 0
    if (shows) {
        for (const override of instance.overrides) {
            if (override.property === 'stringValue' && /%$/.test(String(override.value)) && override.affectedLayer.name === 'Span Text') {
                override.value = `${String(Math.round(options.value))}%`
                texts++
            }
        }
    }
    return JSON.stringify({ value: options.value, drawn: step, symbol: wantedName, texts })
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
 * by name. A table's cells placed in one call, e.g., list the kit's symbols once rather than for each. The kit named,
 * or the libraries a lookup gives, come first, so a design using a light and a dark kit gets the one asked for.
 */
function lookupIn(doc: sketch.Document, kit?: string) {
    let libraries: sketch.Library[] | undefined
    let kitsLibrary: sketch.Library | undefined
    const namedKit = () => (kitsLibrary ??= kitLibrary(kit ?? ''))
    const listed = new Map<string, Map<string, { import(): unknown }>>()
    // The design's own items of each kind, listed once a call and only where one is looked up: listing a kit's symbols
    // takes seconds.
    const own = new Map<LibraryKind, Array<{ name: string, getLibrary(): sketch.Library | null }>>()
    const ownOf = (kind: LibraryKind) => {
        let items = own.get(kind)
        if (!items) {
            items = kind === 'symbols' ? doc.getSymbols() : kind === 'layerStyles' ? doc.sharedLayerStyles : kind === 'textStyles' ? doc.sharedTextStyles : doc.swatches
            own.set(kind, items)
        }
        return items
    }
    const ownByName = new Map<LibraryKind, Map<string, unknown>>()
    const ownNamed = (kind: LibraryKind, name: string) => {
        // A symbol of the document's own by a search for its name, which wraps only that one: a kit's own are thousands.
        // Copies of a library's symbols aren't on its pages, so they're listed.
        if (kind === 'symbols' && !ownByName.has(kind)) {
            const [found] = sketch.find(`SymbolMaster, [name="${name.replace(/(["\\])/g, '\\$1')}"]`, doc)
            if (found) {
                return found
            }
        }
        let names = ownByName.get(kind)
        if (!names) {
            names = new Map()
            for (const item of ownOf(kind)) {
                if (!names.has(item.name)) {
                    names.set(item.name, item)
                }
            }
            ownByName.set(kind, names)
        }
        return names.get(name)
    }
    const used = () => {
        if (!libraries) {
            const found = new Map<string, sketch.Library>()
            for (const item of (['swatches', 'layerStyles', 'textStyles', 'symbols'] as const).flatMap(ownOf)) {
                const library = item.getLibrary()
                if (library && !found.has(library.id)) {
                    found.set(library.id, library)
                }
            }
            if (kit) {
                const library = namedKit()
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
    const importFrom = (from: sketch.Library[], kind: LibraryKind, name: string) => from.map((library) => referencesOf(library, kind).get(name)).find(Boolean)?.import()
    /** The item of the name from the libraries: the design's copy from one of them, else imported from the first. */
    const fromLibraries = (from: sketch.Library[], kind: LibraryKind, name: string) =>
        ownOf(kind).find((item) => item.name === name && from.some((library) => sameLibrary(item, library))) ?? importFrom(from, kind, name)
    /**
     * The item of the name from `from`, else from the kit named, so a dark kit's beside a light kit's of the same name
     * comes from the one asked for. Else the design's own of any library, else the first of the libraries it uses,
     * imported.
     */
    return <T extends { name: string }>(kind: LibraryKind, name: string, from?: sketch.Library[]): T | undefined => {
        const preferred = from ?? (kit ? [namedKit()] : [])
        const found = preferred.length ? fromLibraries(preferred, kind, name) : undefined
        return (found ?? ownNamed(kind, name) ?? importFrom(used(), kind, name)) as T | undefined
    }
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
    const master = find<sketch.SymbolMaster>('symbols', options.symbol)
    if (!master) {
        throw new Error(`No symbol ${options.symbol} in the design${options.kit ? ' or the kit' : ': name the kit\'s path as `kit` for one the design doesn\'t use yet'}`)
    }
    const instance = master.createNewInstance()
    instance.parent = parent
    instance.name = options.name ?? master.name
    instance.frame = { x: options.frame.x, y: options.frame.y, width: options.frame.width ?? master.frame.width, height: options.frame.height ?? master.frame.height }
    const set = options.overrides ? overridesOf(doc, instance, { document: options.document, layer: instance.id, overrides: options.overrides, markdown: options.markdown }, find) : {}
    // At the place asked for, which Sketch can move it from as it lays it out, e.g. in a frame smaller than it, unless
    // a stack places it.
    const stacked = (parent as { stackLayout?: unknown }).stackLayout
    if (!stacked && (Math.abs(instance.frame.x - options.frame.x) > 0.5 || Math.abs(instance.frame.y - options.frame.y) > 0.5)) {
        instance.frame = { ...instance.frame, x: options.frame.x, y: options.frame.y }
    }
    const { x, y, width, height } = instance.frame
    return { id: instance.id, symbol: master.name, frame: { x, y, width, height }, ...set }
}

/**
 * Sets an instance's overrides by the names of the layers they change, as `inspect.js` names them, e.g. `Tabs/Tab
 * 2/Title Text stringValue`, rather than by the IDs Sketch keeps them by. A style, a symbol or a colour variable is
 * given by its name; the kit's are imported from its library if the design hasn't one yet, and an image by its file's
 * path. Swaps go first, outer ones before those inside them, as they change the overrides inside them. With `list`, it
 * returns the instance's overrides by those names, with their values, `(its own)` where none is set, e.g. a design's
 * own symbol's layer style.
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
    // The instance's library first, e.g. the dark kit for an instance of its symbol, else the design's own, else the
    // libraries the design already uses, e.g. the kit for a symbol of the design's own: not every library the app has,
    // whose names can be alike.
    const master = instance.master?.getLibrary()
    const from = master ? [master] : undefined
    const valueOf = (property: string, value: string): { value?: unknown, swatch?: sketch.Swatch, unknown?: true } => {
        // A fill's or a border's colour, e.g. `color:fill-0`, is a colour variable, as a text's is.
        if (property.startsWith('color:')) {
            property = 'fillColor'
        }
        switch (property) {
            case 'layerStyle': {
                const style = find<sketch.SharedStyle>('layerStyles', value, from)
                return style ? { value: style.id } : { unknown: true }
            }
            case 'textStyle': {
                const style = find<sketch.SharedStyle>('textStyles', value, from)
                return style ? { value: style.id } : { unknown: true }
            }
            case 'symbolID': {
                const symbol = find<sketch.SymbolMaster>('symbols', value, from)
                return symbol ? { value: symbol.symbolId } : { unknown: true }
            }
            case 'fillColor':
            case 'textColor': {
                const swatch = find<sketch.Swatch>('swatches', value, from)
                return swatch ? { swatch } : { unknown: true }
            }
            case 'image':
                // A file's path; Sketch takes an image's data, which a layer made from the file has.
                return { value: new sketch.Image({ image: value }).image }
            case 'stringValue':
                // Sketch takes an empty text as no override, which shows the symbol's own, e.g. a field's sample hint: a
                // zero-width space shows nothing, keeping its line.
                return { value: value === '' ? '\u200b' : options.markdown ? value : overrideText(value) }
            default:
                return { value }
        }
    }
    // The overrides with their paths, read again only after a swap, which brings the swapped symbol's overrides.
    let named = namedOverrides(doc, instance).filter(({ override }) => override.editable)
    const nameOf = ({ override, names }: (typeof named)[number]) => `${names.join('/')} ${override.property}`
    if (options.list) {
        return { overrides: Object.fromEntries(named.map((entry) => [nameOf(entry), describeValue(doc, entry.override)])) }
    }
    // Swaps first, the outer before those inside them, e.g. a field's `Input` before its new input's `Input/Flag`.
    const depthOf = (key: string) => (key.endsWith(' symbolID') ? key.split('/').length : Number.MAX_SAFE_INTEGER)
    const entries = Object.entries(options.overrides ?? {}).sort(([a], [b]) => depthOf(a) - depthOf(b))
    const set: string[] = []
    // Overrides inside a swapped layer kept from before the swap.
    let carried = 0
    const missing: string[] = []
    // Values found nowhere, e.g. a colour variable's name mistyped, by their overrides.
    const unknown: Record<string, string> = {}
    // Keys that name the end of several overrides' paths, with those overrides.
    const ambiguous: Record<string, string[]> = {}
    // Keys that set several layers of one name, with how many.
    const duplicates: Record<string, number> = {}
    // Keys whose override the kit's symbol doesn't let change, with what it shows and what to change instead.
    const locked: Record<string, string> = {}
    for (const [key, value] of entries) {
        // `text` is the instance's one text, whatever its layer's name.
        const at = key === 'text' ? -1 : key.lastIndexOf(' ')
        const [path, property] = at < 0 ? ['', 'stringValue'] : [key.slice(0, at), key.slice(at + 1)]
        // The paths change as symbols are swapped, so each is found again. A path's end, e.g. `Label Text`, names the
        // one override whose path ends so, e.g. a starter's `Checkbox/Medium/Checked/Label Text`.
        const matching = (pool: typeof named) => {
            const candidates = pool.filter((candidate) => candidate.override.property === property)
            const exact = path ? candidates.filter((candidate) => candidate.names.join('/') === path) : []
            return exact.length ? exact : path ? candidates.filter((candidate) => candidate.names.join('/').endsWith(`/${path}`)) : candidates
        }
        const ending = matching(named)
        // Layers of one name in one place, e.g. an icon's paths, each `Path`: all of them, as one alone would leave the
        // icon in two colours.
        const same = property !== 'symbolID' && ending.length > 1 && ending.every((candidate) => candidate.names.join('/') === ending[0].names.join('/'))
        const targets = ending.length === 1 || same ? ending : []
        const override = targets.length ? ending[0].override : undefined
        if (!override) {
            const fixed = ending.length ? [] : matching(namedOverrides(doc, instance, true))
            if (ending.length > 1) {
                ambiguous[key] = ending.map(nameOf)
            } else if (fixed.length) {
                locked[key] = lockedReason(doc, fixed[0].override)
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
        // What the swapped layer shows inside it, e.g. a layout's ghost `Second Action` and its label, which Sketch
        // drops with the symbol: kept where the new symbol has a layer of the same name. Swaps come first, so the
        // overrides given besides win.
        const slot = property === 'symbolID' ? ending[0].names.join('/') : undefined
        // Only what differs from the swapped symbol's own, e.g. the layout's ghost look on its button: not the symbol's
        // own look, e.g. a selected row's colour, when it's swapped for a plain row.
        const swappedFrom = slot === undefined ? undefined : doc.getSymbolMasterWithID(String(override.value))
        const own = swappedFrom ? ownValuesOf(doc, swappedFrom) : new Map<string, string>()
        const inside = slot === undefined
            ? []
            : named
                .filter((entry) => entry.names.join('/').startsWith(`${slot}/`))
                .filter((entry) => own.get(`${entry.names.slice(slot.split('/').length).join('/')} ${entry.override.property}`) !== valueKeyOf(entry.override))
                .map((entry) => ({ path: entry.names.join('/'), property: entry.override.property, value: entry.override.value as unknown, swatch: entry.override.swatchValue, shown: describeValue(doc, entry.override) }))
        for (const { override: target } of targets) {
            if (resolved.swatch) {
                target.swatchValue = resolved.swatch
            } else {
                target.value = resolved.value as string
            }
        }
        set.push(key)
        if (same) {
            duplicates[key] = targets.length
        }
        if (property === 'symbolID') {
            named = namedOverrides(doc, instance).filter((entry) => entry.override.editable)
            // Nested swaps first, e.g. a button's icon, which bring the overrides inside them.
            const ordered = [...inside].sort((a, b) => Number(b.property === 'symbolID') - Number(a.property === 'symbolID'))
            for (const before of ordered) {
                const now = named.find((entry) => entry.names.join('/') === before.path && entry.override.property === before.property)
                if (!now) {
                    continue
                }
                // A style of another component's, e.g. an input's body on a select swapped in for it, is the old
                // symbol's look, not one the new one has: kept only within a component, e.g. a ghost button's.
                const shownNow = describeValue(doc, now.override)
                if ((before.property === 'layerStyle' || before.property === 'textStyle') && shownNow !== '(its own)' && shownNow.split('/')[0] !== before.shown.split('/')[0]) {
                    continue
                }
                if (before.swatch) {
                    if (now.override.swatchValue?.id !== before.swatch.id) {
                        now.override.swatchValue = before.swatch
                        carried++
                    }
                } else if (before.value !== undefined && String(now.override.value) !== String(before.value)) {
                    now.override.value = before.value as string
                    carried++
                }
                if (before.property === 'symbolID') {
                    named = namedOverrides(doc, instance).filter((entry) => entry.override.editable)
                }
            }
        }
    }
    // As Sketch resizes an instance whose texts change in the app, so a script reads its new size, e.g. a list item's
    // that grows with a longer description. A width the design gave it, e.g. a full-width button's, it keeps, and a
    // height at least, e.g. a field's taller textarea, which shows more of its text.
    if (set.length && typeof instance.resizeWithSmartLayout === 'function') {
        const symbol = instance.master
        const chosenWidth = symbol && Math.abs(instance.frame.width - symbol.frame.width) > 0.5 ? instance.frame.width : undefined
        const chosenHeight = symbol && Math.abs(instance.frame.height - symbol.frame.height) > 0.5 ? instance.frame.height : undefined
        instance.resizeWithSmartLayout()
        const kept = { width: chosenWidth ?? instance.frame.width, height: Math.max(chosenHeight ?? 0, instance.frame.height) }
        if (Math.abs(instance.frame.width - kept.width) > 0.5 || Math.abs(instance.frame.height - kept.height) > 0.5) {
            instance.frame = { ...instance.frame, ...kept }
        }
    }
    const notFound = {
        ...(carried ? { kept: carried } : {}),
        ...(Object.keys(duplicates).length ? { duplicates } : {}),
        ...(Object.keys(unknown).length ? { unknown } : {}),
        ...(Object.keys(ambiguous).length ? { ambiguous } : {}),
        ...(Object.keys(locked).length ? { locked } : {})
    }
    // Its frame once laid out, to place what's beside it, e.g. a button's after a longer label.
    const { x, y, width, height } = instance.frame
    const frame = { x, y, width, height }
    if (missing.length) {
        const available = named.map(nameOf)
        return { set, frame, missing, ...notFound, available: available.slice(0, 80) }
    }
    return { set, frame, ...notFound }
}

/**
 * Why an override can't be set: the kit's symbol locks it, as Lyra's component draws that part so in every use. A
 * colour of the theme's is changed in the theme, for every use.
 */
function lockedReason(doc: sketch.Document, override: sketch.Override): string {
    const shown = describeValue(doc, override)
    const variable = override.swatchValue ? themeVariableOf(override.swatchValue.name) : undefined
    const instead = variable ? `, which follows the theme's \`${variable}\`: change that in the theme, for every use,` : ', as the component draws it in every use:'
    return `The symbol doesn't let this change; it shows ${shown}${instead} or draw this part as the design's own.`
}

/** A symbol's own overrides' values, by their layers' names and properties, as an instance of it shows them. */
function ownValuesOf(doc: sketch.Document, master: sketch.SymbolMaster): Map<string, string> {
    // An instance has its overrides only in a document: on a page while it's read.
    const probe = master.createNewInstance()
    probe.parent = doc.pages[0]
    try {
        return new Map(namedOverrides(doc, probe).map(({ override, names }) => [`${names.join('/')} ${override.property}`, valueKeyOf(override)]))
    } finally {
        probe.remove()
    }
}

/** An override's value to compare: its colour variable's, else its value. */
function valueKeyOf(override: sketch.Override): string {
    return override.swatchValue ? `swatch:${override.swatchValue.id}` : String(override.value as unknown)
}

/** An override's value as it's set: a style's, a symbol's or a colour variable's name, a text, or `image`. */
function describeValue(doc: sketch.Document, override: sketch.Override): string {
    const value = override.value as unknown
    // None set, e.g. a layer style or a colour of a design's own symbol, whose layer has none shared: its own shows.
    if (value === undefined || value === null || (value === '' && override.property !== 'stringValue')) {
        return override.swatchValue?.name ?? '(its own)'
    }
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

/** A layer's texts, and those in it, at a scale: their size, line height and letter spacing, as the file has them. */
function scaleTexts(layer: sketch.Layer, scale: number) {
    if (layer.type === 'Text') {
        const text = layer as sketch.Text
        const attributes = fileFormatOf(text).style?.textStyle?.encodedAttributes
        const size = attributes?.MSAttributedStringFontAttribute?.attributes.size
        const lineHeight = attributes?.paragraphStyle?.minimumLineHeight
        const kerning = attributes?.kerning
        text.sharedStyle = null
        if (size) {
            text.style.fontSize = size * scale
        }
        if (lineHeight) {
            text.style.lineHeight = lineHeight * scale
        }
        if (kerning) {
            text.style.kerning = kerning * scale
        }
    }
    childrenOf(layer).forEach((child) => scaleTexts(child, scale))
}

/**
 * Makes a logo's symbol from its layers, in reading order, e.g. a mark and then a wordmark, as `Adaptive Layout/Brand`
 * is made: a stack sized to fit, holding one frame, also a stack sized to fit, with each layer in a frame of its own
 * size, so the stacks don't squeeze a drawing. Swapped into a layout's `Brand`, it takes its own size there. The check
 * leaves its texts be, as the app shows a logo as a picture. Returns its `symbolId`.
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
        // A drawing scales with its frame; a text, e.g. a wordmark, by its font, off any text style, which would put
        // its size back.
        copy.frame = { x: 0, y: 0, ...size }
        if (scale !== 1) {
            scaleTexts(copy, scale)
            // A text sized again takes the box its new size gives it, which can start elsewhere, e.g. a group's.
            copy.frame = { x: 0, y: 0, width: copy.frame.width, height: copy.frame.height }
            box.frame = { ...box.frame, width: copy.frame.width, height: copy.frame.height }
        }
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
    sketch.Settings.setLayerSettingForKey(master, LOGO, true)
    return JSON.stringify({ name: master.name, symbolId: master.symbolId, width: master.frame.width, height: master.frame.height })
}

/**
 * Sets texts, or text styles of the design's own, in a CSS weight, e.g. 800: Sketch's `fontWeight` is an index it maps
 * to the family's nearest face, which can be a lighter one, e.g. Bold for ExtraBold, so the indices around it are tried
 * until a text shows the face of that weight. Returns each one's face, and those its family has no face of that weight
 * for, in `missing`.
 */
export function setFontWeight(options: WeightOptions): string {
    const doc = openDocument(options.document)
    const faceOf = (text: sketch.Text) => fileFormatOf(text).style?.textStyle?.encodedAttributes.MSAttributedStringFontAttribute?.attributes.name ?? ''
    const wanted = Math.min(900, Math.max(100, Math.round(options.weight / 100) * 100))
    const index = weightOf(wanted)
    /** The nearest face to the weight on a text: the one of that weight where the family has it. */
    const weigh = (text: sketch.Text) => {
        text.style.fontWeight = index
        let best = { index, face: faceOf(text) }
        for (const candidate of [index + 1, index - 1, index + 2, index - 2].filter((nearby) => nearby >= 0 && nearby <= 15)) {
            if (weightOfFace(best.face) === wanted) {
                break
            }
            text.style.fontWeight = candidate
            const face = faceOf(text)
            if (Math.abs(weightOfFace(face) - wanted) < Math.abs(weightOfFace(best.face) - wanted)) {
                best = { index: candidate, face }
            }
        }
        text.style.fontWeight = best.index
        return best.face
    }
    const faces: Record<string, string> = {}
    const missing: string[] = []
    for (const id of options.layers ?? []) {
        const layer = doc.getLayerWithID(id)
        if (layer?.type !== 'Text') {
            throw new Error(`${id} isn't a text`)
        }
        const face = weigh(layer as sketch.Text)
        faces[id] = face
        if (weightOfFace(face) !== wanted) {
            missing.push(id)
        }
    }
    for (const name of options.styles ?? []) {
        const shared = doc.sharedTextStyles.find((style) => style.name === name && !style.getLibrary())
        if (!shared) {
            throw new Error(`No text style ${name} of the document's own`)
        }
        // Through a text in the style, as a style's own weight isn't read back; then the style and its texts take it.
        const page = doc.selectedPage
        const text = new sketch.Text({ parent: page, text: 'Aa', frame: { x: -9999, y: -9999, width: 100, height: 40 } })
        text.sharedStyle = shared
        text.style.syncWithSharedStyle(shared)
        const face = weigh(text)
        shared.style = text.style
        shared.getAllInstancesLayers().forEach((layer) => layer.style.syncWithSharedStyle(shared))
        text.remove()
        faces[name] = face
        if (weightOfFace(face) !== wanted) {
            missing.push(name)
        }
    }
    return JSON.stringify({ faces, ...(missing.length ? { missing } : {}) })
}

/**
 * Makes a text style of the design's own at another size from one it has, e.g. `Figure/Tablet` from `Figure/Laptop`,
 * which `theme-files.mjs` then writes as the class's tablet size: the same font, colour and case, at `fontSize`, with
 * `lineHeight` or the style's line height in proportion. A style of that name already is changed instead.
 */
export function addTextStyleSize(options: TextStyleSizeOptions): string {
    const doc = openDocument(options.document)
    const own = (name: string) => doc.sharedTextStyles.find((style) => style.name === name && !style.getLibrary())
    const from = own(options.from)
    if (!from) {
        throw new Error(`No text style ${options.from} of the document's own`)
    }
    // Through a text in the style, as a style's own measures aren't read back or set.
    const text = new sketch.Text({ parent: doc.selectedPage, text: 'Aa', frame: { x: -9999, y: -9999, width: 100, height: 40 } })
    text.sharedStyle = from
    text.style.syncWithSharedStyle(from)
    // Its measures as the style's JSON gives them: its fontSize reads NaN.
    const measures = (text.style as unknown as { toJSON(): { fontSize?: number, lineHeight?: number | null } }).toJSON()
    const size = measures.fontSize ?? options.fontSize
    const lineHeight = options.lineHeight ?? (measures.lineHeight ? Math.round((measures.lineHeight * options.fontSize) / size) : null)
    text.sharedStyle = null
    text.style.fontSize = options.fontSize
    text.style.lineHeight = lineHeight
    const existing = own(options.name)
    if (existing) {
        existing.style = text.style
        existing.getAllInstancesLayers().forEach((layer) => layer.style.syncWithSharedStyle(existing))
    } else {
        // Pushed by its name and style, as Sketch makes a shared style of them; `SharedStyle.fromStyle` is deprecated.
        ;(doc.sharedTextStyles as Array<sketch.SharedStyle | { name: string, style: sketch.Style }>).push({ name: options.name, style: text.style })
    }
    text.remove()
    const made = own(options.name)
    return JSON.stringify({ name: options.name, id: made?.id, from: { fontSize: size }, fontSize: options.fontSize, lineHeight, changed: !!existing })
}

/**
 * Places a picture from a file at its own proportions, or covering a box, cropped: with only a width or a height, the
 * other follows the picture; with both, it fills a rectangle of that size, as CSS's `object-fit: cover`, which a
 * frame's own shape, e.g. a mask, can cut further. Returns its ID, its frame and the picture's own size, in pixels:
 * a picture far bigger than twice its frame makes the design heavy, so make it smaller before placing it.
 */
export function placePicture(options: PictureOptions): string {
    const doc = openDocument(options.document)
    const parent = doc.getLayerWithID(options.parent) as sketch.Group | undefined
    if (!parent) {
        throw new Error(`No layer ${options.parent} in the document to place it in`)
    }
    const name = options.name ?? options.path.replace(/^.*\//, '').replace(/\.[^.]+$/, '')
    const image = new sketch.Image({ image: options.path, name, parent })
    const own = (image.image as { size?: { width: number, height: number } } | undefined)?.size
    if (!own?.width || !own.height) {
        image.remove()
        throw new Error(`Can't read the picture ${options.path}`)
    }
    const { x, y, width, height } = options.frame
    let placed: sketch.Layer = image
    if (width !== undefined && height !== undefined) {
        // Covering the box: a rectangle filled with the picture, which Sketch crops to it.
        const cover = new sketch.ShapePath({ parent, name, frame: { x, y, width, height } })
        cover.style.fills = [{ fillType: sketch.Style.FillType.Pattern, pattern: { patternType: sketch.Style.PatternFillType.Fill, image: image.image as sketch.FillImage } }]
        cover.style.borders = []
        image.remove()
        placed = cover
    } else {
        const w = width ?? (height !== undefined ? (height * own.width) / own.height : own.width)
        const h = height ?? (w * own.height) / own.width
        image.frame = { x, y, width: Math.round(w * 100) / 100, height: Math.round(h * 100) / 100 }
    }
    const frame = placed.frame
    // How much bigger than it needs to be: a cover needs the picture's shorter fit.
    const scale = Math.min(own.width / frame.width, own.height / frame.height)
    return JSON.stringify({
        id: placed.id,
        frame: { x: frame.x, y: frame.y, width: frame.width, height: frame.height },
        picture: own,
        ...(scale > 2.5 ? { tooBig: `${Math.round(scale * 10) / 10}× its frame: make it about twice its frame's size before placing it` } : {})
    })
}
