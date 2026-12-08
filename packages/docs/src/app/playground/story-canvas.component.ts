import {
    afterNextRender,
    Binding,
    Component,
    computed,
    createComponent,
    createEnvironmentInjector,
    DestroyRef,
    effect,
    EnvironmentInjector,
    inject,
    Injector,
    inputBinding,
    outputBinding,
    reflectComponentType,
    signal,
    Type,
    untracked,
    viewChild,
    ViewContainerRef
} from '@angular/core'
import { toObservable } from '@angular/core/rxjs-interop'
import { NB_DOCUMENT, NbLayoutColumnComponent, NbLayoutComponent, NbThemeService } from '@liquid-js/lyr-core'
import { filter, firstValueFrom } from 'rxjs'

import { loadPlaygroundTheme } from '../../../../playground/src/playground/playground-theme'
import { NGD_STORY_CLASSES, NGD_STORY_PROVIDERS, NGD_STORY_TEMPLATES } from './generated/stories'
import { NgdStoryContext, NgdStorySpec } from './story'
import type { NgdStoryRender } from './story-builder'

/** The component a directive's element is created as, where its story has none of its own, e.g. an `<input>`. */
@Component({
    selector: 'ngd-story-host',
    template: '<ng-content />'
})
export class NgdStoryHostComponent {}

/** An input's value: a copy, as a component may change what it's given, e.g. a menu sets its items' parents. */
function argValue(value: () => unknown) {
    const same = computed(value)
    return computed(() => structuredClone(same()))
}

function loadClass(name: string): Promise<Type<unknown>> {
    const load = NGD_STORY_CLASSES[name] as (() => Promise<Type<unknown>>) | undefined
    if (!load) {
        throw new Error(`The playground has no loader of ${name}; run \`yarn docs:prepare\`.`)
    }
    return load()
}

/** Shows a story in the canvas's outlet, with the injector it's given; what it returns removes it. */
type NgdShowStory = (outlet: ViewContainerRef, environmentInjector: EnvironmentInjector) => () => void

/**
 * The playground's canvas: shows the story it's sent, and another in its place, without loading the page again, in a
 * layout, as the playground's examples are, unless the story's markup has one of its own, e.g. a sidebar's. A story
 * inferred from its component's selector is the component, or the directive on its element, created on an element of
 * its own, with its inputs bound to the args and its outputs listed; a story with markup of its own is the component
 * `docs:prepare` wrote from it. A story whose class needs the app to provide something, e.g. a chart's parts, gets an
 * injector of its own with that.
 */
@Component({
    selector: 'ngd-story-canvas',
    template: `
    @if (themeLoaded()) {
      @if (ownLayout()) {
        <ng-container #outlet />
      } @else {
        <nb-layout>
          <nb-layout-column>
            <ng-container #outlet />
          </nb-layout-column>
        </nb-layout>
      }
    }
  `,
    // On the theme's surface, as in a card, where a basic control's own background shows; the page's is the same grey.
    styles: 'nb-layout { --layout-background-color: var(--background-basic-color-1); }',
    imports: [NbLayoutComponent, NbLayoutColumnComponent]
})
export class NgdStoryCanvasComponent {
    private readonly context = inject(NgdStoryContext)
    private readonly environmentInjector = inject(EnvironmentInjector)
    private readonly injector = inject(Injector)
    private readonly document = inject(NB_DOCUMENT)
    private readonly outlet = viewChild('outlet', { read: ViewContainerRef })
    protected readonly themeLoaded = loadPlaygroundTheme()
    private readonly loaded = firstValueFrom(toObservable(this.themeLoaded).pipe(filter(Boolean)))
    protected readonly ownLayout = signal(false)
    // Removes the story shown.
    private clear?: () => void
    // The story last asked for, which a slower one loading before it doesn't replace.
    private shown = 0

    constructor() {
        // The theme the user chose, or the system's, which a page that set another (e.g. a theme test) leaves.
        const themeService = inject(NbThemeService)
        themeService.setThemePreference(themeService.themePreference())
        effect(() => {
            const spec = this.context.spec()
            const n = ++this.shown
            if (spec) {
                untracked(() => void this.show(spec, n).catch((error: unknown) => console.error(error)))
            }
        })
        inject(DestroyRef).onDestroy(() => this.clear?.())
    }

    private async show({ id, render }: NgdStorySpec, n: number) {
        const load = NGD_STORY_PROVIDERS[id] as (typeof NGD_STORY_PROVIDERS)[string] | undefined
        const [show, providers] = await Promise.all([
            render.kind === 'template' ? this.templateStory(id) : this.elementStory(render),
            load?.(),
            this.loaded
        ])
        if (n !== this.shown) {
            return
        }
        this.clear?.()
        this.clear = undefined
        // The outlet, in the layout or not, as the story has it.
        this.ownLayout.set(render.kind === 'template' && !!render.layout)
        await new Promise<void>((resolve) => afterNextRender(() => resolve(), { injector: this.injector }))
        const outlet = this.outlet()
        if (n !== this.shown || !outlet) {
            return
        }
        const injector = providers ? createEnvironmentInjector(providers, this.environmentInjector) : undefined
        const remove = show(outlet, injector ?? this.environmentInjector)
        this.clear = () => {
            remove()
            injector?.destroy()
        }
    }

    private async templateStory(id: string): Promise<NgdShowStory> {
        const load = NGD_STORY_TEMPLATES[id] as (() => Promise<Type<unknown>>) | undefined
        if (!load) {
            throw new Error(`The playground has no story ${id}; run \`yarn docs:prepare\`.`)
        }
        const type = await load()
        return (outlet, environmentInjector) => {
            const ref = outlet.createComponent(type, { environmentInjector })
            return () => ref.destroy()
        }
    }

    private async elementStory(render: Extract<NgdStoryRender, { kind: 'element' }>): Promise<NgdShowStory> {
        const component = render.component ? await loadClass(render.component) : NgdStoryHostComponent
        const directive = render.directive ? await loadClass(render.directive) : undefined
        return (outlet, environmentInjector) => {
            const { args } = this.context
            const host = this.document.createElement(render.tag)
            for (const [name, value] of Object.entries(render.attributes)) {
                host.setAttribute(name, value)
            }
            const bindings: Binding[] = [
                ...render.inputs.map(({ name, fallback }) => inputBinding(name, argValue(() => args()[name] ?? fallback))),
                ...render.outputs.map((name) => outputBinding(name, (value: unknown) => this.context.emit(name, value)))
            ]
            // The text, in the content the component shows: its slot for anything.
            const text = render.text ? this.document.createTextNode('') : undefined
            const slot = reflectComponentType(component)?.ngContentSelectors.indexOf('*') ?? -1
            const projectableNodes = text && slot >= 0 ? Array.from({ length: slot + 1 }, (_, i) => (i === slot ? [text] : [])) : undefined
            const ref = createComponent(component, {
                environmentInjector,
                elementInjector: this.injector,
                hostElement: host,
                projectableNodes,
                bindings: directive ? [] : bindings,
                directives: directive ? [{ type: directive, bindings }] : []
            })
            const textArg = render.text
            const textEffect = text && textArg
                ? effect(() => (text.data = String(args()[textArg] ?? '')), { injector: this.injector })
                : undefined
            // In the outlet, which checks it, and puts its element in place.
            outlet.insert(ref.hostView)
            return () => {
                textEffect?.destroy()
                ref.destroy()
            }
        }
    }
}
