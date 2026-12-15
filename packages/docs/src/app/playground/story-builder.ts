import type { NgdDocControl, NgdDocPlayground } from '../docs.model'
import type { NgdPlaygroundProp, NgdStoryClass } from './playground-data'

/*
 * The playground's stories, from the API data: shared by the docs app, which lists and shows them, and
 * scripts/docs/stories.ts, which writes the components the stories with markup of their own are compiled from. Types
 * only, so the script can import it as it is.
 */

export type NgdArgs = Record<string, unknown>

/** A component's docs page: its address, e.g. `components/forms/button`, its name, and the classes it documents. */
export interface NgdStoryPage {
    id: string
    title: string
    docs: string
    source: string[]
}

/**
 * How the canvas shows a story. An `element` one, inferred from the component's selector, is the component, or a
 * directive on its element, created on an element of its own, with its inputs bound to the args and its outputs listed;
 * text it shows goes in as its content. A `template` one, from the component's `@playground` doc comment tag, is a
 * component `docs:prepare` writes from the markup, which the build compiles, by the story's id.
 */
export type NgdStoryRender =
    | {
        kind: 'element'
        tag: string
        attributes: Record<string, string>
        /** The component created on the element: the story's, or for a directive's story, e.g. a button for a tooltip. */
        component?: string
        /** The story's directive, on the element. */
        directive?: string
        inputs: Array<{ name: string, fallback?: unknown }>
        outputs: string[]
        /** The arg whose text the element shows. */
        text?: string
    }
    | {
        kind: 'template'
        id: string
        /** Its markup has a layout of its own, e.g. for a sidebar, which the canvas shows it without one of its own in. */
        layout?: boolean
    }

/**
 * A component's story in the playground: of a class of the page, with each input that has a control bound to its arg
 * and each output listed.
 */
export interface NgdStory {
    /** The page's, e.g. `menu`, and for a titled one, its title's after it, e.g. `menu--in-a-sidebar`. */
    id: string
    /** The page's title. */
    title: string
    /** A titled story's title, e.g. `In a sidebar`. */
    name?: string
    docs: string
    component: string
    /** The inputs bound to args: those with a control. */
    inputs: NgdPlaygroundProp[]
    /** The args it starts with: its markup's attributes for the component, and its inputs' sample data. */
    args: NgdArgs
    /** The text it shows that the playground sets, e.g. a button's label, by name, with the text at first. */
    content: Record<string, string>
    /** The events it lists: the component's outputs, and others its markup names, e.g. a button's clicks. */
    events: string[]
    /** Its markup, with `{{inputs}}` where the inputs set go, as attributes, and each text by its name, e.g. `{{label}}`. */
    code: string
    render: NgdStoryRender
    /** A template story's markup, with the bindings; and the classes it uses. */
    template?: string
    uses: string[]
    /** The story component's own code, from a `ts` fence beside its markup: imports, then fields its markup uses. */
    setup?: string
    /** What it needs the app to provide, from its class's `@providers` tag. */
    providers?: string
    /** A service's story: the service, which its template has by this name, e.g. `dialogService`. */
    service?: { name: string, field: string }
    /** The options class whose properties are its inputs, e.g. `NbDialogConfig`, which its template passes as `options()`. */
    options?: string
}

interface Tag {
    name: string
    attributes: Array<{ name: string, value?: string }>
    /** Where the tag starts and ends in the markup, and where its attributes end. */
    start: number
    end: number
    attributesEnd: number
}

interface Selector {
    tag?: string
    attributes: Array<{ name: string, value?: string }>
}

// An attribute: a name, and a value in double or single quotes, e.g. JSON's, `items='[{"title": "Home"}]'`.
const ATTRIBUTE = /([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g
const TAG = /<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>/g
// Text the playground sets, e.g. `{{label: Button}}`.
const PLACEHOLDER = /\{\{\s*([a-zA-Z]\w*)\s*:\s*([^}]*?)\s*\}\}/g
// An event attribute without a handler, e.g. `(dateChange)`, with the space before it: in a tag, not a block's
// condition, e.g. `@if (open)`.
const BARE_EVENT = /(\s+)\(([a-zA-Z][\w.]*)\)(?!\s*=)(?=[^<>]*>)/g
// Elements without content.
const VOID = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
// The component a directive of attributes alone is shown on.
const DIRECTIVE_HOST = { tag: 'button', attribute: 'nbButton', component: 'NbButtonComponent' }

function parseTags(markup: string): Tag[] {
    return [...markup.matchAll(TAG)].map((match) => ({
        name: match[1],
        attributes: [...match[2].matchAll(ATTRIBUTE)].map(([, name, double, single]) => ({ name, value: double ?? single })),
        start: match.index,
        end: match.index + match[0].length,
        attributesEnd: match.index + 1 + match[1].length + match[2].length
    }))
}

function parseSelector(selector: string): Selector[] {
    return selector.split(',').map((part) => {
        const plain = part.replace(/:not\([^)]*\)/g, '').trim()
        return {
            tag: /^[a-zA-Z][\w-]*/.exec(plain)?.[0].toLowerCase(),
            attributes: [...plain.matchAll(/\[([^\]=]+)(?:=["']?([^\]"']*)["']?)?\]/g)].map(([, name, value]) => ({ name, value }))
        }
    })
}

/**
 * An attribute's name as a selector matches it: a binding's, e.g. `[status]`, is the input's, and a structural
 * directive's, e.g. `*nbCellDef`, the directive's.
 */
const attributeName = (name: string) => name.replace(/^\*/, '').replace(/^\[(.*)\]$/, '$1').toLowerCase()

function matches(tag: Tag, selector: string | undefined): boolean {
    return !!selector && parseSelector(selector).some(
        (candidate) =>
            (candidate.tag === undefined || candidate.tag === tag.name.toLowerCase())
            && (candidate.tag !== undefined || candidate.attributes.length > 0)
            && candidate.attributes.every((wanted) =>
                tag.attributes.some(
                    (attribute) =>
                        attributeName(attribute.name) === wanted.name.toLowerCase()
                        && (wanted.value === undefined || attribute.value === wanted.value)
                )
            )
    )
}

/** A value as a template expression: strings in single quotes, as a template's attributes are in double ones. */
export function literal(value: unknown): string {
    if (typeof value === 'string') {
        return `'${value.replace(/\\/g, '\\\\').replace(/'/g, '\\\'').replace(/"/g, '\\x22').replace(/\n/g, '\\n')}'`
    }
    if (Array.isArray(value)) {
        return `[${value.map(literal).join(', ')}]`
    }
    if (value && typeof value === 'object') {
        const key = (name: string) => (/^[a-zA-Z_$][\w$]*$/.test(name) ? name : literal(name))
        const entries = Object.entries(value)
        return entries.length ? `{ ${entries.map(([name, item]) => `${key(name)}: ${literal(item)}`).join(', ')} }` : '{}'
    }
    return String(value)
}

/** An attribute's value as the input's control has it: `true` for a boolean's bare attribute, a number, or JSON. */
function argValue(control: NgdDocControl, value: string | undefined): unknown {
    switch (control.kind) {
        case 'boolean':
            return value !== 'false'
        case 'number':
            return Number(value)
        case 'json':
            try {
                return JSON.parse(value ?? 'null') as unknown
            } catch {
                return value
            }
        case 'select':
            return control.options.find((option) => String(option) === value) ?? value ?? ''
        default:
            return value ?? ''
    }
}

/** The inputs a story binds: those with a control, once each. */
function boundInputs(cls: NgdStoryClass): NgdPlaygroundProp[] {
    const inputs = cls.props.filter((prop) => prop.kind === 'input' && prop.control && !prop.isDocsPrivate)
    return inputs.filter((prop, i) => inputs.findIndex(({ name }) => name === prop.name) === i)
}

/** What a binding falls back to while its arg isn't set: the input's default, or its sample data. */
const fallbackOf = (input: NgdPlaygroundProp) => input.default ?? input.sample

/** The args a story starts with: its inputs' sample data. */
function samples(inputs: NgdPlaygroundProp[]): NgdArgs {
    return Object.fromEntries(inputs.flatMap(({ name, sample }) => (sample !== undefined ? [[name, sample]] : [])))
}

const outputsOf = (cls: NgdStoryClass) => [
    ...new Set(cls.props.filter((prop) => prop.kind === 'output' && !prop.isDocsPrivate).map(({ name }) => name))
]

/**
 * A story inferred from the class's selector: its element, or a button for a directive of attributes alone, with the
 * selector's attributes, a value for each input it needs, and the page's name as its text where it shows content.
 * None where it needs an input the playground can't set, e.g. an autocomplete's panel: that needs its markup written.
 */
function elementStory(page: NgdStoryPage, cls: NgdStoryClass): NgdStory | undefined {
    const [selector] = parseSelector(cls.selector ?? '')
    const inputs = boundInputs(cls)
    const named = (name: string) => (prop: NgdPlaygroundProp) => prop.name.toLowerCase() === name.toLowerCase()
    const unset = cls.props.filter(
        (prop) =>
            prop.kind === 'input'
            && !prop.control
            && (prop.required || selector.attributes.some(({ name }) => named(name)(prop)))
    )
    if (unset.length) {
        return undefined
    }
    const args = samples(inputs)
    // A value for an input it needs, which has no default or sample to show.
    for (const input of inputs.filter(
        (prop) => fallbackOf(prop) === undefined && (prop.required || selector.attributes.some(({ name }) => named(name)(prop)))
    )) {
        const { control } = input
        const value = control?.kind === 'select'
            ? control.options[0]
            : control?.kind === 'number'
                ? 0
                : control?.kind === 'text'
                    ? page.title
                    : undefined
        if (value !== undefined) {
            args[input.name] = value
        }
    }
    // The selector's attributes that aren't inputs, e.g. `nbButton` or `type="button"`.
    const attributes: Record<string, string> = Object.fromEntries(
        selector.attributes
            .filter(({ name }) => !inputs.some(named(name)))
            .map(({ name, value }) => [name, value ?? ''])
    )
    const directive = cls.kind === 'directive'
    const onButton = !selector.tag
    const tag = selector.tag ?? DIRECTIVE_HOST.tag
    if (onButton) {
        attributes[DIRECTIVE_HOST.attribute] = ''
    }
    const text = !VOID.has(tag) && (directive || cls.projects) ? (onButton ? 'label' : 'content') : undefined
    const content = text ? { [text]: page.title } : {}
    const outputs = outputsOf(cls)
    const shown = (name: string, value: string) => (value === '' ? ` ${name}` : ` ${name}="${value}"`)
    return {
        id: page.id,
        title: page.title,
        docs: page.docs,
        component: cls.name,
        inputs,
        args,
        content,
        events: outputs,
        code: `<${tag}${Object.entries(attributes).map(([name, value]) => shown(name, value)).join('')}{{inputs}}`
            + (VOID.has(tag) ? ' />' : `>${text ? `{{${text}}}` : ''}</${tag}>`),
        render: {
            kind: 'element',
            tag,
            attributes,
            ...(directive ? { directive: cls.name } : { component: cls.name }),
            ...(onButton ? { component: DIRECTIVE_HOST.component } : {}),
            inputs: inputs.map((input) => ({ name: input.name, fallback: fallbackOf(input) })),
            outputs,
            ...(text ? { text } : {})
        },
        uses: [cls.name, ...(onButton ? [DIRECTIVE_HOST.component] : [])]
    }
}

/**
 * A story from the class's `@playground` markup, an app's: the component's attributes are the args it starts with,
 * `{{label: Button}}` is text the playground sets, and a bare event attribute, e.g. `(click)`, an event it lists.
 */
function templateStory(page: NgdStoryPage, cls: NgdStoryClass, classes: NgdStoryClass[], entry: NgdDocPlayground): NgdStory | undefined {
    const { markup, title } = entry
    const id = title ? `${page.id}--${slug(title)}` : page.id
    const tags = parseTags(markup)
    if (!cls.selector) {
        return markupStory(page, cls, classes, entry, id)
    }
    const own = tags.find((tag) => matches(tag, cls.selector))
    if (!own) {
        return undefined
    }
    const inputs = boundInputs(cls)
    const outputs = outputsOf(cls)
    const args = samples(inputs)
    const events = [...outputs]
    const kept = new Array<string>()
    for (const attribute of own.attributes) {
        const input = inputs.find(({ name }) => name === attribute.name)
        if (input?.control) {
            // A bare attribute that only applies a directive, e.g. `nbMask`, keeps the input's sample.
            if (attribute.value !== undefined || input.control.kind === 'boolean' || args[input.name] === undefined) {
                args[input.name] = argValue(input.control, attribute.value)
            }
        } else if (/^\(.+\)$/.test(attribute.name) && attribute.value === undefined) {
            events.push(attribute.name.slice(1, -1))
        } else {
            kept.push(attribute.value === undefined ? attribute.name : `${attribute.name}="${attribute.value}"`)
        }
    }
    const content: Record<string, string> = {}
    for (const [, name, text] of markup.matchAll(PLACEHOLDER)) {
        content[name] = text
    }

    const selfClosing = markup.slice(own.attributesEnd, own.end).trim() === '/>'
    const indent = /[^\S\n]*$/.exec(markup.slice(0, own.start))?.[0] ?? ''
    const bindings = [
        ...kept,
        ...inputs.map((input) => {
            const fallback = args[input.name] ?? fallbackOf(input)
            return `[${input.name}]="a()[${literal(input.name)}]${fallback !== undefined && fallback !== null ? ` ?? ${literal(fallback)}` : ''}"`
        }),
        ...events.map((event) => `(${event})="story.emit(${literal(event)}, $event)"`)
    ]
    const opening = `<${own.name}${bindings.map((binding) => `\n${indent}  ${binding}`).join('')}${selfClosing ? ' />' : '>'}`
    const template = (markup.slice(0, own.start) + opening + markup.slice(own.end)).replace(
        PLACEHOLDER,
        (_, name: string, text: string) => `{{ a()[${literal(name)}] ?? ${literal(text)} }}`
    )
    const code = (
        markup.slice(0, own.start)
        + `<${own.name}${kept.map((attribute) => ` ${attribute}`).join('')}{{inputs}}${selfClosing ? ' />' : '>'}`
        + markup.slice(own.end)
    ).replace(PLACEHOLDER, (_, name: string) => `{{${name}}}`)
    return {
        id,
        title: page.title,
        ...(title ? { name: title } : {}),
        docs: page.docs,
        component: cls.name,
        inputs,
        args,
        content,
        events,
        code,
        render: { kind: 'template', id, ...(tags.some(({ name }) => name === 'nb-layout') ? { layout: true } : {}) },
        template,
        uses: classes.filter((candidate) => candidate.module && tags.some((tag) => matches(tag, candidate.selector))).map(({ name }) => name),
        ...(entry.setup ? { setup: entry.setup } : {})
    }
}

/**
 * A story of a class without an element, e.g. a service or a module, from its markup alone. A service is in the
 * template by its name, e.g. `dialogService` for `NbDialogService`, and the options class beside it on the page, by the
 * same name with `Config`, e.g. `NbDialogConfig`, gives the story's inputs, which the template passes as `options()`.
 */
function markupStory(page: NgdStoryPage, cls: NgdStoryClass, classes: NgdStoryClass[], entry: NgdDocPlayground, id: string): NgdStory {
    const { markup, title } = entry
    const tags = parseTags(markup)
    const service = cls.kind === 'service'
    const optionsName = cls.name.replace(/Service$/, 'Config')
    const options = service && optionsName !== cls.name && page.source.includes(optionsName)
        ? classes.find(({ name }) => name === optionsName)
        : undefined
    const inputs = (options?.props ?? []).filter((prop) => prop.kind === 'property' && prop.control && !prop.isDocsPrivate)
    const content: Record<string, string> = {}
    for (const [, name, text] of markup.matchAll(PLACEHOLDER)) {
        content[name] = text
    }
    // A bare event attribute, e.g. `(dateChange)`, is an event the playground lists.
    const events = [...new Set([...markup.matchAll(BARE_EVENT)].map(([, , name]) => name))]
    return {
        id,
        title: page.title,
        ...(title ? { name: title } : {}),
        docs: page.docs,
        component: cls.name,
        inputs,
        args: samples(inputs),
        content,
        events,
        // The story's date reads as an app's own field.
        code: markup
            .replace(BARE_EVENT, '')
            .replace(/\bstory\.today\b/g, 'today')
            .replace(/\boptions\(\)/g, '{{options}}')
            .replace(PLACEHOLDER, (_, name: string) => `{{${name}}}`),
        render: { kind: 'template', id, ...(tags.some(({ name }) => name === 'nb-layout') ? { layout: true } : {}) },
        template: markup
            .replace(BARE_EVENT, (_, space: string, name: string) => `${space}(${name})="story.emit(${literal(name)}, $event)"`)
            .replace(PLACEHOLDER, (_, name: string, text: string) => `{{ a()[${literal(name)}] ?? ${literal(text)} }}`),
        uses: classes.filter((candidate) => candidate.module && tags.some((tag) => matches(tag, candidate.selector))).map(({ name }) => name),
        ...(entry.setup ? { setup: entry.setup } : {}),
        ...(service ? { service: { name: cls.name, field: cls.name.replace(/^Nb/, '').replace(/^./, (first) => first.toLowerCase()) } } : {}),
        ...(options ? { options: options.name } : {})
    }
}

/**
 * A page's stories, of its components and directives an app can import: its first class's inferred from its selector,
 * or in its place one from a class's untitled `@playground` markup, then one from each titled markup. A class's
 * `@playground none` turns off the one inferred from it.
 */
export function buildStories(page: NgdStoryPage, classes: NgdStoryClass[]): NgdStory[] {
    const sources = page.source
        .flatMap((name) => classes.filter((candidate) => candidate.name === name))
        .filter((cls) => cls.module && (cls.selector || (cls.playground && cls.playground !== 'none')))
    const entries = sources.flatMap((cls) =>
        cls.playground === 'none' ? [] : (cls.playground ?? []).map((entry) => ({ cls, entry }))
    )
    const untitled = entries.find(({ entry }) => !entry.title)
    const first = sources.find(({ name }) => name === page.source[0])
    const stories = [
        untitled
            ? templateStory(page, untitled.cls, classes, untitled.entry)
            : first?.selector && first.playground !== 'none' ? elementStory(page, first) : undefined,
        ...entries.filter(({ entry }) => entry.title).map(({ cls, entry }) => templateStory(page, cls, classes, entry))
    ]
    return stories.flatMap((story) => {
        const providers = story && classes.find(({ name }) => name === story.component)?.providers
        return story ? [providers ? { ...story, providers } : story] : []
    })
}

export function storyPages(structure: Array<{ path: string, children: unknown[] }>): NgdStoryPage[] {
    interface Entry {
        type: string
        name: string
        source?: string[]
        children?: Entry[]
    }
    const pages = new Array<NgdStoryPage>()
    const visit = (entries: Entry[], path: string) => {
        for (const entry of entries) {
            const here = `${path}/${slug(entry.name)}`
            if (entry.type === 'tabs' && entry.source?.length) {
                const id = pages.some((page) => page.id === slug(entry.name)) ? here.replace(/\//g, '-') : slug(entry.name)
                pages.push({ id, title: entry.name, docs: here, source: entry.source })
            } else if (entry.type === 'section' && entry.children) {
                visit(entry.children, here)
            }
        }
    }
    for (const area of structure) {
        visit(area.children as Entry[], area.path)
    }
    return pages
}

/** As the docs app's `NgdTextService.createSlag`. */
export const slug = (name: string) =>
    name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

// --- links and code --------------------------------------------------------------------------------------------------

/**
 * The args that differ from those a story starts with: the ones set or changed, and as `undefined`, the ones it starts
 * with that are unset.
 */
export function changedArgs(start: NgdArgs, args: NgdArgs): NgdArgs {
    const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
    return Object.fromEntries(
        [...new Set([...Object.keys(start), ...Object.keys(args)])]
            .filter((name) => !same(start[name], args[name]))
            .map((name) => [name, args[name]])
    )
}

/** The args a story starts with, with the changes `changedArgs` gives. */
export function withChanges(start: NgdArgs, changes: NgdArgs): NgdArgs {
    return Object.fromEntries(Object.entries({ ...start, ...changes }).filter(([, value]) => value !== undefined))
}

/**
 * Changes to args in a link, as Storybook writes them: `name:value` pairs split by `;`, a string as it is, other values
 * as JSON after `!`, and an arg unset as `~name`, e.g. `status:danger;disabled:!true;~items`.
 */
export function argsToQuery(changes: NgdArgs): string | undefined {
    const pairs = Object.entries(changes).map(([name, value]) =>
        value === undefined
            ? `~${name}`
            : `${name}:${typeof value === 'string' && !value.startsWith('!') && !value.includes(';')
                ? value
                // As JSON, with the ';' that separate the pairs escaped.
                : `!${JSON.stringify(value).replace(/;/g, '\\u003b')}`}`
    )
    return pairs.length ? pairs.join(';') : undefined
}

export function argsFromQuery(query: string | null): NgdArgs {
    const args: NgdArgs = {}
    for (const pair of query ? query.split(';') : []) {
        if (pair.startsWith('~')) {
            args[pair.slice(1)] = undefined
            continue
        }
        const at = pair.indexOf(':')
        if (at < 1) {
            continue
        }
        const value = pair.slice(at + 1)
        try {
            args[pair.slice(0, at)] = value.startsWith('!') ? (JSON.parse(value.slice(1)) as unknown) : value
        } catch {
            args[pair.slice(0, at)] = value
        }
    }
    return args
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** An input's attribute, as an app would write it: a string or `true` as it is, and other values bound. */
function inputAttribute(name: string, value: unknown): string {
    if (value === true) {
        return name
    }
    if (typeof value === 'string') {
        return `${name}="${escape(value)}"`
    }
    return `[${name}]="${escape(literal(value))}"`
}

/** The story's markup with the args set: the inputs that differ from their defaults, as attributes, and its text. */
export function storyCode(story: NgdStory, args: NgdArgs): string {
    const set = story.inputs
        .filter(({ name, default: fallback }) => args[name] !== undefined && args[name] !== fallback)
        .map(({ name }) => inputAttribute(name, args[name]))
    const text = (name: string) => escape(String(args[name] ?? story.content[name] ?? ''))
    // A service's options: those set, as the object its template passes.
    const options = () => literal(Object.fromEntries(
        story.inputs.filter(({ name, default: fallback }) => args[name] !== undefined && args[name] !== fallback).map(({ name }) => [name, args[name]])
    ))
    let code = story.code.replace(/\{\{(\w+)\}\}/g, (match: string, name: string) =>
        name === 'inputs' ? match : name === 'options' && story.options ? options() : text(name))
    // On one line where it's short; otherwise each attribute on a line of its own, under the tag.
    const line = set.map((item) => ` ${item}`).join('')
    const opening = code.split('{{inputs}}')[0].split('\n').pop() ?? ''
    if (opening.length + line.length > 80 && set.length > 1) {
        const indent = ' '.repeat(opening.search(/\S/) + 2)
        code = code.replace('{{inputs}}', set.map((item) => `\n${indent}${item}`).join(''))
    } else {
        code = code.replace('{{inputs}}', line)
    }
    return code
}
