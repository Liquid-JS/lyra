import type { NgdDocClass, NgdDocProp, NgdExampleContent } from '../docs.model'

/*
 * The playground's own data, `playground.json`, which `yarn docs:prepare` writes beside the API data: what the
 * playground lists and builds its stories from, a fraction of `output.json`, which a link to a story otherwise waits
 * for. Shared by the docs app and scripts/docs/prepare.ts; types only, so the script can import it as it is.
 */

/**
 * What the playground reads of an input, an output, or an options class's property; scripts/docs/stories.ts, which
 * builds the stories from the API data itself, an aliased input's `property` too.
 */
export type NgdPlaygroundProp = Pick<NgdDocProp, 'kind' | 'name'>
    & Partial<Pick<NgdDocProp, 'required' | 'control' | 'default' | 'sample' | 'shortDescription' | 'isDocsPrivate' | 'property'>>

/** What the playground reads of a class. */
export interface NgdPlaygroundClass
    extends Pick<NgdDocClass, 'kind' | 'name' | 'selector' | 'module' | 'playground' | 'providers' | 'projects'> {
    props: NgdPlaygroundProp[]
    /** The examples the class's docs show, the overview's first, once each. */
    examples?: Array<Pick<NgdExampleContent, 'id' | 'name' | 'files'>>
}

/** What the story builder reads of a class: the examples aren't its concern. */
export type NgdStoryClass = Omit<NgdPlaygroundClass, 'examples'>

export interface NgdPlaygroundData {
    classes: NgdPlaygroundClass[]
}

/** An overview's or a class's live examples' node, as the API data has them: a text, or an example. */
interface NgdSourceNode {
    type: string
    content: string | Pick<NgdExampleContent, 'id' | 'name'> & { files?: string[] }
}

/**
 * The playground's data from the API data: the classes the docs pages show, by the structure's sources, with their
 * inputs and outputs, an options class's properties, and their examples; and any other component or directive
 * an app can import, by its selector, which a story's markup may use. Without the rest of the API docs.
 */
export function playgroundData(
    classes: Array<NgdStoryClass & { overview: NgdSourceNode[], liveExamples: NgdSourceNode[] }>,
    structure: Array<{ children: unknown[] }>
): NgdPlaygroundData {
    interface Entry {
        type: string
        source?: unknown
        children?: Entry[]
    }
    const shown = new Set<string>()
    const visit = (entries: Entry[]) => {
        for (const entry of entries) {
            if (entry.type === 'tabs' && Array.isArray(entry.source)) {
                entry.source.forEach((name: string) => shown.add(name))
            }
            visit(entry.children ?? [])
        }
    }
    structure.forEach((area) => visit(area.children as Entry[]))
    return {
        classes: classes.flatMap((cls): NgdPlaygroundClass[] => {
            if (!shown.has(cls.name)) {
                return cls.module && cls.selector ? [{ kind: cls.kind, name: cls.name, selector: cls.selector, module: cls.module, props: [] }] : []
            }
            const options = cls.name.endsWith('Config')
            const examples = [...cls.overview, ...cls.liveExamples]
                .flatMap(({ content }) => (typeof content === 'string' ? [] : [{ id: content.id, name: content.name, files: content.files ?? [] }]))
                .filter((example, i, all) => all.findIndex(({ id }) => id === example.id) === i)
            return [{
                kind: cls.kind,
                name: cls.name,
                selector: cls.selector,
                module: cls.module,
                playground: cls.playground,
                providers: cls.providers,
                projects: cls.projects,
                props: cls.props
                    .filter((prop) => prop.kind !== 'property' || options)
                    .map(({ kind, name, isDocsPrivate, required, control, default: fallback, sample, shortDescription }) => ({
                        kind,
                        name,
                        isDocsPrivate,
                        ...(kind === 'output' ? {} : { required, control, default: fallback, sample, shortDescription: control ? shortDescription : undefined })
                    })),
                ...(examples.length ? { examples } : {})
            }]
        })
    }
}
