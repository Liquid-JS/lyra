import {
    afterRenderEffect,
    AfterViewInit,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    input,
    OnDestroy,
    PLATFORM_ID,
    Renderer2,
    signal,
    viewChild
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { isPlatformBrowser } from '@angular/common'
import { filter } from 'rxjs/operators'

import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbThemeService } from '../../services/theme.service'
import { NbSpinnerService } from '../../services/spinner.service'
import { NbLayoutDirectionService } from '../../services/direction.service'
import { NbScrollPosition, NbLayoutScrollService } from '../../services/scroll.service'
import { NbLayoutDimensions, NbLayoutRulerService } from '../../services/ruler.service'
import { NB_WINDOW, NB_DOCUMENT } from '../../theme.options'
import { NB_LAYOUT_SCROLL_BLOCK_CLASS, NbOverlayHosts } from '../overlay-hosts'
import { NbRestoreScrollTopHelper } from './restore-scroll-top.service'

/**
 * The page's frame: a header, sidebars, columns and a footer. The components go inside it; it also applies the theme
 * and holds the overlays.
 *
 * @stacked-example(Showcase, layout/layout-showcase.component)
 *
 * ```html
 * <nb-layout>
 *  <nb-layout-header></nb-layout-header>
 *  <nb-layout-footer></nb-layout-footer>
 *  <nb-layout-column></nb-layout-column>
 *  <nb-sidebar></nb-sidebar>
 * </nb-layout>
 * ```
 * ### Installation
 *
 * Import `NbLayoutComponent`, `NbLayoutHeaderComponent`, `NbLayoutColumnComponent` and `NbLayoutFooterComponent` into
 * your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 * The layout is at least as tall as the view port (`layout-min-height`). The page scrolls as a whole by default;
 * with `withScroll`, the layout's own container scrolls instead, so the body has no scrollbar. `windowMode` turns
 * the layout into a floating window, centred under a margin on wide screens, and scrolls inside it.
 *
 * The page's content is in one column, which gets `role="main"`, so that screen readers can go to it directly; a
 * page has a single main landmark, so the layout leaves the choice of column to the page:
 * ```html
 * <nb-layout-column role="main">The page's content.</nb-layout-column>
 * ```
 *
 * Overlays, e.g. dialogs, popovers and toasts, are attached to the layout, so they lie over everything in it. The
 * layout also applies the theme: on a theme change it puts the theme's `nb-theme-<name>` class on the body, which
 * the theme's styles are scoped to. See [Enable Customizable Theme](theme/customization/enable-customizable-theme).
 * @stacked-example(Layout With Footer, layout/layout-w-footer.component)
 *
 * An app that draws under a phone's notch and home bar, with `viewport-fit=cover` in its viewport meta tag, keeps
 * them clear: the header's colour reaches the top of the screen with its bar below the notch, an open drawer and a
 * fixed footer reach its edges with their content clear of them, and the page and toasts stay inside them, also held
 * sideways. The browser gives the insets; a native shell that knows them otherwise sets `--nb-safe-area-top`,
 * `--nb-safe-area-right`, `--nb-safe-area-bottom` and `--nb-safe-area-left`. Without a header, the page starts below
 * the notch itself; a header that holds only an `nb-page-header-outlet` draws no bar on a page without an
 * `nb-page-header`, e.g. a phone app's root page, only the notch's space in its colour.
 *
 * Their own padding shares the insets' space rather than adding to it, as far as the theme's overlaps say: the header's
 * bar's top padding by `header-safe-area-overlap`, a fixed footer's bottom padding by `footer-safe-area-overlap`, an
 * open drawer's by `sidebar-safe-area-overlap`, and a card's bottom padding in a sheet by `card-safe-area-overlap`,
 * each its padding by default, so the content sits just inside the insets. An app that pads one less sets its overlap
 * to that padding at most, e.g. `nb-layout { --footer-padding: 0.5rem 1rem; --footer-safe-area-overlap: 0.5rem; }`,
 * and the header's to the space above its bar's content, e.g. less for a shorter `header-height`. A footer holding a
 * phone's tab bar (`nb-route-tabset` with `appearance="bar"`), which has no padding, keeps the whole inset below it;
 * `footer-tab-bar-safe-area-overlap` is how much of the inset the bar and the space below it may lie over instead,
 * `0px` by default, e.g. the whole home bar for a bar that floats over it, as iOS's does.
 *
 * ```html
 * <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
 * ```
 *
 * With `center`, the columns take the theme's `layout-content-width` and sit in the middle of wider screens:
 *
 * ```html
 * <nb-layout center>
 *   <nb-layout-header>Awesome Company</nb-layout-header>
 *
 *   <nb-layout-column>
 *     Hello World!
 *   </nb-layout-column>
 *
 *   <nb-layout-footer>Contact us</nb-layout-footer>
 * </nb-layout>
 * ```
 *
 * The columns pad the page by `layout-padding` from 992 px wide, `layout-medium-padding` below it and
 * `layout-small-padding` below 768 px, which a column has as `--nb-layout-padding` at the window's width. A page
 * whose blocks run edge to edge, e.g. a hero, gives its column `--nb-layout-column-padding` from the layout, and pads
 * its other sections as the column would have:
 * ```css
 * nb-layout:has(app-home) { --nb-layout-column-padding: 0; }
 * app-home .section { padding: var(--nb-layout-padding); }
 * ```
 *
 * A section that runs edge to edge itself, e.g. a band of colour, pads its content at the sides alone with
 * `--nb-layout-gutter`, the column's side padding at the window's width: `padding-inline: var(--nb-layout-gutter)`.
 * It's `layout-gutter`, `layout-medium-gutter` and `layout-small-gutter`, the side of each padding by default.
 * The header is `header-height` tall, padded by `header-padding` at every width, and the footer by `footer-padding`;
 * a site whose header and footer line up with the page gives them the gutter at the sides:
 * ```css
 * nb-layout { --header-padding: 0 var(--nb-layout-gutter); --footer-padding: 2.5rem var(--nb-layout-gutter) 1.5rem; }
 * ```
 *
 * One layout serves every screen. From `md` up, the header holds the sections as tabs (`nb-route-tabset
 * outlet="false"`) and the actions; below it, `*nbShownBelow` shows a menu button that opens a drawer (`nb-sidebar
 * drawer`), `nb-actions collapse="menu"` folds the actions into a menu, and the sections are a tab bar along the bottom
 * (`appearance="bar"` in a fixed footer):
 * @stacked-example(Adaptive, layout/layout-adaptive.component)
 *
 * ### Page transitions
 *
 * With `withNbPageTransitions` in the router's features, the pages give way to each other as an app's do, with the
 * browser's View Transitions:
 * ```ts
 * provideRouter(routes, withNbPageTransitions({ transition: 'slide' }))
 * ```
 * `transition`, or the theme's `page-transition` without one, is `slide`, the new page sliding in from the end over
 * the one under it, which moves back by `page-transition-slide-parallax` (0 for none) and darkens by
 * `page-transition-slide-shade`, as a phone's do; `rise`, the new page rising by `page-transition-rise-offset` as it
 * fades in; `zoom`, the new page growing from `page-transition-zoom-scale` as the old one fades out, as a Windows app's
 * do; `fade`; or `none`, as on a Mac. A page under the current one's path, e.g. `/projects/12` from `/projects`, comes
 * forward, and going up plays the transition back; `direction` decides where the paths don't tell. Another top-level
 * section, e.g. from a tab bar, switches at once, or cross-fades with `switch: 'fade'`, and never slides. The motion
 * mirrors in a right-to-left page, and with reduced motion pages change at once, as they do where the browser has no
 * View Transitions.
 *
 * The outermost layout's columns move, with the page, over the layout's background colour, which the columns have; its
 * header and footer stay above them, what changes in them, e.g. the page's header in an `nb-page-header-outlet`,
 * cross-fading in `page-transition-fade-duration`. While a transition plays, the browser draws the header and the
 * footer from images of their own, so a translucent bar's backdrop blur doesn't blur the page moving under it until it
 * ends; a `view-transition-name` an app gives a bar itself stops its blur at all times, as a named element is a
 * backdrop root.
 *
 * A navigation that doesn't animate still waits a frame for the browser to capture the page; a transition takes the
 * page's pointer events while it plays, for `page-transition-duration`.
 * @playground
 * ```html
 * <nb-layout>
 *   <nb-layout-header>Header</nb-layout-header>
 *   <nb-sidebar>Sidebar</nb-sidebar>
 *   <nb-layout-column>The page's content.</nb-layout-column>
 *   <nb-layout-footer>Footer</nb-layout-footer>
 * </nb-layout>
 * ```
 * @styles
 *
 * layout-background-color:
 * layout-text-color:
 * layout-text-font-family:
 * layout-text-font-size:
 * layout-text-font-weight:
 * layout-text-line-height:
 * layout-min-height:
 * layout-content-width:
 * layout-window-mode-min-width:
 * layout-window-mode-background-color:
 * layout-window-mode-padding-top:
 * layout-window-shadow:
 * layout-padding:
 * layout-medium-padding:
 * layout-small-padding:
 * layout-scrollbar-background-color:
 * layout-scrollbar-color:
 * layout-scrollbar-width:
 * page-transition:
 * page-transition-duration:
 * page-transition-easing:
 * page-transition-fade-duration:
 * page-transition-slide-offset:
 * page-transition-slide-parallax:
 * page-transition-slide-shade:
 * page-transition-slide-opacity:
 * page-transition-rise-offset:
 * page-transition-zoom-scale:
 */
@Component({
    selector: 'nb-layout',
    styleUrls: ['./layout.component.scss'],
    templateUrl: './layout.component.html',
    host: {
        '[class.window-mode]': 'windowMode()',
        '[class.with-scroll]': 'withScrollValue()',
        '[class.with-subheader]': 'withSubheader()',
        '(window:scroll)': 'onScroll($event)',
        '(window:resize)': 'onResize($event)'
    }
})
export class NbLayoutComponent implements AfterViewInit, OnDestroy {
    protected readonly destroyRef = inject(DestroyRef)
    protected readonly themeService = inject(NbThemeService)
    protected readonly spinnerService = inject(NbSpinnerService)
    protected readonly elementRef = inject(ElementRef)
    protected readonly renderer = inject(Renderer2)
    protected readonly window = inject(NB_WINDOW)
    protected readonly document = inject(NB_DOCUMENT)
    protected readonly platformId = inject(PLATFORM_ID)
    protected readonly layoutDirectionService = inject(NbLayoutDirectionService)
    protected readonly scrollService = inject(NbLayoutScrollService)
    protected readonly rulerService = inject(NbLayoutRulerService)
    protected readonly scrollTop = inject(NbRestoreScrollTopHelper)
    protected readonly overlayHosts = inject(NbOverlayHosts)

    protected scrollBlockClass = NB_LAYOUT_SCROLL_BLOCK_CLASS
    protected isScrollBlocked = false
    protected scrollableContainerOverflowOldValue = ''
    protected layoutPaddingOldValue?: { left: string, right: string }

    /** The columns take the theme's `layout-content-width` and sit in the middle of wider screens. */
    readonly center = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * The layout, with its sidebars and fixed header, floats like a window: centred, with a margin above it, on
     * screens wider than the theme's `$layout-window-mode-max-width`. The layout scrolls inside, as with `withScroll`.
     */
    readonly windowMode = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** The layout's own container scrolls, rather than the page; `windowMode` implies it. */
    readonly withScroll = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Scrolls to the top when the router navigates to another path; on by default. A navigation with
     * `scroll: 'manual'`, e.g. from a `routerLink` with `scroll="manual"`, keeps its place, as the router's own
     * scrolling does. Where the window scrolls rather than the layout, the router's `withInMemoryScrolling` with a
     * `scrollPositionRestoration` already scrolls to the top or back to where a page was, and this can be off.
     */
    readonly restoreScrollTop = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /**
     * Whether the scrollbars are on the layout: with `withScroll`, or in window mode.
     */
    readonly withScrollValue = computed(() => this.withScroll() || this.windowMode())

    /**
     * Whether the layout has a subheader, which `nb-layout-header` sets.
     */
    readonly withSubheader = signal(false)

    readonly scrollableContainerRef = viewChild.required('scrollableContainer', { read: ElementRef<HTMLElement> })

    readonly layoutContainerRef = viewChild.required('layoutContainer', { read: ElementRef<HTMLElement> })

    constructor() {
        this.registerAsOverlayContainer()

        this.themeService
            .onThemeChange()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((theme) => {
                const body = this.document.getElementsByTagName('body')[0]
                // Every other theme's class, not just the previous one's: a theme changed while no layout was on the page,
                // e.g. between one route's layout and the next, left its class behind.
                const current = `nb-theme-${theme.name}`
                Array.from(body.classList)
                    .filter((name) => name.startsWith('nb-theme-') && name !== current)
                    .forEach((name) => this.renderer.removeClass(body, name))
                this.renderer.addClass(body, current)
            })

        this.themeService
            .onAppendLayoutClass()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((className: string) => {
                this.renderer.addClass(this.elementRef.nativeElement, className)
            })

        this.themeService
            .onRemoveLayoutClass()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((className: string) => {
                this.renderer.removeClass(this.elementRef.nativeElement, className)
            })

        // Hides the global spinner once the loaders the app registered are done, or one fails, which is reported here as
        // nothing else waits for them.
        this.spinnerService.load().catch((error: unknown) => console.error(error))

        this.rulerService
            .onGetDimensions()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(({ listener }) => {
                listener.next(this.getDimensions())
                listener.complete()
            })

        this.scrollService
            .onGetPosition()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(({ listener }) => {
                listener.next(this.getScrollPosition())
                listener.complete()
            })

        this.scrollTop
            .shouldRestore()
            .pipe(
                filter(() => this.restoreScrollTop()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => {
                this.scroll(0, 0)
            })

        this.scrollService
            .onScrollableChange()
            .pipe(
                filter(() => this.withScrollValue()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((scrollable: boolean) => {
                // The layout's container scrolls, so the layout blocks it in place of the CDK's block scroll strategy
                // (NbBlockScrollStrategyAdapter), which would position the html element.
                if (scrollable) {
                    this.enableScroll()
                } else {
                    this.blockScroll()
                }
            })

        if (this.window) {
            // The initial width, which the breakpoint changes build on.
            this.themeService.changeWindowWidth(this.window.innerWidth)
        }
    }

    ngAfterViewInit() {
        this.layoutDirectionService
            .onDirectionChange()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((direction) => (this.document.dir = direction))

        this.scrollService
            .onManualScroll()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(({ x, y }) => this.scroll(x, y))
    }

    ngOnDestroy() {
        this.unregisterAsOverlayContainer()
    }

    onScroll($event: Event) {
        this.scrollService.fireScrollChange($event)
    }

    onResize(event: Event) {
        this.themeService.changeWindowWidth((event.target as Window).innerWidth)
    }

    /** The client and scroll size of what scrolls: the layout's container with `withScroll`, the document otherwise. */
    getDimensions(): NbLayoutDimensions {
        let clientWidth
        let clientHeight
        let scrollWidth
        let scrollHeight = 0
        if (this.withScrollValue()) {
            const container = this.scrollableContainerRef().nativeElement
            clientWidth = container.clientWidth
            clientHeight = container.clientHeight
            scrollWidth = container.scrollWidth
            scrollHeight = container.scrollHeight
        } else {
            const { documentElement, body } = this.document
            clientWidth = documentElement.clientWidth || body.clientWidth
            clientHeight = documentElement.clientHeight || body.clientHeight
            scrollWidth = documentElement.scrollWidth || body.scrollWidth
            scrollHeight = documentElement.scrollHeight || body.scrollHeight
        }

        return {
            clientWidth,
            clientHeight,
            scrollWidth,
            scrollHeight
        }
    }

    /** The scroll position of what scrolls: the layout's container with `withScroll`, the window otherwise. */
    getScrollPosition(): NbScrollPosition {
        if (!isPlatformBrowser(this.platformId)) {
            return { x: 0, y: 0 }
        }

        if (this.withScrollValue()) {
            const container = this.scrollableContainerRef().nativeElement
            return { x: container.scrollLeft, y: container.scrollTop }
        }

        const documentRect = this.document.documentElement.getBoundingClientRect()

        const x =
            -documentRect.left ||
            this.document.body.scrollLeft ||
            this.window?.scrollX ||
            this.document.documentElement.scrollLeft ||
            0

        const y =
            -documentRect.top ||
            this.document.body.scrollTop ||
            this.window?.scrollY ||
            this.document.documentElement.scrollTop ||
            0

        return { x, y }
    }

    protected registerAsOverlayContainer() {
        this.overlayHosts.add(this.elementRef.nativeElement)
    }

    protected unregisterAsOverlayContainer() {
        this.overlayHosts.remove(this.elementRef.nativeElement)
    }

    private scroll(x?: number, y?: number) {
        const { x: currentX, y: currentY } = this.getScrollPosition()
        x = x == null ? currentX : x
        y = y == null ? currentY : y

        if (!isPlatformBrowser(this.platformId)) {
            return
        }
        if (this.withScrollValue()) {
            const scrollable = this.scrollableContainerRef().nativeElement
            if (scrollable.scrollTo) {
                scrollable.scrollTo(x, y)
            } else {
                scrollable.scrollLeft = x
                scrollable.scrollTop = y
            }
        } else {
            this.window?.scrollTo(x, y)
        }
    }

    // The layout blocks its own scrollable container when the block scroll strategy asks, through NbLayoutScrollService;
    // only the layout knows that container.
    protected blockScroll() {
        if (this.isScrollBlocked) {
            return
        }

        this.isScrollBlocked = true

        this.renderer.addClass(this.document.documentElement, this.scrollBlockClass)

        const scrollableContainerElement = this.scrollableContainerRef().nativeElement
        const layoutElement = this.layoutContainerRef().nativeElement

        const layoutWithScrollWidth = layoutElement.clientWidth
        this.scrollableContainerOverflowOldValue = scrollableContainerElement.style.overflow
        scrollableContainerElement.style.overflow = 'hidden'
        const layoutWithoutScrollWidth = layoutElement.clientWidth
        const scrollWidth = layoutWithoutScrollWidth - layoutWithScrollWidth

        if (!scrollWidth) {
            return
        }

        this.layoutPaddingOldValue = {
            left: layoutElement.style.paddingLeft,
            right: layoutElement.style.paddingRight
        }

        if (this.layoutDirectionService.isLtr()) {
            layoutElement.style.paddingRight = `${scrollWidth}px`
        } else {
            layoutElement.style.paddingLeft = `${scrollWidth}px`
        }
    }

    private enableScroll() {
        if (this.isScrollBlocked) {
            this.isScrollBlocked = false

            this.renderer.removeClass(this.document.documentElement, this.scrollBlockClass)
            this.scrollableContainerRef().nativeElement.style.overflow = this.scrollableContainerOverflowOldValue

            if (this.layoutPaddingOldValue) {
                const layoutElement = this.layoutContainerRef().nativeElement
                layoutElement.style.paddingLeft = this.layoutPaddingOldValue.left
                layoutElement.style.paddingRight = this.layoutPaddingOldValue.right
                this.layoutPaddingOldValue = undefined
            }
        }
    }
}

/**
 * A column of the layout's content, between the sidebars; a layout can have any number. The columns share the width
 * in the order they're written, in the page's direction; `start` moves one to the start edge, `left` to the left
 * edge whatever the direction:
 *
 * @stacked-example(Column Left, layout/layout-column-left.component)
 */
@Component({
    selector: 'nb-layout-column',
    template: '<ng-content />',
    host: {
        '[class.left]': 'left() && !start()',
        '[class.start]': 'start()'
    }
})
export class NbLayoutColumnComponent {
    /** Moves the column to the left edge, whatever the direction of the page; `start` takes precedence. */
    readonly left = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Moves the column to the start edge: the left in a left to right page, the right in a right to left one. */
    readonly start = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })
}

/**
 * The page's header, above the columns and sidebars. A `fixed` header stays at the top of the view port while the
 * page scrolls, and the sidebars start below it:
 *
 * @stacked-example(Fixed Header, layout/layout-fixed-header.component)
 *
 * A `subheader` header sits beside the sidebar, above the columns, rather than above the sidebar:
 * ```html
 * <nb-layout-header subheader></nb-layout-header>
 * ```
 * @stacked-example(Subheader, layout/layout-sidebar-subheader.component)
 * The sidebar then has no shadow, and the header can't be `fixed`.
 *
 * A layout can have both, a fixed header and a subheader:
 * @stacked-example(Header and subheader, layout/layout-subheader.component)
 *
 * A header in a dark colour or the brand's, by `header-background-color` and `header-text-color`, needs its controls
 * drawn light: `status="control"` on its buttons, route tabs and other controls, as on any coloured surface.
 *
 * A routed page puts its title and actions into the header with an `nb-page-header`, where the header has an
 * `nb-page-header-outlet`, e.g. a desktop app's toolbar or a phone's navigation bar, in a `fixed` header, which stays
 * as the page scrolls, and which the macOS look lays beside a sidebar that runs to the top. A subheader scrolls with
 * the page, unless a look keeps it at the top, as the GNOME look does.
 *
 * In a desktop app that draws its page over its title bar, e.g. Electron's `titleBarOverlay` or an installed web app's
 * window controls overlay, a top header's bar starts beside the window controls, and moves the window as a title bar
 * does, its links, buttons and fields still working. A subheader, beside a sidebar that runs to the top as a Mac app's
 * does, moves it too, and so does that sidebar's header, under the controls at the start. Where the page isn't told where the controls are, e.g. with
 * Tauri's overlay title bar, the app sets the title bar's area beside them, as `env(titlebar-area-*)` would:
 * ```css
 * nb-layout { --nb-titlebar-area-x: 78px; }
 * ```
 * @styles
 *
 * header-background-color:
 * header-text-color:
 * header-text-font-family:
 * header-text-font-size:
 * header-text-font-weight:
 * header-text-line-height:
 * header-height:
 * header-padding:
 * header-safe-area-overlap:
 * header-shadow:
 */
@Component({
    selector: 'nb-layout-header',
    templateUrl: './layout-header.component.html',
    host: {
        '[class.fixed]': 'fixedValue()',
        '[class.subheader]': 'subheader()',
        '[class.window-controls-overlay]': 'windowControlsOverlay()'
    }
})
export class NbLayoutHeaderComponent {
    private readonly layout = inject(NbLayoutComponent)
    private readonly window = inject(NB_WINDOW)

    /** Whether a desktop app's window controls lie over the page, e.g. Electron's `titleBarOverlay`. */
    protected readonly windowControlsOverlay = signal(false)

    /** The header stays at the top of the view port while the page scrolls. */
    readonly fixed = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** The header sits beside the sidebar, above the columns; it can't be `fixed`, and the sidebar loses its shadow. */
    readonly subheader = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** A subheader can't be fixed; the `fixed` input is kept, so it applies again when `subheader` is turned off. */
    readonly fixedValue = computed(() => this.fixed() && !this.subheader())

    constructor() {
        effect(() => this.layout.withSubheader.set(this.subheader()))

        const overlay = isPlatformBrowser(inject(PLATFORM_ID))
            ? (this.window?.navigator as { windowControlsOverlay?: EventTarget & { visible: boolean } } | undefined)?.windowControlsOverlay
            : undefined
        if (overlay) {
            const update = () => this.windowControlsOverlay.set(overlay.visible)
            update()
            overlay.addEventListener('geometrychange', update)
            inject(DestroyRef).onDestroy(() => overlay.removeEventListener('geometrychange', update))
        }
    }
}

/**
 * The page's footer, under the columns, beside the sidebars. A `fixed` footer stays at the bottom of the view port
 * while the columns scroll past it, clear of a phone's home bar, e.g. with a phone's navigation in it, shown only on
 * narrow screens with `*nbShownBelow`:
 *
 * ```html
 * <nb-layout-footer fixed *nbShownBelow="'md'">
 *   <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
 * </nb-layout-footer>
 * ```
 *
 * A bar shown above a phone's tab bar on every tab, e.g. a song in progress, is an `nbTabBarAccessory` before the tab
 * bar in the footer, which stacks the two.
 *
 * A fixed footer's height is `--nb-layout-footer-height` on the layout, for what the page fixes above it, e.g. a
 * booking bar over a phone's tab bar: `bottom: var(--nb-layout-footer-height, 0px)`. It follows the footer's size, and
 * goes with the footer. Toasts at the bottom of the screen show above it.
 *
 * @styles
 *
 * footer-background-color:
 * footer-text-color:
 * footer-text-font-family:
 * footer-text-font-size:
 * footer-text-font-weight:
 * footer-text-line-height:
 * footer-text-highlight-color:
 * footer-padding:
 * footer-safe-area-overlap:
 * footer-tab-bar-safe-area-overlap:
 * footer-divider-color:
 * footer-divider-style:
 * footer-divider-width:
 * footer-shadow:
 */
@Component({
    selector: 'nb-layout-footer',
    templateUrl: './layout-footer.component.html',
    host: {
        '[class.fixed]': 'fixed()'
    }
})
export class NbLayoutFooterComponent {
    /** The footer stays at the bottom of the view port while the columns scroll past it. */
    readonly fixed = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    constructor() {
        // A fixed footer's height, on the layout, for what the page fixes above it.
        const element: HTMLElement = inject(ElementRef).nativeElement
        afterRenderEffect((onCleanup) => {
            const layout = element.closest('nb-layout') as HTMLElement | null
            if (!this.fixed() || !layout || typeof ResizeObserver === 'undefined') {
                return
            }
            const publish = () => layout.style.setProperty('--nb-layout-footer-height', `${element.offsetHeight}px`)
            const observer = new ResizeObserver(publish)
            observer.observe(element)
            publish()
            onCleanup(() => {
                observer.disconnect()
                layout.style.removeProperty('--nb-layout-footer-height')
            })
        })
    }
}
