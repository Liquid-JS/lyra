import {
    Component,
    ElementRef,
    OnInit,
    OnDestroy,
    ChangeDetectorRef,
    afterNextRender,
    afterRenderEffect,
    computed,
    effect,
    inject,
    Injector,
    input,
    output,
    signal,
    Signal,
    untracked,
    viewChild
} from '@angular/core'
import { DOCUMENT, Location, NgTemplateOutlet } from '@angular/common'
import { takeUntil } from 'rxjs/operators'
import { Subject } from 'rxjs'
import { FormsModule } from '@angular/forms'
import { NbIconComponent } from '@liquid-js/lyr-core'
import { NgdAnalytics, NgdIframeCommunicatorService } from '../../../@theme/services'
import { NgdExampleView } from '../../enum.example-view'
import { NgdExampleContent } from '../../../docs.model'
import { LIVE_EXAMPLES } from '../../../live-examples/generated/live-examples'
import { NgdPageExamples } from '../../../live-examples/page-examples'
import { NgdExampleTheme, loadExampleTheme } from '../../../live-examples/example-themes'
import { NgdExampleDefaultsDirective } from '../../../live-examples/example-defaults.directive'
import type { NgdCustomTheme } from '../../../live-examples/custom-themes'
import { themeEditorState } from '../theme-editor-block/theme-editor-state'
import { withTrailingSlash } from '../../../@theme/services/trailing-slash-url-serializer'

@Component({
    selector: 'ngd-live-example-block',
    styleUrls: ['./live-example-block.component.scss'],
    templateUrl: './live-example-block.component.html',
    // In the example's theme, with a custom theme's variables, so the block around the example takes its colours too.
    host: {
        '[class]': '\'nb-theme-\' + appliedTheme()',
        '[style]': 'themeStyle()'
    },
    imports: [FormsModule, NbIconComponent, NgTemplateOutlet, NgdExampleDefaultsDirective]
})
export class NgdLiveExampleBlockComponent implements OnInit, OnDestroy {
    private readonly changeDetection = inject(ChangeDetectorRef)
    private readonly location = inject(Location)
    private readonly analytics = inject(NgdAnalytics)
    private readonly communicator = inject(NgdIframeCommunicatorService)
    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef)
    private readonly document = inject(DOCUMENT)
    private readonly injector = inject(Injector)

    readonly iframe = viewChild<ElementRef<HTMLIFrameElement>>('iframe')
    private readonly viewSwitch = viewChild<ElementRef<HTMLButtonElement>>('viewSwitch')
    /**
     * Whether a framed example is near the viewport: each is the app in a frame, so a page's are opened as they come
     * into view, not all at once.
     */
    protected readonly inView = signal(false)
    readonly content = input.required<NgdExampleContent>()
    readonly hasViewSwitch = input<boolean>(false)
    readonly changeView = output<NgdExampleView>()
    /**
     * Shown in the page rather than in a frame, so a prerendered page has its markup: every example that doesn't need
     * a window of its own, e.g. to navigate.
     */
    /** The template showing the page's examples, with their code bundled with the page's (see scripts/docs/pages.ts). */
    protected readonly pageExamples = inject(NgdPageExamples, { optional: true })?.template
    /** Whether the example shows in the page, rather than in a frame. */
    protected readonly inPage = computed(() => LIVE_EXAMPLES.has(this.content().id) && !!this.pageExamples?.())
    /** The Theme Editor's saved themes, which the picker offers after the built-in ones. */
    protected readonly savedThemes = themeEditorState.signal('drafts')
    /** The built-in theme picked, once its variables have loaded. */
    private readonly builtIn = signal<NgdExampleTheme>('default')
    /** The saved theme picked, as it is now: it follows its edits. */
    private readonly custom = signal<Signal<NgdCustomTheme | undefined> | undefined>(undefined)
    protected readonly customTheme = computed(() => this.custom()?.())
    /** The theme the example shows in: a built-in one, or a saved theme's base. */
    protected readonly appliedTheme = computed(() => this.customTheme()?.base ?? this.builtIn())
    /** A saved theme's variables, as custom properties. */
    protected readonly themeStyle = computed(() =>
        Object.fromEntries(Object.entries(this.customTheme()?.variables ?? {}).map(([name, value]) => [`--${name}`, value]))
    )
    /** A saved theme's component defaults. */
    protected readonly themeDefaults = computed(() => this.customTheme()?.defaults ?? {})
    /** The picker's value the example shows, which it goes back to when another doesn't load. */
    private readonly shown = signal('default')

    iframeHeight = 0

    private destroy$ = new Subject<void>()

    themes: Array<{ label: string, value: string }> = [
        { label: 'Default', value: 'default' },
        { label: 'Dark', value: 'dark' },
        { label: 'Cosmic', value: 'cosmic' },
        { label: 'Corporate', value: 'corporate' },
        { label: 'Material light', value: 'material-light' },
        { label: 'Material dark', value: 'material-dark' }
    ]

    currentTheme = 'default'
    loading = true

    get url(): string {
        return this.location.prepareExternalUrl(withTrailingSlash(`example/${this.content().id}`))
    }

    get iframeWindow(): Window | undefined {
        return this.iframe()?.nativeElement.contentWindow ?? undefined
    }

    constructor() {
    // Near the viewport, a screen's height ahead, so an example is ready by the time it's scrolled to. In the browser
    // only: a prerendered page has no frames, as they'd have nothing in them.
        afterNextRender(() => {
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries.some((entry) => entry.isIntersecting)) {
                        this.inView.set(true)
                        observer.disconnect()
                    }
                },
                { rootMargin: '100% 0px' }
            )
            observer.observe(this.element.nativeElement)
            this.destroy$.subscribe(() => observer.disconnect())
        })
        // The frame's address is set once it's there: not bound, as a binding would reload the frame on each change.
        afterRenderEffect(() => {
            const iframe = this.iframe()
            if (iframe && !iframe.nativeElement.src) {
                iframe.nativeElement.src = this.url
            }
        })
        // A saved theme that's deleted leaves the example in the theme it started from, which the picker shows.
        effect(() => {
            const shown = this.shown()
            const id = shown.startsWith('custom:') ? shown.slice('custom:'.length) : undefined
            if (!id || this.savedThemes.loading() || this.savedThemes().some((theme) => theme.id === id)) {
                return
            }
            untracked(() => {
                this.custom.set(undefined)
                this.currentTheme = this.builtIn()
                this.shown.set(this.currentTheme)
                this.changeDetection.markForCheck()
                this.sendTheme()
            })
        })
        // A saved theme's base and fonts, as it's edited: the base's variables load, the fonts link once; and a framed
        // example takes the theme's changes too.
        effect(() => {
            const theme = this.customTheme()
            if (!theme) {
                return
            }
            void loadExampleTheme(this.document, theme.base)
            void import('../../../live-examples/custom-themes').then(({ loadFonts }) => loadFonts(this.document, theme.fonts))
            this.sendTheme()
        })
    }

    ngOnInit() {
        this.communicator.receive<{ height: number }>(this.content().id)
            .pipe(takeUntil(this.destroy$))
            .subscribe((it) => {
                this.iframeHeight = it.height
                this.loading = false
                this.changeDetection.detectChanges()
            })
    }

    ngOnDestroy() {
        this.destroy$.next()
        this.destroy$.complete()
    }

    async switchTheme(value: string) {
        const id = value.startsWith('custom:') ? value.slice('custom:'.length) : undefined
        this.analytics.trackEvent('changeTheme', id ? 'custom' : value)
        // A saved theme with the Theme Editor's code, which loads with the first one picked.
        const custom = id
            ? await import('../../../live-examples/custom-themes').then(({ customTheme }) => customTheme(this.injector, id))
            : undefined
        const base = custom ? custom()?.base : (value as NgdExampleTheme)
        // The example shows in a theme once its variables apply; it keeps its own if they don't load, which the picker
        // then shows again, rather than take the page's.
        const loaded = !!base && (await loadExampleTheme(this.document, base))
        if (this.currentTheme !== value) {
            return
        }
        if (!loaded || !base) {
            this.currentTheme = this.shown()
            this.changeDetection.markForCheck()
            return
        }
        this.shown.set(value)
        this.custom.set(custom)
        this.builtIn.set(base)
        this.sendTheme()
    }

    /** A framed example's theme: the base theme, and a saved theme's changes, or none to drop the last one's. */
    private sendTheme() {
        const frame = this.iframeWindow
        if (this.inPage() || !frame) {
            return
        }
        const custom = this.customTheme()
        this.communicator.send(
            {
                id: this.content().id,
                theme: this.appliedTheme(),
                variables: custom?.variables ?? {},
                defaults: custom?.defaults ?? {},
                fonts: custom?.fonts ?? []
            },
            frame
        )
    }

    /** The theme an example with a theme service of its own shows, e.g. a theme select's choice (see example-theme.ts). */
    protected followExampleTheme(event: Event) {
        const theme = event instanceof CustomEvent && typeof event.detail === 'string' ? event.detail : undefined
        if (!theme || theme === this.currentTheme || !this.themes.some((option) => option.value === theme)) {
            return
        }
        this.currentTheme = theme
        this.changeDetection.markForCheck()
        void this.switchTheme(theme)
    }

    switchToInlineVew() {
        this.changeView.emit(NgdExampleView.INLINE)
    }

    /** Focuses the button that switches to the code, e.g. once the live view is shown by the keyboard. */
    focusViewSwitch() {
        this.viewSwitch()?.nativeElement.focus()
    }
}
