import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { buildStories, literal, storyPages, type NgdStory } from '../../packages/docs/src/app/playground/story-builder.ts'
import { structure } from '../../packages/docs/src/structure.ts'
import { collectSourceFiles, entryPointOf, extractApi, type DocClass } from './api.ts'

/**
 * Writes what the playground's canvas loads its stories from, into a folder git ignores: for each class a story
 * inferred from its selector creates, a loader from the most specific entry point that exports it; for each story with
 * markup of its own, from its `@playground` doc comment tag, a component the build compiles and type-checks, its args
 * typed by the inputs they bind; and what a story needs the app to provide, from its class's `@providers` tag.
 * `docs:prepare` and `lint` run it; on its own, it extracts the API first.
 */

const root = resolve(import.meta.dirname, '..', '..')
export const STORIES_DIR = join(root, 'packages/docs/src/app/playground/generated')

const HEADER = '// Written by scripts/docs/stories.ts from the API docs; git ignores it.\n'

/** Angular's own directives a story's markup can use, by the module that has them and what in the markup needs them. */
const ANGULAR = [{ module: '@angular/forms', name: 'FormsModule', usedBy: /\bngModel\b/ }]

const pascal = (id: string) => id.split(/-+/).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('')

/** A loader of a class, from the most specific entry point that exports it. */
function loader(cls: DocClass): string {
    return `() => import('${entryPointOf.get(cls) ?? cls.module}').then((m) => m.${cls.name})`
}

/**
 * A story component, compiled from the story's markup, its args typed by the inputs they bind; a service's story has
 * the service by its field's name, and its options, typed by the options class, as `options()`.
 */
function storyComponent(story: NgdStory, classes: DocClass[]): string {
    const owner = classes.find(({ name }) => name === story.component)
    const used = classes.filter(({ name }) => story.uses.includes(name))
    const imported = [
        ...used,
        ...classes.filter(({ name }) => name === story.service?.name || name === story.options)
    ]
    const modules = new Map<string, string[]>()
    for (const cls of imported) {
        const entry = entryPointOf.get(cls) ?? cls.module ?? ''
        modules.set(entry, [...(modules.get(entry) ?? []), cls.name])
    }
    const angular = ANGULAR.filter(({ usedBy }) => usedBy.test(story.template ?? ''))
    for (const { module, name } of angular) {
        modules.set(module, [...(modules.get(module) ?? []), name])
    }
    const key = (name: string) => (/^[a-zA-Z_$][\w$]*$/.test(name) ? name : literal(name))
    const args = [
        ...Object.keys(story.content).map((name) => `    ${key(name)}: string`),
        ...story.inputs.map((input) =>
            story.options
                ? `    ${key(input.name)}: ${story.options}[${literal(input.name)}]`
                : `    ${key(input.name)}: NgdInput<InstanceType<typeof ${owner?.name}>[${literal(input.property ?? input.name)}]>`
        )
    ]
    // The setup's imports go with the file's, its fields in the class.
    const setupLines = (story.setup ?? '').split('\n')
    const firstField = setupLines.findIndex((line) => line.trim() && !/^import\b|^\s|^}/.test(line) && !line.includes(' from '))
    const setupImports = (firstField < 0 ? setupLines : setupLines.slice(0, firstField)).join('\n').trim()
    const setupFields = firstField < 0 ? [] : setupLines.slice(firstField).map((line) => (line ? `    ${line}` : line))
    const members = [
        ...setupFields,
        ...(story.service ? [`    protected readonly ${story.service.field} = inject(${story.service.name})`] : []),
        ...(story.options
            ? [
                '    /** The options set, as the service takes them. */',
                '    protected readonly options = computed(() => {',
                '        const args = this.a()',
                '        return Object.fromEntries(OPTIONS.flatMap((name) => (args[name] === undefined ? [] : [[name, args[name]]]))) as Partial<Args>',
                '    })'
            ]
            : [])
    ]
    const template = (story.template ?? '')
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`')
        .replace(/\$\{/g, '\\${')
        .split('\n')
        .map((line) => (line ? `    ${line}` : line))
        .join('\n')
    const optionNames = story.options ? `\nconst OPTIONS: Array<keyof Args> = [${story.inputs.map(({ name }) => literal(name)).join(', ')}]\n` : ''
    return `${HEADER}import { Component, ${story.options ? 'computed, ' : ''}inject } from '@angular/core'
${[...modules].sort(([a], [b]) => a.localeCompare(b)).map(([module, names]) => `import { ${[...new Set(names)].sort().join(', ')} } from '${module}'`).join('\n')}${setupImports ? `\n${setupImports}` : ''}

import { injectStoryArgs, ${story.options || !story.inputs.length ? '' : 'NgdInput, '}NgdStoryContext } from '../story'

interface Args {
${args.join('\n')}
}
${optionNames}
/** The ${story.title} story, from ${story.component}'s \`@playground\` markup. */
@Component({
    template: \`
${template}
  \`,
    imports: [${[...used, ...angular].map(({ name }) => name).sort().join(', ')}]
})
export class ${pascal(story.id)}Story {
    protected readonly story = inject(NgdStoryContext)
    protected readonly a = injectStoryArgs<Args>()
${members.join('\n')}${members.length ? '\n' : ''}}
`
}

const KEYWORDS = new Set(['true', 'false', 'null', 'undefined', 'new', 'typeof', 'void'])

/**
 * What a story needs the app to provide, from its class's `@providers` tag: the expression, with the names it uses
 * imported from the class's entry point, so the build checks it.
 */
function storyProviders(story: NgdStory, classes: DocClass[]): string {
    const owner = classes.find(({ name }) => name === story.component)
    const entry = (owner && entryPointOf.get(owner)) ?? owner?.module ?? ''
    const names = [...new Set(story.providers?.replace(/\.\.\./g, ' ').match(/(?<![.\w$])[A-Za-z_$][\w$]*/g) ?? [])].filter((name) => !KEYWORDS.has(name))
    return `${HEADER}import { EnvironmentProviders, Provider } from '@angular/core'
import { ${names.sort().join(', ')} } from '${entry}'

/** What the ${story.title} story needs the app to provide, from ${story.component}'s \`@providers\` tag. */
export const providers: Array<Provider | EnvironmentProviders> = [${story.providers}]
`
}

/** Writes the stories' components and loaders to `dir`: only what changed, so a dev server rebuilds once. */
export function writeStories(classes: DocClass[], dir = STORIES_DIR) {
    const stories = storyPages(structure).flatMap((page) => buildStories(page, classes))
    const files = new Map<string, string>()
    const templates = stories.filter((story) => story.render.kind === 'template')
    for (const story of templates) {
        files.set(`${story.id}.story.ts`, storyComponent(story, classes))
    }
    const provided = stories.filter((story) => story.providers)
    for (const story of provided) {
        files.set(`${story.id}.providers.ts`, storyProviders(story, classes))
    }
    const elementClasses = [
        ...new Set(stories.filter((story) => story.render.kind === 'element').flatMap((story) => story.uses))
    ].sort()
    const loaders = elementClasses.flatMap((name) => {
        const cls = classes.find((candidate) => candidate.name === name)
        return cls ? [`    ${name}: ${loader(cls)}`] : []
    })
    files.set(
        'stories.ts',
        `${HEADER}import { EnvironmentProviders, Provider, Type } from '@angular/core'

/** The classes the canvas creates for the stories inferred from their selectors, by name. */
export const NGD_STORY_CLASSES: Record<string, () => Promise<Type<unknown>>> = {
${loaders.join(',\n')}
}

/** The stories written from their components' \`@playground\` markup, by id. */
export const NGD_STORY_TEMPLATES: Record<string, () => Promise<Type<unknown>>> = {
${templates.map((story) => `    ${literal(story.id)}: () => import('./${story.id}.story').then((m) => m.${pascal(story.id)}Story)`).join(',\n')}
}

/** What the stories that need the app to provide something, from their classes' \`@providers\` tags, need, by id. */
export const NGD_STORY_PROVIDERS: Record<string, () => Promise<Array<Provider | EnvironmentProviders>>> = {
${provided.map((story) => `    ${literal(story.id)}: () => import('./${story.id}.providers').then((m) => m.providers)`).join(',\n')}
}
`
    )
    mkdirSync(dir, { recursive: true })
    for (const [name, content] of files) {
        const path = join(dir, name)
        if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
            writeFileSync(path, content)
        }
    }
    for (const name of readdirSync(dir).filter((file) => !files.has(file))) {
        rmSync(join(dir, name))
    }
    console.log(`Wrote the playground's ${stories.length} stories, ${templates.length} from markup, to ${dir}`)
}

if (import.meta.main) {
    writeStories(extractApi(root, collectSourceFiles(join(root, 'packages'))))
}
