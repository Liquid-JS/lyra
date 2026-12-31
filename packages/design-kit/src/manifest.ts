import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

import { slug } from '../../docs/src/pages.ts'
import { structure } from '../../docs/src/structure.ts'
import { TYPOGRAPHY, TYPOGRAPHY_COLOURS, variableName } from '../../docs/src/design-kit-names.ts'
import { COMPONENTS } from './components.ts'
import type { Binding, Gradient, Kit, Layer, LayerStyle, Paint, Starter, TextStyle } from './kit.ts'

/**
 * The design kit's map to code, `lyra-kit.json`, for designers and agents turning a design made with the kit into an
 * Angular app: each symbol's component, its Angular class, selector, docs page and inputs; each style's component and
 * inputs, and the theme variables it uses; each colour variable's CSS variable. It's made from the kit's model, the
 * theme's tokens, the docs' API data (`yarn docs:prepare`) and the sources, and stops where a kit input has no way to
 * be set in code, so the map can't fall behind the components.
 *
 *   yarn design-kit:manifest
 */

const root = resolve(import.meta.dirname, '..', '..', '..')
const kitDir = join(root, 'dist', 'design-kit')
const DOCS = 'https://liquid-js.github.io/lyra/'

interface ApiClass {
    name: string
    props: Array<{ kind: string, name: string }>
}

const kit = JSON.parse(readFileSync(join(kitDir, 'kit.json'), 'utf8')) as Kit
// Each symbol's layers, by its name, for the parts of the symbols other symbols hold.
const symbolLayers = new Map(kit.components.flatMap((component) => component.symbols.map((symbol) => [symbol.name, symbol.layer] as const)))
const tokens = JSON.parse(readFileSync(join(kitDir, 'tokens.json'), 'utf8')) as Record<string, Record<string, { $type?: string, $value?: unknown }>>
/** The text group's values tokens can't hold, by their CSS variables, e.g. a typography's `text-transform`. */
const textExtensions = ((tokens['text']?.['$extensions'] as { 'io.github.liquid-js.lyra'?: { css?: Record<string, string> } } | undefined)?.['io.github.liquid-js.lyra']?.css ?? {})
const api = JSON.parse(readFileSync(join(root, 'packages', 'docs', 'public', 'output.json'), 'utf8')) as { classes: ApiClass[] }
const classes = new Map(api.classes.map((entry) => [entry.name, entry]))
// The release's version, as the bundle's README has it: a package the release didn't change keeps an earlier one.
const { version } = JSON.parse(readFileSync(join(root, 'lerna.json'), 'utf8')) as { version: string }

// ---- Colour variables: the theme variable each one is ----

// A token's colour, following aliases, e.g. `{color.primary-500}`.
const hexOf = (value: unknown, depth = 0): string | undefined => {
    if (typeof value === 'string') {
        const [group, name] = value.replace(/^\{|\}$/g, '').split('.')
        return depth < 10 ? hexOf(tokens[group]?.[name]?.$value, depth + 1) : undefined
    }
    // With its alpha, where it's see-through, e.g. a backdrop's: `#rrggbbaa`.
    const colour = value as { hex?: string, alpha?: number } | undefined
    const alpha = colour?.alpha ?? 1
    return colour?.hex && alpha < 1 ? `${colour.hex}${Math.round(alpha * 255).toString(16).padStart(2, '0')}` : colour?.hex
}
const variables: Record<string, { css: string, value?: string, usedBy?: unknown[] }> = {}
for (const [group, entries] of Object.entries(tokens)) {
    for (const [name, token] of Object.entries(entries ?? {})) {
        const variable = token?.$type === 'color' ? variableName(`${group}-${name}`) : undefined
        const value = variable ? hexOf(token.$value) : undefined
        if (variable) {
            variables[variable] = { css: `--${group}-${name}`, ...(value ? { value } : {}) }
        }
    }
}
const cssOf = (paint: Paint) => (paint.variable ? variables[paint.variable]?.css : undefined)

// ---- Angular classes: their selectors, from the sources ----

const selectors = new Map<string, { selector: string, source: string }>()
/** Every exported class's file, e.g. a service's, which a component opened by a service is. */
const classFiles = new Map<string, string>()
/** The functions that provide a service to an app, e.g. `provideNbDialog`, by their folders. */
const providers = new Array<{ name: string, dir: string, main: boolean }>()
const scan = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name)
        if (entry.isDirectory()) {
            if (!['node_modules', 'dist'].includes(entry.name)) {
                scan(path)
            }
        } else if (path.endsWith('.ts') && !path.endsWith('.spec.ts')) {
            const text = readFileSync(path, 'utf8')
            for (const match of text.matchAll(/export function (provideNb\w+)/g)) {
                providers.push({ name: match[1], dir: relative(root, dir), main: path.endsWith('.providers.ts') })
            }
            // A class's selector is in the decorator right above it.
            for (const match of text.matchAll(/export (?:abstract )?class (\w+)/g)) {
                classFiles.set(match[1], relative(root, path))
                const before = text.slice(0, match.index)
                const decorator = before.slice(Math.max(before.lastIndexOf('@Component('), before.lastIndexOf('@Directive(')))
                const selector = decorator.startsWith('@') && !/\bclass\s/.test(decorator) ? /selector:\s*(["'`])([\s\S]*?)\1/.exec(decorator) : undefined
                if (selector) {
                    selectors.set(match[1], { selector: selector[2].replace(/\s+/g, ' '), source: relative(root, path) })
                }
            }
        }
    }
}
scan(join(root, 'packages', 'core', 'src'))
scan(join(root, 'packages', 'extras'))

/** What a template's component imports to use a class: the class, from Lyra's core or an extras entry point. */
function importOf(className: string, source: string): { name: string, from: string } {
    const extras = /^packages\/extras\/([^/]+)\//.exec(source)
    return { name: className, from: extras ? `@liquid-js/lyr-extras/${extras[1]}` : '@liquid-js/lyr-core' }
}

/** What an app's providers take to use a component a service opens, e.g. `provideNbDialog()` for a dialog. */
function provideOf(source: string): { name: string, from: string } | undefined {
    const dir = source.slice(0, source.lastIndexOf('/'))
    // The folder's own, e.g. `provideNbDialog`, rather than one that sets a part's defaults, e.g. a confirm dialog's.
    const inDir = providers.filter((candidate) => candidate.dir === dir)
    const provider = inDir.find((candidate) => candidate.main) ?? inDir[0]
    return provider ? { name: `${provider.name}()`, from: '@liquid-js/lyr-core' } : undefined
}

// ---- Docs pages: where each class is documented ----

interface StructureEntry {
    type: string
    name: string
    path?: string
    source?: string[]
    children?: StructureEntry[]
}
const pages = new Map<string, string>()
const index = (entries: StructureEntry[], path: string) => {
    for (const entry of entries) {
        if (!['section', 'page', 'tabs'].includes(entry.type)) {
            continue
        }
        const here = `${path}/${slug(entry.name)}`
        for (const name of entry.type === 'tabs' ? entry.source ?? [] : []) {
            pages.set(name, `${DOCS}${here.slice(1)}/overview/`)
        }
        index(entry.children ?? [], here)
    }
}
for (const area of structure as unknown as StructureEntry[]) {
    index(area.children ?? [], `/${area.path ?? slug(area.name)}`)
}

// ---- Components ----

/** What the kit's states are in code; a component's own `code.inputs.state` says more where it differs. */
const STATES: Record<string, string> = {
    'default': 'At rest.',
    'hover': 'Under the pointer; it comes with interaction, there is nothing to set.',
    'focus': 'Focused, e.g. by the keyboard; it comes with interaction, there is nothing to set.',
    'active': 'Pressed; it comes with interaction, there is nothing to set.',
    'disabled': 'Its `disabled` input, or a disabled form control.',
    'open': 'Its overlay open, e.g. a select\'s options.',
    'selected': 'Its `selected` input.',
    'drag-over': 'While files are dragged over it.'
}

/**
 * The layers a design changes in a component's symbols, by the names its overrides have, with what it changes: its
 * `text`, its look's `style`, its text's or icon's `colour`, its `icon` (the `… Glyph` layer), its `image`, another
 * of the kit's `symbol`s in its place, or its `visibility`, e.g. a toggle's label hidden or an alert's title shown.
 */
function partsOf(layers: Layer[]): Record<string, string[]> {
    const parts: Record<string, Set<string>> = {}
    const add = (name: string, change: string) => (parts[name] ??= new Set()).add(change)
    const visit = (layer: Layer, prefix = '') => {
        if (layer.kind === 'text') {
            add(`${prefix}${layer.name}`, 'text')
        }
        if (layer.hideable) {
            add(`${prefix}${layer.name}`, 'visibility')
        }
        if (layer.styled) {
            add(`${prefix}${layer.name}`, 'style')
        }
        if (layer.tinted || layer.recolour) {
            add(`${prefix}${layer.name}`, 'colour')
        }
        if (layer.kind === 'icon') {
            add(`${prefix}${layer.name} Glyph`, 'icon')
        }
        // A picture is a layer of its own in its frame, `Image`, whose override takes it.
        if (layer.image) {
            add(`${prefix}Image`, 'image')
        }
        if (layer.kind === 'ref' && layer.ref?.symbol) {
            add(`${prefix}${layer.name}`, 'symbol')
            // What a design changes inside the symbol it holds, by the path its overrides have, e.g. a stepper's
            // `Current Step/Label Text`: one level deep, as the kit's symbols nest.
            const held = prefix ? undefined : symbolLayers.get(layer.ref.symbol)
            if (held) {
                visit(held, `${layer.name}/`)
                return
            }
        }
        layer.children.forEach((child) => visit(child, prefix))
    }
    layers.forEach((layer) => visit(layer))
    return Object.fromEntries(Object.entries(parts).map(([name, changes]) => [name, [...changes]]))
}

const components: Record<string, unknown> = {}
const styleUses = new Map<string, Array<{ component: string, inputs: Record<string, unknown> }>>()
const colourUses = new Map<string, Array<{ component: string, layer: string, inputs: Record<string, unknown> }>>()
const problems: string[] = []
/** The theme variables a binding follows, e.g. `button-filled-border-width`. */
const followedBy = (binding: Binding | undefined) => (binding?.variable ? [binding.variable] : binding?.terms?.map((term) => term.variable) ?? [])

for (const built of kit.components) {
    const spec = COMPONENTS[built.key]
    const pascal = built.key.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())
    const className = spec.code?.class ?? [`Nb${pascal}Component`, `Nb${pascal}Directive`].find((name) => classes.has(name))
    if (!className || !classes.has(className)) {
        problems.push(`${built.key}: no Angular class ${className ?? `Nb${pascal}Component`} in the docs' API data; set code.class`)
        continue
    }
    const angularInputs = new Set(classes.get(className)?.props.filter((prop) => prop.kind === 'input').map((prop) => prop.name))
    const combinations = [...built.symbols, ...built.starters]
    const inputs: Record<string, { values: string[], code: string }> = {}
    for (const input of [...new Set(combinations.flatMap((entry) => Object.keys(entry.inputs)))]) {
        const values = [...new Set(combinations.map((entry) => entry.inputs[input]).filter((value) => value !== undefined).map(String))]
        const code =
            spec.code?.inputs?.[input] ??
            (input === 'state' && values.every((value) => STATES[value]) ? 'Not an input: see `states`.' : angularInputs.has(input) ? `\`${input}\`.` : undefined)
        if (!code) {
            problems.push(`${built.key}: kit input "${input}" isn't an input of ${className}; say how it's set in code.inputs`)
            continue
        }
        inputs[input] = { values, code }
    }
    // The styles each combination's layers have, so a style reads as the inputs it stands for.
    const record = (style: string | undefined, entryInputs: Record<string, unknown>) => {
        // Symbols draw parts in their starter's look; the starters say what each look stands for.
        if (style && spec.style.some((input) => entryInputs[input] !== undefined)) {
            const uses = styleUses.get(style) ?? []
            uses.push({ component: built.key, inputs: Object.fromEntries(spec.style.filter((input) => entryInputs[input] !== undefined).map((input) => [input, entryInputs[input]])) })
            styleUses.set(style, uses)
        }
    }
    for (const symbol of built.symbols) {
        const visit = (layer: { layerStyle?: string, textStyle?: string, children: Array<{ layerStyle?: string, textStyle?: string, children: unknown[] }> }) => {
            record(layer.layerStyle, symbol.inputs)
            record(layer.textStyle, symbol.inputs)
            layer.children.forEach((child) => visit(child as typeof layer))
        }
        visit(symbol.layer)
    }
    for (const starter of built.starters) {
        for (const [layer, override] of Object.entries(starter.overrides)) {
            record(override.layerStyle, starter.inputs)
            record(override.textStyle, starter.inputs)
            // A text's or an icon's colour, e.g. a button label's: the colour variable stands for the look's inputs.
            if (override.tint?.variable) {
                const uses = colourUses.get(override.tint.variable) ?? []
                uses.push({ component: built.key, layer, inputs: Object.fromEntries(spec.style.map((input) => [input, starter.inputs[input]])) })
                colourUses.set(override.tint.variable, uses)
            }
        }
    }
    const found = selectors.get(className)
    components[built.key] = {
        name: built.name,
        class: className,
        ...(found ? { selector: found.selector, source: found.source, import: importOf(className, found.source) } : {}),
        ...(!found && classFiles.has(className) ? { source: classFiles.get(className), provide: provideOf(classFiles.get(className) ?? '') } : {}),
        ...(pages.get(className) ? { docs: pages.get(className) } : {}),
        inputs,
        follows: built.follows,
        ...(spec.code?.notes ? { notes: spec.code.notes } : {}),
        // The look a symbol has as placed, before a look's overrides choose another: its component's starting inputs.
        // Inputs a symbol's name gives, e.g. a toggle's on or off, are its own.
        ...(spec.style.length ? { look: Object.fromEntries(spec.style.filter((input) => spec.starter[input] !== undefined && !(input in spec.symbol)).map((input) => [input, spec.starter[input]])) } : {}),
        parts: partsOf(built.symbols.map((symbol) => symbol.layer)),
        // The parts drawn hidden, which a design shows, e.g. an alert's title.
        ...(hiddenOf(built.symbols).length ? { hidden: hiddenOf(built.symbols) } : {}),
        symbols: Object.fromEntries(built.symbols.map((symbol) => [symbol.name, symbol.inputs])),
        // Each starter's look on each of its layers: its style, and a text's or icon's colour, e.g. a filled warning tag's
        // label in `Text/Control/Warning`, so a look a design gives a layer by hand goes with its colours.
        starters: Object.fromEntries(built.starters.map((starter) => [starter.name, { symbol: starter.symbol, inputs: starter.inputs, looks: looksOf(starter.overrides) }]))
    }
}
if (problems.length) {
    throw new Error(`The design kit's map to code is incomplete:\n  ${problems.join('\n  ')}`)
}

// ---- Styles: the inputs they stand for, and the theme variables they use ----

/** The theme variables a style's measures follow, by measure, e.g. a button style's border width. */
const followsOf = (name: string) => {
    const binding = kit.styleBindings[name]
    if (!binding) {
        return {}
    }
    const follows = Object.fromEntries(Object.entries(binding.follows).map(([measure, list]) => [measure, [...new Set((list ?? []).flatMap(followedBy))]]))
    return { follows }
}

const paintsOf = (style: LayerStyle) => {
    const paints: Paint[] = []
    const add = (fill: Paint | Gradient) => ('stops' in fill ? fill.stops.forEach((stop) => paints.push(stop.paint)) : paints.push(fill))
    style.fills.forEach(add)
    if (style.border) {
        paints.push(style.border.paint)
        style.border.gradient?.stops.forEach((stop) => paints.push(stop.paint))
    }
    style.shadows.forEach((shadow) => paints.push(shadow.paint))
    return paints
}
const usesOf = (name: string) => {
    const uses = styleUses.get(name) ?? []
    const unique = [...new Map(uses.map((use) => [JSON.stringify(use), use])).values()]
    return unique.length ? { usedBy: unique } : {}
}
// The styles the kit's symbols and starters use, and those of the components inside them: the ones the Sketch file
// keeps, as each build removes a component's styles that nothing uses.
const used = new Set<string>()
const collect = (choice: { layerStyle?: string, textStyle?: string }) => [choice.layerStyle, choice.textStyle].forEach((name) => name && used.add(name))
const visitLayer = (layer: Kit['components'][number]['symbols'][number]['layer']) => {
    collect(layer)
    Object.values(layer.ref?.overrides ?? {}).forEach(collect)
    layer.children.forEach(visitLayer)
}
for (const component of kit.components) {
    component.symbols.forEach((symbol) => visitLayer(symbol.layer))
    component.starters.forEach((starter) => Object.values(starter.overrides).forEach(collect))
}
const layerStyles = Object.fromEntries(
    Object.entries(kit.layerStyles)
        .filter(([name]) => used.has(name))
        .map(([name, style]) => [name, { variables: [...new Set(paintsOf(style).map(cssOf).filter(Boolean))], ...followsOf(name), ...usesOf(name) }])
)
/** The typographies Lyra has a global class for, by the class's name; the others, e.g. display, are CSS variables. */
const CLASSED = new Set(['subtitle', 'subtitle-2', 'paragraph', 'paragraph-2', 'caption', 'caption-2', 'label', 'code'])
/** Lyra's global class for a typography, e.g. `h4`; buttons' typography is the buttons' own. */
const typographyClass = (category: string) => (category.startsWith('heading-') ? `h${category.slice('heading-'.length)}` : CLASSED.has(category) ? category : undefined)
/**
 * Lyra's global class for a text colour, by its name in a style's, e.g. `text-hint` for Hint: none for a typography's
 * own colour, e.g. a heading's or a paragraph's basic one, but `text-basic` for a caption's or a label's, which are
 * hints of their own.
 */
const colourClass = (category: string, colour: string) =>
    colour === 'Basic' ? (/^(caption|label)/.test(category) ? 'text-basic' : undefined) : colour === 'Hint' && /^(caption|label)/.test(category) ? undefined : `text-${colour.toLowerCase()}`
// A typography text style, e.g. `Heading/H1/Basic`: the theme's typography variables, in a text colour, and the
// classes that give a text both, e.g. `h4 text-hint`.
const typographyStyle = (category: string, colour: Paint | undefined, name: string) => ({
    typography: category,
    ...(typographyClass(category) ? { class: [typographyClass(category), colourClass(category, name.split('/').pop() ?? '')].filter(Boolean).join(' ') } : {}),
    css: Object.fromEntries(
        ['font-family', 'font-size', 'font-weight', 'line-height', 'text-transform', 'letter-spacing']
            // A token, or a value tokens can't hold, e.g. `inherit`, in the group's extensions.
            .filter((property) => tokens['text']?.[`${category}-${property}`] ?? textExtensions[`--text-${category}-${property}`])
            .map((property) => [property, `--text-${category}-${property}`])
    ),
    ...(colour ? (cssOf(colour) ? { color: cssOf(colour) } : { colorValue: colour.color }) : {}),
    ...usesOf(name)
})
const headingVariable = (category: string, variable: string): Paint => {
    const own = category.startsWith('heading-') && variable === 'Text/Basic' ? 'Text/Heading' : variable
    return { color: variables[own]?.value ?? '', variable: own }
}
const categoryOf = (name: string) => Object.entries(TYPOGRAPHY).find(([, prefix]) => name.startsWith(`${prefix}/`))?.[0]
// Every typography style, made once for all components, in each text colour; then the kit's own.
const textStyles = Object.fromEntries([
    ...Object.entries(TYPOGRAPHY).flatMap(([category, prefix]) =>
        Object.entries(TYPOGRAPHY_COLOURS).map(([variable, colour]) => [
            `${prefix}/${colour}`,
            // Headings' basic colour is their own, as the theme has it.
            { ...typographyStyle(category, headingVariable(category, variable), `${prefix}/${colour}`), ...followsOf(`${prefix}/${colour}`) }
        ])
    ),
    ...Object.entries(kit.textStyles)
        .filter(([name]) => used.has(name))
        .map(([name, style]: [string, TextStyle]) => {
            const category = style.typography ? categoryOf(name) : undefined
            return [
                name,
                category
                    ? { ...typographyStyle(category, style.paint, name), ...followsOf(name) }
                    : { font: style.font, ...(cssOf(style.paint) ? { color: cssOf(style.paint) } : { colorValue: style.paint.color }), ...followsOf(name), ...usesOf(name) }
            ]
        })
])

// Where a look colours a text or an icon with a variable, e.g. a button label in Text/Danger/Default.
for (const [variable, uses] of colourUses) {
    if (variables[variable]) {
        Object.assign(variables[variable], { usedBy: [...new Map(uses.map((use) => [JSON.stringify(use), use])).values()] })
    }
}

// The kit's icons, `Icon/Outline/{name}` and `Icon/Fill/{name}`, by the names of their symbols: an outline icon's
// file, e.g. `star-outline.svg`, is `Icon/Outline/star`.
const iconNames = (style: 'fill' | 'outline') =>
    ['eva', 'lyra']
        .flatMap((set) => readdirSync(join(root, 'packages', 'icons', 'svg', set, style)))
        .filter((entry) => entry.endsWith('.svg'))
        .map((entry) => entry.slice(0, -(style === 'outline' ? '-outline.svg' : '.svg').length))
        .sort()
// The kit's flags, `Flag/{CC}`, as nxt-flags has them.
const flags = {
    $comment:
        'Each country\'s flag is a symbol, Flag/{code}, e.g. Flag/GB, as a phone input draws it: its layer named Flag takes another country\'s by its symbol override. In code the flag is the number\'s country\'s.',
    countries: readdirSync(join(root, 'node_modules', 'nxt-flags', 'assets', 'flags'))
        .filter((entry) => entry.endsWith('.svg'))
        .map((entry) => entry.slice(0, -'.svg'.length).toUpperCase())
        .sort()
}

const icons = {
    $comment:
        'Each icon is a symbol, Icon/Outline/{name} or Icon/Fill/{name}, and in code <nb-icon icon="{name}-outline" /> or <nb-icon icon="{name}" />. Its colour is its Icon layer\'s fill, one colour override. A component\'s icon is swapped by the symbol override of its layer named … Glyph.',
    outline: iconNames('outline'),
    fill: iconNames('fill')
}

const manifest = {
    $comment:
        'The Lyra design kit\'s map to code. A symbol is a component, named by its layout inputs; a starter is a symbol with a look chosen: layer styles, and text and icon colours. A style, or a colour on a layer, stands for the inputs in usedBy; styles use the theme\'s CSS variables, and a colour variable is a CSS variable. A typography text style\'s class gives a text its typography and colour, e.g. h4 text-hint; one without a class, e.g. Display, is its css variables. follows lists the theme variables a component\'s own parts, or a style, follow: corners, padding, gaps, sizes, borders, fonts and colours. A component\'s import is what an Angular component imports to use it in its template, and from where; one a service opens, e.g. a dialog, has its source and provide, what the app\'s providers take for it. A component\'s notes say what its drawings take for granted that code does otherwise unless it\'s set, e.g. a badge\'s position. A component\'s look is the inputs a symbol\'s look stands for as it\'s placed, before an override chooses another style; its parts are the layers a design changes, by the names its overrides have, with what it changes there; a part whose visibility it changes is shown or hidden by its isVisible override, e.g. Label isVisible false for a toggle without its label, which then needs an aria-label in code, and its hidden parts are drawn hidden, for a design to show, e.g. an alert\'s Title Text. A starter\'s looks are the style and colour it gives each layer, e.g. a filled warning tag\'s label in Text/Control/Warning: a look given by hand goes with those colours. A starter\'s size is medium, but in a design whose theme is made over a platform look, e.g. gnome, the starters draw the look\'s own default size: leave size unset there, as the look sets it.',
    kit: 'Lyra design kit',
    version,
    theme: kit.theme,
    docs: DOCS,
    states: STATES,
    variables,
    components,
    layerStyles,
    textStyles,
    icons,
    flags
}
const file = join(kitDir, 'lyra-kit.json')
writeFileSync(file, `${JSON.stringify(manifest, null, 1)}\n`)
console.log(
    `${Object.keys(components).length} components, ${Object.keys(variables).length} variables, ${Object.keys(layerStyles).length + Object.keys(textStyles).length} styles, ${icons.outline.length + icons.fill.length} icons → ${file}`
)

/** The names of the parts a component's symbols draw hidden, e.g. an alert's `Title`. */
function hiddenOf(symbols: Array<{ layer: Layer }>): string[] {
    const found = new Set<string>()
    const visit = (layer: Layer) => {
        if (layer.hidden) {
            found.add(layer.name)
        }
        layer.children.forEach(visit)
    }
    symbols.forEach((symbol) => visit(symbol.layer))
    return [...found]
}

/** A starter's look on each layer it changes: its style, its text style, and its colour's variable, with what it follows. */
function looksOf(overrides: Starter['overrides']): Record<string, Record<string, string>> {
    const looks: Record<string, Record<string, string>> = {}
    for (const [layer, choice] of Object.entries(overrides)) {
        const look = {
            ...(choice.layerStyle ? { layerStyle: choice.layerStyle } : {}),
            ...(choice.textStyle ? { textStyle: choice.textStyle } : {}),
            ...(choice.tint ? { colour: choice.tint.variable ?? choice.tint.color } : {}),
            ...(choice.follows ? { follows: choice.follows } : {})
        }
        if (Object.keys(look).length) {
            looks[layer] = look
        }
    }
    return looks
}
