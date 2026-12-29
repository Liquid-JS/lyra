import { DOCUMENT } from '@angular/common'
import {
    afterRenderEffect,
    Component,
    computed,
    effect,
    ElementRef,
    forwardRef,
    inject,
    input,
    linkedSignal,
    model,
    output,
    signal,
    untracked
} from '@angular/core'
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router } from '@angular/router'
import { combineLatest, fromEvent, merge, Observable } from 'rxjs'
import { filter, map } from 'rxjs/operators'

import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbThemeService } from '../../services/theme.service'
import { NbMediaBreakpoint } from '../../services/breakpoints.service'
import { enableTransitionsAfterRender } from '../shared/transition'
import { nbSwipeToDismiss } from '../shared/swipe-to-dismiss'
import { nbSwipeFromEdge } from '../shared/swipe-across'
import { NbEscapeStack } from '../escape-stack'
import { NB_MENU_PARENT } from '../menu-parent'
import { NbSidebarService, getSidebarState$, getSidebarResponsiveState$ } from './sidebar.service'

export type NbSidebarState = 'expanded' | 'collapsed' | 'compacted'
export type NbSidebarResponsiveState = 'mobile' | 'tablet' | 'pc'

/**
 * The top of a sidebar, outside its scrolling content. It's a block, which an app's CSS can make a row, e.g.
 * `nb-sidebar-header { display: flex; }`.
 */
@Component({
    selector: 'nb-sidebar-header',
    template: ' <ng-content /> ',
    // Without specificity, so any rule of the app's wins.
    styles: ':where(:host) { display: block; }'
})
export class NbSidebarHeaderComponent {}

/**
 * The bottom of a sidebar, outside its scrolling content. It's a block, which an app's CSS can make a row, e.g.
 * `nb-sidebar-footer { display: flex; }`.
 */
@Component({
    selector: 'nb-sidebar-footer',
    template: ' <ng-content /> ',
    // Without specificity, so any rule of the app's wins; at the sidebar's bottom, below what its content leaves.
    styles: ':where(:host) { display: block; margin-top: auto; }'
})
export class NbSidebarFooterComponent {}

/**
 * A sidebar of the layout, e.g. for a menu, that expands, compacts or collapses.
 *
 * @stacked-example(Showcase, sidebar/sidebar-showcase.component)
 *
 * ### Installation
 *
 * Import `NbSidebarComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbSidebarComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * and add `provideNbSidebar()` to the application providers:
 * ```ts
 * bootstrapApplication(AppComponent, {
 *   providers: [provideNbSidebar()],
 * });
 * ```
 *
 * ### Usage
 *
 * The sidebar is placed on the start edge of the layout by default: on the left in a left to right document and on
 * the right in a right to left one. `end` places it on the other edge, and `left` or `right` on that side whatever
 * the direction. A `fixed` sidebar lies over the content; otherwise it pushes the content aside.
 *
 * It has three states, `expanded`, `collapsed` and `compacted` (icons only), set with `state` or through
 * `NbSidebarService`. Its content stays in place while the page scrolls (`containerFixed`).
 * @stacked-example(Compacted Sidebar, sidebar/sidebar-compacted.component)
 *
 * A `responsive` sidebar follows the screen size: it compacts on the `compactedBreakpoints`, collapses on the
 * `collapsedBreakpoints`, and expands again on the larger ones. A page rendered on the server shows it so from the
 * start, before the app knows the window's width, by the default media breakpoints, so it doesn't move as the app
 * takes over.
 *
 * With a `subheader` header, the header sits beside the sidebar rather than above it:
 * ```html
 * <nb-layout-header subheader></nb-layout-header>
 * ```
 * @stacked-example(Subheader, layout/layout-sidebar-subheader.component)
 * The sidebar then has no shadow, and the header can't be `fixed`.
 *
 * A sidebar that overlays the content, as a `fixed` or a responsive one does on smaller screens, can close itself
 * when it's expanded: `closeOnNavigation` closes it when the router navigates or a link or an action in it is picked,
 * e.g. a menu item that opens a dialog, and
 * `closeOnOutsideClick` when the user clicks outside it. It then compacts on tablets and collapses otherwise. A
 * click that expands the sidebar, e.g. on a toggle button in the header, doesn't close it. Either also closes it on
 * Escape, giving the focus back to what had it as it opened, as a drawer does, e.g. a phone's menu under a `fixed`
 * header.
 *
 * A `drawer` lies over the page and its header while it's expanded, from the top of the screen, with a backdrop that
 * closes it, as a phone's menu does: a `fixed`
 * one whenever it's expanded, e.g. a phone's alone, toggled from its header; a `responsive` one on its collapsed
 * breakpoints. Escape closes it too, giving the focus back to what had it as it opened, e.g. its toggle, and so does a
 * swipe back toward its side on a touch screen. With `swipeToOpen`, a swipe in from the screen's edge on its side opens
 * it, too.
 * ```html
 * <nb-sidebar *nbShownBelow="'md'" fixed drawer state="collapsed" tag="drawer" closeOnNavigation>
 *   <nb-sidebar-header><nb-user name="Jane Doe" title="Designer" /></nb-sidebar-header>
 *   <nb-menu [items]="account" />
 * </nb-sidebar>
 * ```
 * @stacked-example(Closing an overlaying sidebar, sidebar/sidebar-close.component)
 *
 * A menu in the sidebar takes its colours from the `sidebar-menu-*` variables, e.g. for a dark sidebar beside a light
 * page, while menus elsewhere, such as context menus, keep the `menu-*` ones. Each is the matching `menu-*` colour
 * unless a theme sets it. In the sidebar, `sidebar-menu-item-hover-text-color` is also the hover colour of icons and
 * of submenu items, `sidebar-menu-item-selected-text-color` the selected item's icon and submenu item colour,
 * `sidebar-menu-item-focus-background-color` the submenu items' focus background, `sidebar-menu-item-highlight-color`
 * the selected item's bar and `sidebar-menu-item-divider-color` the dividers' colour. In CSS, set them as the
 * sidebar's, e.g. `--sidebar-menu-text-color`, as the sidebar gives its menu's `--menu-*` colours from them.
 *
 * Its rows are the menu's too, unless a theme sets `sidebar-menu-item-padding` and `sidebar-menu-item-border-radius`,
 * and `sidebar-menu-items-padding` and `sidebar-menu-items-gap` put room around them and between them, e.g. for rows
 * inset from the sidebar's edges with rounded corners, as a compact navigation pane draws them. The other `menu-*`
 * variables, such as fonts and submenu backgrounds, are shared by every menu; set them on the sidebar's menu in CSS to
 * change them there alone, e.g. `nb-sidebar nb-menu { --menu-item-icon-end-margin: 0.75rem; }`.
 *
 * Its header is padded by `sidebar-header-padding`, the sidebar's padding unless a theme sets it, at least
 * `sidebar-header-height` high, with a `sidebar-header-divider-*` line under it. Set them on the sidebar in CSS for a
 * header of the app's own, e.g. one that fills it as the layout's header does:
 * `nb-sidebar.drawer { --sidebar-header-padding: 0; --sidebar-header-divider-width: 0; }`. Its footer is padded by
 * `sidebar-footer-padding`, the sidebar's padding too unless a theme sets it, at least `sidebar-footer-height` high.
 * @additional-example(Right Sidebar, sidebar/sidebar-right.component)
 * @additional-example(Fixed Sidebar, sidebar/sidebar-fixed.component)
 * @playground
 * ```html
 * <nb-layout>
 *   <nb-sidebar>Sidebar</nb-sidebar>
 *   <nb-layout-column>The page's content.</nb-layout-column>
 * </nb-layout>
 * ```
 * @styles
 *
 * sidebar-background-color:
 * sidebar-drawer-backdrop-color:
 * sidebar-text-color:
 * sidebar-text-font-family:
 * sidebar-text-font-size:
 * sidebar-text-font-weight:
 * sidebar-text-line-height:
 * sidebar-height:
 * sidebar-width:
 * sidebar-width-compact:
 * sidebar-transition-duration:
 * sidebar-padding:
 * sidebar-safe-area-overlap:
 * sidebar-header-padding:
 * sidebar-header-height:
 * sidebar-header-divider-color:
 * sidebar-header-divider-style:
 * sidebar-header-divider-width:
 * sidebar-footer-padding:
 * sidebar-footer-height:
 * sidebar-shadow:
 * sidebar-menu-item-highlight-color:
 * sidebar-menu-text-color:
 * sidebar-menu-group-text-color:
 * sidebar-menu-item-icon-color:
 * sidebar-menu-item-hover-background-color:
 * sidebar-menu-item-hover-text-color:
 * sidebar-menu-item-focus-background-color:
 * sidebar-menu-item-selected-background-color:
 * sidebar-menu-item-selected-text-color:
 * sidebar-menu-item-divider-color:
 * sidebar-menu-submenu-text-color:
 * sidebar-menu-item-padding:
 * sidebar-menu-item-border-radius:
 * sidebar-menu-items-padding:
 * sidebar-menu-items-gap:
 * sidebar-scrollbar-background-color:
 * sidebar-scrollbar-color:
 * sidebar-scrollbar-width:
 */
@Component({
    selector: 'nb-sidebar',
    styleUrls: ['./sidebar.component.scss'],
    templateUrl: './sidebar.component.html',
    // Its menus ask it before a submenu opens or closes.
    providers: [{ provide: NB_MENU_PARENT, useExisting: forwardRef(() => NbSidebarComponent) }],
    host: {
        '[class.fixed]': 'isFixed()',
        '[class.right]': "side() === 'right'",
        '[class.left]': "side() === 'left'",
        '[class.start]': "side() === 'start'",
        '[class.end]': "side() === 'end'",
        '[class.expanded]': 'expanded()',
        '[class.collapsed]': 'collapsed()',
        '[class.compacted]': 'compacted()',
        '[class.drawer]': 'drawerOpen()',
        '[attr.data-compacted-on]': 'beforeWidth(compactedBreakpoints())',
        '[attr.data-collapsed-on]': 'beforeWidth(collapsedBreakpoints())'
    }
})
export class NbSidebarComponent {
    private readonly sidebarService = inject(NbSidebarService)
    private readonly themeService = inject(NbThemeService)
    private readonly element = inject(ElementRef)
    private readonly document = inject(DOCUMENT)
    private readonly escapeStack = inject(NbEscapeStack)
    private readonly router = inject(Router, { optional: true })

    protected readonly responsiveState = signal<NbSidebarResponsiveState>('pc')
    /** Whether a responsive sidebar has had the window's width, which the server doesn't know. */
    private readonly widthKnown = signal(false)

    /** Places the sidebar on the right, whatever the direction of the page. */
    readonly right = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Places the sidebar on the left, whatever the direction of the page. */
    readonly left = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Places the sidebar on the start edge of the layout, as it is by default; takes precedence over the others. */
    readonly start = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Places the sidebar on the end edge of the layout. */
    readonly end = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** The sidebar lies over the layout's content instead of pushing it aside. */
    readonly fixed = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * The sidebar's content stays in place while the page scrolls. A responsive sidebar is also `fixed` on its
     * compacted breakpoints while this is on.
     */
    readonly containerFixed = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /** The state; `expanded` by default. The sidebar changes it too, on toggles, breakpoints and closing. */
    readonly state = model<NbSidebarState>('expanded')

    /**
     * The sidebar follows the screen size: it compacts on the `compactedBreakpoints`, collapses on the
     * `collapsedBreakpoints` and expands on the larger ones, lying over the content on the smaller ones. Turning it
     * off expands the sidebar.
     */
    readonly responsive = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Tells the sidebars apart in `NbSidebarService` when a page has several: a call with a tag reaches the sidebar
     * with that tag, and the sidebars without one.
     */
    readonly tag = input<string>()

    /** The breakpoints a `responsive` sidebar compacts on, by name. */
    readonly compactedBreakpoints = input<string[]>(['xs', 'is', 'sm', 'md', 'lg'])

    /** The breakpoints a `responsive` sidebar collapses on, by name. */
    readonly collapsedBreakpoints = input<string[]>(['xs', 'is'])

    /**
     * Closes the sidebar when the router navigates or a link in it is picked, while it's expanded over the content.
     */
    readonly closeOnNavigation = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Closes the sidebar when the user clicks outside it, while it's expanded over the content.
     */
    readonly closeOnOutsideClick = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Emits when a `responsive` sidebar moves to another kind of screen: `mobile` on the collapsed breakpoints,
     * `tablet` on the compacted ones, `pc` on the rest.
     */
    readonly responsiveStateChange = output<NbSidebarResponsiveState>()

    /**
     * The side the sidebar is placed on: `start` unless an input says otherwise.
     */
    readonly side = computed<'left' | 'right' | 'start' | 'end'>(() => {
        if (this.start()) {
            return 'start'
        }
        if (this.end()) {
            return 'end'
        }
        if (this.right()) {
            return 'right'
        }
        return this.left() ? 'left' : 'start'
    })

    /**
     * Whether the sidebar is fixed: the `fixed` input, until a responsive sidebar changes it on a breakpoint.
     */
    readonly isFixed = linkedSignal(() => this.fixed())

    readonly expanded = computed(() => this.state() === 'expanded')

    /**
     * Expanded, it's a drawer: over the page, with a backdrop that closes it; a `responsive` one on its collapsed
     * breakpoints alone.
     */
    readonly drawer = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Whether a touch that starts at the screen's edge on the drawer's side and swipes inward opens a collapsed drawer,
     * as many phone apps' menus open. In Safari, a swipe in from the left edge also goes back a page, so a drawer on the
     * left opens this way best in an app added to the home screen. Android's gesture navigation takes a swipe from
     * either edge as its back gesture, so there it doesn't open the drawer, in the browser or an app.
     */
    readonly swipeToOpen = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Whether it's expanded over the content now, and closes itself on navigation or an outside click. */
    protected readonly closesOverlay = computed(() => this.isFixed() && this.expanded() && (this.closeOnNavigation() || this.closeOnOutsideClick()))

    /** Whether it's open as a drawer now. */
    readonly drawerOpen = computed(
        () => this.drawer() && this.expanded() && (this.responsive() ? this.responsiveState() === 'mobile' : this.isFixed())
    )
    readonly collapsed = computed(() => this.state() === 'collapsed')
    readonly compacted = computed(() => this.state() === 'compacted')

    constructor() {
    // The width animates between states, but not into the state the sidebar first renders with.
        enableTransitionsAfterRender(this.element.nativeElement)

        const forThisSidebar = <T extends { tag?: string }>({ tag }: T) => !this.tag() || this.tag() === tag

        this.sidebarService
            .onToggle()
            .pipe(filter(forThisSidebar), takeUntilDestroyed())
            .subscribe(({ compact }) => this.toggle(compact))

        this.sidebarService
            .onExpand()
            .pipe(filter(forThisSidebar), takeUntilDestroyed())
            .subscribe(() => this.expand())

        this.sidebarService
            .onCollapse()
            .pipe(filter(forThisSidebar), takeUntilDestroyed())
            .subscribe(() => this.collapse())

        this.sidebarService
            .onCompact()
            .pipe(filter(forThisSidebar), takeUntilDestroyed())
            .subscribe(() => this.compact())

        getSidebarState$
            .pipe(filter(forThisSidebar), takeUntilDestroyed())
            .subscribe(({ observer }) => observer.next(this.state()))

        getSidebarResponsiveState$
            .pipe(filter(forThisSidebar), takeUntilDestroyed())
            .subscribe(({ observer }) => observer.next(this.responsiveState()))

        // Turning `responsive` off expands the sidebar.
        let wasResponsive = false
        effect(() => {
            const responsive = this.responsive()
            if (wasResponsive && !responsive) {
                untracked(() => this.expand())
            }
            wasResponsive = responsive
        })

        this.subscribeToMediaQueryChange()

        // An open drawer closes on Escape, as overlays do, giving the focus back to where it was as the drawer opened, and
        // so does an expanded one over the content that closes itself otherwise too, e.g. a phone's menu.
        afterRenderEffect((onCleanup) => {
            const drawer = this.drawerOpen()
            if (!drawer && !this.closesOverlay()) {
                return
            }
            const host = this.element.nativeElement as HTMLElement
            const opener = this.document.activeElement as HTMLElement | null
            const escape = this.escapeStack.add(() => {
                const focusInside = host.contains(this.document.activeElement)
                if (drawer) {
                    this.collapse()
                } else {
                    this.closeOverlay()
                }
                if (focusInside && opener?.isConnected && !host.contains(opener)) {
                    opener.focus()
                }
            })
            onCleanup(() => escape.remove())
        })

        // A collapsed drawer opens with a swipe in from its edge, while it'd open as a drawer, over the page.
        afterRenderEffect((onCleanup) => {
            if (!this.swipeToOpen() || !this.drawer() || this.expanded() || (this.responsive() ? this.responsiveState() !== 'mobile' : !this.isFixed())) {
                return
            }
            const host = this.element.nativeElement as HTMLElement
            const edge = () => {
                const side = this.side()
                const rtl = getComputedStyle(host).direction === 'rtl'
                return side === 'left' || side === 'right' ? side : (side === 'start') !== rtl ? 'left' : 'right'
            }
            onCleanup(nbSwipeFromEdge(this.document, edge, () => this.expand()))
        })

        // An open drawer is swiped back toward its side to close, its backdrop fading as it goes.
        afterRenderEffect((onCleanup) => {
            if (!this.drawerOpen()) {
                return
            }
            const host = this.element.nativeElement as HTMLElement
            const panel = host.querySelector<HTMLElement>(':scope > .main-container')
            if (!panel) {
                return
            }
            const { left, width } = panel.getBoundingClientRect()
            const edge = left + width / 2 < (host.ownerDocument.defaultView?.innerWidth ?? 0) / 2 ? 'left' : 'right'
            let slide: Animation | undefined
            const stop = nbSwipeToDismiss(panel, {
                edge,
                progress: (fraction) => host.querySelector<HTMLElement>(':scope > .drawer-backdrop')?.style.setProperty('opacity', fraction ? String(1 - fraction) : ''),
                // It slides the rest of the way, then closes behind it without animating its width, as it's gone.
                dismiss: () => {
                    const close = () => {
                        host.style.transition = panel.style.transition = 'none'
                        this.collapse()
                    }
                    const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
                    if (typeof panel.animate !== 'function' || reduced) {
                        close()
                        return
                    }
                    slide = panel.animate([{ transform: panel.style.transform }, { transform: `translateX(${edge === 'left' ? '-100%' : '100%'})` }], {
                        duration: 120,
                        easing: 'ease-in',
                        fill: 'forwards'
                    })
                    slide.finished.then(close, close)
                }
            })
            onCleanup(() => {
                stop()
                // Closed by then: its width takes its new size before the transitions come back.
                void host.offsetWidth
                slide?.cancel()
                panel.style.transform = ''
                host.style.transition = panel.style.transition = ''
            })
        })

        this.router?.events
            .pipe(
                filter((event) => event instanceof NavigationEnd && this.closeOnNavigation()),
                takeUntilDestroyed()
            )
            .subscribe(() => this.closeOverlay())

        // Picking the page that's already open doesn't navigate, so a picked link closes the sidebar too, as does an
        // action, e.g. a menu item that opens a dialog, which Enter and Space pick as well; a menu item that opens a
        // submenu isn't a pick.
        const picked = (event: Event) => {
            const link = (event.target as HTMLElement).closest('a[href], a[role]')
            return this.closeOnNavigation() && !!link && !link.hasAttribute('aria-expanded')
        }
        merge(
            fromEvent<MouseEvent>(this.element.nativeElement, 'click'),
            fromEvent<KeyboardEvent>(this.element.nativeElement, 'keydown').pipe(filter((event) => (event.key === 'Enter' || event.key === ' ') && !(event.target as HTMLElement).hasAttribute('href')))
        )
            .pipe(filter(picked), takeUntilDestroyed())
            .subscribe(() => this.closeOverlay())

        // Whether the sidebar was expanded before the click, so a click that expands it doesn't close it again.
        let expandedBeforeClick = false
        fromEvent<MouseEvent>(this.document, 'click', { capture: true })
            .pipe(takeUntilDestroyed())
            .subscribe(() => (expandedBeforeClick = this.expanded()))
        fromEvent<MouseEvent>(this.document, 'click')
            .pipe(
                filter(
                    (event) =>
                        this.closeOnOutsideClick() &&
            expandedBeforeClick &&
            !this.element.nativeElement.contains(event.target as Node)
                ),
                takeUntilDestroyed()
            )
            .subscribe(() => this.closeOverlay())
    }

    /**
     * A menu in the sidebar asks before a submenu opens or closes. The sidebar expands to show it, and a compacted one
     * keeps an open submenu open, as it shows none of them.
     */
    submenuToggle(item: { expanded?: boolean }): boolean {
        const keepOpen = this.compacted() && !!item.expanded
        this.sidebarService.expand(this.tag())
        return !keepOpen
    }

    collapse() {
        this.updateState('collapsed')
    }

    expand() {
        this.updateState('expanded')
    }

    compact() {
        this.updateState('compacted')
    }

    /**
     * Expands a collapsed or compacted sidebar; otherwise collapses it, or with `compact` compacts it. A responsive
     * sidebar on a mobile screen always collapses.
     */
    toggle(compact: boolean = false) {
        if (this.responsive() && this.responsiveState() === 'mobile') {
            compact = false
        }

        if (this.state() === 'compacted' || this.state() === 'collapsed') {
            this.updateState('expanded')
        } else {
            this.updateState(compact ? 'compacted' : 'collapsed')
        }
    }

    /** Closes an expanded sidebar that overlays the content: compacts it on tablets and collapses it otherwise. */
    protected closeOverlay() {
        if (!this.isFixed() || !this.expanded()) {
            return
        }
        if (this.responsive() && this.responsiveState() === 'tablet') {
            this.compact()
        } else {
            this.collapse()
        }
    }

    protected subscribeToMediaQueryChange() {
        combineLatest([
            toObservable(this.responsive),
            this.themeService.onMediaQueryChange() as Observable<[NbMediaBreakpoint, NbMediaBreakpoint]>
        ])
            .pipe(
                filter(([responsive]) => responsive),
                map(([, breakpoints]) => breakpoints),
                takeUntilDestroyed()
            )
            .subscribe(([prev, current]: [NbMediaBreakpoint, NbMediaBreakpoint]) => {
                this.widthKnown.set(true)
                const isCollapsed = this.collapsedBreakpoints().includes(current.name)
                const isCompacted = this.compactedBreakpoints().includes(current.name)

                let newResponsiveState: NbSidebarResponsiveState | undefined

                if (isCompacted) {
                    this.isFixed.set(this.containerFixed())
                    this.compact()
                    newResponsiveState = 'tablet'
                }
                if (isCollapsed) {
                    this.isFixed.set(true)
                    this.collapse()
                    newResponsiveState = 'mobile'
                }
                if (!isCollapsed && !isCompacted && (!prev.width || prev.width < current.width)) {
                    this.expand()
                    this.isFixed.set(false)
                    newResponsiveState = 'pc'
                }

                if (newResponsiveState && newResponsiveState !== this.responsiveState()) {
                    this.responsiveState.set(newResponsiveState)
                    this.responsiveStateChange.emit(newResponsiveState)
                }
            })
    }

    /**
     * The breakpoints a responsive sidebar compacts or collapses on, for its styles to follow until it has the window's
     * width, e.g. as the server renders it.
     */
    protected beforeWidth(breakpoints: string[]) {
        return this.responsive() && !this.widthKnown() ? breakpoints.join(' ') || null : null
    }

    protected updateState(state: NbSidebarState) {
    // The model emits `stateChange`.
        this.state.set(state)
    }
}
