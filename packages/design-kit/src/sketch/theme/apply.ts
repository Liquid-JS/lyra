import sketch = require('sketch')

import { withLayoutGutters } from '../../../../docs/src/app/blocks/components/theme-editor-block/layout-gutters.ts'
import { contrast, MINIMUM_CONTRAST } from '../../../../docs/src/app/blocks/components/theme-editor-block/palette.ts'
import { designOverLook, lookOfBase, lookScss, sassEntry } from '../../look-code.ts'
import { cssNameOf } from '../../names.ts'
import type { Binding, KitTheme, Layer, LayerBindings, StyleMeasure, ThemeOptions, ThemeOutcome } from '../../kit.ts'
import { childrenOf, fileFormatOf, hexOf, isLocal, isStack, openDocument, overridesForSize, pacer, readSetting, REBUILT, restoreOverrides, savedOverrides, settingOf, styleIndex } from '../document.ts'
import type { FileLayer } from '../file-format.ts'
import { writeThemeBoard, writeThemeCode, type BoardValues } from './board.ts'
import { colourCaption, colourIn, cssOf, cssValue, derive, display, firstFamily, isUnnamedFont, namedFamilies, numberOf, over, partsOf, shadowKey, shadowsOf, typographyVariables, unknownVariables, valuesOf, weightOf, weightOfFace, type Variables } from './values.ts'

/** A contrast ratio as a warning gives it, rounded down, so one under the minimum never reads as the minimum, e.g. 2.97 as 2.9. */
const ratioText = (ratio: number): string => (Math.floor(ratio * 10) / 10).toFixed(1)

/**
 * Applies a theme to a Sketch document made with the Lyra design kit, the way the app applies it: the theme's
 * variables are worked out from Lyra's formulas, e.g. a semi-round button's radius from `border-radius`, with the
 * theme's own values over them; a status's shades and transparent shades come from its 500 shade, and the greys from
 * basic 600, as the Theme Editor makes them. Then every colour variable takes its variable's value, and each style's
 * border and font, and each symbol's corners, padding and gaps, move as the kit recorded they follow the variables.
 * Symbols keep how their frames follow theme variables in their layers' settings (`lyra-bindings`).
 *
 * It changes only what follows the variables whose values changed since the theme was last applied, which the
 * document records as `lyra-theme-applied`, with a hash of each style's and symbol's data, and the symbols and styles
 * whose data changed since or a component's rebuild drew in the kit's theme again, `lyra-theme-rebuilt`: the first
 * theme applied to a kit, or one applied with `full`, changes everything. It works in Sketch's turns, and records what it did in the document's settings as `lyra-theme-result`
 * once it's done, for a script that can't wait for its promise, e.g. an MCP server's run-code tool, which returns at
 * once: `finished` when it's done, `error` if it failed. A run started while another is still going, e.g. one a tool
 * runs again after it timed out, leaves it to finish and returns `alreadyRunning`; a run that changes nothing keeps the
 * last result that changed something, with `checkedAgain`. Without a theme it applies the one
 * the document recorded,
 * with what the designer changed on its Theme board, e.g. after the kit is rebuilt.
 */
export async function applyTheme(kit: KitTheme, options: ThemeOptions): Promise<string> {
    const doc = openDocument(options.document)
    const recordResult = (result: object) => sketch.Settings.setDocumentSettingForKey(doc, 'lyra-theme-result', result)
    // Kept as an object, or read back as its JSON.
    const stored = sketch.Settings.documentSettingForKey(doc, 'lyra-theme-result') as unknown
    const previous = (typeof stored === 'string' ? JSON.parse(stored) : stored) as (ThemeOutcome & { started?: string, at?: string, finished?: string, error?: string }) | undefined
    // A run started and not yet done, e.g. the one a run-code tool timed out on before running the script again: this
    // one leaves it to finish, rather than run beside it and record nothing changed. One older than any run takes was
    // cut short, e.g. by Sketch quitting.
    // A run records that it's going at least every few seconds, in every turn it gives Sketch, the only time another
    // script runs: one silent for longer was cut short.
    const lastSign = previous?.started && !previous.finished && !previous.error ? Date.parse(previous.at ?? previous.started) : undefined
    if (lastSign !== undefined && Date.now() - lastSign < 2 * 60 * 1000) {
        return JSON.stringify({ alreadyRunning: previous?.started })
    }
    const started = new Date().toISOString()
    recordResult({ started })
    // Where the run is, in Sketch's own settings, which a terminal reads while Sketch is busy with it, as no script runs
    // then: `defaults read com.bohemiancoding.sketch3 lyra-theme-progress`.
    const document = decodeURIComponent(String(doc.path))
    const showProgress = (state: object) => sketch.Settings.setGlobalSettingForKey('lyra-theme-progress', { document, started, ...state })
    showProgress({ phase: 'start', step: 0, of: THEME_PHASES.length })
    try {
        // Where it is, which the result keeps if it fails, and how long each phase took, in seconds.
        const seconds: Record<string, number> = {}
        let phaseNow = 'start'
        let phaseStart = Date.now()
        const lap = () => {
            seconds[phaseNow] = Math.round((Date.now() - phaseStart) / 100) / 10
            phaseStart = Date.now()
        }
        // How far it is through the phase's items, e.g. the kit's symbols, and when it last said where it is.
        let items: { done: number, of: number } | undefined
        let saidAt = 0
        const say = () => {
            saidAt = Date.now()
            const at = new Date().toISOString()
            recordResult({ started, phase: phaseNow, at, seconds })
            showProgress({ phase: phaseNow, step: THEME_PHASES.indexOf(phaseNow) + 1, of: THEME_PHASES.length, ...(items ? { items } : {}), at, seconds })
        }
        const progress: Progress = Object.assign(
            (phase: string) => {
                lap()
                phaseNow = phase
                items = undefined
                say()
            },
            {
                beat: () => {
                    if (Date.now() - saidAt > 5000) {
                        say()
                    }
                },
                item: (done: number, of: number) => {
                    items = { done, of }
                }
            }
        )
        const outcome = await apply(doc, kit, options, progress)
        lap()
        showProgress({ finished: new Date().toISOString(), seconds })
        const changedNothing = Object.values(outcome.counts).every((count) => !count) && !outcome.warningCount
        const changedBefore = previous?.finished && previous.counts && Object.values(previous.counts).some((count) => count)
        recordResult(changedNothing && changedBefore ? { ...previous, checkedAgain: new Date().toISOString() } : { ...outcome, seconds, finished: new Date().toISOString() })
        return JSON.stringify(outcome)
    } catch (error) {
        const reached = sketch.Settings.documentSettingForKey(doc, 'lyra-theme-result') as { phase?: string } | string | undefined
        const phase = (typeof reached === 'string' ? (JSON.parse(reached) as { phase?: string }) : reached)?.phase
        recordResult({ error: String(error), phase, finished: new Date().toISOString() })
        showProgress({ error: String(error), phase, finished: new Date().toISOString() })
        throw error
    }
}

/**
 * The kit's Colors page's captions, e.g. `#3469D1` under `Palette/Primary/500`, as its colour variables are now: each
 * is under its colour's rectangle, named as the colour variable is, in the rectangle's column, below its step's and
 * its CSS variable's. Captions under no such rectangle are named in a warning.
 */
function captionColours(doc: sketch.Document, swatches: sketch.Swatch[], counts: { layers: number }, warnings: string[]) {
    const page = doc.pages.find((candidate) => candidate.name === 'Colors')
    if (!page) {
        return
    }
    const byName = new Map(swatches.map((swatch) => [swatch.name, swatch]))
    const unmatched: string[] = []
    for (const group of page.layers) {
        const layers = childrenOf(group)
        const colours = layers.flatMap((layer) => {
            const swatch = layer.type === 'Text' ? undefined : byName.get(layer.name)
            return swatch ? [{ swatch, frame: layer.frame }] : []
        })
        for (const layer of layers) {
            const text = layer as sketch.Text
            if (layer.type !== 'Text' || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(text.text)) {
                continue
            }
            // The nearest rectangle above it in its column.
            const above = colours
                .filter(({ frame }) => Math.abs(frame.x - text.frame.x) < 1 && frame.y + frame.height <= text.frame.y)
                .sort((a, b) => b.frame.y - a.frame.y)[0]
            if (!above) {
                unmatched.push(text.text)
                continue
            }
            const caption = colourCaption(String(above.swatch.color))
            if (text.text !== caption) {
                text.text = caption
                text.name = caption
                counts.layers++
            }
        }
    }
    if (unmatched.length) {
        warnings.push(`Colors page: ${unmatched.length} captions are under no colour variable's rectangle, so they keep their colours (${unmatched.slice(0, 4).join(', ')}${unmatched.length > 4 ? ', …' : ''})`)
    }
}

/** A family's name to compare by, as Sketch may space or capitalise it otherwise, e.g. `IBMPlexMono`. */
const sameFamily = (family: string) => family.toLowerCase().replace(/[\s_-]+/g, '')

/** The phases a run goes through, in order, as its progress names them. */
const THEME_PHASES = ['variables', 'colours', 'styles', 'starters', 'symbols', 'boards', 'cards', 'typography', 'theme board']

/** What the document recorded of its theme, for the app, and to apply it again. */
interface RecordedTheme {
    name?: string
    /** The name the Sass registers it by, for the app's `provideNbTheme`. */
    id?: string
    base?: string
    variables?: Variables
    css?: string
    scss?: string
}

/** The variables' values the document's styles and symbols were last given, with the kit data they were given with. */
interface AppliedValues {
    stamp?: string
    values?: Record<string, string>
    /** A hash of each style's and symbol's data in the kit, to tell which changed since, e.g. a component rebuilt. */
    hashes?: Record<string, string>
}

/** A short hash of a text, FNV-1a, to tell one style's or symbol's data from another's. */
function hashOf(text: string): string {
    let hash = 0x811c9dc5
    for (let index = 0; index < text.length; index++) {
        hash ^= text.charCodeAt(index)
        hash = Math.imul(hash, 0x01000193)
    }
    return (hash >>> 0).toString(36)
}

/** How a symbol's frame follows the theme, as the kit's build recorded it, with what it was then. */
interface FrameBindings extends LayerBindings {
    at: { radius: number[], padding?: number[], gap?: number, width: number, height: number }
}

/** A binding's variables. */
const variablesOf = (binding: Binding): string[] => (binding.variable ? [binding.variable] : binding.terms?.map((term) => term.variable) ?? [])

/** Whether two `#rrggbbaa` colours differ by more than the rounding of a channel. */
const differentColours = (a: string, b: string | undefined) => !b || [1, 3, 5, 7].some((at) => Math.abs(parseInt(a.slice(at, at + 2), 16) - parseInt(b.slice(at, at + 2), 16)) > 1)

/**
 * Says which phase a run is in, `beat` that it's still going, as it gives Sketch a turn, and `item` how far it is
 * through the phase's items.
 */
interface Progress {
    (phase: string): void
    beat: () => void
    item: (done: number, of: number) => void
}

/** The items, saying how far the run is through them as it goes. */
function* counted<T>(items: T[], progress: Progress): Generator<T> {
    for (const [index, item] of items.entries()) {
        progress.item(index, items.length)
        yield item
    }
}

async function apply(doc: sketch.Document, kit: KitTheme, options: ThemeOptions, progress: Progress): Promise<ThemeOutcome> {
    progress('variables')
    const pace = pacer(progress.beat)
    // How long each part took, in seconds, to see what a run spends its time on.
    const seconds: Record<string, number> = {}
    let lapStarted = Date.now()
    const lap = (part: string) => {
        seconds[part] = Math.round((Date.now() - lapStarted) / 100) / 10
        lapStarted = Date.now()
    }
    const warnings: string[] = []
    const counts = { colours: 0, layerStyles: 0, textStyles: 0, layers: 0 }
    // The first symbols whose layers changed, and text styles, to see what a theme moved.
    const changedSymbols = new Set<string>()
    const changedStyles = new Set<string>()

    const recorded = readSetting<RecordedTheme>(doc, 'lyra-theme') ?? ({} as RecordedTheme)
    // A value that isn't CSS would fail late, after changing much: say so before applying anything. With `merge`, a
    // variable given `null` goes back to the base theme's value.
    const passed = Object.entries((options.theme ?? {}) as Record<string, unknown>)
    const reverted = options.merge ? passed.filter(([, value]) => value === null).map(([name]) => name) : []
    const invalid = passed.filter(([name, value]) => !reverted.includes(name) && !((typeof value === 'string' && value.trim()) || (typeof value === 'number' && Number.isFinite(value))))
    if (invalid.length) {
        throw new Error(`Nothing applied: ${invalid.map(([name, value]) => `${name} is ${JSON.stringify(value) ?? String(value)}`).join(', ')}. A value is CSS text, e.g. '1rem' or 'var(--color-primary-500)'; with merge: true, null puts a variable back to the base theme's value.`)
    }
    // The theme to apply: the one given, whole, or with `merge`, the recorded one with the given variables over it.
    const asText = (variables: Record<string, unknown>): Record<string, string> =>
        Object.fromEntries(Object.entries(variables).filter(([name]) => !reverted.includes(name)).map(([name, value]): [string, string] => [name, String(value)]))
    const theme = options.theme && options.merge ? asText({ ...recorded.variables, ...options.theme }) : options.theme && asText(options.theme)
    // The Lyra theme the theme is made over, as the Theme Editor starts from one: the kit's, or another, e.g. dark. The
    // kit is drawn in its own; a theme given without a base is made over the kit's, one recorded over the base it
    // recorded.
    const baseTheme = options.base ?? (theme && !options.merge ? undefined : recorded.base) ?? kit.theme
    if (baseTheme !== kit.theme && !kit.bases[baseTheme]) {
        throw new Error(`No base theme ${baseTheme}: the themes are ${[kit.theme, ...Object.keys(kit.bases)].join(', ')}`)
    }
    // The base theme's formulas, which the theme's own values go over.
    const baseFormulas: Variables = { ...kit.formulas, ...kit.bases[baseTheme] }
    // A name that isn't a variable, e.g. one without its group, would do nothing: say so before applying anything.
    const unknown = unknownVariables(theme ?? {}, baseFormulas)
    if (unknown.length) {
        const names = unknown.map(({ name, suggestion }) => (suggestion ? `${name} (${suggestion}?)` : name))
        throw new Error(`Nothing applied: there are no variables ${names.join(', ')}. A variable's name starts with its group, e.g. text-heading-1-font-size or button-filled-primary-background-color; tokens.json has them all.`)
    }

    // ---- The theme's variables ----

    // The Theme board as the file format keeps it, read in one call: what the designer changed on it, and what it shows.
    const boardPage = doc.pages.find((candidate) => candidate.name === 'Theme')
    const board = boardPage?.layers.find((layer) => layer.name === 'Theme' && layer.type === 'Artboard') as sketch.Artboard | undefined
    const boardData = board ? fileFormatOf(board) : undefined

    // The theme's own values: those given, or those the document recorded with what the designer changed on its Theme
    // board: a value's text, empty for the theme's own again, or a colour's chip.
    const given: Variables = { ...(theme ?? recorded.variables ?? {}) }
    // A whole theme given without some of the recorded one's variables takes them back to the base's: say so, as one
    // given only the variables to change, e.g. contrast fixes, would undo the rest.
    const dropped = theme && !options.merge ? Object.keys(recorded.variables ?? {}).filter((variable) => !(variable in theme)) : []
    if (dropped.length) {
        warnings.push(`Theme: ${dropped.length} of the recorded theme's variables aren't in this one and went back to the base's (${dropped.slice(0, 4).join(', ')}${dropped.length > 4 ? ', …' : ''}): \`theme\` is the whole theme. To change only some, pass them with \`merge: true\`; to undo this, apply the theme recorded before, or the full one again.`)
    }
    // The values changed on the board, of those given.
    const fromBoard = new Set<string>()
    if (boardData && !theme) {
        // Each value and chip counts where it's no longer what the board showed: a row's chip and text both stand for
        // its variable, and the one the designer changed wins.
        const shownGiven = { ...given }
        const shown = valuesOf({ ...baseFormulas, ...derive(shownGiven, baseFormulas) })
        const visitBoard = (data: FileLayer) => {
            ;(data.layers ?? []).forEach(visitBoard)
            const match = /^--([\w-]+)( colour)?$/.exec(data.name)
            const variable = match?.[1]
            if (!variable) {
                return
            }
            if (match[2]) {
                const fill = data.style?.fills?.find((candidate) => candidate.isEnabled !== false)
                const colour = fill?.color ? hexOf(fill.color) : undefined
                if (colour && differentColours(colour, colourIn(shown(variable)))) {
                    given[variable] = colour.endsWith('ff') ? colour.slice(0, 7) : colour
                    fromBoard.add(variable)
                }
                return
            }
            const text = (data.attributedString?.string ?? '').trim()
            if (text === display(shownGiven[variable] ?? baseFormulas[variable] ?? '')) {
                return
            }
            if (text === '') {
                delete given[variable]
            } else {
                given[variable] = cssOf(text, kit.formulas)
                fromBoard.add(variable)
            }
        }
        visitBoard(boardData)
    }
    // A value changed on the board to its variable's formula in the base theme, however it's written, isn't the theme's
    // own. One the theme was given with is kept, so the code the theme is recorded as has every value it was given.
    const flat = (value: string) => value.replace(/\s+/g, '')
    for (const variable of [...fromBoard]) {
        const formula = baseFormulas[variable]
        const value = given[variable] ?? ''
        if (formula !== undefined && (flat(value) === flat(formula) || flat(cssOf(display(formula), kit.formulas)) === flat(value))) {
            delete given[variable]
        }
    }
    // With the gutters a layout padding of several values needs, which follow the padding the theme has now.
    const own = derive(withLayoutGutters(given), baseFormulas)
    const themed = valuesOf({ ...baseFormulas, ...own })
    const plain = valuesOf(kit.formulas)

    lap('variables')

    // ---- What changed ----

    // The variables' values now, and those the document's styles and symbols were last given: only what follows a
    // variable whose value changed needs to change, unless the kit's data changed since, e.g. it was rebuilt.
    const current: Record<string, string> = {}
    for (const variable of new Set([...Object.keys(baseFormulas), ...Object.keys(own)])) {
        current[variable] = themed(variable) ?? ''
    }
    const applied = readSetting<AppliedValues>(doc, 'lyra-theme-applied') ?? ({} as AppliedValues)
    // Each style's and symbol's data, hashed: where the kit's data changed since, e.g. a component was modelled again,
    // the styles and symbols whose data changed are applied again, rather than everything.
    const hashes: Record<string, string> = {}
    for (const [name, binding] of Object.entries(kit.styles)) {
        hashes[`style ${name}`] = hashOf(JSON.stringify(binding))
    }
    for (const [name, symbol] of Object.entries(kit.symbols)) {
        hashes[`symbol ${name}`] = hashOf(JSON.stringify(symbol))
    }
    const comparable = applied.stamp === kit.stamp || !!applied.hashes
    const previous = !options.full && comparable ? applied.values : undefined
    // A variable the theme doesn't have, e.g. one a binding follows that a release dropped, is '' then and now.
    const moved = (variable: string) => !previous || (previous[variable] ?? '') !== (current[variable] ?? '')
    const bindingMoved = (binding: Binding) => variablesOf(binding).some(moved)
    // The symbols and styles components' rebuilds drew in the kit's theme again since the last run, which change as
    // though every variable had.
    const rebuilt = readSetting<{ symbols?: string[], styles?: string[] }>(doc, REBUILT) ?? {}
    const rebuiltSymbols = new Set(rebuilt.symbols ?? [])
    const rebuiltStyles = new Set(rebuilt.styles ?? [])
    if (previous && applied.stamp !== kit.stamp) {
        for (const [key, hash] of Object.entries(hashes)) {
            if (applied.hashes?.[key] !== hash) {
                const [kind, name] = [key.slice(0, key.indexOf(' ')), key.slice(key.indexOf(' ') + 1)]
                ;(kind === 'style' ? rebuiltStyles : rebuiltSymbols).add(name)
            }
        }
    }

    // A typography text style, e.g. Heading/H1/Basic: its typography's prefix and one of its colours. A design's own style
    // that starts so, e.g. `Display/Laptop`, isn't one, and keeps its look.
    const typographyOf = (name: string) => {
        const at = name.lastIndexOf('/')
        const [prefix, colour] = [name.slice(0, at), name.slice(at + 1)]
        return at > 0 && kit.typographyColours.includes(colour) ? kit.typography[prefix] : undefined
    }
    /** Whether a variable a style follows changed: one the kit recorded, or its typography's. */
    const styleMoved = (name: string) => {
        if (rebuiltStyles.has(name)) {
            return true
        }
        const binding = kit.styles[name]
        if (binding && Object.values(binding.follows).some((bindings) => bindings.some(bindingMoved))) {
            return true
        }
        const category = typographyOf(name)
        return (
            !!category &&
            [
                ...['font-size', 'line-height', 'font-weight', 'font-family', 'text-transform', 'letter-spacing'].flatMap((suffix) => typographyVariables(category, suffix)),
                ...(category.startsWith('button') ? ['button-filled-text-transform'] : [])
            ].some(moved)
        )
    }

    /**
     * Where a bound measure goes with the theme: as far from what the kit drew as its variables moved from the kit's
     * theme's values, or, for a keyword or a font, its variable's value. The first way a style follows the theme
     * counts; a theme that gives its others other values is noted, as the kit's style stands for all of them.
     */
    function follow(at: number | string | undefined, bindings: Binding[], label: string, side?: number): number | string | undefined {
        const valueFor = (one: Binding): number | string | undefined => {
            if (one.variable) {
                return themed(one.variable)
            }
            let value = Number(at)
            for (const term of one.terms ?? []) {
                const partOf = (themeValue: string | undefined) => {
                    const parts = partsOf(themeValue ?? '')
                    const drawn = partsOf(plain(term.variable) ?? '')
                    // A padding's side that is that side of its variable's padding, e.g. a header's right of
                    // `header-padding`, as CSS reads one to four values: `1.25rem 2.25rem` is 2.25rem on the right,
                    // though the kit's `1.25rem` was one value for every side.
                    const sideOf = (count: number) => (side === undefined ? undefined : [[0, 0, 0, 0], [0, 1, 0, 1], [0, 1, 2, 1], [0, 1, 2, 3]][count - 1]?.[side])
                    return sideOf(drawn.length) === term.part ? parts[sideOf(parts.length) ?? term.part] : parts[term.part]
                }
                const now = numberOf(partOf(themed(term.variable)) ?? '')
                const then = numberOf(partOf(plain(term.variable)) ?? '')
                if (now === undefined || then === undefined) {
                    return undefined
                }
                value += term.per * (now - then)
            }
            return Math.round(value * 100) / 100
        }
        const [binding, ...others] = bindings
        const chosen = binding ? valueFor(binding) : undefined
        const differing = others.filter((other) => valueFor(other) !== chosen)
        if (differing.length) {
            // By the variables, so the designer knows which values to make alike, or that it's meant.
            const nameOf = (one: Binding) => one.variable ?? one.terms?.map((term) => term.variable).join(' + ') ?? '?'
            const parts = [binding, ...differing].filter((one): one is Binding => !!one).map((one) => `${nameOf(one)} ${String(valueFor(one))}`)
            warnings.push(`${label}: one style stands for parts the theme gives different values (${parts.slice(0, 3).join(', ')}); the kit shows ${chosen}, the app each part's own. Fine if meant`)
        }
        return chosen
    }
    /** A bound length, in pixels. */
    const followLength = (at: number | undefined, binding: Binding, label: string, side?: number): number | undefined => {
        const value = follow(at, [binding], label, side)
        return typeof value === 'number' ? value : undefined
    }

    // The symbols whose layout may change: those with texts in a style that follows a variable that changed, or frames
    // laid out by one, and those that hold them, e.g. a dialog holding a button. Their instances are sized again once
    // the styles and frames have changed, and their content's reach is measured before.
    // The document's own symbols are those on its pages: found so, rather than asking each of all its symbols for its
    // library, which takes seconds in a kit of thousands.
    // Listed only where a run needs one: a kit's take seconds to list.
    let ownSymbols: Map<string, sketch.SymbolMaster> | undefined
    const localByName = () => (ownSymbols ??= new Map((sketch.find('SymbolMaster', doc) as sketch.SymbolMaster[]).map((symbol) => [symbol.name, symbol])))
    const users = new Map<string, string[]>()
    for (const [name, symbol] of Object.entries(kit.symbols)) {
        for (const used of symbol.uses ?? []) {
            users.set(used, [...(users.get(used) ?? []), name])
        }
    }
    let mayMove: sketch.SymbolMaster[]
    if (previous) {
        const movedStyles = new Map<string, boolean>()
        const textMoved = (name: string) => {
            if (!movedStyles.has(name)) {
                movedStyles.set(name, styleMoved(name))
            }
            return movedStyles.get(name)
        }
        const names = new Set<string>()
        const add = (name: string) => {
            if (!names.has(name)) {
                names.add(name)
                ;(users.get(name) ?? []).forEach(add)
            }
        }
        for (const [name, symbol] of Object.entries(kit.symbols)) {
            if (rebuiltSymbols.has(name) || symbol.textStyles?.some(textMoved) || symbol.layout?.some(moved)) {
                add(name)
            }
        }
        mayMove = names.size ? [...names].flatMap((name) => localByName().get(name) ?? []) : []
    } else {
        mayMove = [...localByName().values()]
    }
    mayMove = innermostFirst(mayMove, kit)

    // Fixed-size symbols drawn at another size inside symbols, e.g. a 20 px icon in a button: Sketch sizes them to
    // their symbol again when the theme changes what they show, so they're kept as they were.
    // Whether a symbol is a stack, by its ID, looked up for the instances met, rather than for every symbol.
    const stacks = new Map<string, boolean>()
    const isStackSymbol = (id: string) => {
        if (!stacks.has(id)) {
            stacks.set(id, !!doc.getSymbolMasterWithID(id)?.stackLayout)
        }
        return stacks.get(id)
    }
    const drawnSizes = new Map<string, { width: number, height: number }>()
    const recordSizes = (data: FileLayer) => {
        if (data._class === 'symbolInstance' && !isStackSymbol(data.symbolID ?? '')) {
            const binding = settingOf<FrameBindings>(data, 'lyra-bindings')
            if (!(binding && (binding.width || binding.height))) {
                drawnSizes.set(data.do_objectID, { width: data.frame.width, height: data.frame.height })
            }
        }
        ;(data.layers ?? []).forEach(recordSizes)
    }
    // How far each symbol's content ran past it before the theme, which a symbol's content can outgrow.
    const overflowsBefore = new Map<string, number>()
    // And a table cell's room around its content, which it keeps.
    const cellRoomBefore = new Map<string, number>()
    for (const symbol of counted(mayMove, progress)) {
        const data = fileFormatOf(symbol)
        recordSizes(data)
        if (isStack(data)) {
            overflowsBefore.set(symbol.id, overflowOf(data))
        }
        const content = kit.symbols[symbol.name]?.cell ? cellContentOf(data) : undefined
        if (content !== undefined) {
            cellRoomBefore.set(symbol.id, symbol.frame.height - content)
        }
        await pace()
    }

    lap('what changed')

    // ---- Colours ----
    progress('colours')

    const localSwatches = doc.swatches.filter(isLocal)
    // The colour variables by the theme variable they stand for.
    const swatchOfVariable = new Map<string, sketch.Swatch>()
    for (const swatch of localSwatches) {
        const variable = kit.swatches[swatch.name]
        if (!variable) {
            continue
        }
        swatchOfVariable.set(variable, swatch)
        const next = moved(variable) ? colourIn(themed(variable)) : undefined
        if (next && String(swatch.color).toLowerCase() !== next) {
            swatch.color = next
            counts.colours++
        }
    }
    captionColours(doc, localSwatches, counts, warnings)

    lap('colours')

    // ---- Styles ----
    progress('styles')

    // Where a style is drawn to read and change it.
    const scratchPage = () => {
        const page = doc.pages.find((candidate) => candidate.name === 'Symbols') ?? doc.pages[0]
        if (!page) {
            throw new Error('The document has no pages')
        }
        return page
    }
    /**
     * The colour variable a colour takes, where the theme variable that sets it follows one with that colour, e.g.
     * Palette/Basic/800 for a header on `var(--color-basic-800)`; else none, and the colour is the style's own.
     */
    const swatchFor = (variable: string, colour: string | undefined): sketch.Swatch | undefined => {
        const seen = new Set<string>()
        for (let name: string | undefined = variable; name && !seen.has(name);) {
            seen.add(name)
            const swatch = swatchOfVariable.get(name)
            if (swatch && colourIn(themed(name)) === colour) {
                return swatch
            }
            const value: string | undefined = own[name] ?? baseFormulas[name]
            name = /^var\(--([\w-]+)\)$/.exec((value ?? '').trim())?.[1]
        }
        return undefined
    }

    /** A paint, a fill or a border, in a colour, linked to its colour variable if it has one; whether it changed. */
    const paint = (paints: sketch.Fill[], colour: string | undefined, swatch: sketch.Swatch | undefined): boolean => {
        const first = paints[0]
        if (!first || !colour) {
            return false
        }
        const linked = first.swatch ? first.swatch.name : undefined
        if (String(first.color).toLowerCase() === colour && linked === swatch?.name) {
            return false
        }
        first.color = colour
        if (swatch) {
            first.swatch = swatch
        }
        return true
    }

    for (const shared of counted(doc.sharedLayerStyles, progress)) {
        const binding = kit.styles[shared.name]
        if (!binding || !styleMoved(shared.name) || !isLocal(shared)) {
            continue
        }
        await pace()
        const { at, follows } = binding
        const shape = new sketch.ShapePath({ parent: scratchPage(), frame: { x: -9999, y: -9999, width: 10, height: 10 } })
        shape.sharedStyle = shared
        shape.style.syncWithSharedStyle(shared)
        let changed = false
        const borders = shape.style.borders
        if (follows.borderWidth) {
            const width = follow(at.borderWidth, follows.borderWidth, shared.name)
            if (typeof width === 'number' && borders.some((border) => border.thickness !== width)) {
                borders.forEach((border) => (border.thickness = width))
                changed = true
            }
        }
        // A component's own colours, e.g. a header's background, where a theme sets them apart from what they follow.
        const borderVariable = follows.borderColor?.[0]?.variable
        if (borderVariable) {
            const colour = colourIn(themed(borderVariable))
            changed = paint(borders, colour, swatchFor(borderVariable, colour)) || changed
        }
        if (changed) {
            shape.style.borders = borders
        }
        const fillVariable = follows.fill?.[0]?.variable
        if (fillVariable) {
            const fills = shape.style.fills
            const colour = colourIn(themed(fillVariable))
            if (paint(fills, colour, swatchFor(fillVariable, colour))) {
                shape.style.fills = fills
                changed = true
            }
        }
        const shadowVariable = follows.shadow?.[0]?.variable
        if (shadowVariable) {
            const { outer, inner } = shadowsOf(themed(shadowVariable))
            if (shadowKey(shape.style.shadows) !== shadowKey(outer) || shadowKey(shape.style.innerShadows) !== shadowKey(inner)) {
                shape.style.shadows = outer
                shape.style.innerShadows = inner
                changed = true
            }
        }
        if (changed) {
            shared.style = shape.style
            shared.getAllInstancesLayers().forEach((layer) => layer.style.syncWithSharedStyle(shared))
            counts.layerStyles++
            changedStyles.add(shared.name)
        }
        shape.remove()
    }

    lap('styles')

    /**
     * A typography's measure as its variables set it, e.g. `text-heading-1-font-size`; a size's font is its base's,
     * e.g. a tiny button's the button typography's.
     */
    const TYPOGRAPHY_VARIABLES: Partial<Record<StyleMeasure, string>> = { size: 'font-size', lineHeight: 'line-height', weight: 'font-weight', family: 'font-family' }
    const typographyValue = (category: string, measure: StyleMeasure): number | string | undefined => {
        // A button's case is its appearance's, which the Typography page shows a filled button's of; another
        // typography's its own, `inherit`, its container's, being none in a text style.
        if (measure === 'transform') {
            const transform = themed(category.startsWith('button') ? 'button-filled-text-transform' : `text-${category}-text-transform`)
            return transform === 'inherit' ? 'none' : transform
        }
        // Letter spacing in pixels, an `em` of the typography's size; `normal` or `inherit` is none.
        if (measure === 'letterSpacing') {
            const spacing = category.startsWith('button') ? undefined : themed(`text-${category}-letter-spacing`)
            if (spacing === undefined) {
                return undefined
            }
            const em = /^(-?[\d.]+)em$/.exec(spacing.trim())
            const size = numberOf(themed(`text-${category}-font-size`) ?? '')
            return /^(normal|inherit)$/.test(spacing.trim()) ? 0 : em && size !== undefined ? parseFloat(em[1]) * size : numberOf(spacing)
        }
        const suffix = TYPOGRAPHY_VARIABLES[measure]
        // A button size's font and weight are its category's, e.g. text-button-font-weight, where it has none of its own.
        const value = suffix ? typographyVariables(category, suffix).map(themed).find((found) => found !== undefined) : undefined
        if (value === undefined || measure === 'family') {
            return value
        }
        return measure === 'weight' ? Number(value) || undefined : numberOf(value)
    }

    /**
     * A text's font as the document keeps it: its font's name and size, and its paragraph's line height, letter
     * spacing and case. The style's own getters don't report a font's size or weight where the font is variable, e.g.
     * Inter's.
     */
    const textSignature = (text: sketch.Text) => {
        const attributes = fileFormatOf(text).style?.textStyle?.encodedAttributes
        const font = attributes?.MSAttributedStringFontAttribute?.attributes
        return JSON.stringify([font?.name, font?.size, attributes?.paragraphStyle?.minimumLineHeight, attributes?.kerning, attributes?.MSAttributedStringTextTransformAttribute])
    }

    // The text styles whose fonts changed, which lay out the symbols that use them.
    const changedTextStyles = new Set<string>()
    // Faces a family lacks, by the weight wanted and the one shown, with the styles that want them and the variables
    // that give them that weight.
    const missingFaces = new Map<string, { styles: string[], variables: Set<string> }>()
    // The families the theme names that Sketch doesn't have, e.g. installed after it started, with the styles in them.
    const missingFamilies = new Map<string, string[]>()
    // Styles in a later family of their stack, by the first one's name and the one they show.
    const standInFamilies = new Map<string, string[]>()
    // The variables parts give values of their own, by the typography whose style stands for them, e.g. `Subtitle/S2`.
    const typographyApart = new Map<string, Set<string>>()
    // And the typography each stands for, e.g. `subtitle-2`.
    const typographyOfApart = new Map<string, string>()
    for (const shared of counted(doc.sharedTextStyles, progress)) {
        const binding = kit.styles[shared.name] ?? { at: {}, follows: {} }
        const category = typographyOf(shared.name)
        if ((!kit.styles[shared.name] && !category) || !styleMoved(shared.name) || !isLocal(shared)) {
            continue
        }
        await pace()
        const text = new sketch.Text({ parent: scratchPage(), text: 'Aa', frame: { x: -9999, y: -9999, width: 100, height: 40 } })
        text.sharedStyle = shared
        text.style.syncWithSharedStyle(shared)
        const style = text.style
        const before = textSignature(text)
        const { at, follows } = binding
        // The variables of parts a typography style stands for that the theme gives values of their own, e.g. a
        // checkbox label's `checkbox-text-font-family`, which the style can't show.
        const apart = new Set<string>()
        // A typography style's own, which every colour of it shares: a part's own variable, e.g. a checkbox label's,
        // doesn't change it, as it would only the colours that part uses. Else what the kit recorded it follows.
        const value = (measure: StyleMeasure) => {
            const bindings = follows[measure]
            if (category) {
                const typography = typographyValue(category, measure)
                for (const one of bindings ?? []) {
                    // The typography's own variables are what it takes, e.g. `text-label-letter-spacing`.
                    if (variablesOf(one).every((variable) => variable.startsWith(`text-${category}-`))) {
                        continue
                    }
                    const partValue = follow(at[measure], [one], shared.name)
                    // A part's spacing in pixels, as the typography's: an `em` of its size.
                    const em = measure === 'letterSpacing' && typeof partValue === 'string' ? /^(-?[\d.]+)em$/.exec(partValue.trim()) : null
                    const typographySize = typographyValue(category, 'size')
                    const theirs = em && typeof typographySize === 'number' ? parseFloat(em[1]) * typographySize : measure === 'letterSpacing' && partValue === 'normal' ? 0 : partValue
                    if (typography !== undefined && theirs !== undefined && String(theirs) !== String(typography) && !/^(|inherit|initial|unset)$/.test(String(theirs).trim())) {
                        variablesOf(one).forEach((variable) => apart.add(variable))
                    }
                }
                return typography
            }
            if (!bindings) {
                return undefined
            }
            const followed = follow(at[measure], bindings, shared.name)
            // A case or a spacing left to inherit, e.g. `calendar-weekday-text-transform` by default, is what the kit drew.
            return typeof followed === 'string' && /^(|inherit|initial|unset)$/.test(followed.trim()) ? at[measure] : followed
        }
        const size = value('size')
        const lineHeight = value('lineHeight')
        const weight = value('weight')
        const spacing = value('letterSpacing')
        // A spacing variable's value, in pixels: an `em` of the style's size.
        const spacingEm = typeof spacing === 'string' ? /^(-?[\d.]+)em$/.exec(spacing.trim()) : null
        const fontSize = Number(size ?? at.size)
        const letterSpacing = typeof spacing === 'string' ? (spacing.trim() === 'normal' ? 0 : spacingEm ? Math.round(parseFloat(spacingEm[1]) * fontSize * 100) / 100 : numberOf(spacing)) : spacing
        const transform = value('transform')
        const family = value('family')
        // The family first: a weight is one of its faces, e.g. Inter's Bold, which a weight set before would look for in
        // the family it replaces.
        // Of a stack, the first family Sketch has, as a browser shows it, e.g. Selawik where Segoe UI Variable isn't
        // installed: Sketch keeps the font a text had for a family it doesn't have.
        const stack = family ? namedFamilies(String(family)) : []
        const wantedFamily = stack[0]
        for (const candidate of stack) {
            style.fontFamily = candidate
            if (sameFamily(String(style.fontFamily)) === sameFamily(candidate)) {
                if (candidate !== wantedFamily) {
                    const key = JSON.stringify([wantedFamily, candidate])
                    standInFamilies.set(key, [...(standInFamilies.get(key) ?? []), shared.name])
                }
                break
            }
        }
        // A family Sketch doesn't have leaves the text in the font it had: its weights aren't looked for.
        const familyMissing = !!wantedFamily && !isUnnamedFont(wantedFamily) && !stack.some((candidate) => sameFamily(String(style.fontFamily)) === sameFamily(candidate))
        if (familyMissing) {
            const styles = missingFamilies.get(wantedFamily) ?? []
            styles.push(shared.name)
            missingFamilies.set(wantedFamily, styles)
        }
        // As the theme gives them: a length worked out, or a variable's value.
        if (size !== undefined) {
            style.fontSize = size as number
        }
        if (lineHeight !== undefined) {
            style.lineHeight = lineHeight as number
        }
        if (weight !== undefined && !familyMissing) {
            // Sketch picks the family's face nearest to its index of the weight, which can be a lighter one, e.g. a
            // family's ExtraBold for 900 where its Black has an index of its own: the indices around it are tried, and
            // a family without the weight is a warning, as the design then shows another than the app.
            const wanted = Math.min(900, Math.max(100, Math.round(Number(weight) / 100) * 100))
            const faceNow = () => weightOfFace(fileFormatOf(text).style?.textStyle?.encodedAttributes.MSAttributedStringFontAttribute?.attributes.name ?? '')
            const index = weightOf(wanted)
            style.fontWeight = index
            let best = { index, weight: faceNow() }
            for (const candidate of [index + 1, index - 1, index + 2, index - 2].filter((nearby) => nearby >= 0 && nearby <= 15)) {
                if (best.weight === wanted) {
                    break
                }
                style.fontWeight = candidate
                const found = faceNow()
                if (Math.abs(found - wanted) < Math.abs(best.weight - wanted)) {
                    best = { index: candidate, weight: found }
                }
            }
            style.fontWeight = best.index
            if (best.weight !== wanted) {
                const key = `${style.fontFamily} at ${wanted}, a face Sketch doesn't have; it shows ${best.weight}`
                const missing = missingFaces.get(key) ?? { styles: [], variables: new Set<string>() }
                missing.styles.push(shared.name)
                const weightVariables = follows.weight?.flatMap(variablesOf) ?? (category ? [`text-${category}-font-weight`] : [])
                weightVariables.forEach((variable) => missing.variables.add(variable))
                missingFaces.set(key, missing)
            }
        }
        // None where the style has none stays as it is, not 0, which looks the same.
        if (letterSpacing !== undefined && (letterSpacing !== 0 || style.kerning)) {
            style.kerning = letterSpacing as number
        }
        if (transform === 'none' || transform === 'uppercase' || transform === 'lowercase') {
            style.textTransform = transform
        }
        if (apart.size) {
            const prefix = shared.name.slice(0, shared.name.lastIndexOf('/'))
            const listed = typographyApart.get(prefix) ?? new Set<string>()
            apart.forEach((variable) => listed.add(variable))
            typographyApart.set(prefix, listed)
            if (category) {
                typographyOfApart.set(prefix, category)
            }
        }
        const after = textSignature(text)
        if (after !== before) {
            shared.style = style
            // A text's alignment is part of its style to Sketch, which a theme doesn't change: a text aligned right or
            // centred in a design stays so, e.g. a price in a summary.
            shared.getAllInstancesLayers().forEach((layer) => {
                const { alignment, verticalAlignment } = layer.style
                layer.style.syncWithSharedStyle(shared)
                layer.style.alignment = alignment
                layer.style.verticalAlignment = verticalAlignment
            })
            counts.textStyles++
            changedStyles.add(`${shared.name}: ${before} → ${after}`)
            changedTextStyles.add(shared.name)
        }
        text.remove()
    }
    for (const [family, names] of missingFamilies) {
        const groups = [...new Set(names.map((name) => name.split('/').slice(0, -1).join('/') || name))]
        warnings.push(`Font: Sketch doesn't have ${family}, so ${groups.slice(0, 6).join(', ')}${groups.length > 6 ? ` and ${groups.length - 6} more` : ''} (${names.length} styles) keep the font they had. Install it, then quit Sketch and open it again, as it reads the Mac's fonts when it starts, and apply the theme again with \`full: true\`.`)
    }
    for (const [key, names] of standInFamilies) {
        const [first, shown] = JSON.parse(key) as [string, string]
        const groups = [...new Set(names.map((name) => name.split('/').slice(0, -1).join('/') || name))]
        warnings.push(`Font: Sketch doesn't have ${first}, so ${groups.slice(0, 6).join(', ')}${groups.length > 6 ? ` and ${groups.length - 6} more` : ''} (${names.length} styles) show ${shown}, the next font in their stack, as a browser without ${first} does. To draw them in ${first}, install it, then quit Sketch and open it again, and apply the theme again with \`full: true\`.`)
    }
    // One warning for each face, with the styles that want it by their typography, e.g. Heading/H1 in every colour.
    for (const [face, { styles: names, variables }] of missingFaces) {
        const groups = [...new Set(names.map((name) => name.split('/').slice(0, -1).join('/') || name))]
        const setBy = variables.size ? ` They take their weight from ${[...variables].join(', ')}.` : ''
        warnings.push(`Font: ${groups.join(', ')} (${names.length} styles) want ${face}.${setBy} Install that face, or set the weight to one the family has. A face installed as a family of its own, e.g. "IBM Plex Mono Medium" from static files, isn't one of the family's weights to Sketch: install files that Sketch lists under the family's own name, e.g. Google Fonts' static files.`)
    }

    for (const [prefix, variables] of typographyApart) {
        const typography = typographyOfApart.get(prefix) ?? prefix.split('/')[0].toLowerCase().replace(/ /g, '-')
        warnings.push(`Typography: ${prefix} took the typography's values, as its styles stand for every part in it, but some parts' own variables give other values: ${[...variables].slice(0, 4).join(', ')}${variables.size > 4 ? ` and ${variables.size - 4} more` : ''}. The app shows those parts so, the kit's ${prefix} styles don't. To draw them so too, give their texts a text style of your own; to change every part, set the typography's own variables, e.g. text-${typography}-font-size, rather than the parts'.`)
    }

    lap('text styles')

    // ---- Starters' colours ----
    progress('starters')

    // A starter's texts and icons take the colour of the component's variable they come from, e.g. a success toast's
    // text `toastr-success-text-color`, as do those of the components a symbol holds, e.g. a header's tabs'
    // `route-tabset-tab-selected-text-color`: its colour variable, where the variable follows one with that colour, else
    // the colour itself. Only those the theme gives another colour than the kit's change, and those a theme changed before,
    // which the document records, so they go back with the theme. After the text styles, as a text style synced again
    // gives its texts the style's colour.
    // A symbol's own texts a component's colour sets, e.g. a chat message's, are coloured in the symbol itself.
    const tintedBefore = new Set(readSetting<string[]>(doc, 'lyra-theme-tinted') ?? [])
    const tinted = new Set<string>()
    // The symbols the kit records colours for, by name, rather than every symbol of the kit's thousands.
    for (const [name, { tints = {}, texts = {} }] of counted(Object.entries(kit.symbols), progress)) {
        if (!Object.keys(tints).length && !Object.keys(texts).length) {
            continue
        }
        const wantedOf = (colours: typeof tints) => {
            const wants = new Map<string, { colour: string, swatch?: sketch.Swatch }>()
            for (const [layer, { variable, swatch: kitSwatch }] of Object.entries(colours)) {
                const colour = colourIn(themed(variable))
                if (!colour) {
                    continue
                }
                const swatch = swatchFor(variable, colour)
                wants.set(layer, { colour, swatch })
                if (swatch?.name !== kitSwatch) {
                    tinted.add(name)
                }
            }
            return wants
        }
        const wanted = wantedOf(tints)
        const wantedTexts = wantedOf(texts)
        const symbol = tinted.has(name) || tintedBefore.has(name) ? localByName().get(name) : undefined
        if (!symbol) {
            continue
        }
        await pace()
        // A starter's base, whose tints are by layer, and the components a symbol holds, by their instance's name too.
        const instances: sketch.SymbolInstance[] = []
        const collect = (layer: sketch.Layer) => {
            if (layer.type === 'SymbolInstance') {
                instances.push(layer as sketch.SymbolInstance)
            } else if (layer.type === 'Group' || layer.type === 'SymbolMaster') {
                ;(layer as sketch.Group).layers.forEach(collect)
            }
        }
        symbol.layers.forEach(collect)
        for (const instance of instances) {
            for (const override of instance.overrides) {
                const want = wanted.get(`${instance.name}/${override.affectedLayer.name}`) ?? (instance.parent?.id === symbol.id ? wanted.get(override.affectedLayer.name) : undefined)
                if (!want || override.path.includes('/') || (override.property !== 'textColor' && override.property !== 'fillColor')) {
                    continue
                }
                if (want.swatch && override.swatchValue?.name !== want.swatch.name) {
                    override.swatchValue = want.swatch
                    changedSymbols.add(symbol.name)
                } else if (!want.swatch && String(override.value ?? '').toLowerCase() !== want.colour) {
                    override.value = want.colour
                    changedSymbols.add(symbol.name)
                }
            }
        }
        const ownTexts = (layer: sketch.Layer): sketch.Text[] =>
            layer.type === 'Text' ? [layer as sketch.Text] : layer.type === 'Group' || layer.type === 'SymbolMaster' ? (layer as sketch.Group).layers.flatMap(ownTexts) : []
        for (const text of wantedTexts.size ? ownTexts(symbol) : []) {
            const want = wantedTexts.get(text.name)
            if (!want) {
                continue
            }
            const style = text.style
            if (want.swatch && style.textSwatch?.name !== want.swatch.name) {
                style.textColor = want.colour
                style.textSwatch = want.swatch
                changedSymbols.add(symbol.name)
            } else if (!want.swatch && String(style.textColor).toLowerCase() !== want.colour) {
                style.textColor = want.colour
                changedSymbols.add(symbol.name)
            }
        }
    }
    sketch.Settings.setDocumentSettingForKey(doc, 'lyra-theme-tinted', [...tinted])
    lap('starters')

    // ---- Symbols ----
    progress('symbols')

    // Each bound frame's corners, padding and gap; its stack lays it out again, and its symbol's instances follow. A
    // symbol's frames are found in its file format, and only the way to them is read through the API.
    const laidOut = new Set<string>()
    /** A part's frame, and its own parts' where it's a group, to keep them where a frame without a stack grows. */
    interface PartAt {
        child: sketch.Layer
        was: { x: number, y: number, width: number, height: number }
        parts: PartAt[]
    }
    const partsAt = (child: sketch.Layer): PartAt => ({ child, was: { ...child.frame }, parts: child.type === 'Group' ? childrenOf(child).map(partsAt) : [] })
    /**
     * Parts of a frame that grew from one size to another, as they were: one that filled it along a side, e.g. a
     * checkbox's mark as tall as its box, fills it still; one centred in it stays centred; one at its end stays there;
     * else each keeps its size and its distance from the start. A group's own parts are kept so in it, e.g. the mark's
     * glyph, where Sketch would scale them.
     */
    const keepParts = (parts: PartAt[], from: { width: number, height: number }, to: { width: number, height: number }) => {
        const grown = { width: to.width - from.width, height: to.height - from.height }
        for (const { child, was, parts: inner } of parts) {
            const fillsAcross = was.x < 0.5 && Math.abs(was.width - from.width) < 0.5
            const fillsDown = was.y < 0.5 && Math.abs(was.height - from.height) < 0.5
            const acrossCentred = Math.abs(was.x - (from.width - was.x - was.width)) <= 1
            const downCentred = Math.abs(was.y - (from.height - was.y - was.height)) <= 1
            const atEnd = !acrossCentred && was.x > from.width - was.x - was.width
            const width = fillsAcross ? to.width : was.width
            const height = fillsDown ? to.height : was.height
            child.frame = {
                x: fillsAcross ? 0 : acrossCentred ? was.x + grown.width / 2 : atEnd ? was.x + grown.width : was.x,
                y: fillsDown ? 0 : downCentred ? was.y + grown.height / 2 : was.y,
                width,
                height
            }
            if (inner.length) {
                keepParts(inner, { width: was.width, height: was.height }, { width, height })
            }
        }
    }
    const visit = (layer: sketch.Layer, data: FileLayer, master: sketch.SymbolMaster) => {
        const binding = settingOf<FrameBindings>(data, 'lyra-bindings')
        if (binding) {
            const at = binding.at
            let changed = false
            const corners = binding.radius
            if (corners) {
                const radii = at.radius.map((corner, index) => (corners[index] ? followLength(corner, corners[index], layer.name) : corner))
                if (radii.every((corner) => corner !== undefined) && radii.join() !== layer.style.corners.radii.join()) {
                    layer.style.corners.radii = radii.map((corner) => Math.max(0, corner))
                    changed = true
                }
            }
            const stack = layer.stackLayout
            if ((binding.padding || binding.gap) && stack && at.padding) {
                // One the theme can't work out, e.g. a variable the kit's data doesn't have, stays as it is.
                const padding = at.padding.map((side, index) => {
                    const one = binding.padding?.[index]
                    return one ? (followLength(side, one, layer.name, index) ?? side) : side
                })
                const gap = binding.gap ? (followLength(at.gap, binding.gap, layer.name) ?? at.gap) : at.gap
                const [top = 0, right = 0, bottom = 0, left = 0] = padding.map((side) => Math.max(0, side ?? 0))
                // Sketch gives a padding that's the same all round as a number.
                const now = typeof stack.padding === 'number' ? { top: stack.padding, right: stack.padding, bottom: stack.padding, left: stack.padding } : stack.padding
                if (now.top !== top || now.right !== right || now.bottom !== bottom || now.left !== left || (gap !== undefined && stack.gap !== gap)) {
                    stack.padding = { top, right, bottom, left }
                    if (gap !== undefined) {
                        stack.gap = Math.max(0, gap)
                    }
                    stack.apply()
                    changed = true
                    laidOut.add(master.name)
                }
            }
            // A size the styles set, e.g. an alert's accent band or a selected menu item's indicator, in the dimensions
            // it's bound in: one the theme takes to 0 hides it, as it shows nothing; one drawn at 0 is a mark whose
            // content runs past it, e.g. a slider's end label, and shows. A layer with a stack of its own, e.g. a
            // badge, is as big as its content and padding make it; an empty one, e.g. a chart's line, as its binding.
            if (binding.width || binding.height) {
                // A height alone that a layer stretched to its frame's height has, e.g. a layout header's bar, is the
                // height of the first frame up that isn't, e.g. the symbol's.
                const heightOnly = !!binding.height && !binding.width
                let tall: sketch.Layer = layer
                const stretched = (each: sketch.Layer) => {
                    const format = fileFormatOf(each)
                    return format.verticalSizing === sketch.FlexSizing.Fill && !format.flexItem?.ignoreLayout && !!(each.parent as sketch.Layer | undefined)?.stackLayout
                }
                while (heightOnly && tall.id !== master.id && stretched(tall)) {
                    tall = tall.parent as sketch.Layer
                }
                // A symbol's root stretches to the symbol, which takes the size, e.g. a progress bar's track's height.
                const sized = tall !== layer ? tall : layer.parent?.id === master.id && master.stackLayout ? master : layer
                const frame = sized.frame
                // A stack with parts sizes to them where it hugs them, e.g. a badge; where it keeps its own width or
                // height, it takes the binding's, e.g. a header's bar, `header-height` tall whatever it holds, or a
                // site's menu, `context-menu-min-width` wide. So does a root that fills its symbol, e.g. a context
                // menu's: the symbol takes it.
                const held = !!stack && childrenOf(layer).length > 0
                const rooted = sized === master && tall === layer
                const keepsAlong = (sizing: number | undefined) => sizing === sketch.FlexSizing.Fixed || (rooted && sizing === sketch.FlexSizing.Fill)
                const keeps = { width: keepsAlong(data.horizontalSizing), height: keepsAlong(data.verticalSizing) }
                const width = binding.width && (!held || keeps.width) ? followLength(at.width, binding.width, layer.name) : frame.width
                const height = binding.height && (!held || keeps.height || tall !== layer) ? followLength(at.height, binding.height, layer.name) : frame.height
                const resizesHeld = (held && ((!!binding.width && keeps.width) || (!!binding.height && keeps.height))) || tall !== layer
                if (width !== undefined && height !== undefined) {
                    const hidden = (!!binding.width && at.width > 0 && width <= 0) || (!!binding.height && at.height > 0 && height <= 0)
                    // A part a design shows or hides, e.g. an alert's icon, keeps the visibility it's drawn with: it's
                    // sized all the same, so it has the theme's size where a design shows it.
                    if (!settingOf<boolean>(data, 'lyra-hideable') && layer.hidden !== hidden) {
                        layer.hidden = hidden
                        changed = true
                        laidOut.add(master.name)
                    }
                    if (!hidden && (!held || resizesHeld) && (Math.abs(frame.width - Math.max(0, width)) > 0.01 || Math.abs(frame.height - Math.max(0, height)) > 0.01)) {
                        // One at its parent's far edge stays there, e.g. a band along a bottom border; so does one over
                        // its parent's layout nearer that edge, as far from it, e.g. a menu under its button at the end.
                        const parent = sized === master || layer.parent.type === 'Page' ? undefined : layer.parent.frame
                        const floats = !!data.flexItem?.ignoreLayout
                        const right = !!parent && frame.x > 0.5 && (Math.abs(frame.x + frame.width - parent.width) < 0.5 || (floats && parent.width - frame.x - frame.width < frame.x))
                        const bottom = !!parent && frame.y > 0.5 && (Math.abs(frame.y + frame.height - parent.height) < 0.5 || (floats && parent.height - frame.y - frame.height < frame.y))
                        const [w, h] = [Math.max(0, width), Math.max(0, height)]
                        // A symbol that sizes to its content is sized as fixed, then given back its own sizing, which
                        // keeps the size: Sketch doesn't size a symbol to parts that fill it.
                        const symbolData = sized === master ? fileFormatOf(master) : undefined
                        const fits = { width: symbolData?.horizontalSizing === sketch.FlexSizing.Fit, height: symbolData?.verticalSizing === sketch.FlexSizing.Fit }
                        if (fits.width) {
                            master.horizontalSizing = sketch.FlexSizing.Fixed
                        }
                        if (fits.height) {
                            master.verticalSizing = sketch.FlexSizing.Fixed
                        }
                        // Parts of a frame without a stack, e.g. a select's text and chevron, are kept as they were as
                        // it grows, where Sketch would stretch them. Shapes, e.g. a background, still stretch, unless a
                        // size of their own is bound, e.g. a toggle's knob, which its own binding sizes next.
                        const sizedApart = (child: FileLayer) => {
                            const bound = settingOf<FrameBindings>(child, 'lyra-bindings')
                            return !!bound && !!(bound.width || bound.height)
                        }
                        // An icon's box, e.g. a checkbox's mark, a share of its box, draws its glyph square and centred
                        // in it, as a browser draws an icon's SVG, whatever its new shape.
                        const glyph = childrenOf(layer).find((child) => child.type === 'SymbolInstance' && child.name === `${layer.name} Glyph`)
                        const loose = stack
                            ? []
                            : childrenOf(layer)
                                .filter((child, index) => {
                                    const childData = data.layers?.[index]
                                    return child.id !== glyph?.id && ((!!childData && sizedApart(childData)) || ['Text', 'SymbolInstance', 'Group'].includes(child.type))
                                })
                                .map(partsAt)
                        const before = { width: layer.frame.width, height: layer.frame.height }
                        // One centred in a parent without a stack, e.g. a radio's dot in its circle, stays centred.
                        const around = sized === layer && !floats && parent && !(layer.parent as sketch.Layer | undefined)?.stackLayout ? parent : undefined
                        const centredX = !!around && Math.abs(frame.x - (around.width - frame.x - frame.width)) <= 1
                        const centredY = !!around && Math.abs(frame.y - (around.height - frame.y - frame.height)) <= 1
                        const y = centredY ? frame.y + (frame.height - h) / 2 : bottom ? frame.y + frame.height - h : frame.y
                        // As far from its start or end as from its top and bottom, e.g. a toggle's knob, it stays so.
                        const insetStart = !!around && centredY && !centredX && Math.abs(frame.x - frame.y) <= 1
                        const insetEnd = !!around && centredY && !centredX && !insetStart && Math.abs(around.width - frame.x - frame.width - frame.y) <= 1
                        const x = centredX
                            ? frame.x + (frame.width - w) / 2
                            : insetStart
                                ? y
                                : insetEnd && around
                                    ? around.width - w - y
                                    : right
                                        ? frame.x + frame.width - w
                                        : frame.x
                        sized.frame = { x, y, width: w, height: h }
                        // A root that keeps its own size in its symbol, e.g. a button's body, takes it too, or the
                        // symbol would fit back to it.
                        if (rooted && held && (keeps.width || keeps.height)) {
                            layer.frame = { x: layer.frame.x, y: layer.frame.y, width: keeps.width ? w : layer.frame.width, height: keeps.height ? h : layer.frame.height }
                            stack?.apply()
                        }
                        // The root takes it before its parts are sized, which it'd otherwise resize again; a stack lays its
                        // parts out again in its new size, e.g. centred in a taller header.
                        if (sized === master) {
                            master.stackLayout?.apply()
                            if (fits.width || fits.height) {
                                layOutFromTop(master)
                                master.horizontalSizing = fits.width ? sketch.FlexSizing.Fit : master.horizontalSizing
                                master.verticalSizing = fits.height ? sketch.FlexSizing.Fit : master.verticalSizing
                                layOutFromTop(master)
                            }
                        } else if (resizesHeld) {
                            layOutFromTop(sized)
                        }
                        keepParts(loose, before, { width: layer.frame.width, height: layer.frame.height })
                        if (glyph) {
                            const side = Math.min(layer.frame.width, layer.frame.height)
                            glyph.frame = { x: (layer.frame.width - side) / 2, y: (layer.frame.height - side) / 2, width: side, height: side }
                            // The size it's drawn at now, which instances are given back after the layout.
                            drawnSizes.set(glyph.id, { width: side, height: side })
                        }
                        changed = true
                        laidOut.add(master.name)
                    }
                }
            }
            if (changed) {
                counts.layers++
                changedSymbols.add(`${master.name} › ${layer.name}`)
            }
        }
        const children = childrenOf(layer)
        ;(data.layers ?? []).forEach((child, index) => {
            if (holdsBindings(child)) {
                // The API lists a layer's children as the file format does.
                const match = children[index]?.id === child.do_objectID ? children[index] : children.find((candidate) => candidate.id === child.do_objectID)
                if (match) {
                    visit(match, child, master)
                }
            }
        })
    }
    // The symbols with frames that follow a variable that changed, as the kit recorded them; not their starters, which
    // hold them.
    for (const [name, symbol] of counted(Object.entries(kit.symbols), progress)) {
        const master = rebuiltSymbols.has(name) || symbol.layout?.some(moved) || symbol.corners?.some(moved) ? localByName().get(name) : undefined
        if (master) {
            const data = fileFormatOf(master)
            // A symbol that's one shape, e.g. a chart's bar, holds its bindings itself; visiting it visits its layers too.
            if (settingOf<FrameBindings>(data, 'lyra-bindings')) {
                visit(master, data, master)
            } else {
                const children = master.layers
                ;(data.layers ?? []).forEach((child, index) => {
                    const layer = children[index]
                    if (layer && holdsBindings(child)) {
                        visit(layer, child, master)
                    }
                })
            }
            master.stackLayout?.apply()
            if (hangOverlays(master)) {
                laidOut.add(master.name)
            }
            await pace()
        }
    }

    lap('symbols')

    // ---- Starters' size ----

    // On a look's base, the starters draw their component in the look's size for it, as the app does where it sets
    // none, e.g. macOS's tiny controls or Android's large fields; on Lyra's own themes, in medium. The sized symbols stay
    // as they are. Only when the base's look changed, or a rebuild drew a starter in medium again.
    const sizingLook = lookOfBase(baseTheme)?.look ?? ''
    const sizes = kit.starterSizes.looks[sizingLook] ?? {}
    const sizedFor = readSetting<string>(doc, 'lyra-theme-starter-size') ?? ''
    // The starters boards whose starters changed size, laid out again below.
    const resizedBoards = new Set<string>()
    const styleIndexed = styleIndex(doc)
    for (const [name, [type, medium]] of counted(Object.entries(kit.starterSizes.starters), progress)) {
        if (sizedFor === sizingLook && !rebuiltSymbols.has(name)) {
            continue
        }
        const size = sizes[type] ?? 'medium'
        const wanted = medium.split('/').map((part) => (part === 'Medium' ? size.charAt(0).toUpperCase() + size.slice(1) : part)).join('/')
        const starter = localByName().get(name)
        const instance = starter?.layers.find((layer) => layer.type === 'SymbolInstance') as sketch.SymbolInstance | undefined
        // A component drawn in medium alone, e.g. an open colour picker, stays so.
        const symbol = localByName().get(wanted) ?? localByName().get(medium)
        if (!starter || !instance || !symbol || instance.master?.id === symbol.id) {
            continue
        }
        // Its choices, by the layers' names, which the other size's layers have too, its styles the new size's.
        const saved = overridesForSize(doc, savedOverrides(doc, instance), instance.master?.name, symbol, styleIndexed)
        instance.symbolId = symbol.symbolId
        restoreOverrides(doc, instance, saved)
        starter.frame = { x: starter.frame.x, y: starter.frame.y, width: symbol.frame.width, height: symbol.frame.height }
        instance.frame = { x: 0, y: 0, width: symbol.frame.width, height: symbol.frame.height }
        starter.stackLayout?.apply()
        // Drawn at its symbol's size now, not the one recorded before.
        drawnSizes.delete(instance.id)
        resizedBoards.add(kit.symbols[name]?.board ?? '')
        changedSymbols.add(`${name} › Size`)
        counts.layers++
        await pace()
    }
    sketch.Settings.setDocumentSettingForKey(doc, 'lyra-theme-starter-size', sizingLook)

    // ---- Boards ----
    progress('boards')

    /**
     * Instances of the symbols the theme changed, e.g. a card in its starters or a button in a dialog, as Sketch
     * doesn't resize them: each sized to its symbol's content again, and each stack laid out again, the innermost
     * first; twice, for symbols inside symbols. Fixed-size symbols, such as icons, keep the size their instance is drawn
     * at.
     */
    const refresh = (layer: sketch.Layer) => {
        childrenOf(layer).forEach(refresh)
        const drawn = drawnSizes.get(layer.id)
        if (drawn && (Math.abs(layer.frame.width - drawn.width) > 0.01 || Math.abs(layer.frame.height - drawn.height) > 0.01)) {
            layer.frame = { x: layer.frame.x, y: layer.frame.y, width: drawn.width, height: drawn.height }
        } else if (layer.type === 'SymbolInstance') {
            const instance = layer as sketch.SymbolInstance
            if (instance.master?.stackLayout) {
                instance.resizeWithSmartLayout()
            }
        }
        layer.stackLayout?.apply()
    }
    /**
     * A symbol that sizes to its content and whose content outgrew it, e.g. a dialog whose texts take a wider font: it
     * grows in the browser, and the symbol grows with it. One that takes its container's width doesn't, e.g. a list,
     * whose texts wrap there instead. Sketch doesn't size a symbol to parts that fill it, so it's sized as fixed, then
     * given back its own sizing. How far its content runs past it is measured against how far it did before the theme,
     * as parts can overlap on purpose, e.g. a form field's addons.
     */
    const fitContent = (symbol: sketch.SymbolMaster) => {
        const before = overflowsBefore.get(symbol.id)
        if (before === undefined) {
            return
        }
        const data = fileFormatOf(symbol)
        const room = Math.max(0, overflowOf(data)) - Math.max(0, before)
        if (room <= 0.5 || data.horizontalSizing !== sketch.FlexSizing.Fit) {
            return
        }
        symbol.horizontalSizing = sketch.FlexSizing.Fixed
        symbol.frame = { x: symbol.frame.x, y: symbol.frame.y, width: symbol.frame.width + room, height: symbol.frame.height }
        layOutFromTop(symbol)
        symbol.horizontalSizing = sketch.FlexSizing.Fit
        layOutFromTop(symbol)
        counts.layers++
        changedSymbols.add(`${symbol.name} › Width`)
    }
    /**
     * A table cell as tall as its content and the room it had around it, e.g. 4 px taller with a text's line 4 px
     * taller, as its row grows in the browser.
     */
    const fitCell = (symbol: sketch.SymbolMaster) => {
        const room = cellRoomBefore.get(symbol.id)
        const content = room === undefined ? undefined : cellContentOf(fileFormatOf(symbol))
        if (room === undefined || content === undefined || Math.abs(content + room - symbol.frame.height) <= 0.5) {
            return
        }
        symbol.frame = { x: symbol.frame.x, y: symbol.frame.y, width: symbol.frame.width, height: Math.round(content + room) }
        layOutFromTop(symbol)
        counts.layers++
        changedSymbols.add(`${symbol.name} › Height`)
    }
    // Those whose layout changed: their texts' styles or their frames changed, or they hold one that did. A first theme
    // lays out every symbol, as before.
    let moving: sketch.SymbolMaster[]
    if (previous) {
        const names = new Set<string>()
        const add = (name: string) => {
            if (!names.has(name)) {
                names.add(name)
                ;(users.get(name) ?? []).forEach(add)
            }
        }
        for (const [name, symbol] of Object.entries(kit.symbols)) {
            if (rebuiltSymbols.has(name) || laidOut.has(name) || symbol.textStyles?.some((style) => changedTextStyles.has(style))) {
                add(name)
            }
        }
        moving = mayMove.filter((symbol) => names.has(symbol.name))
    } else {
        moving = counts.layers || counts.layerStyles || counts.textStyles || options.boards !== false ? mayMove : []
    }
    for (const each of [refresh, fitContent, fitCell, refresh] as Array<(symbol: sketch.SymbolMaster) => void>) {
        for (const symbol of counted(moving, progress)) {
            each(symbol)
            await pace()
        }
    }
    if (options.boards !== false) {
        // The boards that show a symbol whose layout changed; on the theme's background, as cards are, so their labels
        // read on a dark theme too.
        const boards = new Set(moving.map((symbol) => kit.symbols[symbol.name]?.board))
        const background = moved('background-basic-color-1') ? colourIn(themed('background-basic-color-1')) : undefined
        for (const page of doc.pages) {
            for (const starters of page.layers.filter((layer) => layer.type === 'Artboard' && / \/ Starters$/.test(layer.name)) as sketch.Artboard[]) {
                if (!previous || boards.has(starters.name) || resizedBoards.has(starters.name)) {
                    relayout(starters)
                    await pace()
                }
                if (background && String(starters.background.color).toLowerCase() !== background) {
                    starters.background = { enabled: true, includedInExport: true, color: background }
                }
            }
        }
    }

    lap('boards')

    // ---- Cards a design composes ----
    progress('cards')

    // A length the theme gives a variable, in pixels.
    const lengthOf = (variable: string) => numberOf(partsOf(themed(variable) ?? '')[0] ?? '')

    // A frame with a card's style, as the guide composes a card, takes the card's corners, which a style can't hold, and
    // one with the accordion's, holding its items, the accordion's: in a design, every time, as its cards are drawn
    // after the theme is applied; in the kit, when they move.
    const isDesign = !(ownSymbols ? ownSymbols.has('Button/Medium/Rectangle') : sketch.find('SymbolMaster, [name="Button/Medium/Rectangle"]', doc).length)
    const cornersOf = (name: string) => (name.startsWith('Card/') ? 'card-border-radius' : name === 'Accordion' ? 'accordion-border-radius' : undefined)
    if (isDesign || moved('card-border-radius') || moved('accordion-border-radius')) {
        const radiusOf = new Map<string, number | undefined>()
        for (const shared of doc.sharedLayerStyles) {
            const variable = cornersOf(shared.name)
            if (variable) {
                radiusOf.set(shared.id, lengthOf(variable))
            }
        }
        const composed: Array<{ id: string, radius: number }> = []
        const findCards = (data: FileLayer) => {
            const radius = data.sharedStyleID ? radiusOf.get(data.sharedStyleID) : undefined
            if (radius !== undefined && data._class !== 'symbolMaster') {
                composed.push({ id: data.do_objectID, radius })
            }
            ;(data.layers ?? []).filter((child) => child._class !== 'symbolInstance').forEach(findCards)
        }
        for (const page of doc.pages.filter((candidate) => !['Symbols', 'Theme', 'Check'].includes(candidate.name))) {
            findCards(fileFormatOf(page as unknown as sketch.Layer))
            await pace()
        }
        for (const { id, radius } of composed) {
            const layer = doc.getLayerWithID(id)
            // A frame without corners of its own gives none back.
            const radii = layer?.style?.corners.radii ?? []
            if (layer?.style && (radii.length === 0 || radii.some((corner) => corner !== radius))) {
                layer.style.corners.radii = [radius, radius, radius, radius]
                counts.layers++
            }
        }
    }

    lap('cards')

    // ---- The Typography page ----
    progress('typography')

    // Each sample's font, weight, size and line height as the theme has them, beside its `--text-<category>-*` label,
    // and the primary font named above them.
    const WEIGHT_NAMES: Record<string, string> = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' }
    for (const scale of (doc.pages.find((page) => page.name === 'Typography')?.layers ?? []).filter((layer) => layer.type === 'Artboard')) {
        const texts = childrenOf(scale).filter((layer): layer is sketch.Text => layer.type === 'Text')
        texts.forEach((text, index) => {
            const category = /^--text-([\w-]+)-\*$/.exec(text.text)?.[1]
            const description = texts[index - 1]
            if (!category || !description || !description.text.includes(' · ')) {
                return
            }
            // A size of a category, e.g. a giant button's, has the category's font and weight, and buttons their case.
            const base = category.replace(/-(tiny|small|medium|large|giant)$/, '')
            const fontOf = (suffix: string) => themed(`text-${category}-${suffix}`) ?? themed(`text-${base}-${suffix}`)
            const family = firstFamily(fontOf('font-family') ?? '')
            const weight = WEIGHT_NAMES[String(Math.round(Number(fontOf('font-weight')) / 100) * 100)] ?? ''
            const transform = base === 'button' ? themed('button-filled-text-transform') : undefined
            const [size, line] = [lengthOf(`text-${category}-font-size`), lengthOf(`text-${category}-line-height`)]
            const look = [family, weight].filter(Boolean).join(' ') + (transform && transform !== 'none' ? `, ${transform}` : '')
            const shown = `${look} · ${size ?? '?'} / ${line ?? '?'}`
            if (family && description.text !== shown) {
                description.text = shown
            }
        })
        // A sample wider than its column, e.g. a display size in spaced capitals, loses words from its end until it
        // fits. It starts from its whole text, kept on it, each time, so a smaller size shows all of it again.
        const column = Math.min(...texts.filter((text) => text.text.includes(' · ')).map((text) => text.frame.x)) - 24
        for (const sample of Number.isFinite(column) ? texts.filter((text) => Math.abs(text.frame.x - 280) < 1) : []) {
            const kept = sketch.Settings.layerSettingForKey(sample, 'lyra-sample')
            const whole = typeof kept === 'string' ? kept : sample.text
            const words = whole.split(' ')
            const show = (count: number) => {
                if (sample.text !== words.slice(0, count).join(' ')) {
                    sample.text = words.slice(0, count).join(' ')
                    sample.adjustToFit()
                }
            }
            show(words.length)
            for (let count = words.length - 1; count > 0 && sample.frame.x + sample.frame.width > column; count--) {
                show(count)
            }
            if (sample.text !== whole) {
                sketch.Settings.setLayerSettingForKey(sample, 'lyra-sample', whole)
            }
        }
        const introduction = texts.find((text) => /^[^.]{1,60}\. Each style/.test(text.text))
        const primary = firstFamily(themed('font-family-primary') ?? '')
        if (introduction && primary && !introduction.text.startsWith(`${primary}.`)) {
            introduction.text = introduction.text.replace(/^[^.]{1,60}\./, `${primary}.`)
        }
    }

    lap('typography page')

    // ---- The Theme board ----
    progress('theme board')

    const themeName = options.name ?? recorded.name ?? 'custom'
    // A board that shows the values it had, as no variable moved, stays as it is: the kit's takes seconds to go through.
    const boardAsItWas = !!previous && !!boardPage && themeName === recorded.name && baseTheme === recorded.base && !Object.keys(current).some(moved)
    if (options.board !== false && !boardAsItWas) {
        // A design made with the kit shows the theme's own values alone, which it draws in moments; the kit's Theme page
        // has every value, which takes minutes to draw anew.
        const design = isDesign
        const values: BoardValues = { themeName, baseTheme, given, baseFormulas, themed, design }
        const page = boardPage ?? new sketch.Page({ name: 'Theme', parent: doc })
        const shown = design ? { ...kit, knobs: kit.knobs.filter((knob) => given[knob.variable] !== undefined) } : kit
        await writeThemeBoard(page, board, boardData, shown, values, pace)
    }

    // The kit's cover names its version and the theme it's in, e.g. a dark copy's.
    const coverTexts = (layers: sketch.Layer[]): sketch.Text[] => layers.flatMap((layer) => (layer.type === 'Text' ? [layer as sketch.Text] : coverTexts(childrenOf(layer))))
    const cover = doc.pages.find((candidate) => candidate.name === 'Cover')
    for (const text of coverTexts(cover?.layers ?? []).filter((layer) => /^LYRA \S+ · /.test(layer.text))) {
        text.text = `LYRA ${kit.version} · ${/theme$/i.test(themeName) ? themeName : `${themeName} theme`}`.toUpperCase()
    }

    // The theme, recorded for whoever builds from the document, as the Theme Editor gives it to an app: CSS variables
    // over the base theme, or the Sass that registers it, with the shades worked out; and the values it was given, to
    // apply it again after the kit is rebuilt.
    const { css, scss } = themeCode(themeName, baseTheme, own)
    sketch.Settings.setDocumentSettingForKey(doc, 'lyra-theme', { ...recorded, name: themeName, id: themeId(themeName), base: baseTheme, variables: given, css, scss })
    // What the styles and symbols now follow, to change only what moves next time.
    sketch.Settings.setDocumentSettingForKey(doc, 'lyra-theme-applied', { stamp: kit.stamp, values: current, hashes })
    sketch.Settings.setDocumentSettingForKey(doc, REBUILT, {})

    // Where the theme makes text hard to read, as the Theme Editor warns: under 3:1.
    const CONTRASTS = [
        // Each component's own colours, which a theme can set apart, e.g. dark text on warning buttons alone.
        // Every component whose text is on a status's fill, which `text-control-<status>-color` sets for all of them.
        ...['primary', 'success', 'info', 'warning', 'danger'].flatMap((status) => [
            [`button-filled-${status}-text-color`, `button-filled-${status}-background-color`, `filled ${status} buttons' text`] as const,
            [`badge-${status}-text-color`, `badge-${status}-background-color`, `${status} badges' text`] as const,
            [`tag-filled-${status}-text-color`, `tag-filled-${status}-background-color`, `filled ${status} tags' text`] as const,
            [`card-header-${status}-text-color`, `card-header-${status}-background-color`, `${status} card headers' text`] as const,
            [`alert-${status}-text-color`, `alert-${status}-background-color`, `filled ${status} alerts' text`] as const,
            [`toastr-${status}-text-color`, `toastr-${status}-background-color`, `${status} toasts' text`] as const,
            [`tooltip-${status}-text-color`, `tooltip-${status}-background-color`, `${status} tooltips' text`] as const,
            [`chat-${status}-text-color`, `chat-${status}-background-color`, `${status} chat messages' text`] as const,
            [`progress-bar-${status}-text-color`, `progress-bar-${status}-filled-background-color`, `${status} progress bars' value`] as const,
            [`user-initials-${status}-text-color`, `user-initials-${status}-background-color`, `${status} initials`] as const,
            [`select-filled-${status}-text-color`, `select-filled-${status}-background-color`, `filled ${status} selects' text`] as const,
            // A status's text on cards, e.g. outline and ghost buttons' and outline tags', which `text-<status>-color` sets.
            [`text-${status}-color`, 'background-basic-color-1', `${status} text on cards, e.g. outline and ghost buttons'`] as const,
            // And hovered, e.g. a link's, which follows the status's 400 shade.
            [`text-${status}-hover-color`, 'background-basic-color-1', `hovered ${status} text on cards, e.g. links'`] as const
        ]),
        ['text-basic-color', 'background-basic-color-1', 'text on cards'] as const,
        ['text-hint-color', 'background-basic-color-1', 'hint text on cards'] as const,
        ['header-text-color', 'header-background-color', 'the header\'s text'] as const
    ]
    // The same colours on the same fill are one warning, e.g. white on a light info fill across its components, with
    // the variable that sets them all.
    const unreadable = new Map<string, { ratio: number, whats: string[], texts: string[], background: string }>()
    // Hovered text that's too light as well as its text, said with the text's warning, so one fix does both.
    const hoveredToo = new Map<string, string>()
    // A see-through colour as it shows: a background over the page, e.g. a transparent header's, and the page over
    // white; a text over its background.
    const pageColour = colourIn(themed('layout-background-color'))
    const pageShown = pageColour ? over(pageColour, '#ffffff') : '#ffffff'
    for (const [text, background, what] of CONTRASTS) {
        // Where the theme sets either colour: the base theme's own are its own.
        if (themed(text) === plain(text) && themed(background) === plain(background)) {
            continue
        }
        const backColour = colourIn(themed(background))
        const back = backColour && over(backColour, pageShown)
        const textOf = (variable: string) => {
            const colour = colourIn(themed(variable))
            return colour && back ? over(colour, back) : undefined
        }
        const front = textOf(text)
        const ratio = front && back ? contrast(front, back) : undefined
        // Hovered text is told apart only where the text itself reads, e.g. a primary link turning a bright cyan; a
        // status's text that's already too light, e.g. warning's, is one warning.
        const unhovered = text.endsWith('-hover-color') ? textOf(text.replace('-hover-color', '-color')) : undefined
        if (unhovered && back && (contrast(unhovered, back) ?? 0) < MINIMUM_CONTRAST) {
            if (ratio !== undefined && ratio < MINIMUM_CONTRAST) {
                hoveredToo.set(text.replace('-hover-color', '-color'), `${text}, ${front}, is ${ratioText(ratio)}:1 too`)
            }
            continue
        }
        if (ratio !== undefined && ratio < MINIMUM_CONTRAST) {
            const key = `${front} on ${back}`
            const entry = unreadable.get(key) ?? { ratio, whats: [], texts: [], background }
            entry.whats.push(what)
            entry.texts.push(text)
            unreadable.set(key, entry)
        }
    }
    for (const [colours, { ratio, whats, texts, background }] of unreadable) {
        const status = ['primary', 'success', 'info', 'warning', 'danger'].find((candidate) => texts.every((text) => text.includes(`-${candidate}-`)))
        const onCards = status && texts.every((text) => text === `text-${status}-color`)
        const hovered = status && texts.every((text) => text === `text-${status}-hover-color`)
        const fix = onCards
            ? `; text-${status}-color sets ${status} text on cards and the page, apart from its fills`
            : hovered
                ? `; text-${status}-hover-color sets it, or a darker color-${status}-400, which it follows`
                : status
                    ? `; text-control-${status}-color sets the text on ${status} fills`
                    : `; ${texts[0]} or ${background}`
        const alsoHovered = texts.map((text) => hoveredToo.get(text)).filter(Boolean)
        warnings.push(`Contrast: ${colours} is ${ratioText(ratio)}:1, under ${MINIMUM_CONTRAST}:1, for ${whats.join(', ')}${fix}${alsoHovered.length ? `; hovered, ${alsoHovered.join('; ')}` : ''}`)
    }

    // A see-through card, e.g. glass over a picture, is a dialog's and a window's too, which then show the page
    // through them; a design rarely draws one to show it.
    const card = colourIn(themed('card-background-color'))
    if (card && parseInt(card.slice(7, 9), 16) < 255) {
        const windowColour = colourIn(themed('window-background-color'))
        warnings.push(
            `Cards: card-background-color is see-through, and so are dialogs, which are cards${windowColour && parseInt(windowColour.slice(7, 9), 16) < 255 ? ', and windows' : ''}: in code, give cards over the page a colour of their own, e.g. \`.cdk-overlay-container nb-card { --card-background-color: … }\`${windowColour && parseInt(windowColour.slice(7, 9), 16) < 255 ? ', and windows window-background-color' : ''}, as the Card page says`
        )
    }

    // A brand's primary over a look whose code makes some colours from it in a way the kit can't, e.g. the Windows look's
    // text on its accent, black or white by contrast: the kit keeps the look's own for Lyra's primary.
    const brandBound = (kit.brandBound[baseTheme] ?? []).filter((variable) => given[variable] === undefined)
    if (given['color-primary-500'] !== undefined && brandBound.length) {
        warnings.push(
            `Brand: over ${baseTheme}, the look's code makes ${brandBound.join(', ')} from the primary in a way the kit can't draw, so the kit keeps ${brandBound.length > 1 ? 'their' : 'its'} colour for Lyra's primary (${brandBound.map((variable) => `${variable} ${themed(variable) ?? ''}`).join(', ')}). Set ${brandBound.length > 1 ? 'them' : 'it'} to what the app shows with your primary${brandBound.includes('text-control-primary-color') ? ', e.g. text-control-primary-color #000000 on a light primary, #ffffff on a dark one' : ''}`
        )
    }

    // The page's padding by width: a theme that sets the widest alone leaves tablets and phones the base theme's, which
    // a design drawing them with its own padding wouldn't show.
    const narrower = (['layout-medium-padding', 'layout-small-padding'] as const).filter((variable) => given[variable] === undefined)
    if (given['layout-padding'] !== undefined && narrower.length) {
        warnings.push(
            `Layout: layout-padding pads the page from 992 px wide; below it ${narrower.map((variable) => `${variable} (${variable === 'layout-medium-padding' ? 'tablets, from 768 px' : 'phones'}) stays ${plain(variable) ?? ''}`).join(', ')}. Set ${narrower.length > 1 ? 'them' : 'it'} for the padding the design draws there`
        )
    }

    // The theme's code for the app, beside the Theme board, to copy: a script can't write files. Written again only
    // where it changed.
    if (options.board !== false && (css !== recorded.css || scss !== recorded.scss || !doc.pages.some((page) => page.name === 'Theme' && page.layers.some((layer) => layer.name === 'Theme code')))) {
        writeThemeCode(doc, css, scss)
    }

    lap('theme board')
    return { counts, changed: [...changedSymbols].slice(0, 12), changedStyles: [...changedStyles].slice(0, 12), warnings: warnings.slice(0, 20), warningCount: warnings.length, seconds }
}

/**
 * Puts a symbol's overlays back where they hang from a part the layout has moved, e.g. a site's open menu under its
 * button in a taller header; whether any moved. They're the symbol's own layers, or its root frame's, e.g. a site
 * layout's, and the way to the part starts beside them.
 */
function hangOverlays(master: sketch.SymbolMaster): boolean {
    const layersOf = (layer: sketch.Layer): sketch.Layer[] => ('layers' in layer && Array.isArray(layer.layers) ? (layer.layers as sketch.Layer[]) : [])
    const candidates = [...master.layers, ...master.layers.flatMap(layersOf)]
    let moved = false
    for (const overlay of candidates) {
        const hangs = sketch.Settings.layerSettingForKey(overlay, 'lyra-hangs') as Layer['hangs'] | undefined
        if (!hangs) {
            continue
        }
        // The part, down its names from the overlay's parent, and where it is in that parent.
        let at: sketch.Layer | undefined
        let x = 0
        let y = 0
        let layers = layersOf(overlay.parent as sketch.Layer)
        for (const name of hangs.from) {
            at = layers.find((layer) => layer.name === name)
            if (!at) {
                break
            }
            x += at.frame.x
            y += at.frame.y
            layers = layersOf(at)
        }
        if (!at) {
            continue
        }
        const frame = overlay.frame
        const place = { x: hangs.end ? x + at.frame.width + hangs.x - frame.width : x + hangs.x, y: y + at.frame.height + hangs.y }
        if (Math.abs(frame.x - place.x) > 0.01 || Math.abs(frame.y - place.y) > 0.01) {
            overlay.frame = { x: place.x, y: place.y, width: frame.width, height: frame.height }
            moved = true
        }
    }
    return moved
}

/** Whether a layer, as the file format keeps it, or one inside it, follows the theme. */
function holdsBindings(data: FileLayer): boolean {
    return settingOf(data, 'lyra-bindings') !== undefined || (data.layers ?? []).some(holdsBindings)
}

/**
 * Symbols in the order their layouts depend on each other: those another holds first, e.g. a button before the dialog
 * that holds it, so each is laid out once what it holds has been.
 */
function innermostFirst(symbols: sketch.SymbolMaster[], kit: KitTheme): sketch.SymbolMaster[] {
    const byName = new Map(symbols.map((symbol) => [symbol.name, symbol]))
    const ordered: sketch.SymbolMaster[] = []
    const seen = new Set<string>()
    const place = (name: string) => {
        if (seen.has(name)) {
            return
        }
        seen.add(name)
        ;(kit.symbols[name]?.uses ?? []).forEach(place)
        const symbol = byName.get(name)
        if (symbol) {
            ordered.push(symbol)
        }
    }
    symbols.forEach((symbol) => place(symbol.name))
    return ordered
}

/**
 * Whether a layer, as the file format keeps it, can't be narrower than it's drawn: a text that sizes to its words, a
 * symbol, or a stack holding one.
 */
function rigid(data: FileLayer): boolean {
    if (!data.isVisible || data.flexItem?.ignoreLayout) {
        return false
    }
    if (data._class === 'text') {
        return data.horizontalSizing !== sketch.FlexSizing.Fixed
    }
    return data._class === 'symbolInstance' || (isStack(data) && (data.layers ?? []).some(rigid))
}

/**
 * How far a layer's rigid parts run past its stacks' padding, the furthest, from the layer as the file format keeps
 * it. Texts that wrap and frames without a layout aren't counted, as they take the room they're given, e.g. a QR
 * code's caption.
 */
function overflowOf(data: FileLayer): number {
    const parts = data._class === 'symbolInstance' ? [] : (data.layers ?? []).filter((part) => part.isVisible)
    const nested = Math.max(0, ...parts.map(overflowOf))
    if (data._class === 'symbolInstance' || !isStack(data)) {
        return nested
    }
    const right = data.rightPadding ?? 0
    return Math.max(nested, ...parts.filter(rigid).map((part) => part.frame.x + part.frame.width - (data.frame.width - right)))
}

/**
 * How tall a table cell's content is with its padding, from the symbol as the file format keeps it: its frame's column
 * of parts, e.g. a text, without those placed apart from it, e.g. its top border.
 */
function cellContentOf(data: FileLayer): number | undefined {
    const frame = (data.layers ?? []).find((part) => part.isVisible && isStack(part))
    if (!frame || frame.groupLayout?.flexDirection !== 1) {
        return undefined
    }
    const parts = (frame.layers ?? []).filter((part) => part.isVisible && !part.flexItem?.ignoreLayout)
    const gaps = Math.max(0, parts.length - 1) * (frame.groupLayout.allGuttersGap ?? 0)
    return (frame.topPadding ?? 0) + (frame.bottomPadding ?? 0) + gaps + parts.reduce((sum, part) => sum + part.frame.height, 0)
}

/** Each stack laid out, the outermost first, so parts that fill their parent follow it. */
function layOutFromTop(layer: sketch.Layer) {
    if (layer.stackLayout && layer.type !== 'SymbolInstance') {
        layer.stackLayout.apply()
    }
    childrenOf(layer).forEach(layOutFromTop)
}

/**
 * Moves a board's rows down where a theme made what's in them bigger, e.g. cards with more padding, so they don't run
 * into the rows below; rows that still fit stay where they are, and the board grows with them.
 */
function relayout(starters: sketch.Artboard) {
    // A board's instances are as big as their symbols, which the theme may have changed, e.g. a card's.
    for (const item of starters.layers) {
        const size = item.type === 'SymbolInstance' ? (item as sketch.SymbolInstance).master?.frame : undefined
        if (size && (Math.abs(item.frame.width - size.width) > 0.5 || Math.abs(item.frame.height - size.height) > 0.5)) {
            item.frame = { x: item.frame.x, y: item.frame.y, width: size.width, height: size.height }
        }
    }
    // The control status's backdrop frames its instance, 12 all round.
    for (const backdrop of starters.layers.filter((item) => item.name === 'Control backdrop')) {
        const framed = starters.layers.find((item) => item.type === 'SymbolInstance' && Math.abs(item.frame.x - backdrop.frame.x - 12) < 1 && Math.abs(item.frame.y - backdrop.frame.y - 12) < 1)
        if (framed) {
            backdrop.frame = { x: backdrop.frame.x, y: backdrop.frame.y, width: framed.frame.width + 24, height: framed.frame.height + 24 }
        }
    }
    const rows: Array<{ top: number, items: sketch.Layer[] }> = []
    for (const item of starters.layers) {
        // The control status's backdrop frames its row, 12 above it.
        const top = item.frame.y + (item.name === 'Control backdrop' ? 12 : 0)
        const row = rows.find((candidate) => Math.abs(candidate.top - top) < 1)
        if (row) {
            row.items.push(item)
        } else {
            rows.push({ top, items: [item] })
        }
    }
    rows.sort((a, b) => a.top - b.top)
    let shift = 0
    let bottom = -Infinity
    for (const row of rows) {
        const top = Math.min(...row.items.map((item) => item.frame.y)) + shift
        if (top < bottom + 8) {
            shift += bottom + 16 - top
        }
        if (shift) {
            for (const item of row.items) {
                item.frame = { x: item.frame.x, y: item.frame.y + shift, width: item.frame.width, height: item.frame.height }
            }
        }
        bottom = Math.max(bottom, ...row.items.map((item) => item.frame.y + item.frame.height))
    }
    const height = Math.ceil(bottom + 64)
    if (height > starters.frame.height + 0.5) {
        // Resizing a board scales what's on it: its layers wait on the page meanwhile.
        const page = starters.parent
        const items = starters.layers.slice().map((item) => ({ item, frame: { ...item.frame } }))
        for (const { item, frame } of items) {
            item.parent = page
            item.frame = { x: starters.frame.x + frame.x, y: starters.frame.y + frame.y, width: frame.width, height: frame.height }
        }
        starters.frame = { x: starters.frame.x, y: starters.frame.y, width: starters.frame.width, height }
        for (const { item, frame } of items) {
            item.parent = starters
            item.frame = frame
        }
    }
}

/** Whether a value is a list, e.g. `"IBM Plex Mono", monospace`: a comma outside parentheses. */
/**
 * The name the Sass registers a theme by, which the app provides: its name in lower case without accents, words joined
 * by hyphens, e.g. `Blåne` → `blane`.
 */
export const themeId = (themeName: string): string => cssNameOf(themeName) || 'custom'

/** The theme as the Theme Editor gives it to an app: CSS variables over the base theme, and the Sass that registers it. */
function themeCode(themeName: string, baseTheme: string, own: Variables): { css: string, scss: string } {
    const entries = Object.entries(own).sort(([a], [b]) => (a < b ? -1 : 1))
    const id = themeId(themeName)
    // Over a look, e.g. `gnome`: its theme from the brand, with the design's other values merged over it.
    const look = lookOfBase(baseTheme)
    const css = [
        look
            ? `/* ${themeName} as CSS variables over the ${baseTheme} look's theme, as the app's Sass registers it by that name, with provideNbTheme({ name: '${baseTheme}' }). */`
            : `/* ${themeName} as CSS variables over Lyra's ${baseTheme} theme: after its prebuilt CSS, with provideNbTheme({ name: '${baseTheme}' }). */`,
        `.nb-theme-${baseTheme} {`,
        ...entries.map(([key, value]) => `  --${key}: ${cssValue(key, value)};`),
        '}',
        ''
    ].join('\n')
    if (look) {
        const { brand, overrides } = designOverLook(own, {}, look.look)
        return { css, scss: lookScss({ name: themeName, id, ...look, brand, overrides }) }
    }
    const scss = [
        `// ${themeName} as a theme of its own: the app's themes.scss, with provideNbTheme({ name: '${id}' }).`,
        '@use \'sass:string\';',
        '@forward \'@liquid-js/lyr-core/styles/theming\';',
        '@use \'@liquid-js/lyr-core/styles/theming\' as *;',
        `@use '@liquid-js/lyr-core/styles/themes/${baseTheme}';`,
        '',
        '$nb-themes: nb-register-theme(',
        '  (',
        ...entries.map(([key, value]) => `    ${sassEntry(key, value)},`),
        '  ),',
        `  ${id},`,
        `  ${baseTheme}`,
        ');',
        ''
    ].join('\n')
    return { css, scss }
}
