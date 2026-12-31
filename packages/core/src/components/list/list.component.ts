import {
    afterRenderEffect,
    AfterViewInit,
    Component,
    computed,
    Directive,
    ElementRef,
    NgZone,
    OnDestroy,
    forwardRef,
    inject,
    input,
    Renderer2
} from '@angular/core'

import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbSpinnerComponent } from '../spinner/spinner.component'

/**
 * A list of `nb-list-item`s, each holding any content, with dividers between them.
 *
 * @stacked-example(Simple list, list/simple-list-showcase.component)
 *
 * ### Installation
 *
 * Import `NbListComponent`, `NbListItemComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbListComponent, NbListItemComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 * @stacked-example(Users list, list/users-list-showcase.component)
 *
 * An item can have a title, with a description under it, between what comes before it, such as an icon or an
 * avatar, and its actions at the end:
 *
 * ```html
 * <nb-list-item>
 *   <nb-icon icon="file-text-outline" />
 *   <nb-list-item-title>
 *     Invoice 1042
 *     <nb-list-item-description>Due 1 March, $120.00</nb-list-item-description>
 *   </nb-list-item-title>
 *   <nb-list-item-actions>
 *     <button nbButton ghost size="small">Pay</button>
 *   </nb-list-item-actions>
 * </nb-list-item>
 * ```
 *
 * An item that leads somewhere has an `nbListItemLink`, an `<a>`, or a `<button>` for an action, usually its title: it
 * covers the whole item, so the item responds to hover, presses and focus as one, while its actions stay their own.
 * It's drawn as the title, not as a link or a button.
 * @stacked-example(Item layout and links, list/list-item-layout.component)
 *
 * The selected item, e.g. the one a list–details layout shows beside the list, as a mail app's folders or a settings
 * app's sections, takes the menu's selected colours, so a list matches the sidebar. An item whose `nbListItemLink` is
 * the current page is selected by itself, with `routerLinkActive` and `ariaCurrentWhenActive` setting its
 * `aria-current`; `selected` marks any other item, which then says so with `aria-current="true"`, or with
 * `aria-selected="true"` where its `role` takes that, e.g. `option` in a `listbox`. With `arrowKeys`, Tab reaches the
 * selected item until another has had the focus.
 *
 * ```html
 * <a nbListItemLink routerLink="drafts" routerLinkActive ariaCurrentWhenActive="page">Drafts</a>
 * ```
 * @stacked-example(Selected item, list/list-selected.component)
 *
 * A row about a person is an `nb-user` in the item, its `name` and `title` the row's texts, before its actions:
 *
 * ```html
 * <nb-list-item>
 *   <nb-user name="Jane Doe" title="Designer" />
 *   <nb-list-item-actions><nb-tag text="Paid" status="success" size="small" /></nb-list-item-actions>
 * </nb-list-item>
 * ```
 *
 * In a card, a list placed straight in `nb-card` lines its items up with the card's header, by
 * `list-card-edge-padding`, and its dividers reach the card's edges, the card's own lines above and under it. In an
 * `nb-card-body`, its items line up with the body's text, and so do its dividers, with a line above the first item and
 * under the last, as a list on its own has:
 * @stacked-example(Lists in cards, card/card-without-body.component)
 *
 * A list that scrolls, e.g. one with a fixed height, takes the keyboard focus so it can be scrolled with the keys; a
 * `tabindex` set on it is left alone.
 *
 * With `arrowKeys`, the list is one Tab stop, as a desktop's lists are: Tab reaches the item that last had the focus,
 * or the first, and the arrow keys, Home and End move between the items. An item's `nbListItemLink` takes the focus, or
 * the item itself; other controls in the items, such as their actions, keep their own Tab stops.
 *
 * ```html
 * <nb-list arrowKeys>
 *   @for (file of files; track file.id) {
 *     <nb-list-item><nb-list-item-title><a nbListItemLink [routerLink]="file.id">{{ file.name }}</a></nb-list-item-title></nb-list-item>
 *   }
 * </nb-list>
 * ```
 * @playground
 * ```html
 * <nb-list>
 *   <nb-list-item selected>Inbox</nb-list-item>
 *   <nb-list-item>Drafts</nb-list-item>
 *   <nb-list-item>Archive</nb-list-item>
 * </nb-list>
 * ```
 * @styles
 *
 * list-scrollbar-color:
 * list-scrollbar-background-color:
 * list-scrollbar-width:
 * list-item-divider-color:
 * list-item-divider-style:
 * list-item-divider-width:
 * list-item-padding:
 * list-item-padding-inline:
 * list-card-edge-padding:
 * list-item-text-color:
 * list-item-font-family:
 * list-item-font-size:
 * list-item-font-weight:
 * list-item-line-height:
 * list-item-gap:
 * list-item-title-text-color:
 * list-item-title-font-family:
 * list-item-title-font-size:
 * list-item-title-font-weight:
 * list-item-title-line-height:
 * list-item-description-text-color:
 * list-item-description-font-family:
 * list-item-description-font-size:
 * list-item-description-font-weight:
 * list-item-description-line-height:
 * list-item-actions-gap:
 * list-item-hover-background-color:
 * list-item-active-background-color:
 * list-item-selected-background-color:
 * list-item-selected-text-color:
 * list-item-selected-description-text-color:
 * list-item-selected-hover-background-color:
 * list-item-selected-active-background-color:
 * list-item-outline-width:
 * list-item-outline-color:
 */
@Component({
    selector: 'nb-list',
    // Everything is projected: items rendered inside an <ng-container> don't match a `nb-list-item` selector.
    template: `
      @if (loadingPrevious()) {<nb-list-item class="nb-list-loading"><nb-spinner size="small" /></nb-list-item>}
      <ng-content />
      @if (loading()) {<nb-list-item class="nb-list-loading"><nb-spinner size="small" /></nb-list-item>}
    `,
    styleUrls: ['./list.component.scss'],
    host: {
        '[attr.role]': 'role()',
        '[attr.aria-busy]': 'loading() || loadingPrevious() || null',
        '(keydown)': 'onKeydown($event)',
        '(focusin)': 'onFocusIn($event)'
    },
    imports: [forwardRef(() => NbListItemComponent), NbSpinnerComponent]
})
export class NbListComponent implements AfterViewInit, OnDestroy {
    protected readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef)
    protected readonly zone = inject(NgZone)

    /** The ARIA role; `list` by default. */
    readonly role = input('list')

    /** Shows a spinner as the last item, e.g. while more items load as an infinite list is scrolled to its end. */
    readonly loading = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Shows a spinner as the first item, e.g. while earlier items load as an infinite list is scrolled to its start. */
    readonly loadingPrevious = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Makes the list one Tab stop, with the arrow keys, Home and End moving the focus between its items.
     */
    readonly arrowKeys = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    protected resizeObserver?: ResizeObserver
    protected mutationObserver?: MutationObserver
    protected hasOwnTabIndex = false

    /** Watches for items coming and going while `arrowKeys` is on. */
    protected itemsObserver?: MutationObserver
    /** The item target that last had the focus, which the Tab key reaches. */
    protected current?: HTMLElement
    /** The tabindex each target had before the list set its own, to put back. */
    protected readonly ownTabIndexes = new Map<HTMLElement, string | null>()

    constructor() {
        afterRenderEffect(() => {
            this.arrowKeys()
            this.updateRoving()
            this.updateTabIndex()
        })
    }

    ngAfterViewInit() {
        if (typeof ResizeObserver === 'undefined' || typeof MutationObserver === 'undefined') {
            return
        }

        // A list that scrolls takes focus, so it can be scrolled with the keyboard. The list overflows when it or
        // its items change size, or when items are added.
        this.zone.runOutsideAngular(() => {
            const host = this.hostRef.nativeElement
            const resizeObserver = new ResizeObserver(() => this.updateTabIndex())
            const observeItems = () => Array.from(host.children).forEach((item) => resizeObserver.observe(item))

            this.resizeObserver = resizeObserver
            resizeObserver.observe(host)
            observeItems()

            const mutationObserver = new MutationObserver(() => {
                observeItems()
                this.updateTabIndex()
            })
            this.mutationObserver = mutationObserver
            mutationObserver.observe(host, { childList: true })
        })
    }

    ngOnDestroy() {
        this.resizeObserver?.disconnect()
        this.mutationObserver?.disconnect()
        this.itemsObserver?.disconnect()
    }

    /** @internal Moves the focus to the next or previous item, or the first or last, from an item's target. */
    onKeydown(event: KeyboardEvent) {
        if (!this.arrowKeys() || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
            return
        }
        const targets = this.targets()
        const index = targets.indexOf(event.target as HTMLElement)
        const next = index < 0 ? undefined : { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: targets.length - 1 }[event.key]
        if (next === undefined) {
            return
        }
        event.preventDefault()
        const target = targets[Math.max(0, Math.min(next, targets.length - 1))]
        if (target) {
            this.updateRoving(target)
            target.focus()
        }
    }

    /** @internal The item the focus goes into is the one Tab comes back to. */
    onFocusIn(event: FocusEvent) {
        if (!this.arrowKeys()) {
            return
        }
        const item = this.items().find((candidate) => candidate.contains(event.target as Node))
        if (item) {
            this.updateRoving(this.target(item))
        }
    }

    protected items(): HTMLElement[] {
        return Array.from(this.hostRef.nativeElement.children).filter(
            (child): child is HTMLElement => child.localName === 'nb-list-item' && !child.classList.contains('nb-list-loading')
        )
    }

    /** What takes an item's focus: its link, or the item. */
    protected target(item: HTMLElement): HTMLElement {
        return item.querySelector<HTMLElement>('.list-item-link') ?? item
    }

    protected targets(): HTMLElement[] {
        return this.items().map((item) => this.target(item))
    }

    /** The target of the selected item, by `selected` or as the current page. */
    protected selectedTarget(): HTMLElement | undefined {
        const item = this.items().find(
            (candidate) =>
                candidate.classList.contains('selected') ||
                candidate.querySelector('.list-item-link[aria-current]:not([aria-current=""], [aria-current="false"])')
        )
        return item && this.target(item)
    }

    /**
     * Gives the Tab stop to the target that last had the focus, or the selected item's, or the first, and the others
     * none, or puts their own tabindex back.
     */
    protected updateRoving(current?: HTMLElement) {
        const targets = this.arrowKeys() ? this.targets() : []
        for (const [element, tabIndex] of this.ownTabIndexes) {
            if (!targets.includes(element)) {
                if (tabIndex === null) {
                    element.removeAttribute('tabindex')
                } else {
                    element.setAttribute('tabindex', tabIndex)
                }
                this.ownTabIndexes.delete(element)
            }
        }
        if (!targets.length) {
            this.current = undefined
            if (!this.arrowKeys()) {
                this.itemsObserver?.disconnect()
                this.itemsObserver = undefined
            }
            return
        }
        if (current && targets.includes(current)) {
            this.current = current
        }
        const tabStop = this.current && targets.includes(this.current) ? this.current : (this.selectedTarget() ?? targets[0])
        for (const target of targets) {
            if (!this.ownTabIndexes.has(target)) {
                this.ownTabIndexes.set(target, target.getAttribute('tabindex'))
            }
            target.setAttribute('tabindex', target === tabStop ? '0' : '-1')
        }
        if (!this.itemsObserver && typeof MutationObserver !== 'undefined') {
            this.zone.runOutsideAngular(() => {
                // Items coming and going, and the selected one changing, e.g. as `routerLinkActive` sets `aria-current`.
                this.itemsObserver = new MutationObserver(() => this.updateRoving())
                this.itemsObserver.observe(this.hostRef.nativeElement, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['class', 'aria-current']
                })
            })
        }
    }

    protected updateTabIndex() {
        const host = this.hostRef.nativeElement
        // With arrow keys, the items take the focus, and the list scrolls to the focused one.
        const scrollable = !this.arrowKeys() && (host.scrollHeight > host.clientHeight || host.scrollWidth > host.clientWidth)

        // A tabindex set by the app is left alone.
        if (scrollable && !host.hasAttribute('tabindex')) {
            host.setAttribute('tabindex', '0')
            this.hasOwnTabIndex = true
        } else if (!scrollable && this.hasOwnTabIndex) {
            host.removeAttribute('tabindex')
            this.hasOwnTabIndex = false
        }
    }
}

/** The roles whose items say they're selected with `aria-selected`; other items say it with `aria-current`. */
const SELECTABLE_ROLES = new Set(['option', 'row', 'gridcell', 'treeitem', 'tab'])

/**
 * An item of a `nb-list`, holding any content; a direct child of the list.
 */
@Component({
    selector: 'nb-list-item',
    template: '<ng-content />',
    styleUrls: ['list-item.component.scss'],
    host: {
        '[attr.role]': 'role()',
        '[class.selected]': 'selected()',
        '[attr.aria-selected]': 'selectable() && selected() ? "true" : null',
        '[attr.aria-current]': '!selectable() && selected() ? "true" : null'
    }
})
export class NbListItemComponent {
    /** The ARIA role; `listitem` by default. */
    readonly role = input('listitem')

    /**
     * Marks the item as the selected one, e.g. the one a list–details layout shows. An item whose `nbListItemLink` is
     * the current page, its `aria-current` set, as `routerLinkActive` sets it, is selected without it.
     */
    readonly selected = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    protected readonly selectable = computed(() => SELECTABLE_ROLES.has(this.role()))
}

/**
 * The title of a `nb-list-item`, which takes its free space. A `nb-list-item-description` in it goes under the
 * title.
 */
@Component({
    selector: 'nb-list-item-title',
    template: '<ng-content />'
})
export class NbListItemTitleComponent {}

/** A description under the title of a `nb-list-item`, in a `nb-list-item-title`. */
@Component({
    selector: 'nb-list-item-description',
    template: '<ng-content />'
})
export class NbListItemDescriptionComponent {}

/** The actions of a `nb-list-item`, such as buttons, at its end. */
@Component({
    selector: 'nb-list-item-actions',
    template: '<ng-content />'
})
export class NbListItemActionsComponent {}

/**
 * Makes a link or button in a `nb-list-item`, usually its title, cover the whole item: a click anywhere on the item
 * follows it, and the item shows its hover, active and focus states. Its actions stay clickable on their own. It looks
 * like the text it's in, e.g. the title, not a link or a button; a class on it gives it a look of its own. A
 * `<button>` without a `tabindex` gets `tabindex="0"`, so a click focuses it in Safari too, as a look whose list shows
 * its selection while the list has the focus needs.
 *
 * ```html
 * <nb-list-item>
 *   <nb-list-item-title><a nbListItemLink routerLink="/invoices/1042">Invoice 1042</a></nb-list-item-title>
 * </nb-list-item>
 * ```
 */
@Directive({
    selector: '[nbListItemLink]',
    host: { class: 'list-item-link' }
})
export class NbListItemLinkDirective {
    constructor() {
        // A button without a tabindex is a Tab stop anyway, but WebKit, e.g. Safari and macOS web views, focuses one on a
        // click only with a tabindex, which a list whose selection shows while it has the focus needs.
        const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
        if (host.tagName === 'BUTTON' && !host.hasAttribute('tabindex')) {
            inject(Renderer2).setAttribute(host, 'tabindex', '0')
        }
    }
}
