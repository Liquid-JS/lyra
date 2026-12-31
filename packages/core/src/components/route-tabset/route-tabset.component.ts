import { afterNextRender, afterRenderEffect, ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, Injector, input, output, signal, untracked, viewChild } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { NgTemplateOutlet } from '@angular/common'
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router'
import { filter } from 'rxjs/operators'

import { NbBadgeComponent } from '../badge/badge.component'
import { slideIndicator } from '../shared/slide-indicator'
import { belowBreakpoint } from '../shared/breakpoint'
import { scrollEdges, scrollIntoRow } from '../shared/scroll-edges'
import { overflowMore } from '../shared/overflow-more'
import type { NbTabsetOverflow, NbTabsetStatus } from '../tabset/tabset.component'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbComponentOrCustomStatus } from '../component-status'
import { NbButtonComponent } from '../button/button.component'
import { NbContextMenuDirective } from '../context-menu/context-menu.directive'
import { NbIconConfig, NbIconComponent } from '../icon/icon.component'
import { injectNbSelectedIconStyle } from '../component-defaults'
import { NbMenuItem, NbMenuService } from '../menu/menu.service'
import { activeLinkOptionsOf, NbActiveLinkOptionsPipe } from './active-link-options.pipe'

let nextMenuId = 0

declare const $localize: NbLocalize

/**
 * A tab of an `nb-route-tabset`: a router link, with the `routerLink` options it passes on, and its look. A tab is
 * active while its route is the page's, by `activeLinkOptions`. A tab with a `url` is a plain link instead, e.g. to
 * the app's repository beside its pages.
 */
export interface NbRouteTab {
    /** The route, as `routerLink` takes it. */
    route?: RouterLink['routerLink']
    /**
     * A plain `href` in place of `route`, e.g. a page outside the app. The tab opens it as any link does, in the tab
     * row and in the menu the tabs fold into, and is never the active tab; the `routerLink` options don't apply to it.
     */
    url?: string
    /** The `url` link's `target`, e.g. `_blank` to open it in a new browser tab. */
    target?: string
    /** The tab's title; without one, its icon alone, which then needs a name in its `icon` config's `options`. */
    title?: string
    /** An icon before the title, or over it in a `bar`: its name in the default pack, or an `NbIconConfig`. */
    icon?: string | NbIconConfig
    /**
     * The icon while the tab is selected, e.g. a filled one for `home-outline`, drawn as named. Unset, the tab's `icon`
     * shows, in `NbComponentDefaults.selectedIconStyle` if the app or its look sets one.
     */
    selectedIcon?: string | NbIconConfig
    /**
     * Shows the tab without making it a link; in the `more` menu, or the menu the tabs fold into, it's a disabled item.
     */
    disabled?: boolean
    /** Hides the title on a screen up to 576 px wide, `$route-tabset-tab-text-hide-breakpoint`, e.g. to leave its icon. */
    responsive?: boolean
    queryParams?: RouterLink['queryParams']
    queryParamsHandling?: RouterLink['queryParamsHandling']
    fragment?: RouterLink['fragment']
    preserveFragment?: RouterLink['preserveFragment']
    skipLocationChange?: RouterLink['skipLocationChange']
    replaceUrl?: RouterLink['replaceUrl']
    state?: RouterLink['state']
    /**
     * When the tab is active, over the tabset's `activeLinkOptions`: e.g. `{ paths: 'subset' }` keeps a section's tab
     * active on the routes under it, such as `/problems/12` for `/problems`.
     */
    activeLinkOptions?: RouterLinkActive['routerLinkActiveOptions']
    /** A badge's text, e.g. a count, after the title, or over the icon in a `bar`. */
    badgeText?: string
    /** The badge's status colour; `basic` by default. */
    badgeStatus?: NbComponentOrCustomStatus
    /** Shows the badge as a dot, without its text: over the icon, if the tab shows one. */
    badgeDot?: boolean
}

/** `tabs`, as a page's or a header's; or `bar`, a phone's navigation along the bottom, icons over titles. */
export type NbRouteTabsetAppearance = 'tabs' | 'bar'

/**
 * Tabs that are router links, with a `router-outlet` under them for the active route's content. Without the outlet,
 * `outlet="false"`, the tabs are navigation alone, such as a header's links to the app's pages:
 *
 * ```html
 * <nb-layout-header>
 *   <nb-route-tabset [tabs]="pages" outlet="false" />
 * </nb-layout-header>
 * ```
 *
 * ```ts
 * tabs: NbRouteTab[] = [
 *   {
 *     title: 'Route tab #1',
 *     route: '/pages/description',
 *     icon: 'home',
 *     responsive: true, // hides the title on screens narrower than `$route-tabset-tab-text-hide-breakpoint`
 *   },
 *   {
 *     title: 'Route tab #2',
 *     route: '/pages/images',
 *   },
 * ];
 * ```
 *
 * ```html
 * <nb-route-tabset [tabs]="tabs" />
 * ```
 *
 * A tab is active while its link is, by `activeLinkOptions`; a tab's own `activeLinkOptions` add to the tabset's.
 * A `disabled` tab is shown but isn't a link, and a tab's `badgeText` or `badgeDot` shows a badge on it: in a `bar`,
 * over its icon's top end corner, which the `route-tabset-bar-badge-*-offset` variables move it from, as `translate`
 * does (percentages of the badge's size), e.g. for a platform's own placement. In the other appearances, a dot is over
 * the icon's corner too, as a view switcher marks a page, and a count follows the title; without an icon, both do.
 *
 * A tab with a `url` rather than a `route` is a plain link, e.g. to a page outside the app beside the app's own, in
 * the tab row and in the menu the tabs fold into alike; `target` says where it opens:
 *
 * ```ts
 * { title: 'Help', url: 'https://example.com/help', target: '_blank' }
 * ```
 *
 * On a phone, the same tabs can be the navigation along the bottom, `appearance="bar"`, in a fixed footer shown below
 * a breakpoint, while the header shows them above it:
 *
 * ```html
 * <nb-layout-header fixed>
 *   <nb-route-tabset *nbShownAbove="'md'" [tabs]="sections" outlet="false" showIcons="false" />
 * </nb-layout-header>
 * <nb-layout-footer fixed *nbShownBelow="'md'">
 *   <nb-route-tabset [tabs]="sections" outlet="false" appearance="bar" />
 * </nb-layout-footer>
 * ```
 *
 * `showIcons="false"` leaves the tabs' icons out, here the header's, so one list of tabs serves both. Tabs short of
 * room stay on one line that scrolls sideways, keeping the active tab in view: where they're cut off they fade out,
 * and with a mouse a button at that edge scrolls on. `overflow` says what else they do, as a tabset's: with `more`,
 * e.g. a header's links, those that don't fit go into a menu at the row's end, the active one staying in the row;
 * with `wrap`, they share the row, their titles wrapping onto more lines, centred under first lines that line up, as
 * a `bar`'s always do.
 *
 * Or the header's tabs fold into a menu button below a breakpoint, `collapse="menu" below="md"`: at the header's end,
 * after its calls to action, with the page dimmed under the open menu, unless `backdrop="false"`; the menu opens at the
 * header's bottom, whatever the header's height. The menu is a
 * context menu: a theme styles it with the Context Menu's variables, e.g. its width `context-menu-min-width`, and its
 * items with the Menu's, e.g. `menu-item-padding`.
 *
 * In a header in the brand's colour, or on another coloured surface, `status="control"` draws the tabs light, with
 * their underline, hover and focus, and the buttons beside them, e.g. the one they fold into:
 *
 * ```html
 * <nb-route-tabset [tabs]="sections" outlet="false" status="control" />
 * ```
 *
 * ### Installation
 *
 * Import `NbRouteTabsetComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbRouteTabsetComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * @stacked-example(Route Tabset, tabset/route-tabset-showcase.component)
 * @styles
 *
 * route-tabset-background-color:
 * route-tabset-border-radius:
 * route-tabset-shadow:
 * route-tabset-tab-background-color:
 * route-tabset-tab-padding:
 * route-tabset-tab-small-padding:
 * route-tabset-tab-text-color:
 * route-tabset-tab-text-font-family:
 * route-tabset-tab-text-font-size:
 * route-tabset-tab-text-font-weight:
 * route-tabset-tab-text-line-height:
 * route-tabset-tab-text-transform:
 * route-tabset-tab-underline-width:
 * route-tabset-tab-underline-color:
 * route-tabset-tab-underline-animation-duration:
 * route-tabset-tab-underline-animation-timing-function:
 * route-tabset-tab-selected-background-color:
 * route-tabset-tab-selected-text-color:
 * route-tabset-tab-selected-underline-color:
 * route-tabset-tab-focus-background-color:
 * route-tabset-tab-focus-text-color:
 * route-tabset-tab-focus-underline-color:
 * route-tabset-tab-outline-width:
 * route-tabset-tab-outline-color:
 * route-tabset-tab-hover-background-color:
 * route-tabset-tab-hover-text-color:
 * route-tabset-tab-hover-underline-color:
 * route-tabset-tab-disabled-background-color:
 * route-tabset-tab-disabled-text-color:
 * route-tabset-tab-disabled-underline-color:
 * route-tabset-divider-color:
 * route-tabset-divider-style:
 * route-tabset-divider-width:
 * route-tabset-control-tab-background-color:
 * route-tabset-control-tab-text-color:
 * route-tabset-control-tab-underline-color:
 * route-tabset-control-tab-selected-background-color:
 * route-tabset-control-tab-selected-text-color:
 * route-tabset-control-tab-selected-underline-color:
 * route-tabset-control-tab-focus-background-color:
 * route-tabset-control-tab-focus-text-color:
 * route-tabset-control-tab-focus-underline-color:
 * route-tabset-control-tab-hover-background-color:
 * route-tabset-control-tab-hover-text-color:
 * route-tabset-control-tab-hover-underline-color:
 * route-tabset-control-tab-disabled-background-color:
 * route-tabset-control-tab-disabled-text-color:
 * route-tabset-control-tab-disabled-underline-color:
 * route-tabset-control-divider-color:
 * route-tabset-scrollbar-color:
 * route-tabset-scrollbar-background-color:
 * route-tabset-scrollbar-width:
 * route-tabset-bar-background-color:
 * route-tabset-bar-tab-padding:
 * route-tabset-bar-tab-gap:
 * route-tabset-bar-tab-icon-size:
 * route-tabset-bar-tab-text-font-family:
 * route-tabset-bar-tab-text-font-size:
 * route-tabset-bar-tab-text-font-weight:
 * route-tabset-bar-tab-text-line-height:
 * route-tabset-bar-tab-text-transform:
 * route-tabset-bar-tab-selected-background-color:
 * route-tabset-bar-badge-horizontal-offset:
 * route-tabset-bar-badge-vertical-offset:
 * route-tabset-bar-badge-dot-mode-horizontal-offset:
 * route-tabset-bar-badge-dot-mode-vertical-offset:
 */
@Component({
    selector: 'nb-route-tabset',
    styleUrls: ['./route-tabset.component.scss'],
    templateUrl: './route-tabset.component.html',
    // Tabs are plain objects that apps can change in place.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        NbIconComponent,
        RouterLinkActive,
        RouterLink,
        RouterOutlet,
        NbActiveLinkOptionsPipe,
        NgTemplateOutlet,
        NbBadgeComponent,
        NbButtonComponent,
        NbContextMenuDirective
    ],
    host: {
        '[class.full-width]': 'fullWidth()',
        '[class.sliding-underline]': 'slidingUnderline()',
        '[class.appearance-bar]': 'appearance() === \'bar\'',
        '[class.status-control]': 'status() === \'control\'',
        '[class.collapsed]': 'collapsed()',
        '[class.nowrap]': 'overflowing() !== \'wrap\'',
        '[class.overflow-more]': 'overflowing() === \'more\'',
        '[class.clip-start]': 'edges.start()',
        '[class.clip-end]': 'edges.end()'
    }
})
export class NbRouteTabsetComponent {
    /** The tabs, each a link to its `route`, or its `url`. */
    readonly tabs = input<NbRouteTab[]>([])

    /**
     * The `routerLinkActiveOptions` of the tabs' links. By default a tab is active on its route's own path, whatever
     * the page's query, fragment and matrix parameters, e.g. on `/days?day=16` for `/days`.
     */
    readonly activeLinkOptions = input<RouterLinkActive['routerLinkActiveOptions']>()

    /** Shows the active route's content in a `router-outlet` under the tabs; off, the tabs are navigation alone. */
    readonly outlet = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /** The tabs share the tabset's width. */
    readonly fullWidth = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * The underline, or a bar's line, slides from the tab of the page before to the tab of the page, rather than
     * fading; the theme's `route-tabset-tab-underline-animation-duration` gives its time, one that suits the distance
     * while it's `auto`. It doesn't move with reduced motion.
     */
    readonly slidingUnderline = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Shows the tabs' icons; off, the tabs show their titles alone, e.g. in a header whose tabs are text while the
     * same tabs in a phone's `bar` have icons.
     */
    readonly showIcons = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /**
     * What it does with tabs that don't fit: `scroll` sideways on one line, the default, move them into a `more` menu,
     * or `wrap` their titles. A `bar`'s tabs always wrap, sharing its width.
     */
    readonly overflow = input<NbTabsetOverflow>('scroll')

    /** `tabs`, the default, or `bar`: a phone's navigation along the bottom, its tabs sharing the width. */
    readonly appearance = input<NbRouteTabsetAppearance>('tabs')

    /**
     * `control` draws the tabs light, for a coloured surface, e.g. a header in the brand's colour, and the buttons
     * beside them and the one they fold into with them; `basic` by default.
     */
    readonly status = input<NbTabsetStatus>('basic')

    /**
     * Folds the tabs into a menu button below the `below` breakpoint, e.g. in a phone's header: `menu`. The button shows
     * a close icon while the menu is open, and the menu marks the active tab's item, by the same `activeLinkOptions`.
     * In a layout's header, the button goes after the header's other content, e.g. its calls to action, at its end.
     */
    readonly collapse = input<'menu'>()

    /** The media breakpoint, e.g. `md`, below which the tabs `collapse`. */
    readonly below = input<string>()

    /** Whether the page dims under the menu the tabs fold into, as under a dialog: `overlay-backdrop-background-color`. */
    readonly backdrop = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /** Emits the tab whose link was clicked, also in the menu the tabs fold into. */
    readonly tabChange = output<NbRouteTab>()

    protected readonly router = inject(Router)

    /** The tag of the menu the tabs fold into, whose picks are its tabs'. */
    protected readonly menuTag = `nb-route-tabset-menu-${nextMenuId++}`
    protected readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef)
    protected readonly injector = inject(Injector)

    /** What the tabs do that don't fit, a `bar`'s wrapping. */
    protected readonly overflowing = computed(() => (this.appearance() === 'bar' ? 'wrap' : this.overflow()))

    private readonly list = viewChild<ElementRef<HTMLElement>>('list')
    private readonly more = viewChild<ElementRef<HTMLElement>>('more')

    /** The tab whose route is the page's, by index, as its link says. */
    protected readonly activeIndex = signal(-1)
    protected readonly selectedIconStyle = injectNbSelectedIconStyle()

    /** Where the tabs on one line are cut off, for the buttons that scroll them on. */
    protected readonly edges = scrollEdges(() => (this.overflowing() === 'scroll' ? this.list()?.nativeElement : undefined))

    /** The tabs that don't fit, by index, with `overflow="more"`. */
    protected readonly hidden = overflowMore(
        () => (this.overflowing() === 'more' ? this.list()?.nativeElement : undefined),
        () => this.more()?.nativeElement,
        () => this.activeIndex()
    )

    /** The tabs that don't fit, as the menu's items; a disabled one stays there, disabled. */
    protected readonly moreItems = computed<NbMenuItem[]>(() => {
        const hidden = this.hidden()
        return this.tabs()
            .filter((tab, index) => hidden.has(index) && (tab.disabled || this.usable(tab)))
            .map((tab) => this.menuItem(tab))
    })

    /** The menu the tabs fold into, once it has loaded. */
    protected readonly menu = viewChild<NbContextMenuDirective>('menu')

    /** The menu button was pressed before the menu loaded. */
    protected readonly menuRequested = signal(false)

    /** How far under its button the folded menu opens: the context menu's own 15px, or in a header, to its bottom. */
    protected readonly menuOffset = signal(15)

    constructor() {
        afterRenderEffect((onCleanup) => {
            const list = this.list()?.nativeElement
            if (this.slidingUnderline() && list) {
                onCleanup(slideIndicator(list, {
                    selected: ':scope > .route-tab.selected',
                    indicator: '.tab-link',
                    pseudoElement: '::before',
                    name: 'route-tabset-tab-underline',
                    defaults: { duration: 'auto', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
                }))
            }
        })

        // In a layout's header, the folded menu opens at the header's bottom, whatever the header's height, rather than
        // a fixed distance under its button, which overlaps a taller header.
        afterRenderEffect((onCleanup) => {
            const host = this.hostElement.nativeElement
            const header = this.menu() ? host.closest('nb-layout-header') : null
            const button = host.querySelector('.menu-button')
            if (!header || !button) {
                return
            }
            const observer = new ResizeObserver(() =>
                this.menuOffset.set(Math.max(0, header.getBoundingClientRect().bottom - button.getBoundingClientRect().bottom)))
            observer.observe(header)
            observer.observe(button)
            onCleanup(() => observer.disconnect())
        })

        effect(() => {
            const menu = this.menu()
            if (menu && untracked(this.menuRequested)) {
                this.menuRequested.set(false)
                afterNextRender(() => menu.show(), { injector: this.injector })
            }
        })

        // A tab picked from the folded menu is a tab clicked.
        inject(NbMenuService)
            .onItemClick()
            .pipe(
                filter(({ tag }) => tag === this.menuTag),
                takeUntilDestroyed()
            )
            .subscribe(({ item }) => this.selectTab(item.data as NbRouteTab))

        // On one line, the active tab is in view once the router has gone to its route; the page doesn't move.
        this.router.events.pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed()).subscribe(() => {
            if (this.overflowing() === 'scroll') {
                afterNextRender(() => {
                    const list = this.list()?.nativeElement
                    const active = this.hostElement.nativeElement.querySelector('.route-tab.selected')
                    if (list && active) {
                        scrollIntoRow(list, active)
                    }
                }, { injector: this.injector })
            }
        })
    }
    protected readonly texts = injectNbTexts('routeTabset', () => ({
        menu: $localize`:@@nb.routeTabset.menu:Menu`,
        more: $localize`:@@nb.routeTabset.more:More`
    }))

    protected readonly narrow = belowBreakpoint(() => this.below())

    /** Whether the tabs are folded into a menu button now. */
    readonly collapsed = computed(() => this.collapse() === 'menu' && this.narrow())

    /** The tabs as the menu's items, where they're folded into one; a disabled one stays there, disabled. */
    protected readonly menuItems = computed<NbMenuItem[]>(() =>
        this.tabs().filter((tab) => tab.disabled || this.usable(tab)).map((tab) => this.menuItem(tab))
    )

    /** Whether a tab can be a menu item: a link that isn't disabled. */
    private usable(tab: NbRouteTab): boolean {
        return !tab.disabled && (!!tab.url || (tab.route !== undefined && tab.route !== null))
    }

    /** A tab as a menu's item. */
    private menuItem(tab: NbRouteTab): NbMenuItem {
        return {
            title: tab.title ?? '',
            icon: this.showIcons() ? tab.icon : undefined,
            selectedIcon: this.showIcons() ? tab.selectedIcon : undefined,
            // A `url` tab is a plain link in the menu too.
            ...(tab.url
                ? { url: tab.url, target: tab.target }
                : {
                    link: this.linkOf(tab),
                    // Marked as the tab is: a section's tab, `{ paths: 'subset' }`, also on its pages below.
                    pathMatch: activeLinkOptionsOf(this.activeLinkOptions(), tab.activeLinkOptions).paths === 'subset' ? 'prefix' as const : 'full' as const,
                    queryParams: tab.queryParams ?? undefined,
                    queryParamsHandling: tab.queryParamsHandling ?? undefined,
                    fragment: tab.fragment
                }),
            data: tab,
            disabled: tab.disabled,
            ...(tab.badgeText || tab.badgeDot ? { badge: { text: tab.badgeText, status: tab.badgeStatus ?? 'basic', dotMode: tab.badgeDot } } : {})
        }
    }

    protected onActiveChange(index: number, active: boolean) {
        if (active) {
            this.activeIndex.set(index)
        } else if (untracked(this.activeIndex) === index) {
            this.activeIndex.set(-1)
        }
    }

    protected linkOf(tab: NbRouteTab): string {
        const route = tab.route
        if (typeof route === 'string') {
            return route
        }
        return this.router.serializeUrl(route instanceof Array ? this.router.createUrlTree(route) : (route as Parameters<Router['serializeUrl']>[0]))
    }

    selectTab(tab: NbRouteTab) {
        this.tabChange.emit(tab)
    }
}
