import {
    afterNextRender,
    AfterViewChecked,
    AfterViewInit,
    AnimationCallbackEvent,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    computed,
    DestroyRef,
    DoCheck,
    ElementRef,
    inject,
    Injector,
    input,
    linkedSignal,
    OnChanges,
    OnInit,
    output,
    PLATFORM_ID,
    signal,
    SimpleChanges,
    viewChild
} from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { Router, NavigationEnd, NavigationExtras, NavigationSkipped, RouterLink } from '@angular/router'
import { filter, map } from 'rxjs/operators'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { isComposing } from '../cdk/keycodes/keycodes'
import { NB_WINDOW } from '../../theme.options'
import { animateExpand } from '../shared/expand-animation'
import { NbLayoutDirectionService } from '../../services/direction.service'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NB_MENU_PARENT } from '../menu-parent'
import { NbIconComponent, NbIconConfig } from '../icon/icon.component'
import { injectNbSelectedIconStyle, NbIconStyle } from '../component-defaults'
import { NbBadgeComponent } from '../badge/badge.component'
import { NbStatusService } from '../../services/status.service'
import { prefersReducedMotion } from '../shared/theme-motion'
import { injectNbKeys } from '../keys/keys.service'
import { NbMenuInternalService, NbMenuItem, NbMenuBag, NbMenuService, NbMenuBadgeConfig } from './menu.service'
import { injectNbMenuConfig, NbMenuSubmenus } from './menu-config'
import { bindNbMenuItemKeys, NB_MENU_KEYS_ELSEWHERE } from './menu-keys'

/** @internal */
declare const $localize: NbLocalize

export type NbMenuOrientation = 'vertical' | 'horizontal'

/**
 * What a menu is to assistive tech and the keyboard: `navigation`, links to the app's pages, e.g. a sidebar's, or
 * `menu`, a menu of actions and choices, e.g. a context menu's, with arrow keys to move through it.
 */
export type NbMenuMode = 'navigation' | 'menu'

/** The items of a menu in `menu` mode, as their roles say. */
const MENU_ITEMS = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'

/** How long a submenu takes to slide in as the menu drills into it, or back out, in milliseconds. */
const DRILL_DURATION = 200

/** How long a flyout submenu takes to fade in, in milliseconds, as an overlay does. */
const FLYOUT_DURATION = 120

/** How long the pointer rests on a parent before its flyout submenu opens, in milliseconds, as desktop menus wait. */
const FLYOUT_HOVER_DELAY = 200

/** The space between a flyout submenu and its menu, and the least it keeps from the viewport's edges, in pixels. */
const FLYOUT_GAP = 4
const FLYOUT_MARGIN = 8

/** How long typed letters add up to one search, in milliseconds, as a select's list waits. */
const TYPEAHEAD_DELAY = 200

/**
 * A run of a menu's items: the items after a group heading, up to the next heading or divider, are its group.
 *
 * @docs-private
 */
export interface NbMenuSection {
    heading?: NbMenuItem
    items: NbMenuItem[]
}

/** Whether a menu's items have a group heading, which in `menu` mode labels a group of the items after it. */
function hasGroups(items: NbMenuItem[]): boolean {
    return items.some((item) => item.group && !item.hidden)
}

/** A menu's items in runs: each group heading starts a group, which a divider or the next heading ends. */
function menuSections(items: NbMenuItem[]): NbMenuSection[] {
    let last: NbMenuSection = { items: [] }
    const sections = [last]
    for (const item of items) {
        if (item.group && !item.hidden) {
            last = { heading: item, items: [item] }
            sections.push(last)
        } else if (item.divider && last.heading) {
            last = { items: [item] }
            sections.push(last)
        } else {
            last.items.push(item)
        }
    }
    return sections.filter((section) => section.items.length)
}

/** Whether any of the items shows as an item: one that isn't hidden or a divider. */
function hasVisibleItems(items?: NbMenuItem[]): boolean {
    return !!items?.some((item) => !item.hidden && !item.divider)
}

/**
 * Tells an item apart from the others of its list by its place, title and link, so the list keeps the items it rendered
 * as the app recomputes them, e.g. in a `computed()`, as new objects with the same content.
 */
function menuItemKey(index: number, item: NbMenuItem): string {
    return item.divider ? `${index}:-` : `${index}:${item.title}:${item.link ?? item.url ?? ''}`
}

/**
 * Gives recomputed items the open submenus of the items they replace, by their keys, unless they say whether theirs is
 * open themselves.
 */
function keepExpanded(before: NbMenuItem[], after: NbMenuItem[]) {
    after.forEach((item, index) => {
        const old = before.at(index)
        if (!old || old === item || menuItemKey(index, old) !== menuItemKey(index, item)) {
            return
        }
        item.expanded ??= old.expanded
        if (old.children && item.children && old.children !== item.children) {
            keepExpanded(old.children, item.children)
        }
    })
}

/** Whether an item is a choice, an action with `checked`, which shows a check mark while it's checked. */
function isChoiceItem(item: NbMenuItem): boolean {
    return item.checked !== undefined && !item.link && !item.url && !item.group && !hasVisibleItems(item.children)
}

/** Whether a level of a menu has a choice, whose check mark's column its other items keep, so their titles line up. */
function hasChoices(items?: NbMenuItem[]): boolean {
    return !!items?.some((item) => !item.hidden && isChoiceItem(item))
}

/**
 * @internal Turns a checkbox on or off, or checks a radio and unchecks the radios beside it, up to a divider or a group
 * heading; `items` are the menu's top-level items.
 */
export function nbCheckMenuItem(item: NbMenuItem, items: ReadonlyArray<NbMenuItem>) {
    if (!isRadio(item)) {
        item.checked = !item.checked
        return
    }
    const siblings = item.parent?.children ?? items
    const index = siblings.indexOf(item)
    // The runs of items between dividers and group headings; the item's run is its set.
    let run = new Array<NbMenuItem>()
    for (const sibling of siblings.slice(0, index)) {
        run = sibling.divider || sibling.group ? [] : [...run, sibling]
    }
    for (const sibling of siblings.slice(index)) {
        if (sibling.divider || sibling.group) {
            break
        }
        run.push(sibling)
    }
    for (const sibling of run.filter(isRadio)) {
        sibling.checked = sibling === item
    }
}

/** Whether a choice is one of a set, which a click checks rather than turns on or off. */
function isRadio(item: NbMenuItem): boolean {
    return item.checked !== undefined && (item.ariaRole === 'radio' || item.ariaRole === 'menuitemradio')
}

export enum NbToggleStates {
    Expanded = 'expanded',
    Collapsed = 'collapsed'
}

@Component({
    selector: '[nbMenuItem]',
    templateUrl: './menu-item.component.html',
    // Menu items are plain objects that apps and the menu service change in place.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NbIconComponent, RouterLink, NgTemplateOutlet, NbBadgeComponent],
    host: {
        '[class]': 'statusClass()',
        // In a menu, the list item is only a container: its link is the menu item.
        '[attr.role]': 'menuMode() ? \'none\' : null'
    }
})
export class NbMenuItemComponent implements DoCheck, AfterViewInit, AfterViewChecked {
    protected readonly menuService = inject(NbMenuService)
    protected readonly directionService = inject(NbLayoutDirectionService)
    protected readonly destroyRef = inject(DestroyRef)
    protected readonly statusService = inject(NbStatusService)
    protected readonly selectedIconStyle = injectNbSelectedIconStyle()
    protected readonly texts = injectNbTexts('menu', () => ({
        submenu: (title: string) => $localize`:@@nb.menu.submenu:${title}:title: submenu`,
        back: (title: string) => $localize`:@@nb.menu.back:Back to ${title}:title:`
    }))

    readonly menuItem = input.required<NbMenuItem>()
    readonly badge = input<NbMenuBadgeConfig>()
    /** @internal A top-level item of a horizontal menu, whose children open below it. */
    readonly dropdown = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    readonly hoverItem = output<NbMenuItem>()
    readonly toggleSubMenu = output<NbMenuItem>()
    readonly selectItem = output<NbMenuItem>()
    readonly itemClick = output<NbMenuItem>()

    // The menu it's in, which says how a selection shows.
    private readonly menu = inject(NbMenuComponent, { optional: true })

    protected readonly itemKey = menuItemKey
    protected readonly hasGroups = hasGroups
    protected readonly sections = menuSections

    /** An entry of a list, which the template's context doesn't type. */
    protected asItem(item: NbMenuItem): NbMenuItem {
        return item
    }

    /**
     * Whether the item isn't a choice but one is beside it, whose check mark's column it keeps; in a submenu open under
     * its item, one beside an item it's under too, so its titles stay indented from theirs.
     */
    protected keepsCheckColumn(): boolean {
        if (this.isChoice()) {
            return false
        }
        let parent = this.menuItem().parent
        if (hasChoices(parent?.children ?? this.menu?.items())) {
            return true
        }
        while (parent && !this.drills() && !this.flyout()) {
            parent = parent.parent
            if (hasChoices(parent?.children ?? this.menu?.items())) {
                return true
            }
        }
        return false
    }

    /** Whether the item is a radio, one of a set of choices, which a look may mark with a dot. */
    protected isRadioChoice(): boolean {
        return this.isChoice() && isRadio(this.menuItem())
    }

    /** @internal */
    readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef)
    protected readonly keys = injectNbKeys()

    constructor() {
        this.menu?.registerItem(this.elementRef.nativeElement, this)
    }

    /** The shortcut shown at the item's end: its `shortcut`, or its `keys` where shortcuts show. */
    protected shortcutText(): string | undefined {
        const item = this.menuItem()
        const keys = this.keys()
        return item.shortcut ?? (keys.show ? keys.describe(item.keys)?.label : undefined)
    }

    /** The item's `aria-keyshortcuts`: its `keyShortcuts`, or its `keys`'. */
    protected ariaKeys(): string | null {
        const item = this.menuItem()
        return item.keyShortcuts ?? this.keys().describe(item.keys)?.aria ?? null
    }

    toggleState = NbToggleStates.Collapsed

    private readonly submenu = viewChild<ElementRef<HTMLElement>>('submenu')
    private rendered?: { submenu: HTMLElement, state: NbToggleStates }
    private closing?: Keyframe
    // Whether the item has rendered, and the submenu it rendered with: one that appears later opens, unlike that one,
    // which Angular reports entering after the item has rendered.
    private itemRendered = false
    private firstSubmenu?: HTMLElement

    ngDoCheck() {
        this.toggleState = this.isExpanded() ? NbToggleStates.Expanded : NbToggleStates.Collapsed
        // The styles its collapsed state drops at once, read while it's open: a dropdown keeps its border and shadow
        // until it has closed, so its items don't shift as it closes.
        if (this.rendered?.state === NbToggleStates.Expanded && this.toggleState === NbToggleStates.Collapsed) {
            const { borderWidth, boxShadow, margin } = getComputedStyle(this.rendered.submenu)
            this.closing = { borderWidth, boxShadow, margin }
        }
    }

    // Menu items are plain objects, so the item compares the state its submenu rendered with the one it had; a submenu
    // that only now renders shows its state without animating.
    ngAfterViewChecked() {
        const submenu = this.submenu()?.nativeElement
        if (submenu && this.rendered?.submenu === submenu && this.rendered.state !== this.toggleState) {
            const expanded = this.toggleState === NbToggleStates.Expanded
            if (this.flyout()) {
                if (expanded) {
                    this.menu?.placeFlyout(this.elementRef.nativeElement, submenu)
                }
            } else {
                animateExpand(submenu, expanded, { easing: 'ease-in-out' }, expanded ? {} : this.closing)
            }
        }
        this.closing = undefined
        this.rendered = submenu ? { submenu, state: this.toggleState } : undefined
    }

    ngAfterViewInit() {
        this.itemRendered = true
        this.firstSubmenu = this.submenu()?.nativeElement
        this.menuService
            .onSubmenuToggle()
            .pipe(
                filter(({ item }) => item === this.menuItem()),
                map(({ item }: NbMenuBag) => item.expanded || !this.collapsible()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((isExpanded) => (this.toggleState = isExpanded ? NbToggleStates.Expanded : NbToggleStates.Collapsed))
    }

    onToggleSubMenu(item: NbMenuItem) {
        if (!item.disabled) {
            this.toggleSubMenu.emit(item)
        }
    }

    /**
     * The item's place in the tab order: none while it's disabled; in a menu, only the item the keyboard is on has one,
     * as the arrow keys move between them.
     */
    protected tabIndex(): number {
        const item = this.menuItem()
        if (item.disabled) {
            return -1
        }
        return !this.menu || !this.menuMode() || this.menu.isRoving(item) ? 0 : -1
    }

    /** Whether the item is in a menu in `menu` mode. */
    protected menuMode(): boolean {
        return this.menu?.mode() === 'menu'
    }

    /** Whether the item's submenu shows in place of the menu's items, so it doesn't open under the item. */
    protected drills(): boolean {
        return !!this.menu?.drills()
    }

    /** Whether the item's submenu opens beside the menu rather than under the item. */
    protected flyout(): boolean {
        return !!this.menu?.flyout()
    }

    /**
     * The role of the item's link: in a menu, a `menuitem`, or a `menuitemcheckbox` or `menuitemradio` for a choice;
     * else the item's `ariaRole`, which for an action is a `button`, or a `checkbox` for a choice, by default.
     */
    protected role(kind: 'link' | 'action'): string | null {
        const item = this.menuItem()
        if (this.menuMode()) {
            if (item.ariaRole?.startsWith('menuitem')) {
                return item.ariaRole
            }
            if (this.isChoice()) {
                return isRadio(item) ? 'menuitemradio' : 'menuitemcheckbox'
            }
            return 'menuitem'
        }
        if (kind === 'link') {
            return item.ariaRole ?? null
        }
        return item.ariaRole || (this.isChoice() ? 'checkbox' : 'button')
    }

    /** A submenu that appears open, as the item gets children, opens. */
    protected submenuEnter(event: AnimationCallbackEvent) {
        const submenu = event.target as HTMLElement
        if (this.itemRendered && submenu !== this.firstSubmenu && submenu.classList.contains('expanded')) {
            if (this.flyout()) {
                this.menu?.placeFlyout(this.elementRef.nativeElement, submenu)
            } else {
                animateExpand(submenu, true, { easing: 'ease-in-out' })
            }
        }
        event.animationComplete()
    }

    /** A submenu that goes while it shows, as the item loses its children, closes first. */
    protected submenuLeave(event: AnimationCallbackEvent) {
        const submenu = event.target as HTMLElement
        const animation = submenu.classList.contains('expanded') && !this.flyout()
            ? animateExpand(submenu, false, { easing: 'ease-in-out' })
            : undefined
        if (animation) {
            animation.finished.then(() => event.animationComplete(), () => event.animationComplete())
        } else {
            event.animationComplete()
        }
    }

    /** Going to a parent's own page opens its submenu, so its pages show. */
    openSubMenu(item: NbMenuItem) {
        if (!item.expanded && !item.disabled) {
            this.toggleSubMenu.emit(item)
        }
    }

    onHoverItem(item: NbMenuItem) {
        this.hoverItem.emit(item)
    }

    onSelectItem(item: NbMenuItem) {
        if (!item.disabled) {
            this.selectItem.emit(item)
        }
    }

    onItemClick(item: NbMenuItem) {
        if (!item.disabled) {
            this.itemClick.emit(item)
        }
    }

    /** An item whose children are all hidden renders as a plain item, without an expand toggle. */
    hasVisibleChildren(): boolean {
        return hasVisibleItems(this.menuItem().children)
    }

    /** Whether the item is a choice, which shows a check mark while it's checked. */
    isChoice(): boolean {
        return isChoiceItem(this.menuItem())
    }

    /** @internal The class of the item's status, which colours it. */
    statusClass(): string {
        return this.statusService.getStatusClass(this.menuItem().status) ?? ''
    }

    /** Whether the submenu opens and closes: unless the item says otherwise, and always as a dropdown. */
    collapsible(): boolean {
        return this.dropdown() || this.menuItem().collapsible !== false
    }

    /** Whether the item has a toggle for its submenu. */
    hasToggle(): boolean {
        return this.hasVisibleChildren() && this.collapsible()
    }

    /** Whether the submenu shows: open, or one that doesn't close. */
    isExpanded(): boolean {
        return !!this.menuItem().expanded || !this.collapsible()
    }

    /**
     * Whether the item shows as selected: the selected item, and its parents unless the menu marks only the item; then a
     * parent shows it only while its closed submenu hides the item.
     */
    isActive(): boolean {
        const item = this.menuItem()
        if (!item.selected) {
            return false
        }
        return this.menu?.highlightParents() !== false
            || !this.isExpanded()
            || !item.children?.some((child) => child.selected && !child.hidden)
    }

    /** The icon the item shows: its `selectedIcon` while it shows as selected, if it has one. */
    protected shownIcon(): string | NbIconConfig | undefined {
        const item = this.menuItem()
        return (this.isActive() && item.selectedIcon) || item.icon
    }

    /**
     * The style of the icon the item shows: its `selectedIcon` as named, its `icon` while it shows as selected in the
     * `selectedIconStyle` default, if there's one, and otherwise as the app's icons are drawn.
     */
    protected shownIconStyle(): NbIconStyle | null | undefined {
        if (!this.isActive()) {
            return undefined
        }
        return this.menuItem().selectedIcon ? null : this.selectedIconStyle()
    }

    /**
     * Whether a `url` item opens in the current tab; a link opened elsewhere (for example `target="_blank"`)
     * shouldn't take the selection.
     * */
    opensInPlace(item: NbMenuItem): boolean {
        return !item.target || item.target === '_self'
    }

    /**
     * One chevron, which the styles turn: down while the submenu is open, else towards the item's end, or up in a
     * dropdown.
     */
    getExpandStateIcon(): string {
        return 'chevron-down-outline'
    }
}

/**
 * A navigation menu of `NbMenuItem`s, with submenus of any depth, in a column or in a row.
 *
 * Basic example
 *
 * @stacked-example(Showcase, menu/menu-showcase.component)
 *
 * ```ts
 * // ...
 * items: NbMenuItem[] = [
 *  {
 *    title: 'Home',
 *    link: '/'
 *  },
 *  {
 *    title: 'Dashboard',
 *    link: 'dashboard'
 *  }
 * ];
 * // ...
 * <nb-menu [items]="items"></nb-menu>
 * ```
 * ### Installation
 *
 * Import `NbMenuComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbMenuComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * and add `provideNbMenu()` to the application providers:
 * ```ts
 * bootstrapApplication(AppComponent, {
 *   providers: [provideNbMenu()],
 * });
 * ```
 *
 * ### Usage
 *
 * Two-level menu example
 * @stacked-example(Two Levels, menu/menu-children.component)
 *
 * An item with children and a `link` or `url` has its own page: its title goes there and opens its submenu, and a
 * separate button, named "{title} submenu", opens and closes the submenu without leaving the page.
 *
 *
 * With `autoCollapse`, opening a submenu closes the others:
 * @stacked-example(Autocollapse Menu, menu/menu-autocollapse.component)
 *
 * The selected item keeps its colours under the pointer; in a submenu, the `menu-submenu-item-selected-hover-*`
 * variables can change them. The parents of the selected item show as selected too. With `highlightParents` set to
 * `false`, only the item does, and a parent while its closed submenu hides the item. An item with `collapsible: false`
 * always shows its children, without a toggle, e.g. the sections of the page it links to:
 * ```html
 * <nb-menu [items]="[{ title: 'Guide', link: '/guide', collapsible: false, children: sections }]"
 *          [highlightParents]="false" />
 * ```
 *
 * An item's `badge` shows an `nb-badge` after its title:
 * @stacked-example(Menu item badge, menu/menu-badge.component)
 *
 * An item with `divider` is a line between groups of items. An item's `status` colours it, e.g. `danger` for one
 * that deletes. A `disabled` item shows in `menu-item-disabled-text-color`, as one that can't be used now: it has
 * `aria-disabled`, isn't followed, checked or opened, sends no click or select events, and the keyboard passes over
 * it. An action item with `checked` is a choice with a check mark: a `checkbox`, or with `ariaRole: 'radio'` one of
 * the radios up to the next divider or group heading, e.g. a sort order. The menu checks it as it's clicked:
 * ```ts
 * items: NbMenuItem[] = [
 *   { title: 'Name', ariaRole: 'radio', checked: true },
 *   { title: 'Date modified', ariaRole: 'radio', checked: false },
 *   { title: 'Show archived', checked: false },
 *   NbMenuItem.divider(),
 *   { title: 'Delete', icon: 'trash-2-outline', status: 'danger' }
 * ]
 * ```
 *
 * An item's `keys` give it a keyboard shortcut, e.g. `Mod+O` or a standard action's, `{ action: 'save' }`: it shows at
 * the item's end, muted, as the platform writes it, e.g. `⌘S` on a Mac and `Ctrl+S` elsewhere, in a menu and in a
 * context menu alike, assistive tech reads it as the item's `aria-keyshortcuts`, and pressing it does what a click on
 * the item does, while the menu is on the page, in the `nbKeysScope` it's in. Here they work while the focus is in the
 * card, its scope. See [Keyboard Shortcuts](components/navigation/keyboard-shortcuts) for how to write them, where they
 * show and where they work:
 * @stacked-example(Shortcuts, menu/menu-shortcuts.component)
 *
 * An item's `shortcut` shows text of the app's own there instead, the same on every platform, and `keyShortcuts` names
 * its keys for assistive tech in `aria-keyshortcuts` syntax, e.g. `Control+N`; the menu binds neither.
 *
 * The `menu-*` theme variables apply to every menu: in the sidebar, in the header and in context menus. A sidebar's
 * menu takes its colours from the `sidebar-menu-*` ones (see the sidebar). To size one kind of menu apart, set a
 * variable on it in CSS, e.g. smaller items in context menus:
 * ```css
 * nb-context-menu nb-menu {
 *   --menu-item-padding: 0.375rem 0.75rem;
 *   --menu-submenu-item-padding: 0.375rem 0.75rem;
 * }
 * ```
 * A theme's variables that take another's value, such as `menu-submenu-item-padding` from `menu-item-padding`, get it
 * as the theme is built, so set them too.
 *
 * A menu is navigation by default: links to the app's pages, e.g. in a sidebar, the selected one marked as the current
 * page. With `mode="menu"` it's a menu of actions and choices, as a context menu's is: a `menu` of `menuitem`s,
 * `menuitemcheckbox`es and `menuitemradio`s, with a group heading naming the `group` of the items after it, and the
 * keyboard of a menu (see `mode`).
 *
 * Submenus open under their items by default. With `submenus="drill"` a submenu shows in place of the menu's items,
 * sliding in from the end, with a row at the top, named by its item's title, to go back, as on phones; a narrow menu,
 * e.g. a context menu on a phone, then needn't grow to show it. With `submenus="stack"` a submenu shows on a card that
 * grows over the menu from its item's row, headed by the item, the menu dimmed behind it, as iOS's menus open theirs.
 * `provideNbMenu({ submenus: 'drill' })` makes it every menu's default. A platform look of `@liquid-js/lyr-native` may
 * make one context menus' default, as its platform's popup menus open theirs, and may give the row its back icon; a
 * sidebar's or a page's menu opens submenus under their items unless the app says otherwise.
 * ```html
 * <nb-menu [items]="items" submenus="drill" />
 * ```
 *
 * With `orientation="horizontal"` the top-level items are in a row, e.g. in the layout header, and their children
 * open in a dropdown below them. One dropdown is open at a time, and it closes when an item in it is picked, on
 * Escape, and when focus or a click goes elsewhere. Deeper levels expand inside the dropdown. In the layout header,
 * the top-level items take `menu-header-item-padding`, which makes them as tall as the header's medium buttons.
 * @stacked-example(Horizontal, menu/menu-horizontal.component)
 * @playground In the header
 * ```html
 * <nb-layout>
 *   <nb-layout-header>
 *     <nb-menu orientation="horizontal" />
 *     <button nbButton>Sign in</button>
 *   </nb-layout-header>
 *   <nb-layout-column>The page's content.</nb-layout-column>
 * </nb-layout>
 * ```
 * @playground In a sidebar
 * ```html
 * <nb-layout>
 *   <nb-layout-header fixed>
 *     <button nbButton ghost aria-label="Menu" (click)="sidebar.toggle(true)"><nb-icon icon="menu-outline" /></button>
 *   </nb-layout-header>
 *   <nb-sidebar #sidebar responsive closeOnNavigation closeOnOutsideClick>
 *     <nb-menu />
 *   </nb-sidebar>
 *   <nb-layout-column>The page's content.</nb-layout-column>
 * </nb-layout>
 * ```
 * @styles
 *
 * menu-background-color:
 * menu-text-color:
 * menu-text-font-family:
 * menu-text-font-size:
 * menu-text-font-weight:
 * menu-text-line-height:
 * menu-group-text-color:
 * menu-back-text-align:
 * menu-back-text-font-weight:
 * menu-item-border-radius:
 * menu-item-padding:
 * menu-header-item-padding:
 * menu-item-hover-background-color:
 * menu-item-hover-cursor:
 * menu-item-focus-background-color:
 * menu-item-outline-width:
 * menu-item-outline-color:
 * menu-item-hover-text-color:
 * menu-item-icon-hover-color:
 * menu-item-selected-background-color:
 * menu-item-selected-text-color:
 * menu-item-icon-selected-color:
 * menu-item-selected-indicator-width:
 * menu-item-selected-indicator-color:
 * menu-item-icon-color:
 * menu-item-disabled-text-color:
 * menu-item-icon-disabled-color:
 * menu-item-icon-end-margin:
 * menu-item-icon-width:
 * menu-item-divider-color:
 * menu-item-divider-style:
 * menu-item-divider-width:
 * menu-item-checkmark-color:
 * menu-item-shortcut-text-color:
 * menu-item-shortcut-text-font-size:
 * menu-item-shortcut-text-font-weight:
 * menu-item-shortcut-text-font-style:
 * menu-item-shortcut-start-margin:
 * menu-item-basic-text-color:
 * menu-item-primary-text-color:
 * menu-item-success-text-color:
 * menu-item-info-text-color:
 * menu-item-warning-text-color:
 * menu-item-danger-text-color:
 * menu-item-control-text-color:
 * menu-divider-color:
 * menu-divider-style:
 * menu-divider-width:
 * menu-divider-margin:
 * menu-submenu-background-color:
 * menu-submenu-text-color:
 * menu-submenu-margin:
 * menu-submenu-start-padding:
 * menu-submenu-item-border-color:
 * menu-submenu-item-border-style:
 * menu-submenu-item-border-width:
 * menu-submenu-item-border-radius:
 * menu-submenu-item-padding:
 * menu-submenu-item-hover-background-color:
 * menu-submenu-item-focus-background-color:
 * menu-submenu-item-hover-border-color:
 * menu-submenu-item-hover-text-color:
 * menu-submenu-item-icon-hover-color:
 * menu-submenu-item-selected-background-color:
 * menu-submenu-item-selected-border-color:
 * menu-submenu-item-selected-text-color:
 * menu-submenu-item-icon-selected-color:
 * menu-submenu-item-selected-hover-background-color:
 * menu-submenu-item-selected-hover-border-color:
 * menu-submenu-item-selected-hover-text-color:
 * menu-submenu-item-icon-selected-hover-color:
 * menu-dropdown-background-color:
 * menu-dropdown-border-style:
 * menu-dropdown-border-width:
 * menu-dropdown-border-color:
 * menu-dropdown-border-radius:
 * menu-dropdown-shadow:
 * menu-dropdown-min-width:
 * menu-dropdown-padding:
 */
@Component({
    selector: 'nb-menu',
    styleUrls: ['./menu.component.scss'],
    templateUrl: './menu.component.html',
    // Menu items are plain objects that apps and the menu service change in place.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NbMenuItemComponent, NgTemplateOutlet, NbIconComponent],
    // Its own, which reads the address of the router the menu is under, e.g. a nested one's, rather than the app's.
    providers: [NbMenuInternalService],
    host: {
        '[class.horizontal]': 'horizontal()',
        '[class.drill]': 'drills()',
        '[class.stack]': '!!behind()',
        '[class.flyout]': 'flyout()',
        '(click)': 'onStackClick($event)',
        '(pointerover)': 'onPointerOver($event)',
        '(document:click)': 'onDocumentClick($event)',
        '(focusout)': 'onFocusOut($event)',
        '(focusin)': 'onFocusIn($event)',
        '(keydown.escape)': 'onEscape($event)',
        '(keydown)': 'onKeydown($event)'
    }
})
export class NbMenuComponent implements OnInit, OnChanges, AfterViewInit {
    protected readonly window = inject(NB_WINDOW)
    protected readonly platformId = inject(PLATFORM_ID)
    protected readonly menuInternalService = inject(NbMenuInternalService)
    protected readonly parent = inject(NB_MENU_PARENT, { optional: true })
    protected readonly router = inject(Router)
    protected readonly cd = inject(ChangeDetectorRef)

    protected readonly destroyRef = inject(DestroyRef)
    protected readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef)
    protected readonly itemKey = menuItemKey

    /**
     * Names the menu, so `NbMenuService` can address it and tell its events apart when there are several menus.
     */
    readonly tag = input<string>()

    /**
     * The items. The menu changes them in place: it sets `parent`, `selected` and `expanded`. A new array, e.g. from a
     * `computed()`, keeps the rendered items and open submenus of those with the same place, title and link, unless an
     * item sets `expanded` itself.
     *
     * @sample
     * [
     *   { "title": "Workspace", "group": true },
     *   { "title": "Dashboard", "icon": "home-outline" },
     *   { "title": "Inbox", "icon": "email-outline", "badge": { "text": "12", "status": "primary" } },
     *   {
     *     "title": "Projects",
     *     "icon": "folder-outline",
     *     "expanded": true,
     *     "children": [
     *       { "title": "Website", "badge": { "dotMode": true, "status": "warning" } },
     *       { "title": "Mobile app", "children": [{ "title": "iOS" }, { "title": "Android" }] },
     *       { "title": "Archived" }
     *     ]
     *   },
     *   { "title": "Reports", "icon": "bar-chart-outline", "children": [{ "title": "Sales" }, { "title": "Traffic" }] },
     *   { "title": "Account", "group": true },
     *   { "title": "Settings", "icon": "settings-2-outline" },
     *   { "title": "Help", "icon": "question-mark-circle-outline", "url": "https://example.com", "target": "_blank" },
     *   { "title": "Log out", "icon": "log-out-outline" }
     * ]
     */
    readonly items = input<NbMenuItem[]>([])

    /**
     * Closes the other submenus when one opens, and when an item is selected.
     */
    readonly autoCollapse = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Shows the parents of the selected item as selected too (`true` by default). With `false` only the item shows as
     * selected, and a parent while its closed submenu hides the item.
     */
    readonly highlightParents = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /**
     * Shows the top-level items in a column, or in a row with their children in dropdowns.
     */
    readonly orientation = input<NbMenuOrientation>('vertical')

    /**
     * What the menu is to assistive tech and the keyboard: `navigation` (default), links to the app's pages, e.g. a
     * sidebar's, the selected one the current page (`aria-current`); or `menu`, a menu of actions and choices, e.g. a
     * context menu's, which takes this: a `menu` of `menuitem`s, `menuitemcheckbox`es and `menuitemradio`s, the
     * arrow keys, Home, End and typed letters moving between them and passing over disabled ones, Enter and Space
     * choosing one, the arrow towards the end opening a submenu and the one towards the start closing it, Escape
     * closing one level and Tab closing the context menu.
     */
    readonly mode = input<NbMenuMode>('navigation')

    /**
     * How submenus show: `inline` (default), their items opening under their item; `drill`, their items in place of
     * the menu's, sliding in, with a row at the top, named by their item's title, to go back; `stack`, their items on a
     * card that grows over the menu from their item's row, headed by the item with its chevron turned down, the menu
     * dimmed behind it, where a click goes back, as iOS's menus open theirs; or `flyout`, on a card of their own beside
     * the menu, at their item's row, past the menu's end or, where there's no room there, its start, as a desktop's
     * cascading menus open theirs. Unset, it's `provideNbMenu`'s `submenus`, or in a context menu a platform look's.
     * A horizontal menu's dropdowns open under their items whatever it is.
     *
     * Drilling in moves the focus to the submenu's first item, and going back to its item. As a submenu that opens
     * under its item, the item is `expanded` while the menu is drilled into it, and `NbMenuService.onSubmenuToggle()`
     * tells as the menu drills in and goes back.
     *
     * A flyout opens as a submenu under its item does, with a click, Enter, Space or the arrow towards the end, the focus
     * going to its first item, and with the mouse resting on its item; one is open on each level. The arrow keys and
     * typed letters move through its items only; the arrow towards the start and Escape close it, the focus going back
     * to its item. Where a flyout fits beside the menu on neither side, e.g. on a phone, it opens over the menu: drill in
     * there instead, e.g. with a platform look's phone defaults.
     */
    readonly submenusInput = input<NbMenuSubmenus | undefined>(undefined, { alias: 'submenus' })

    protected readonly config = injectNbMenuConfig()

    /** How submenus show: the `submenus` input, or the defaults'. */
    readonly submenus = linkedSignal(() => this.submenusInput() ?? this.config().submenus ?? 'inline')

    /** @internal Whether submenus show in place of the menu's items: `drill` and `stack`. */
    readonly drills = computed(() => !this.horizontal() && this.submenus() !== 'inline' && this.submenus() !== 'flyout')

    /** @internal Whether submenus open beside the menu, each on a card of its own at its item's row: `flyout`. */
    readonly flyout = computed(() => !this.horizontal() && this.submenus() === 'flyout')

    // The item whose submenu shows in place of the menu's items.
    private readonly drilledInto = signal<NbMenuItem | undefined>(undefined)

    /** The item whose submenu the menu is drilled into, if it still has items to show. */
    protected readonly drilled = computed(() => {
        const item = this.drilledInto()
        return this.drills() && item && !item.hidden && hasVisibleItems(item.children) ? item : undefined
    })

    /** The items the menu shows at its top: the drilled-into submenu's, or its own. */
    protected readonly level = computed(() => this.drilled()?.children ?? this.items())

    /** With `stack`, the items of the level the submenu shows over, dimmed behind its card. */
    protected readonly behind = computed(() => {
        const drilled = this.drilled()
        return drilled && this.submenus() === 'stack' ? (drilled.parent?.children ?? this.items()) : undefined
    })

    protected readonly texts = injectNbTexts('menu', () => ({
        submenu: (title: string) => $localize`:@@nb.menu.submenu:${title}:title: submenu`,
        back: (title: string) => $localize`:@@nb.menu.back:Back to ${title}:title:`
    }))

    protected readonly horizontal = computed(() => this.orientation() === 'horizontal')
    protected readonly menuMode = computed(() => this.mode() === 'menu')
    protected readonly hasGroups = hasGroups
    protected readonly sections = menuSections
    protected readonly directionService = inject(NbLayoutDirectionService)
    protected readonly injector = inject(Injector)

    // The item components by their elements, for the keyboard, which moves between elements.
    private readonly itemComponents = new WeakMap<Element, NbMenuItemComponent>()
    // The item the keyboard is on in `menu` mode, which alone is in the tab order; the first one until it moves.
    private readonly roving = signal<NbMenuItem | undefined>(undefined)
    private typed = ''
    private typedAt = 0

    /** An entry of a list, which the template's context doesn't type. */
    protected asItem(item: NbMenuItem): NbMenuItem {
        return item
    }

    /** @internal Tells the menu an item's element, for the keyboard. */
    registerItem(element: Element, item: NbMenuItemComponent) {
        this.itemComponents.set(element, item)
    }

    /** @internal Whether an item is the one in the tab order, in `menu` mode. */
    isRoving(item: NbMenuItem): boolean {
        const roving = this.roving()
        if (roving && !roving.hidden && !roving.disabled) {
            return roving === item
        }
        return item === this.level().find((candidate) => !candidate.hidden && !candidate.divider && !candidate.group && !candidate.disabled)
    }

    /**
     * Shows an item's submenu in place of the menu's items, sliding in, and focuses its first item. The item is
     * `expanded` meanwhile, and `NbMenuService.onSubmenuToggle()` tells of it, as of a submenu opening under its item.
     */
    drillInto(item: NbMenuItem) {
        item.expanded = true
        this.menuInternalService.submenuToggle(item, this.tag())
        this.drilledInto.set(item)
        this.slideLevel(true, () => this.focus(this.levelLinks()[0]))
    }

    /**
     * @internal With `stack`, a click on the menu behind a submenu's card goes back: it's inert, so the click lands on
     * the menu itself.
     */
    onStackClick(event: MouseEvent) {
        const target = event.target instanceof Element ? event.target : null
        if (this.behind() && (target === this.elementRef.nativeElement || target?.closest('.menu-behind'))) {
            event.preventDefault()
            this.drillBack()
        }
    }

    /** Goes back from the submenu the menu is drilled into, its item no longer `expanded`, and focuses its item. */
    drillBack() {
        const from = this.drilled()
        if (!from) {
            return
        }
        from.expanded = false
        this.menuInternalService.submenuToggle(from, this.tag())
        this.drilledInto.set(from.parent)
        this.slideLevel(false, () => {
            const element = [...this.elementRef.nativeElement.querySelectorAll('.menu-item')].find(
                (candidate) => this.itemComponents.get(candidate)?.menuItem() === from
            )
            this.focus(element?.querySelector<HTMLElement>(':scope > a, :scope > .menu-item-row > a') ?? undefined)
        })
    }

    constructor() {
        // Its items' shortcuts work while it's on the page, unless something else runs them, e.g. a context menu's host.
        if (!inject(NB_MENU_KEYS_ELSEWHERE, { optional: true })) {
            bindNbMenuItemKeys(() => this.items(), (item) => this.onItemClick(item))
        }
        // A menu that goes while drilled in, e.g. a context menu that closes, opens at its top next time: its items
        // shouldn't stay `expanded` meanwhile.
        this.destroyRef.onDestroy(() => {
            for (let item = this.drilled(); item?.expanded; item = item.parent) {
                item.expanded = false
                this.menuInternalService.submenuToggle(item, this.tag())
            }
            // Its flyout submenus too, which would open again unplaced.
            if (this.flyout()) {
                this.closeFlyouts(this.items())
            }
            clearTimeout(this.hoverTimer)
        })
    }

    ngOnInit() {
        this.menuInternalService.prepareItems(this.items())
        // Before the first render, so the menu opens with the current page's submenu open rather than animating it open.
        // It keeps a selection the app set when the URL matches no item.
        this.selectFromUrl()

        this.menuInternalService
            .onAddItem(this.tag())
            .pipe(
                filter((data: { tag?: string, items: NbMenuItem[] }) => this.compareTag(data.tag)),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((data) => this.onAddItem(data))

        this.menuInternalService
            .onNavigateHome(this.tag())
            .pipe(
                filter((data: { tag?: string }) => this.compareTag(data.tag)),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.navigateHome())

        this.menuInternalService
            .onGetSelectedItem(this.tag())
            .pipe(
                filter((data) => this.compareTag(data.tag)),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((data) => {
                data.listener.next({ tag: this.tag(), item: this.getSelectedItem(this.items()) })
            })

        this.menuInternalService
            .onCollapseAll(this.tag())
            .pipe(
                filter((data: { tag?: string }) => this.compareTag(data.tag)),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.collapseAll())

        this.router.events
            .pipe(
                // Also a navigation to the URL already shown, which the router skips.
                filter((event) => event instanceof NavigationEnd || event instanceof NavigationSkipped),
                takeUntilDestroyed(this.destroyRef)
            )
        // The URL changed, so a selection it doesn't match is stale.
            .subscribe(() => this.selectFromUrl(true))
    }

    ngOnChanges(changes: SimpleChanges) {
    // A new items array needs the same preparation and URL selection as the initial one.
        if (changes['items'] && !changes['items'].firstChange) {
            keepExpanded(changes['items'].previousValue ?? [], this.items())
            this.menuInternalService.prepareItems(this.items())
            this.selectFromUrl()
        }
    }

    ngAfterViewInit() {
    // Shared items arrays keep `selected` from a menu that was destroyed on another page.
        setTimeout(() => this.selectFromUrl(true))
    }

    onAddItem(data: { tag?: string, items: NbMenuItem[] }) {
        this.items().push(...data.items)

        this.menuInternalService.prepareItems(this.items())
        this.selectFromUrl()
    }

    onHoverItem(item: NbMenuItem) {
        this.menuInternalService.itemHover(item, this.tag())
    }

    onToggleSubMenu(item: NbMenuItem) {
        if (item.disabled || this.parent?.submenuToggle(item) === false) {
            return
        }
        if (this.drills()) {
            this.drillInto(item)
            return
        }
        if (this.flyout()) {
            // One flyout open on each level, as a desktop's cascading menus have; closing one closes those it opened.
            this.closeFlyouts(item.expanded ? (item.children ?? []) : (item.parent?.children ?? this.items()), item)
            this.cd.markForCheck()
        }
        if (this.horizontal() && this.items().includes(item)) {
            this.closeDropdowns(item)
        }
        if (this.autoCollapse()) {
            this.menuInternalService.collapseAll(this.items(), this.tag(), item)
        }
        item.expanded = !item.expanded
        this.menuInternalService.submenuToggle(item, this.tag())
    }

    onSelectItem(item: NbMenuItem) {
        if (item.disabled) {
            return
        }
        this.menuInternalService.selectItem(item, this.items(), this.autoCollapse(), this.tag())
        this.closeDropdowns()
    }

    onItemClick(item: NbMenuItem) {
        if (item.disabled) {
            return
        }
        if (isChoiceItem(item)) {
            this.check(item)
        }
        this.menuInternalService.itemClick(item, this.tag())
        if (!hasVisibleItems(item.children)) {
            this.closeDropdowns()
        }
    }

    /** @internal */
    onDocumentClick(event: MouseEvent) {
        if (!this.elementRef.nativeElement.contains(event.target as Node)) {
            this.closeDropdowns()
        }
    }

    /**
     * @internal
     * Closes a dropdown that focus leaves for another element. Focus that goes nowhere, as when Safari doesn't focus a
     * clicked link, leaves it open for the click.
     */
    onFocusOut(event: FocusEvent) {
        const target = event.relatedTarget as Node | null
        if (!target) {
            return
        }
        const open = this.items().findIndex((item) => item.expanded)
        if (open >= 0 && !this.topLevelElements()[open]?.contains(target)) {
            this.closeDropdowns()
        }
    }

    /** @internal The item the focus moves to is the one in the tab order, in `menu` mode. */
    onFocusIn(event: FocusEvent) {
        const item = this.menuMode() ? this.itemOf(event.target) : undefined
        if (item) {
            this.roving.set(item.menuItem())
        }
    }

    /** @internal The keys of a menu in `menu` mode (see `mode`), and going back from a submenu it drilled into. */
    onKeydown(event: KeyboardEvent) {
        const element = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>(MENU_ITEMS) : null
        const handled = event.defaultPrevented && event.key !== 'Enter' && event.key !== ' '
        if (!this.menuMode() || !element || !this.elementRef.nativeElement.contains(element) || isComposing(event) || handled) {
            return
        }
        // The item, or none for the row that goes back.
        const item = this.itemOf(element)
        const rtl = this.directionService.isRtl()
        const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
        const backward = rtl ? 'ArrowRight' : 'ArrowLeft'
        // Flyouts are menus of their own: the arrow keys and typed letters stay in the item's.
        const items = this.flyout() ? this.levelItems(element) : this.keyboardItems()
        const index = items.indexOf(element)
        const menuItem = item?.menuItem()
        switch (event.key) {
            case 'ArrowDown':
            case 'ArrowUp': {
                const step = event.key === 'ArrowDown' ? 1 : -1
                this.focus(items.at(index < 0 ? Math.min(step, 0) : (index + step) % items.length))
                break
            }
            case 'Home':
                this.focus(items.at(0))
                break
            case 'End':
                this.focus(items.at(-1))
                break
            case forward:
                if (item && menuItem && item.hasToggle() && !menuItem.disabled) {
                    if (this.drills()) {
                        this.onToggleSubMenu(menuItem)
                    } else {
                        if (!menuItem.expanded) {
                            this.onToggleSubMenu(menuItem)
                        }
                        this.focusFirstChild(item)
                    }
                }
                break
            case backward:
                if (item && menuItem && !this.drills() && item.hasToggle() && menuItem.expanded) {
                    this.onToggleSubMenu(menuItem)
                } else if (!this.goBack(item)) {
                    return
                }
                break
            case 'Escape':
                if (!this.goBack(item)) {
                    return
                }
                break
            case 'Enter':
            case ' ':
                // The item handled it, e.g. opening its submenu, which then takes the focus to its first item.
                if (item && menuItem && !this.drills() && item.hasToggle() && menuItem.expanded && !menuItem.link && !menuItem.url) {
                    this.focusFirstChild(item)
                } else if (event.key === ' ' && !event.defaultPrevented) {
                    element.click()
                }
                break
            case 'Tab':
                this.parent?.closeMenu?.()
                return
            default:
                if (!this.typeahead(event, items, index)) {
                    return
                }
        }
        event.preventDefault()
    }

    /** Goes back a level from an item: out of the submenu it drilled into, or closes the one it's in; whether it did. */
    protected goBack(item?: NbMenuItemComponent): boolean {
        if (this.drilled()) {
            this.drillBack()
            return true
        }
        return !!item && this.closeParent(item)
    }

    /** @internal Closes the open dropdown and focuses its item; then Escape closes nothing else, e.g. a popover. */
    onEscape(event: Event) {
        const open = this.horizontal() ? this.items().findIndex((item) => item.expanded) : -1
        if (open >= 0 && !event.defaultPrevented) {
            event.preventDefault()
            this.closeDropdowns()
            this.topLevelElements()[open]?.querySelector<HTMLElement>(':scope > a')?.focus()
        }
    }

    protected navigateHome() {
        const homeItem = this.getHomeItem(this.items())

        if (homeItem) {
            if (homeItem.link) {
                const extras: NavigationExtras = {
                    queryParams: homeItem.queryParams,
                    queryParamsHandling: homeItem.queryParamsHandling,
                    fragment: homeItem.fragment,
                    preserveFragment: homeItem.preserveFragment
                }
                void this.router.navigate([homeItem.link], extras)
            }

            if (homeItem.url && this.window) {
                this.window.location.href = homeItem.url
            }
        }
    }

    /** Closes the dropdowns of a horizontal menu, except the given one; open levels inside them stay open. */
    protected closeDropdowns(except?: NbMenuItem) {
        if (!this.horizontal()) {
            return
        }
        for (const item of this.items()) {
            if (item !== except && item.expanded) {
                item.expanded = false
                this.menuInternalService.submenuToggle(item, this.tag())
            }
        }
        this.cd.markForCheck()
    }

    /** The elements of the visible top-level items, by their index in `items`. */
    protected topLevelElements(): Array<HTMLElement | undefined> {
        const elements = [
            ...this.elementRef.nativeElement.querySelectorAll<HTMLElement>(':scope > .menu-items > .menu-item')
        ]
        return this.items().map((item) => (item.hidden || item.divider ? undefined : elements.shift()))
    }

    /**
     * Turns a checkbox on or off, or checks a radio and unchecks the radios beside it, up to a divider or a group
     * heading.
     */
    protected check(item: NbMenuItem) {
        nbCheckMenuItem(item, this.items())
    }

    /** The item component of an element in the menu: the item it's in. */
    protected itemOf(target: EventTarget | null): NbMenuItemComponent | undefined {
        const element = target instanceof Element ? target.closest('.menu-item') : null
        return element && this.elementRef.nativeElement.contains(element) ? this.itemComponents.get(element) : undefined
    }

    /** The items the keyboard moves between: those that show, but not disabled ones, in the order they show. */
    protected keyboardItems(): HTMLElement[] {
        return [...this.elementRef.nativeElement.querySelectorAll<HTMLElement>(MENU_ITEMS)].filter(
            (element) => element.getAttribute('aria-disabled') !== 'true' && !element.closest('[inert]') && element.getClientRects().length > 0
        )
    }

    protected focus(element?: HTMLElement) {
        element?.focus()
    }

    /** With `flyout`, the keyboard's items on the same card as an item: its flyout's, or the menu's own. */
    protected levelItems(element: HTMLElement): HTMLElement[] {
        const level = this.flyoutOf(element)
        return this.keyboardItems().filter((candidate) => this.flyoutOf(candidate) === level)
    }

    /** The flyout submenu an element is in, or none for the menu's own items. */
    protected flyoutOf(element: Element): Element | undefined {
        const flyout = element.closest('.menu-item > .menu-items')
        return flyout && this.elementRef.nativeElement.contains(flyout) ? flyout : undefined
    }

    /** Closes the open submenus of the items, but the given one's, and the submenus open in them. */
    protected closeFlyouts(items: NbMenuItem[], except?: NbMenuItem) {
        for (const item of items) {
            if (item === except) {
                continue
            }
            if (item.children) {
                this.closeFlyouts(item.children)
            }
            if (item.expanded) {
                item.expanded = false
                this.menuInternalService.submenuToggle(item, this.tag())
            }
        }
    }

    private hoverTimer?: ReturnType<typeof setTimeout>
    // The item the mouse came to, until its submenu opens.
    private hovering?: NbMenuItem

    /**
     * @internal With `flyout`, the mouse resting on an item opens its submenu, and closes the others open on its level, as
     * a desktop's cascading menus do; touch and pen open them with a tap.
     */
    onPointerOver(event: PointerEvent) {
        const item = this.flyout() && event.pointerType === 'mouse' ? this.itemOf(event.target) : undefined
        const menuItem = item?.menuItem()
        if (!item || !menuItem || menuItem === this.hovering) {
            return
        }
        this.hovering = menuItem
        clearTimeout(this.hoverTimer)
        this.hoverTimer = setTimeout(() => {
            this.hovering = undefined
            if (menuItem.disabled) {
                return
            }
            if (item.hasToggle() && !menuItem.expanded) {
                this.onToggleSubMenu(menuItem)
            } else {
                this.closeFlyouts(menuItem.parent?.children ?? this.items(), menuItem)
                this.cd.markForCheck()
            }
        }, FLYOUT_HOVER_DELAY)
    }

    /**
     * @internal With `flyout`, places a submenu that opens beside the menu, on a card of its own: past the end of the
     * card its item is on, its first item level with the item, or past its start where there's no room at its end; where
     * there's room on neither side, over the menu, inside the viewport. It moves up as far as it must to fit the
     * viewport, and fades in.
     */
    placeFlyout(row: HTMLElement, submenu: HTMLElement) {
        const view = row.ownerDocument.defaultView
        if (!view) {
            return
        }
        const host = this.elementRef.nativeElement
        const card = this.flyoutOf(row) ?? host
        const rowRect = row.getBoundingClientRect()
        const cardRect = card.getBoundingClientRect()
        const width = submenu.offsetWidth
        const height = submenu.offsetHeight
        const viewWidth = row.ownerDocument.documentElement.clientWidth || view.innerWidth
        const viewHeight = view.innerHeight

        const right = cardRect.right + FLYOUT_GAP
        const left = cardRect.left - FLYOUT_GAP - width
        const roomRight = viewWidth - FLYOUT_MARGIN - right - width
        const roomLeft = left - FLYOUT_MARGIN
        const rtl = this.directionService.isRtl()
        const sides = rtl ? [[left, roomLeft], [right, roomRight]] : [[right, roomRight], [left, roomLeft]]
        const fitting = sides.find(([, room]) => room >= 0)
        const [x] = fitting ?? (roomRight >= roomLeft ? [right] : [left])
        const clampedX = Math.max(FLYOUT_MARGIN, Math.min(x, viewWidth - FLYOUT_MARGIN - width))

        const style = getComputedStyle(submenu)
        const rowTop = rowRect.top - (parseFloat(style.paddingTop) || 0) - (parseFloat(style.borderTopWidth) || 0)
        const y = Math.max(FLYOUT_MARGIN, Math.min(rowTop, viewHeight - FLYOUT_MARGIN - height))

        // From the row's padding box, which the submenu is positioned in.
        submenu.style.left = `${clampedX - rowRect.left - row.clientLeft}px`
        submenu.style.top = `${y - rowRect.top - row.clientTop}px`

        if (typeof submenu.animate === 'function' && !prefersReducedMotion()) {
            const towardsRight = clampedX >= cardRect.left
            submenu.style.transformOrigin = `${towardsRight ? 'left' : 'right'} ${rowRect.top - y}px`
            submenu.animate([{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }], {
                duration: FLYOUT_DURATION,
                easing: 'cubic-bezier(0.2, 0, 0, 1)'
            })
        }
    }

    /** Focuses an item's first child, once its submenu shows. */
    protected focusFirstChild(item: NbMenuItemComponent) {
        const parent = item.elementRef.nativeElement
        this.cd.markForCheck()
        afterNextRender(() => {
            const submenu = parent.querySelector(':scope > .menu-items')
            this.focus(this.keyboardItems().find((element) => submenu?.contains(element)))
        }, { injector: this.injector })
    }

    /** Closes the submenu an item is in, and focuses its parent; whether there was one. */
    protected closeParent(item: NbMenuItemComponent): boolean {
        const parent = this.itemOf(item.elementRef.nativeElement.parentElement)
        if (!parent) {
            return false
        }
        if (parent.menuItem().expanded && parent.collapsible()) {
            this.onToggleSubMenu(parent.menuItem())
        }
        this.cd.markForCheck()
        this.focus(parent.elementRef.nativeElement.querySelector<HTMLElement>(`:scope > :is(${MENU_ITEMS}), :scope > .menu-item-row > a`) ?? undefined)
        return true
    }

    /**
     * Moves to the next item whose title starts with the letters typed in a row, as a select's list does; whether the key
     * was a letter.
     */
    protected typeahead(event: KeyboardEvent, items: HTMLElement[], index: number): boolean {
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
            return false
        }
        const now = Date.now()
        this.typed = now - this.typedAt > TYPEAHEAD_DELAY ? event.key : this.typed + event.key
        this.typedAt = now
        // The same letter again goes on to the next item it starts, as native menus do.
        const repeated = [...this.typed].every((letter) => letter === event.key)
        const typed = (repeated ? event.key : this.typed).toLocaleLowerCase()
        const title = (element: HTMLElement) => (this.itemOf(element)?.menuItem().title ?? '').toLocaleLowerCase()
        // From the next item, or this one while the letters add up.
        const start = typed.length > 1 ? index : index + 1
        const ordered = [...items.slice(start), ...items.slice(0, start)]
        this.focus(ordered.find((element) => title(element).startsWith(typed)))
        return true
    }

    /**
     * Once the new level has rendered, slides it in from the end going in, or from the start going back, mirrored in
     * RTL; then calls `done`, e.g. to move the focus.
     */
    protected slideLevel(forward: boolean, done: () => void) {
        this.cd.markForCheck()
        afterNextRender(() => {
            const list = this.elementRef.nativeElement.querySelector<HTMLElement>(':scope > .menu-items:not(.menu-behind)')
            if (this.submenus() === 'stack') {
                this.stackLevel(forward, list)
                done()
                return
            }
            if (list && typeof list.animate === 'function' && !prefersReducedMotion()) {
                const end = this.directionService.isRtl() ? -1 : 1
                const from = `translateX(${(forward ? end : -end) * 33}%)`
                list.animate([{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], {
                    duration: DRILL_DURATION,
                    easing: 'cubic-bezier(0.2, 0, 0, 1)'
                })
            }
            done()
        }, { injector: this.injector })
    }

    /**
     * With `stack`, places a submenu's card at its item's row, as far down as it fits beside the menu behind it, and
     * grows it from there, the menu dimming; going back, the menu comes up again.
     */
    protected stackLevel(forward: boolean, list: HTMLElement | null) {
        const host = this.elementRef.nativeElement
        const behind = host.querySelector<HTMLElement>(':scope > .menu-behind')
        const animate = !!list && typeof list.animate === 'function' && !prefersReducedMotion()
        if (forward && list && behind) {
            // The list behind is positioned, so its rows' offsets are from its top, and transforms don't change them. A
            // card with a padding, e.g. a look's, starts that much higher, so its header is on the row.
            const row = behind.querySelector<HTMLElement>('.menu-item:has(.expand-state.expanded)')
            const padding = parseFloat(getComputedStyle(list).paddingTop) || 0
            const lowest = Math.max(-padding, behind.offsetHeight - list.offsetHeight + padding)
            const offset = Math.max(-padding, Math.min((row?.offsetTop ?? 0) - padding, lowest))
            host.style.setProperty('--nb-menu-stack-offset', `${offset}px`)
            if (animate) {
                const dimmed = getComputedStyle(behind)
                behind.animate([{ opacity: 1, transform: 'none' }, { opacity: dimmed.opacity, transform: dimmed.transform }], {
                    duration: DRILL_DURATION,
                    easing: 'cubic-bezier(0.2, 0, 0, 1)'
                })
                list.animate([{ opacity: 0, transform: 'scaleY(0.6)' }, { opacity: 1, transform: 'none' }], {
                    duration: DRILL_DURATION,
                    easing: 'cubic-bezier(0.2, 0, 0, 1)'
                })
            }
        } else if (!forward && list && animate) {
            list.animate([{ opacity: 0.5, transform: 'scale(0.97)' }, { opacity: 1, transform: 'none' }], {
                duration: DRILL_DURATION,
                easing: 'cubic-bezier(0.2, 0, 0, 1)'
            })
        }
    }

    /** The links of the items the menu shows, but not disabled ones, the row that goes back or the menu behind a card. */
    protected levelLinks(): HTMLElement[] {
        return [...this.elementRef.nativeElement.querySelectorAll<HTMLElement>('.menu-item a')].filter(
            (element) => !element.classList.contains('menu-back-link') && element.getAttribute('aria-disabled') !== 'true'
                && !element.closest('.menu-behind')
        )
    }

    protected collapseAll() {
        this.drilledInto.set(undefined)
        this.menuInternalService.collapseAll(this.items(), this.tag())
        this.cd.markForCheck()
    }

    /**
     * Selects the item matching the URL. Navigation, timers and service commands don't mark the menu for check, so
     * this does.
     */
    protected selectFromUrl(resetIfNoMatch = false) {
        this.menuInternalService.selectFromUrl(this.items(), this.tag(), this.autoCollapse(), resetIfNoMatch)
        // Selecting an item expands its parents, which in a horizontal menu would open a dropdown.
        this.closeDropdowns()
        this.cd.markForCheck()
    }

    protected getHomeItem(items: NbMenuItem[]): NbMenuItem | undefined {
        for (const item of items) {
            if (item.home) {
                return item
            }

            const homeItem = item.children && this.getHomeItem(item.children)
            if (homeItem) {
                return homeItem
            }
        }

        return undefined
    }

    protected compareTag(tag?: string) {
        return !tag || tag === this.tag()
    }

    protected getSelectedItem(items: NbMenuItem[]): NbMenuItem | undefined {
        let selected: NbMenuItem | undefined
        items.forEach((item: NbMenuItem) => {
            if (item.selected) {
                selected = item
            }
            if (item.selected && item.children && item.children.length > 0) {
                selected = this.getSelectedItem(item.children)
            }
        })
        return selected
    }
}
