import { computed, inject, InputSignalWithTransform, ModelSignal, Service, Signal, signal } from '@angular/core'
import { Subject } from 'rxjs'

import type { NgdStoryRender } from './story-builder'

/** What the playground sends its canvas: the story to show, by its id, and how. */
export interface NgdStorySpec {
    id: string
    render: NgdStoryRender
}

/** The value an input takes, e.g. `NgdInput<NbButtonComponent['status']>`, which a written story types its args by. */
export type NgdInput<S> =
    S extends InputSignalWithTransform<unknown, infer W> ? W : S extends ModelSignal<infer V> ? V : never

/** An output a story's component emitted, with its value as it can be shown: plain data, or a description. */
export interface NgdStoryEvent {
    name: string
    value: unknown
}

/**
 * The story the playground's canvas shows, the args set on it, which the playground's controls change, and the events
 * its component emits, which the playground lists. A written story's template reads its args as `a()`, and lists an
 * output with `story.emit()`.
 */
@Service()
export class NgdStoryContext {
    readonly spec = signal<NgdStorySpec | undefined>(undefined)
    readonly args = signal<Record<string, unknown>>({})
    readonly events = new Subject<NgdStoryEvent>()
    /** Today, for a story's date inputs, e.g. `[visibleDate]="story.today"`, which markup can't create; `today` in its code. */
    readonly today = new Date()

    /** Lists an output's value, e.g. `(click)="story.emit('click', $event)"`. */
    emit(name: string, value?: unknown) {
        this.events.next({ name, value: describe(value) })
    }
}

/** A written story's args, typed by its inputs: each optional, as an arg that isn't set is undefined. */
export function injectStoryArgs<T extends object>(): Signal<Partial<T>> {
    const { args } = inject(NgdStoryContext)
    return computed(() => args() as Partial<T>)
}

/**
 * A value as plain data, which a message to the playground can carry: an event or an element as a short description,
 * a function by its name, and an object's own fields a few levels deep.
 */
export function describe(value: unknown, depth = 0): unknown {
    if (value === null || value === undefined || typeof value === 'number' || typeof value === 'boolean') {
        return value
    }
    if (typeof value === 'string' || value instanceof Date) {
        return value
    }
    if (typeof value === 'function') {
        return `ƒ ${value.name || 'anonymous'}()`
    }
    if (typeof value !== 'object') {
        return String(value)
    }
    if (typeof Event !== 'undefined' && value instanceof Event) {
        const target = value.target instanceof Element ? ` on <${value.target.localName}>` : ''
        return `${value.constructor.name} '${value.type}'${target}`
    }
    if (typeof Node !== 'undefined' && value instanceof Node) {
        return value instanceof Element ? `<${value.localName}>` : value.nodeName
    }
    if (depth > 3) {
        return Array.isArray(value) ? `[${value.length} items]` : '{…}'
    }
    if (Array.isArray(value)) {
        return value.map((item) => describe(item, depth + 1))
    }
    if (value instanceof Set) {
        return [...value].map((item) => describe(item, depth + 1))
    }
    if (value instanceof Map) {
        return Object.fromEntries([...value].map(([key, item]) => [String(key), describe(item, depth + 1)]))
    }
    return Object.fromEntries(
        Object.entries(value)
            .filter(([, item]) => typeof item !== 'function')
            .map(([key, item]) => [key, describe(item, depth + 1)])
    )
}
