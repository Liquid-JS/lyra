import { Location } from '@angular/common'
import {
    afterRenderEffect,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    Injector,
    signal,
    untracked,
    viewChild
} from '@angular/core'
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router, RouterLink } from '@angular/router'
import { filter, switchMap } from 'rxjs/operators'
import {
    NB_WINDOW,
    NbButtonComponent,
    NbComponentDefaults,
    NbIconComponent,
    NbInputDirective,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutDirection,
    NbOptionComponent,
    NbOptionGroupComponent,
    NbSelectComponent,
    NbTabComponent,
    NbTabsetComponent,
    NbToggleComponent,
    NbTooltipDirective,
    NbWindowRef,
    NbWindowService,
    NbWindowState
} from '@liquid-js/lyr-core'

import { PLAYGROUND_COMPONENTS, type ComponentLink } from '../../../../playground/src/app/playground-components'
import type { NgdAreaEntry } from '../docs.model'
// From their files: the services' index brings the docs' Markdown parser, which the playground doesn't use.
import { NgdIframeCommunicatorService } from '../@theme/services/iframe-communicator.service'
import { NgdSeoService } from '../@theme/services/seo.service'
import { withTrailingSlash } from '../@theme/services/trailing-slash-url-serializer'
import { PLAYGROUND_DATA } from '../app.options'
import { structure as docsStructure } from '../../structure'
import { NgdCodeBlockComponent } from '../blocks/components/code-block/code-block.component'
import { NgdTabbedExampleBlockComponent } from '../blocks/components/tabbed-example-block/tabbed-example-block.component'
import { NgdDeviceFrameComponent } from '../blocks/components/theme-editor-block/device-frame.component'
import { NgdThemeDrafts, themeLabel } from '../blocks/components/theme-editor-block/theme-drafts.service'
import { EXAMPLE_THEMES } from '../live-examples/example-themes'
import type { NgdPlaygroundData } from './playground-data'
import {
    argsFromQuery,
    argsToQuery,
    buildStories,
    changedArgs,
    slug,
    storyCode,
    storyPages,
    withChanges,
    type NgdArgs,
    type NgdStory
} from './story-builder'
import type { NgdStoryEvent } from './story'
import { NgdPlaygroundControlsComponent, type NgdArgChange, type NgdControlRow } from './playground-controls.component'

/** One thing the playground shows: a component's story, with controls, or one of its examples, with its files. */
interface NgdPlaygroundItem {
    /** Its address under `example/`, e.g. `story/button` or `button/button-colors.component`. */
    id: string
    title: string
    story?: NgdStory
    files?: string[]
    /** One of the playground's examples the docs page doesn't show, e.g. a test. */
    more?: boolean
}

/** A component's docs page, as the playground lists it: its story first, then its examples, then others like them. */
interface NgdPlaygroundGroup {
    title: string
    section: string
    docs?: string
    items: NgdPlaygroundItem[]
}

/** What the canvas sends: its height or page as it reports them, which says it's listening, and a story's events. */
interface NgdCanvasReport {
    height?: number
    page?: string
    event?: NgdStoryEvent
}

/** An event the canvas listed, numbered so the list tracks it. */
interface NgdLoggedEvent extends NgdStoryEvent {
    n: number
    time: string
}

export type NgdViewport = 'full' | 'tablet' | 'phone'

const VIEWPORTS: Array<{ value: NgdViewport, label: string, icon: string }> = [
    { value: 'full', label: 'Full width', icon: 'monitor-outline' },
    { value: 'tablet', label: 'Tablet', icon: 'browser-outline' },
    { value: 'phone', label: 'Phone', icon: 'smartphone-outline' }
]

// The theme being edited, in the link: the Theme Editor's draft, in this browser.
const CUSTOM = 'custom'

/**
 * What the playground lists, as the docs do: each component's page, by section, with its story and the examples the
 * page shows; then the playground's other examples, under the page that shows the others from their folder, or by
 * folder.
 */
function playgroundGroups(structure: NgdAreaEntry[], docs: NgdPlaygroundData): NgdPlaygroundGroup[] {
    const groups = new Array<NgdPlaygroundGroup>()
    const pages = storyPages(structure)
    const visit = (entries: Array<{ type: string, name: string, source?: string[], children?: unknown[] }>, path: string, section: string) => {
        for (const entry of entries) {
            const here = `${path}/${slug(entry.name)}`
            if (entry.type === 'tabs' && entry.source) {
                const examples = entry.source
                    .flatMap((name) => docs.classes.find((cls) => cls.name === name) ?? [])
                    .flatMap((cls) => cls.examples ?? [])
                const page = pages.find(({ docs: address }) => address === here)
                const stories = page ? buildStories(page, docs.classes) : []
                groups.push({
                    title: entry.name,
                    section,
                    docs: here,
                    items: [
                        ...stories.map((story) => ({ id: `story/${story.id}`, title: story.name ?? entry.name, story })),
                        ...examples
                            .filter((example, i) => examples.findIndex(({ id }) => id === example.id) === i)
                            .map(({ id, name, files }) => ({ id, title: name, files }))
                    ]
                })
            } else if (entry.type === 'section' && entry.children) {
                visit(entry.children as typeof entries, here, entry.name)
            }
        }
    }
    for (const area of structure.filter(({ path }) => path === 'components' || path === 'extras')) {
        visit(area.children, area.path, area.name)
    }
    // The playground's other examples, e.g. tests, under the page whose examples' folder they're in.
    const listed = new Set(groups.flatMap((group) => group.items.map(({ id }) => id)))
    const others = (link: ComponentLink): NgdPlaygroundItem[] =>
        link.children
            ? link.children.flatMap(others)
            : link.link && !listed.has(link.link.replace(/^\//, ''))
                ? [{ id: link.link.replace(/^\//, ''), title: link.name ?? link.path }]
                : []
    for (const link of PLAYGROUND_COMPONENTS) {
        const items = others(link)
        if (!items.length) {
            continue
        }
        const group = groups.find((candidate) => candidate.items.some(({ id }) => !id.startsWith('story/') && id.split('/')[0] === link.path))
        if (group) {
            group.items.push(...items.map((item) => ({ ...item, more: true })))
        } else {
            groups.push({ title: themeLabel(link.path), section: 'More examples', items })
        }
    }
    return groups
}

/**
 * The playground: every component's examples, and for the components with a story, controls for its inputs, the events
 * it emits and its code as set, in any theme, the Theme Editor's included, left to right or right to left, and as wide
 * as the window, a tablet or a phone. It shows them in a frame, as the docs show examples, so a phone's width is the
 * page's. Its link keeps what it shows: the component, the args set, the theme, the width and the direction.
 */
@Component({
    selector: 'ngd-playground',
    templateUrl: './playground.component.html',
    styleUrls: ['./playground.component.scss'],
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbInputDirective,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbOptionComponent,
        NbOptionGroupComponent,
        NbSelectComponent,
        NbTabComponent,
        NbTabsetComponent,
        NbToggleComponent,
        NbTooltipDirective,
        NgdCodeBlockComponent,
        NgdDeviceFrameComponent,
        NgdPlaygroundControlsComponent,
        NgdTabbedExampleBlockComponent,
        RouterLink
    ],
    host: { '[class.menu-open]': 'menuOpen()' }
})
export class NgdPlaygroundComponent {
    private readonly router = inject(Router)
    private readonly location = inject(Location)
    private readonly communicator = inject(NgdIframeCommunicatorService)
    private readonly windowService = inject(NbWindowService)
    private readonly destroyRef = inject(DestroyRef)
    private readonly injector = inject(Injector)
    private readonly window = inject(NB_WINDOW)
    private readonly docs = inject(PLAYGROUND_DATA)
    protected readonly themes = inject(NgdThemeDrafts)

    protected readonly groups = playgroundGroups(docsStructure, this.docs)
    protected readonly sections = [...new Set(this.groups.map(({ section }) => section))]
    protected readonly viewports = VIEWPORTS
    protected readonly builtInThemes = EXAMPLE_THEMES.map((name) => ({ name, label: themeLabel(name) }))
    protected readonly docsLink = this.location.prepareExternalUrl('components')

    /** The search's text, which narrows the list to the components and examples whose names have it. */
    protected readonly search = signal('')
    /**
     * The examples too, not only the stories: the docs show the examples, so the list has the stories at first, and the
     * examples once they're asked for, or one is opened.
     */
    protected readonly showExamples = signal(false)
    protected readonly shownGroups = computed(() => {
        const words = this.search().toLowerCase().split(/\s+/).filter(Boolean)
        const groups = this.showExamples()
            ? this.groups
            : this.groups
                .map((group) => ({ ...group, items: group.items.filter((item) => item.story) }))
                .filter((group) => group.items.length)
        if (!words.length) {
            return groups
        }
        return groups
            .map((group) => {
                const named = (item: NgdPlaygroundItem) => `${group.title} ${item.title}`.toLowerCase()
                return { ...group, items: group.items.filter((item) => words.every((word) => named(item).includes(word))) }
            })
            .filter((group) => group.items.length)
    })
    protected find(event: Event) {
        this.search.set((event.target as HTMLInputElement).value)
    }

    /** Whether a page in the list, as the search and the examples narrow it, is the one shown. */
    protected isCurrent(entry: NgdPlaygroundGroup) {
        const group = this.group()
        return !!group && group.section === entry.section && group.title === entry.title
    }

    protected sectionGroups(section: string) {
        return this.shownGroups().filter((group) => group.section === section)
    }

    /** On a narrow screen, the list is a menu over the page. */
    protected readonly menuOpen = signal(false)

    /** What's shown, by its address, from the link. */
    protected readonly id = signal('')
    protected readonly item = computed(() => this.groups.flatMap((group) => group.items).find((item) => item.id === this.id()))
    protected readonly story = computed(() => this.item()?.story)
    protected readonly group = computed(() => this.groups.find((group) => group.items.includes(this.item() as NgdPlaygroundItem)))

    protected readonly inputs = computed(() => this.story()?.inputs ?? [])
    protected readonly controlGroups = computed(() => {
        const story = this.story()
        const content: NgdControlRow[] = Object.entries(story?.content ?? {}).map(([name, text]) => ({
            name,
            description: 'Text the story shows.',
            control: { kind: 'text' },
            default: text
        }))
        const inputs: NgdControlRow[] = this.inputs().flatMap(({ name, shortDescription, control, default: fallback, sample }) =>
            control
                ? [{ name, description: shortDescription, control, default: fallback, multiline: typeof sample === 'string' && sample.includes('\n') }]
                : []
        )
        return [
            { title: 'Content', rows: content },
            { title: story?.options ? 'Options' : 'Inputs', rows: inputs }
        ].filter(({ rows }) => rows.length)
    })
    /** The component's docs page. */
    protected readonly docsPage = computed(() => {
        const docs = this.group()?.docs
        return docs ? this.location.prepareExternalUrl(docs) : this.docsLink
    })

    /** The args set, which the controls change; the story binds the inputs' defaults in place of the others. */
    protected readonly args = signal<NgdArgs>({})
    /** The args changed from those the story starts with, which its link keeps. */
    protected readonly changes = computed(() => changedArgs(this.story()?.args ?? {}, this.args()))
    protected readonly argCount = computed(() => Object.keys(this.changes()).length)
    protected readonly code = computed(() => {
        const story = this.story()
        return story ? storyCode(story, this.args()) : ''
    })

    protected readonly events = signal<NgdLoggedEvent[]>([])
    private eventCount = 0

    /** A built-in theme by name, or `custom`: the Theme Editor's draft. */
    protected readonly theme = signal<string>('default')
    protected readonly themePick = computed(() => (this.theme() === CUSTOM ? `${CUSTOM}:${this.themes.draft().id}` : this.theme()))
    protected readonly viewport = signal<NgdViewport>('full')
    protected readonly rtl = signal(false)

    /**
     * The canvas's page, filling the frame it's in: an example's, or for any story, the playground's canvas, which shows
     * the story it's sent without loading again.
     */
    protected readonly canvasId = computed(() => (this.story() ? 'story' : this.id()))
    protected readonly canvasUrl = computed(() => this.location.prepareExternalUrl(withTrailingSlash(`example/${this.canvasId()}`)))
    private readonly canvasFrame = viewChild<ElementRef<HTMLIFrameElement>>('canvas')
    private readonly deviceFrame = viewChild(NgdDeviceFrameComponent)
    private readonly canvasArea = viewChild<ElementRef<HTMLElement>>('canvasArea')
    /** The device's screen height: its own, or the canvas's where that's shorter. */
    protected readonly deviceHeight = signal<number | undefined>(undefined)
    // The canvas's page is listening for messages: it reported.
    private listening = false

    /** What the canvas's page is sent: the theme, the direction and the story's args. */
    private readonly message = computed(() => {
        const theme = this.theme()
        const story = this.story()
        const themeMessage: {
            theme: string
            variables: Record<string, string>
            defaults: NbComponentDefaults
            fonts: string[]
        } =
            theme === CUSTOM
                ? {
                    theme: this.themes.draft().base,
                    variables: this.themes.variables(),
                    defaults: this.themes.defaults(),
                    fonts: this.themes.draft().fonts ?? []
                }
                : { theme, variables: {}, defaults: {}, fonts: [] }
        return {
            id: this.canvasId(),
            ...themeMessage,
            direction: this.rtl() ? NbLayoutDirection.RTL : NbLayoutDirection.LTR,
            ...(story ? { story: { id: story.id, render: story.render }, args: { ...story.content, ...this.args() } } : {})
        }
    })

    constructor() {
        this.followLink()
        this.revealCurrent()
        this.listenToCanvas()
        this.loadCanvas()
        this.fitDevice()
        effect(() => {
            const message = this.message()
            untracked(() => this.send(message))
        })
        // The link follows what's shown, without a step in the history for each change.
        effect(() => {
            const id = this.id()
            const query = new URLSearchParams()
            const args = argsToQuery(this.changes())
            if (args) {
                query.set('args', args)
            }
            if (this.theme() !== 'default') {
                query.set('theme', this.theme())
            }
            if (this.viewport() !== 'full') {
                query.set('viewport', this.viewport())
            }
            if (this.rtl()) {
                query.set('dir', 'rtl')
            }
            // Readable as Storybook's are: the args' `:`, `;`, `!` and `~` as they are.
            const search = query.toString().replace(/%3A/gi, ':').replace(/%3B/gi, ';').replace(/%21/g, '!').replace(/%7E/gi, '~')
            // Ending in a slash, as the router's links do; Location reads its path without one.
            const url = withTrailingSlash(`/playground/${id}${search ? `?${search}` : ''}`)
            if (id && untracked(() => this.location.path()) !== Location.stripTrailingSlash(url)) {
                this.location.replaceState(url)
            }
        })
        const seo = inject(NgdSeoService)
        effect(() => {
            const group = this.group()
            const item = this.item()
            seo.setPage({
                title: group && item ? `${group.title}: ${item.title} | Lyra playground` : 'Lyra playground',
                path: `playground/${this.id()}`,
                index: false
            })
        })
    }

    // What the link shows: the component, which opens on its story with the args it starts with, or the first; and the
    // args, theme, width and direction it gives.
    private followLink() {
        const read = () => {
            const url = this.router.parseUrl(this.router.url)
            const segments = url.root.children['primary']?.segments.map(({ path }) => path).slice(1) ?? []
            const all = this.groups.flatMap((group) => group.items)
            const id = segments.join('/')
            const item =
                all.find((candidate) => candidate.id === id)
                ?? this.groups.find((group) => group.docs === id || slug(group.title) === id)?.items[0]
                ?? all.find((candidate) => candidate.story)
                ?? all[0]
            const query = url.queryParamMap
            const changed = item.id !== untracked(this.id)
            this.id.set(item.id)
            if (!item.story) {
                this.showExamples.set(true)
            }
            if (changed || query.has('args')) {
                this.args.set(withChanges(item.story?.args ?? {}, argsFromQuery(query.get('args'))))
                this.events.set([])
            }
            const theme = query.get('theme')
            this.theme.set(theme && (theme === CUSTOM || EXAMPLE_THEMES.some((name) => name === theme)) ? theme : 'default')
            const viewport = query.get('viewport')
            this.viewport.set(VIEWPORTS.some(({ value }) => value === viewport) ? (viewport as NgdViewport) : 'full')
            this.rtl.set(query.get('dir') === 'rtl')
        }
        read()
        this.router.events
            .pipe(
                filter((event) => event instanceof NavigationEnd),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => {
                read()
                this.menuOpen.set(false)
            })
    }

    // The list scrolls to what's shown, as it opens and as it's picked by other means, e.g. Back.
    private revealCurrent() {
        const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
        afterRenderEffect(() => {
            this.id()
            host.querySelector('.list a.active')?.scrollIntoView({ block: 'nearest' })
        })
    }

    /** A link to an item, keeping the theme, width and direction. */
    protected linkTo(item: NgdPlaygroundItem) {
        return ['/playground', ...item.id.split('/')]
    }

    protected linkQuery() {
        return {
            theme: this.theme() === 'default' ? undefined : this.theme(),
            viewport: this.viewport() === 'full' ? undefined : this.viewport(),
            dir: this.rtl() ? 'rtl' : undefined
        }
    }

    // The canvas's reports: once it reports, it's listening and is sent what to show; a story's events are listed.
    private listenToCanvas() {
        toObservable(this.canvasId, { injector: this.injector })
            .pipe(
                switchMap((id) => this.communicator.receive<NgdCanvasReport>(id)),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(({ event, height, page }) => {
                if (event) {
                    const time = new Date().toLocaleTimeString('en-GB')
                    this.events.update((events) => [{ ...event, n: ++this.eventCount, time }, ...events].slice(0, 100))
                } else if ((height !== undefined || page) && !this.listening) {
                    this.listening = true
                    this.send(this.message())
                }
            })
    }

    private frameWindow(): Window | null | undefined {
        return this.viewport() === 'full' ? this.canvasFrame()?.nativeElement.contentWindow : this.deviceFrame()?.window
    }

    private send(message: ReturnType<typeof this.message>) {
        const target = this.frameWindow()
        if (target && this.listening) {
            this.communicator.send(message, target)
        }
    }

    // The full-width canvas loads its page once, and another in place of it, so the playground's history isn't taken.
    private loadCanvas() {
        afterRenderEffect(() => {
            const frame = this.canvasFrame()?.nativeElement
            const src = `${this.canvasUrl()}?frame=device`
            this.listening = false
            if (!frame) {
                return
            }
            if (!frame.getAttribute('src')) {
                frame.src = src
            } else {
                frame.contentWindow?.location.replace(src)
            }
        })
        // A device's frame is new, or loads its page anew; it reports once it's listening. A tablet and a phone are the
        // same frame, which keeps its page.
        const inDevice = computed(() => this.viewport() !== 'full')
        effect(() => {
            inDevice()
            this.canvasUrl()
            this.listening = false
        })
    }

    // A tablet or phone as tall as the canvas has room for, at most its own height.
    private fitDevice() {
        afterRenderEffect((onCleanup) => {
            const area = this.canvasArea()?.nativeElement
            if (!area) {
                return
            }
            const observer = new ResizeObserver(([entry]) => {
                const height = Math.floor(entry.contentRect.height) - 64
                this.deviceHeight.set(height > 0 ? height : undefined)
            })
            observer.observe(area)
            onCleanup(() => observer.disconnect())
        })
    }

    protected setArg({ name, value }: NgdArgChange) {
        this.args.update((args) => {
            const { [name]: _, ...rest } = args
            return value === undefined ? rest : { ...rest, [name]: value }
        })
    }

    protected resetArgs() {
        this.args.set({ ...this.story()?.args })
    }

    protected clearEvents() {
        this.events.set([])
    }

    protected formatEvent(value: unknown) {
        return value === undefined ? '' : typeof value === 'string' ? value : JSON.stringify(value, null, 2)
    }

    protected async pickTheme(value: string) {
        if (value.startsWith(`${CUSTOM}:`)) {
            await this.themes.select(value.slice(CUSTOM.length + 1))
            this.theme.set(CUSTOM)
        } else {
            this.theme.set(value)
        }
    }

    /** Edits the theme shown in the Theme Editor's pop-up: a new one from a built-in theme. */
    protected async customise() {
        const theme = this.theme()
        if (theme !== CUSTOM) {
            if (!(await this.themes.startFrom(theme))) {
                return
            }
            this.theme.set(CUSTOM)
        }
        // Docked, so the canvas it changes stays in sight; once. Its code, the colour pickers among its controls, loads
        // when it's first opened.
        this.themeWindow ??= import('../blocks/components/theme-editor-block/theme-window.component').then(({ NgdThemeWindowComponent }) => {
            const opened = this.windowService.open(NgdThemeWindowComponent, {
                title: 'Customise theme',
                initialState: NbWindowState.DOCKED
            })
            opened.onClose.subscribe(() => (this.themeWindow = undefined))
            return opened
        })
    }

    private themeWindow?: Promise<NbWindowRef>

    protected toggleRtl() {
        this.rtl.update((rtl) => !rtl)
    }

    protected setViewport(viewport: NgdViewport) {
        this.viewport.set(viewport)
    }

    /** The shown page on its own, full screen. */
    protected openFullScreen() {
        this.window?.open(this.canvasUrl(), '_blank', 'noopener')
    }
}
