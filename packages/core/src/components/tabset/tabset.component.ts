import { delay, filter, map } from 'rxjs/operators'
import {
    afterRenderEffect,
    afterNextRender,
    AfterContentInit,
    Component,
    computed,
    contentChild,
    contentChildren,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    Injector,
    input,
    linkedSignal,
    output,
    signal,
    untracked,
    viewChild
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router'

import { NgTemplateOutlet } from '@angular/common'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbComponentOrCustomStatus } from '../component-status'
import { nbSwipeAcross } from '../shared/swipe-across'
import { slideIndicator } from '../shared/slide-indicator'
import { scrollEdges, scrollIntoRow } from '../shared/scroll-edges'
import { overflowMore } from '../shared/overflow-more'
import { NbContextMenuDirective } from '../context-menu/context-menu.directive'
import { NbMenuItem, NbMenuService } from '../menu/menu.service'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbBadgePosition, NbBadgeComponent } from '../badge/badge.component'
import { NbIconConfig, NbIconComponent } from '../icon/icon.component'
import { NbButtonComponent } from '../button/button.component'
import { NbTabTitleDirective } from './tab-title.directive'
import { NbTabContentDirective } from './tab-content.directive'

let lastTabId = 0
let nextMenuId = 0

declare const $localize: NbLocalize

/**
 * What a tabset does with tabs that don't fit its row: `scroll` sideways on one line, move them into a `more` menu at
 * the row's end, or `wrap` their titles as they share the row.
 */
export type NbTabsetOverflow = 'scroll' | 'more' | 'wrap'

/** A tabset's colours: `basic`, or `control`, drawn light for a coloured surface, e.g. a header in the brand's colour. */
export type NbTabsetStatus = 'basic' | 'control'

/**
 * A tab of an `nb-tabset`: its title, icon and badge, and its content.
 *
 * ```html
 * <nb-tab tabTitle="Users" badgeText="99+" badgeStatus="danger">
 *   <p>List of <strong>users</strong>.</p>
 * </nb-tab>
 * ```
 */
@Component({
    selector: 'nb-tab',
    templateUrl: './tab.component.html',
    imports: [NgTemplateOutlet],
    host: {
        'role': 'tabpanel',
        '[id]': 'panelId',
        '[attr.aria-labelledby]': 'labelId',
        '[class.disabled]': 'disabled()',
        '[class.content-active]': 'isActive()'
    }
})
export class NbTabComponent {
    /** @internal The id of the tab's panel, which its tab controls. */
    readonly panelId = `nb-tab-panel-${lastTabId}`
    /** @internal The id of the tab, which names its panel. */
    readonly labelId = `nb-tab-${lastTabId++}`

    readonly tabContentDirective = contentChild(NbTabContentDirective)
    readonly tabTitleDirective = contentChild(NbTabTitleDirective)

    /** The title; an `nbTabTitle` template in the tab takes its place. */
    readonly tabTitle = input<string>()

    /** Set as `data-tab-id` on the tab, e.g. for tests. */
    readonly tabId = input<string>()

    /** Shows the badge as a dot, without its text; in the top right corner unless `badgePosition` says otherwise. */
    readonly badgeDot = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** An icon before the title, by name or as an icon config. */
    readonly tabIcon = input<string | NbIconConfig>()

    /** The tab can't be selected, by a click or the keyboard, which skips it. */
    readonly disabled = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Hides the title, leaving the icon, on screens narrower than the theme's `$tabset-tab-text-hide-breakpoint`
     * (36rem by default).
     */
    readonly responsive = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * The value of the tabset's `routeParam` that selects this tab. The tabset doesn't navigate: the app navigates in
     * `tabChange`, e.g. to `['..', tab.route()]`. For tabs that are links, see `nb-route-tabset`.
     */
    readonly route = input<string>()

    /** Selected at the start. Without a selected tab, or a `routeParam`, the tabset selects its first tab. */
    readonly selected = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * The same as `selected`, which it sets as well; deprecated, it goes in the next major version.
     *
     * @deprecated Use `selected`.
     */
    readonly active = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Renders an `nbTabContent` from the start, rather than when the tab is first selected. */
    readonly lazyLoad = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** The badge's text. */
    readonly badgeText = input<string>()

    /** The badge's status colour; 'basic' by default. */
    readonly badgeStatus = input<NbComponentOrCustomStatus>('basic')

    /**
     * Where the badge sits on the tab, e.g. 'top end' or 'bottom start'. Without one, a badge's text follows the tab's
     * title and a dot sits in the top right corner.
     */
    readonly badgePosition = input<NbBadgePosition>()

    /**
     * Whether the tab is selected: the `selected` input (or `active`), until the tabset selects another tab.
     */
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- the deprecated alias sets the same state until it goes.
    readonly isActive = linkedSignal(() => this.selected() || this.active())

    /**
     * Whether the tab's `nbTabContent` is rendered: since the tab was first selected, or from the start with
     * `lazyLoad`.
     */
    readonly init = linkedSignal<boolean, boolean>({
        source: () => this.isActive() || this.lazyLoad(),
        computation: (render, previous) => render || !!previous?.value
    })
}

/**
 * Tabs that each show their content when selected.
 *
 * @stacked-example(Showcase, tabset/tabset-showcase.component)
 *
 * ```html
 * <nb-tabset>
 *  <nb-tab tabTitle="Simple Tab #1">
 *    Tab content 1
 *  </nb-tab>
 *  <nb-tab tabTitle="Simple Tab #2">
 *    Tab content 2
 *  </nb-tab>
 * </nb-tabset>
 * ```
 *
 * ### Installation
 *
 * Import `NbTabsetComponent`, `NbTabComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbTabsetComponent, NbTabComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * A tab can carry a badge, e.g. a count (`badgeText`) or a dot (`badgeDot`):
 * @stacked-example(Tab With Badge, tabset/tabset-badge.component)
 *
 * With `fullWidth`, the tabs share the width of the tabset:
 * @stacked-example(Full Width, tabset/tabset-width.component)
 *
 * Tabs short of room stay on one line that scrolls sideways, keeping the selected tab in view, e.g. a phone's days of
 * the week: where they're cut off they fade out, and with a mouse a button at that edge scrolls on. `overflow` says
 * what else they do: with `more`, those that don't fit go into a menu at the row's end, the selected one staying in
 * the row; with `wrap`, they share the row, their titles wrapping onto more lines, centred under first lines that
 * line up.
 * @stacked-example(Overflow, tabset/tabset-overflow.component)
 *
 * In a card, a tab's content is
 * padded by the card's `card-padding`, to line up with its header: the tabset's `tabset-content-padding` and
 * `tabset-content-small-padding` are the card's, unless set on the tabset itself, e.g. `--tabset-content-padding: 0`
 * for a table reaching the card's edges.
 *
 * `tabIcon` adds an icon to a tab, with or without a title. A `responsive` tab hides its title on screens narrower
 * than the theme's `$tabset-tab-text-hide-breakpoint`, keeping the icon: make the window narrower, and the titles
 * of the last tabset go.
 * @stacked-example(Icon, tabset/tabset-icon.component)
 *
 * A `disabled` tab can't be selected:
 * @stacked-example(Disabled Tab, tabset/tabset-disabled.component)
 *
 * On a coloured surface, e.g. a header or a card in the brand's colour, `status="control"` draws the tabs light, with
 * their underline, hover and focus, and their content's text:
 * @stacked-example(Control, tabset/tabset-control.component)
 *
 * With `swipe`, a touch swiping the content sideways selects the next or the previous tab, as a phone's tabs often
 * do; what scrolls sideways in a tab, e.g. a wide table, scrolls instead.
 *
 * With `slidingUnderline`, the underline slides from the tab selected before to the one selected, rather than fading
 * from one to the other, over the time the theme's `tabset-tab-underline-animation-duration` gives, one that suits
 * the distance while it's `auto`. It doesn't move with reduced motion.
 * @stacked-example(Sliding Underline, tabset/tabset-sliding-underline.component)
 *
 * A tab's content is created with the tabset. Content in an `nbTabContent` template is created when the tab is
 * first selected, and kept from then on:
 * ```html
 * <nb-tabset>
 *   <nb-tab>
 *     <some-component *nbTabContent>Lazy content</some-component>
 *   </nb-tab>
 *   <nb-tab>
 *     <ng-template nbTabContent>
 *       Lazy content with template syntax
 *     </ng-template>
 *   </nb-tab>
 * </nb-tabset>
 * ```
 *
 * An `nbTabTitle` template takes the place of a tab's `tabTitle` text:
 * @stacked-example(Tab title template, tabset/tabset-template-title.component)
 *
 * The tabs are a tab list: Tab reaches the selected tab, the arrow keys, Home and End move between the others, and
 * Enter or Space selects one. With `routeParam`, the tabset selects the tab whose `route` is the param's value, and
 * the app navigates in `tabChange`.
 * @playground
 * ```html
 * <nb-tabset>
 *   <nb-tab tabTitle="Overview">What the product is.</nb-tab>
 *   <nb-tab tabTitle="Reviews">What customers say about it.</nb-tab>
 *   <nb-tab tabTitle="Shipping">How it's delivered.</nb-tab>
 * </nb-tabset>
 * ```
 * @styles
 *
 * tabset-background-color:
 * tabset-border-radius:
 * tabset-shadow:
 * tabset-tab-background-color:
 * tabset-tab-padding:
 * tabset-tab-small-padding:
 * tabset-tab-text-color:
 * tabset-tab-text-font-family:
 * tabset-tab-text-font-size:
 * tabset-tab-text-font-weight:
 * tabset-tab-text-line-height:
 * tabset-tab-text-transform:
 * tabset-tab-underline-width:
 * tabset-tab-underline-color:
 * tabset-tab-underline-animation-duration:
 * tabset-tab-underline-animation-timing-function:
 * tabset-tab-selected-background-color:
 * tabset-tab-selected-text-color:
 * tabset-tab-selected-underline-color:
 * tabset-tab-focus-background-color:
 * tabset-tab-focus-text-color:
 * tabset-tab-focus-underline-color:
 * tabset-tab-outline-width:
 * tabset-tab-outline-color:
 * tabset-tab-hover-background-color:
 * tabset-tab-hover-text-color:
 * tabset-tab-hover-underline-color:
 * tabset-tab-disabled-background-color:
 * tabset-tab-badge-dot-mode-horizontal-offset:
 * tabset-tab-disabled-text-color:
 * tabset-tab-disabled-underline-color:
 * tabset-divider-color:
 * tabset-divider-style:
 * tabset-divider-width:
 * tabset-control-tab-background-color:
 * tabset-control-tab-text-color:
 * tabset-control-tab-underline-color:
 * tabset-control-tab-selected-background-color:
 * tabset-control-tab-selected-text-color:
 * tabset-control-tab-selected-underline-color:
 * tabset-control-tab-focus-background-color:
 * tabset-control-tab-focus-text-color:
 * tabset-control-tab-focus-underline-color:
 * tabset-control-tab-hover-background-color:
 * tabset-control-tab-hover-text-color:
 * tabset-control-tab-hover-underline-color:
 * tabset-control-tab-disabled-background-color:
 * tabset-control-tab-disabled-text-color:
 * tabset-control-tab-disabled-underline-color:
 * tabset-control-divider-color:
 * tabset-control-content-text-color:
 * tabset-content-background-color:
 * tabset-content-padding:
 * tabset-content-small-padding:
 * tabset-content-text-color:
 * tabset-content-text-font-family:
 * tabset-content-text-font-size:
 * tabset-content-text-font-weight:
 * tabset-content-text-line-height:
 * tabset-scrollbar-color:
 * tabset-scrollbar-background-color:
 * tabset-scrollbar-width:
 */
@Component({
    selector: 'nb-tabset',
    styleUrls: ['./tabset.component.scss'],
    templateUrl: './tabset.component.html',
    imports: [NbIconComponent, NgTemplateOutlet, NbBadgeComponent, NbButtonComponent, NbContextMenuDirective],
    host: {
        '[class.full-width]': 'fullWidth()',
        '[class.sliding-underline]': 'slidingUnderline()',
        '[class.status-control]': 'status() === \'control\'',
        '[class.nowrap]': 'overflow() !== \'wrap\'',
        '[class.overflow-more]': 'overflow() === \'more\'',
        '[class.clip-start]': 'edges.start()',
        '[class.clip-end]': 'edges.end()'
    }
})
export class NbTabsetComponent implements AfterContentInit {
    private readonly route = inject(ActivatedRoute)
    private readonly destroyRef = inject(DestroyRef)
    private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef)

    readonly tabs = contentChildren(NbTabComponent)

    /** The tabs share the tabset's width. */
    readonly fullWidth = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * `control` draws the tabs and their content's text light, for a coloured surface, e.g. a card in the brand's
     * colour; `basic` by default.
     */
    readonly status = input<NbTabsetStatus>('basic')

    /**
     * What it does with tabs that don't fit: `scroll` sideways on one line, the default, move them into a `more` menu,
     * or `wrap` their titles.
     */
    readonly overflow = input<NbTabsetOverflow>('scroll')

    private readonly list = viewChild.required<ElementRef<HTMLElement>>('list')
    private readonly more = viewChild<ElementRef<HTMLElement>>('more')

    /** The menu of the tabs that don't fit, once it has loaded. */
    protected readonly menu = viewChild<NbContextMenuDirective>('menu')

    /** The More button was pressed before the menu loaded. */
    protected readonly menuRequested = signal(false)

    /** The tag of the menu of the tabs that don't fit, whose picks are its tabs. */
    protected readonly menuTag = `nb-tabset-menu-${nextMenuId++}`

    private readonly injector = inject(Injector)

    protected readonly texts = injectNbTexts('tabset', () => ({
        more: $localize`:@@nb.tabset.more:More`
    }))

    /** Where the tabs on one line are cut off, for the buttons that scroll them on. */
    protected readonly edges = scrollEdges(() => (this.overflow() === 'scroll' ? this.list().nativeElement : undefined))

    /** The tabs that don't fit, by index, with `overflow="more"`. */
    protected readonly hidden = overflowMore(
        () => (this.overflow() === 'more' ? this.list().nativeElement : undefined),
        () => this.more()?.nativeElement,
        () => this.tabs().findIndex((tab) => tab.isActive())
    )

    /** The tabs that don't fit, as the menu's items. */
    protected readonly moreItems = computed<NbMenuItem[]>(() => {
        const hidden = this.hidden()
        return this.tabs()
            .filter((tab, index) => hidden.has(index) && !tab.disabled())
            .map((tab) => ({ title: tab.tabTitle() ?? '', icon: tab.tabIcon(), data: tab }))
    })

    /** A route param the tabset selects the tab by: the tab whose `route` is its value. */
    readonly routeParam = input<string>()

    /**
     * Whether a touch swiping its content sideways selects the next or the previous tab, as a phone's tabs often do,
     * by the page's direction; what scrolls sideways in a tab, e.g. a table, scrolls instead.
     */
    readonly swipe = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** The underline slides from the tab selected before to the one selected, rather than fading. */
    readonly slidingUnderline = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Emits the tab selected by the user, the route or at the start. */
    readonly tabChange = output<NbTabComponent>()

    constructor() {
        effect(() => {
            const menu = this.menu()
            if (menu && untracked(this.menuRequested)) {
                this.menuRequested.set(false)
                afterNextRender(() => menu.show(), { injector: this.injector })
            }
        })

        // A tab picked from the menu of those that don't fit is selected.
        inject(NbMenuService)
            .onItemClick()
            .pipe(
                filter(({ tag }) => tag === this.menuTag),
                takeUntilDestroyed()
            )
            .subscribe(({ item }) => this.selectTab(item.data as NbTabComponent))

        afterRenderEffect((onCleanup) => {
            if (this.slidingUnderline()) {
                onCleanup(slideIndicator(this.list().nativeElement, {
                    selected: ':scope > .tab.selected',
                    indicator: '.tab-link',
                    pseudoElement: '::before',
                    name: 'tabset-tab-underline',
                    defaults: { duration: 'auto', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
                }))
            }
        })

        // Swiping the content, not the tabs, which scroll sideways on one line.
        afterRenderEffect((onCleanup) => {
            if (!this.swipe()) {
                return
            }
            const host = this.hostElement.nativeElement
            const list = this.list().nativeElement
            onCleanup(
                nbSwipeAcross(host, {
                    next: () => this.selectBeside(1),
                    previous: () => this.selectBeside(-1),
                    ignore: (target) => list.contains(target)
                })
            )
        })
    }

    ngAfterContentInit() {
        this.route.params
            .pipe(
                map((params) => {
                    const routeParam = this.routeParam()
                    return this.tabs().find((tab) => (routeParam ? tab.route() === params[routeParam] : tab.isActive()))
                }),
                // Select after the change detection that rendered the tabs.
                delay(0),
                map((tab?: NbTabComponent) => tab || this.tabs()[0]),
                filter((tab): tab is NbTabComponent => !!tab),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((tabToSelect: NbTabComponent) => this.selectTab(tabToSelect))
    }

    /** Selects a tab, unless it's disabled. */
    selectTab(selectedTab: NbTabComponent) {
        if (!selectedTab.disabled()) {
            this.tabs().forEach((tab) => tab.isActive.set(tab === selectedTab))
            this.tabChange.emit(selectedTab)
            // On one line, the selected tab is in view, as the tabs scroll rather than wrap; the page doesn't move.
            const label = this.hostElement.nativeElement.querySelector(`[id="${selectedTab.labelId}"]`)
            if (this.overflow() === 'scroll' && label) {
                scrollIntoRow(this.list().nativeElement, label)
            }
        }
    }

    /** Selects the tab `step` away from the selected one, skipping disabled ones, if there's one that way. */
    private selectBeside(step: 1 | -1) {
        const tabs = this.tabs()
        let index = tabs.findIndex((tab) => tab.isActive())
        do {
            index += step
        } while (tabs[index]?.disabled())
        const beside = tabs[index]
        if (beside) {
            this.selectTab(beside)
        }
    }

    /** @internal Tab reaches the selected tab, or the first one that isn't disabled; the arrow keys the others. */
    isTabbable(tab: NbTabComponent) {
        const tabs = this.tabs()
        const active = tabs.find((item) => item.isActive() && !item.disabled())
        return tab === (active ?? tabs.find((item) => !item.disabled()))
    }

    /**
     * @internal As in a tab list: the arrow keys, Home and End move between the tabs, in the page's direction, and
     * Enter or Space selects one.
     */
    onKeydown(event: KeyboardEvent, tab: NbTabComponent) {
        const current = event.currentTarget as HTMLElement
        const list = current.parentElement
        if (!list || event.target !== current) {
            return
        }
        const elements = Array.from(list.querySelectorAll<HTMLElement>(':scope > [role="tab"]:not([aria-disabled="true"], .overflowed)'))
        const index = elements.indexOf(current)
        const step = getComputedStyle(list).direction === 'rtl' ? -1 : 1
        const targets: Record<string, HTMLElement | undefined> = {
            ArrowRight: elements[(index + step + elements.length) % elements.length],
            ArrowLeft: elements[(index - step + elements.length) % elements.length],
            Home: elements[0],
            End: elements[elements.length - 1]
        }
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            this.selectTab(tab)
        } else if (index >= 0 && targets[event.key]) {
            event.preventDefault()
            targets[event.key]?.focus()
        }
    }
}
