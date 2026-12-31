import {
    Injector,
    afterNextRender,
    AfterViewInit,
    computed,
    DestroyRef,
    Directive,
    ElementRef,
    inject,
    input,
    OnChanges,
    OnDestroy,
    OnInit,
    signal
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { filter } from 'rxjs/operators'

import { NbDynamicOverlay, NbDynamicOverlayController } from '../cdk/overlay/dynamic/dynamic-overlay'
import { NbDynamicOverlayHandler, nbCreateDynamicOverlayHandler } from '../cdk/overlay/dynamic/dynamic-overlay-handler'
import { NbOverlayConfig } from '../cdk/overlay/mapping'
import { NbAdjustment, NbAdjustmentValues, NbPosition, NbPositionValues } from '../cdk/overlay/overlay-position'
import { isContextMenuKey, NbTrigger, NbTriggerValues } from '../cdk/overlay/overlay-trigger'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbMenuInternalService, NbMenuItem, NbMenuService } from '../menu/menu.service'
import { nbCheckMenuItem } from '../menu/menu.component'
import { bindNbMenuItemKeys } from '../menu/menu-keys'
import { NB_KEYS_SCOPE, NbKeysScope } from '../keys/keys.service'
import { NbContextMenuComponent } from './context-menu.component'

export interface NbContextMenuContext {
    items: NbMenuItem[]
    tag?: string
    position: NbPosition
    /** Closes the menu, for its keyboard: the focus goes back to the host. */
    close?: () => void
}

let lastContextMenuId = 0

/** The item the focus goes to as the keyboard opens the menu: the one in the tab order, its first that isn't disabled. */
const FIRST_ITEM = ':is([role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"])[tabindex="0"]'

/**
 * Opens a menu of items from an element, e.g. a profile button, in an overlay beside it.
 *
 * @stacked-example(Showcase, context-menu/context-menu-showcase.component)
 *
 * Pass the menu items:
 *
 * ```html
 * <button [nbContextMenu]="items"></button>
 * ...
 * items = [{ title: 'Profile' }, { title: 'Log out' }];
 * ```
 * ### Installation
 *
 * Import `NbContextMenuDirective` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbContextMenuDirective],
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
 * The menu inside is an `nb-menu`, so item clicks come through `NbMenuService`: give the menu an `nbContextMenuTag`
 * and listen for clicks with that tag. The menu closes after a click on an item.
 * @stacked-example(Menu item click, context-menu/context-menu-click.component)
 *
 * The menu is an `nb-menu` in `menu` mode: a `menu` of `menuitem`s to assistive tech, which the arrow keys, Home, End
 * and typed letters move through, passing over disabled items. Enter and Space choose an item, which closes the menu
 * with the focus back on the host; the arrow towards the end opens a submenu and the one towards the start closes it;
 * Escape closes one level, and the menu at the top; Tab closes it, the focus going on from the host.
 *
 * An item's `children` open under it, or, with `provideNbMenu({ submenus: 'drill' })` or a platform look that drills
 * into context menus' submenus, in place of the menu's items, with a row at the top to go back, so the menu needn't
 * grow on a phone; with `submenus: 'flyout'`, they cascade beside the menu, on a card of their own at the item's row,
 * as a desktop's menus open theirs.
 *
 * Disabled items, checkable ones, radios in a group and submenus:
 * @stacked-example(Kinds of items, context-menu/context-menu-items.component)
 *
 * Items are `NbMenuItem`s, as in `nb-menu`: e.g. `keys` gives an item a keyboard shortcut, shown at its end as the
 * platform writes it, which works while the menu is closed too: for a menu a right click opens, while the host has the
 * focus or the menu is open; for one a click opens, in the `nbKeysScope` the host is in, or anywhere on the page. See
 * [Keyboard Shortcuts](components/navigation/keyboard-shortcuts):
 *
 * ```ts
 * items = [{ title: 'Copy', keys: { action: 'copy' } }, { title: 'Rename', keys: { action: 'rename' } }];
 * ```
 *
 * `nbContextMenuPlacement` puts the menu at the host's `bottom` (default), `top`, `start`, `end`, `left` or `right`,
 * or at a corner, which names the side and then the edge the menu lines up with: `bottom-start` lines the menu up
 * with the host's start, and `bottom-end` with its end, e.g. for a button at the end of a row:
 *
 * ```html
 * <button [nbContextMenu]="items" nbContextMenuPlacement="right"></button>
 * ```
 *
 * ```ts
 * items = [{ title: 'Profile' }, { title: 'Log out' }];
 * ```
 *
 * When the menu doesn't fit the viewport it moves above or below the host, never beside it, where it would cover the
 * host's neighbours (`nbContextMenuAdjustment`, `vertical` by default): a corner flips over and keeps the edge it lines
 * up with, e.g. from `bottom-end` to `top-end` for a "More" button at the end of a row near the bottom of the page, and
 * the middle of a side moves to a corner first, e.g. from `bottom` to `bottom-end` for a button at the window's edge.
 * `clockwise` and `counterclockwise` move it round the host instead, `horizontal` to its other side, and `noop` keeps
 * it where it is:
 *
 * ```html
 * <button [nbContextMenu]="items" nbContextMenuPlacement="bottom-end"></button>
 * ```
 *
 * ```ts
 * items = [{ title: 'Profile' }, { title: 'Log out' }];
 * ```
 * `nbContextMenuTrigger` sets what opens and closes the menu:
 *
 * - `click` (default) opens it with a click on the host and closes it with a click elsewhere on the page. The host
 * says it opens a menu then, with `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`; a menu opened by
 * keyboard takes the focus to its first item that isn't disabled, and Escape brings it back.
 * - `contextmenu` opens it where the pointer is, with a right click on the host or a touch held on it for half a
 * second (moving the finger cancels), instead of the browser's menu; the ContextMenu key and Shift+F10 open it at the
 * host, in its `nbContextMenuPlacement`, with the focus on its first item. It closes as `click`'s does, and with a
 * right click elsewhere. Text fields in the host keep the browser's menu. It's a shortcut, so give the host's actions
 * another way too, such as a "More" button.
 * - `hint` opens it while the pointer is over the host.
 * - `hover` is `hint`, but the menu stays open while the pointer moves from the host onto it, so its items can be
 * clicked.
 * - `focus` opens it while the host has focus.
 * - `noop` leaves it to `show()`, `hide()` and `toggle()`.
 * @stacked-example(Available Triggers, context-menu/context-menu-modes.component.html)
 *
 * While the menu is open, its host has the `overlay-open` class, whatever the trigger, as a popover's has, e.g. for a
 * Sort button that shows pressed, or a row that stays highlighted, while its menu is open.
 *
 * `noop` is for a menu opened from code, e.g. after a request or a check:
 * @stacked-example(Manual Control, context-menu/context-menu-noop.component)
 *
 * `show()` works with any trigger, and as the page starts too, e.g. from an effect that reads a state in the URL: called
 * before the view initialises, it opens the menu once it's built. A menu shown from code closes as its trigger closes
 * it, e.g. `click`'s on a click elsewhere or Escape; with `noop`, only `hide()` does.
 *
 * A right click or a long press on a row opens its menu with `contextmenu`, and its "More" button with `click`:
 * @stacked-example(Right Click, context-menu/context-menu-right-click.component)
 *
 * It fades in from the theme's `overlay-hidden-transform`, a slight drop, and out to it, over the times and
 * curves of the `overlay-enter-animation-*` and `overlay-leave-animation-*` variables, as lists, pickers and
 * popovers do. With a duration of `0`, an animation of the app's own on `nb-context-menu` takes over; Lyra's never
 * replaces or restarts it.
 */
@Directive({
    selector: '[nbContextMenu]',
    exportAs: 'nbContextMenu',
    host: {
        'class': 'context-menu-host',
        // A host whose menu opens at the pointer, e.g. a row, isn't a button.
        '[class.context-menu-at-pointer]': 'atPointer()',
        // A host the menu opens from on click says whether it's open, and what it opens, as a disclosure does.
        '[attr.aria-haspopup]': 'discloses() ? \'menu\' : null',
        '[attr.aria-expanded]': 'discloses() ? expanded() : null',
        '[attr.aria-controls]': 'discloses() && expanded() ? containerId : null',
        // Whatever opened it, e.g. for a button that shows pressed while its menu is open.
        '[class.overlay-open]': 'expanded()',
        '(click)': 'noteKeyboardOpen($event)',
        '(keydown)': 'noteContextMenuKey($event)',
        '(pointerdown)': 'notePointerDown()'
    }
})
export class NbContextMenuDirective implements NbDynamicOverlayController, OnChanges, AfterViewInit, OnDestroy, OnInit {
    private readonly hostRef = inject(ElementRef)
    private readonly menuService = inject(NbMenuService)
    private readonly destroyRef = inject(DestroyRef)
    private readonly injector = inject(Injector)
    private readonly menuInternalService = inject(NbMenuInternalService)

    // The scope of shortcuts the host is in, if any, and the host's own, for a menu a right click opens on it.
    private readonly enclosingScope = inject(NB_KEYS_SCOPE, { optional: true }) ?? undefined
    private readonly hostScope = new NbKeysScope(this.hostRef.nativeElement as Element, this.enclosingScope)
    private readonly keysScope = computed(() => (this.trigger() === NbTrigger.CONTEXT_MENU ? this.hostScope : this.enclosingScope))
    private detachMenu?: () => void

    constructor() {
        // The items' shortcuts work while the host has the focus, for a menu a right click opens on it, or in the scope
        // the host is in, or anywhere on the page, for a menu a click opens, as a menu bar's would; not while it's
        // disabled.
        bindNbMenuItemKeys(
            () => (this.disabled() ? [] : this.items()),
            (item) => {
                if (item.checked !== undefined && !item.link && !item.url) {
                    nbCheckMenuItem(item, this.items())
                }
                this.menuInternalService.itemClick(item, this.tag())
            },
            () => this.keysScope()
        )
        this.destroyRef.onDestroy(() => this.detachMenu?.())
    }

    /**
     * Where the menu opens, relative to the host: `bottom` (default), `top`, `start`, `end`, `left`, `right`, or a
     * corner such as `bottom-start`, below the host and lined up with its start.
     */
    readonly position = input<NbPosition, NbPositionValues>(NbPosition.BOTTOM, {
        alias: 'nbContextMenuPlacement',
        transform: (value) => value as NbPosition
    })

    /**
     * Where the menu moves when it doesn't fit the viewport: above or below the host, `vertical` (default), a corner to
     * its mirror image, from `bottom-start` to `top-start`, then to its other edge; to the next side `clockwise` or
     * `counterclockwise`; to the opposite side `horizontal`ly; or nowhere with `noop`.
     */
    readonly adjustment = input<NbAdjustment, NbAdjustmentValues>(NbAdjustment.VERTICAL, {
        alias: 'nbContextMenuAdjustment',
        transform: (value) => value as NbAdjustment
    })

    /**
     * The tag of the `nb-menu` inside, which tells its events apart in `NbMenuService`.
     */
    readonly tag = input<string>(undefined, { alias: 'nbContextMenuTag' })

    /**
     * The menu items. Without any, the menu doesn't open.
     *
     * @sample [{ "title": "Profile" }, { "title": "Log out" }]
     */
    readonly items = input<NbMenuItem[], NbMenuItem[] | null | undefined>([], {
        alias: 'nbContextMenu',
        // An empty or missing list keeps the menu closed (see configureDynamicOverlay) instead of throwing.
        transform: (items) => items ?? []
    })

    /**
     * What opens and closes the menu: `click` (default), `contextmenu`, `hover`, `hint`, `focus` or `noop`.
     */
    readonly trigger = input<NbTrigger, NbTriggerValues>(NbTrigger.CLICK, {
        alias: 'nbContextMenuTrigger',
        transform: (value) => value as NbTrigger
    })

    /**
     * Classes, space-separated, for the overlay pane (`.cdk-overlay-pane`) that holds the `nb-context-menu`, not for the
     * menu itself: style it as `.my-class nb-context-menu`, or its `nb-menu` inside.
     */
    readonly contextMenuClass = input('', { alias: 'nbContextMenuClass' })

    /** The menu's distance from its host, as a popover's `nbPopoverOffset`. */
    readonly offset = input(15, { alias: 'nbContextMenuOffset' })

    /** Keeps the menu from opening, as a popover's `nbPopoverDisabled`. */
    readonly disabled = input<boolean, NbBooleanInput>(false, {
        alias: 'nbContextMenuDisabled',
        transform: convertToBoolProperty
    })

    /**
     * Dims the page under the open menu with the theme's backdrop, `overlay-backdrop-background-color`, as a dialog's
     * is, e.g. a phone's menu; a click on it closes the menu.
     */
    readonly backdrop = input<boolean, NbBooleanInput>(false, {
        alias: 'nbContextMenuBackdrop',
        transform: convertToBoolProperty
    })

    protected readonly overlayConfig = computed<NbOverlayConfig>(() => ({
        panelClass: this.contextMenuClass(),
        ...(this.backdrop() ? { hasBackdrop: true, backdropClass: 'overlay-backdrop' } : {})
    }))
    protected readonly overlayContext = computed<NbContextMenuContext>(() => ({
        items: this.items(),
        tag: this.tag(),
        position: this.position(),
        close: () => {
            // Only `show()` and `hide()` open and close a menu of `noop`.
            if (this.trigger() !== NbTrigger.NOOP) {
                this.closeFromMenu()
            }
        }
    }))

    private dynamicOverlay?: NbDynamicOverlay
    /** Whether `show()` was called before the menu was built. */
    private openOnBuild = false

    private readonly dynamicOverlayHandler =
        inject(NbDynamicOverlayHandler, { optional: true, self: true }) ?? nbCreateDynamicOverlayHandler()

    ngOnInit() {
        this.dynamicOverlayHandler
            .host(this.hostRef)
            .componentType(NbContextMenuComponent)
    }

    ngOnChanges() {
        this.rebuild()
    }

    protected readonly expanded = signal(false)
    /** Whether the menu is open now. */
    readonly isOpen = this.expanded.asReadonly()
    protected readonly containerId = `nb-context-menu-${lastContextMenuId++}`
    protected readonly discloses = computed(() => this.trigger() === NbTrigger.CLICK)
    protected readonly atPointer = computed(() => this.trigger() === NbTrigger.CONTEXT_MENU)

    ngAfterViewInit() {
        const overlay = this.configureDynamicOverlay().build()
        this.dynamicOverlay = overlay
        overlay.isShown.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((shown) => {
            this.expanded.set(shown)
            overlay.containerElement?.setAttribute('id', this.containerId)
            // While it's open, the menu is in the host's scope of shortcuts, so the focus in it is too.
            this.detachMenu?.()
            this.detachMenu = shown && overlay.containerElement ? this.keysScope()?.attach(overlay.containerElement) : undefined
        })
        this.subscribeOnItemClick()
        // A menu the keyboard opens takes the focus to its first item, as a menu button's does, so the keyboard can go on
        // to choose one; Escape brings it back.
        overlay.isShown
            .pipe(
                filter((shown) => shown && this.openedByKeyboard),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() =>
                afterNextRender(
                    () => overlay.containerElement?.querySelector<HTMLElement>(FIRST_ITEM)?.focus(),
                    { injector: this.injector }
                )
            )
        if (this.openOnBuild) {
            overlay.show()
        }
    }

    // Whether the host was last activated by the keyboard: its click then has no mouse button presses.
    protected openedByKeyboard = false

    protected noteKeyboardOpen(event: MouseEvent) {
        this.openedByKeyboard = event.detail === 0
    }

    // A listener that returns `false` cancels the press, so this returns nothing: the host takes the focus as it would.
    protected notePointerDown() {
        this.openedByKeyboard = false
    }

    protected noteContextMenuKey(event: KeyboardEvent) {
        if (this.atPointer() && isContextMenuKey(event)) {
            this.openedByKeyboard = true
        }
    }

    rebuild() {
        this.dynamicOverlay = this.configureDynamicOverlay()
            .rebuild()
    }

    /**
     * Opens the context menu. Called before the view initialises, e.g. from an effect as the page starts, it opens once the
     * context menu is built.
     */
    show() {
        if (this.dynamicOverlay) {
            this.dynamicOverlay.show()
        } else {
            this.openOnBuild = true
        }
    }

    hide() {
        if (this.dynamicOverlay) {
            this.dynamicOverlay.hide()
        } else {
            this.openOnBuild = false
        }
    }

    toggle() {
        if (this.dynamicOverlay) {
            this.dynamicOverlay.toggle()
        } else {
            this.openOnBuild = !this.openOnBuild
        }
    }

    ngOnDestroy() {
        this.dynamicOverlayHandler.destroy()
    }

    protected configureDynamicOverlay() {
        return this.dynamicOverlayHandler
            .position(this.position())
            .trigger(this.trigger())
            .disabled(this.disabled() || !this.items().length)
            .offset(this.offset())
            .adjustment(this.adjustment())
            .context(this.overlayContext())
            .overlayConfig(this.overlayConfig())
    }

    private subscribeOnItemClick() {
        this.menuService.onItemClick()
            .pipe(
                filter(({ tag }) => tag === this.tag() && this.trigger() !== NbTrigger.NOOP),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.closeFromMenu())
    }

    /** Closes the menu, and gives the focus in it back to the host, e.g. as an item is chosen by keyboard or Tab leaves. */
    protected closeFromMenu() {
        const host = this.hostRef.nativeElement as HTMLElement
        if (this.dynamicOverlay?.containerElement?.contains(host.ownerDocument.activeElement)) {
            host.focus()
        }
        this.hide()
    }
}
