import { computed, Directive, ElementRef, inject, input } from '@angular/core'

import { NbKeysRef } from '../keys-ref'
import { NbKeys } from './keys'
import { bindNbKeys, injectNbKeys, NB_KEYS_SCOPE, NbKeysScope } from './keys.service'

/**
 * Gives an element a keyboard shortcut, written once and shown and bound as each platform does: pressing it focuses a
 * field and selects its text, e.g. a search's, and clicks anything else, e.g. a button, unless the element is disabled.
 * The element's `aria-keyshortcuts` names the keys for assistive tech, and `nbKeysLabel` shows them, e.g. as a hint in
 * the field. It works in the closest `nbKeysScope` around it, or anywhere on the page outside any. A text tooltip on
 * the element (`nbTooltip`) ends with them, e.g. `Bold (⌘B)`.
 *
 * @stacked-example(Search by its shortcut, keys/keys-search.component)
 *
 * ```html
 * <nb-form-field>
 *   <input nbInput type="search" aria-label="Search" nbKeys="Mod+K">
 *   <kbd nbSuffix nbKeysLabel="Mod+K"></kbd>
 * </nb-form-field>
 * ```
 *
 * ### Installation
 *
 * Import the directives into your standalone component; they need no providers:
 * ```ts
 * @Component({
 *   imports: [NbKeysDirective, NbKeysLabelDirective, NbKeysScopeDirective],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Writing a shortcut
 *
 * A shortcut (`NbKeys`) is modifiers and a key joined by `+`, e.g. `Mod+Shift+P`. `Mod` is ⌘ on Apple's platforms and
 * Ctrl on the others, so `Mod+K` is ⌘K on a Mac or an iPad and Ctrl+K on Windows and Linux. `Ctrl`, `Alt` (⌥ on a
 * Mac), `Shift` and `Meta` (⌘, or the Windows or Super key) are those keys everywhere. The key is a letter or a digit,
 * a character such as `,` or `?` (`Plus` for `+`), `Space`, `F1` to `F24`, or a `KeyboardEvent.key` name, e.g. `Enter`,
 * `Escape`, `Delete`, `PageUp` or `ArrowLeft`, also written `Esc`, `Del`, `Return`, `Ins`, `PgUp` and `PgDn`. Several
 * shortcuts, separated by spaces as in `aria-keyshortcuts`, all work, and the first one shows: `Mod+Y Mod+Shift+Z`.
 *
 * A letter matches the character typed, on any keyboard layout, or the key's place where it types no Latin letter,
 * e.g. with ⌥ on a Mac or on a Cyrillic layout. A character such as `?` matches whichever key types it, so `Mod+?`
 * needs no `Shift`.
 *
 * ### Standard actions and other platforms' keys
 *
 * Some actions have different keys on each platform: Redo is ⇧⌘Z on a Mac and Ctrl+Y on Windows, Delete is ⌘⌫ and
 * Del, Rename Return (↩︎) and F2. A shortcut that names a standard action has each platform's established keys;
 * `NbKeysBinding` lists them all:
 *
 * ```html
 * <button nbButton [nbKeys]="{ action: 'redo' }" (click)="redo()">Redo</button>
 * ```
 *
 * `apple`, `windows` and `linux` give one platform keys of its own, and `null` gives it none, e.g.
 * `{ action: 'find', windows: 'Mod+F F3' }`. A shortcut of the app's own has `keys` for the other platforms:
 * `{ keys: 'Mod+K', apple: 'Mod+Shift+O', linux: null }`. An app changes a standard action's keys once, for every
 * shortcut that names it, in its component defaults:
 *
 * ```ts
 * provideNbComponentDefaults({
 *   keys: { actions: { redo: { windows: 'Mod+Shift+Z' } } },
 * })
 * ```
 *
 * A shortcut's keys on a platform are the first of these it has: its own for the platform; for a standard action, the
 * app's keys for the platform, then the action's standard keys; for any other, `keys`, or the string itself.
 *
 * ### Shortcuts in code
 *
 * `bindNbKeys(keys, run, options)` runs a function on a shortcut, until the component or service that calls it is
 * destroyed, or the function it returns is called. Call it where `inject` works, e.g. in a constructor. The keys may be
 * a signal, `enabled` turns the shortcut off while its action isn't available, and `scope` names where it works:
 *
 * ```ts
 * constructor() {
 *   bindNbKeys({ action: 'save' }, () => this.save(), { enabled: () => this.dirty() });
 * }
 * ```
 *
 * `injectNbKeys()` gives, as a signal, the platform, whether shortcuts show, and `describe(keys)`, which writes a
 * shortcut's keys as the platform does (`label`, e.g. `⇧⌘Z`) and for `aria-keyshortcuts` (`aria`), e.g. for a tooltip
 * of your own. `describeNbKeys(keys, platform)` does the same for a platform you name, e.g. on the server.
 *
 * ### In a tooltip
 *
 * A text tooltip ends with its host's shortcut in parentheses, as Windows and KDE write it, where shortcuts show:
 * `Bold (⌘B)` on a Mac and `Bold (Ctrl+B)` elsewhere. Assistive tech reads the tooltip without them, as it reads the
 * host's `aria-keyshortcuts`. `nbTooltipKeys` shows a shortcut bound elsewhere, e.g. by `bindNbKeys`, on an element
 * without `nbKeys`, and gives the element its `aria-keyshortcuts`; on one with `nbKeys`, it replaces them in the
 * tooltip, or leaves them out as `null`. A template tooltip shows only what it says, e.g. a `kbd` with `nbKeysLabel`.
 *
 * ```html
 * <button nbButton ghost size="small" aria-label="Bold" nbTooltip="Bold" nbKeys="Mod+B">
 *   <nb-icon icon="bold-outline" />
 * </button>
 * <button nbButton ghost size="small" aria-label="Undo" nbTooltip="Undo" [nbTooltipKeys]="{ action: 'undo' }">
 *   <nb-icon icon="undo-outline" />
 * </button>
 * ```
 *
 * The shortcut has the tooltip text's type and colour, in every status, unless the theme sets
 * `tooltip-shortcut-text-color`, `tooltip-shortcut-text-font-size`, `tooltip-shortcut-text-font-weight` or
 * `tooltip-shortcut-text-font-style`, as `menu-item-shortcut-text-*` do for a menu's items. A colour mixed from
 * `currentcolor` dims it in every status; it has less contrast than the text, so check it on the statuses you use:
 *
 * ```scss
 * $nb-themes: nb-register-theme(
 *   (
 *     tooltip-shortcut-text-color: color-mix(in srgb, currentcolor 70%, transparent),
 *   ),
 *   default,
 *   default
 * );
 * ```
 *
 * ### Keys the focus keeps
 *
 * The control with the focus keeps the keys it uses. A text field keeps the keys without Ctrl, ⌥ or ⌘, but the function
 * keys and Escape, and its editing keys: A, C, V, X, Y and Z with any modifier, e.g. ⌘C and Ctrl+Z, Backspace, Delete,
 * the arrows, Home and End. A button, a link or a widget, e.g. a menu item or a tab, keeps Enter, Space, the arrows,
 * Home, End, Page Up and Page Down. A key press that something else handled (`preventDefault`), one while an input
 * method composes text, and a held key's repeats run no shortcut. A shortcut that runs takes the key press from the
 * browser, e.g. Ctrl+K from its address bar.
 *
 * ### Menus
 *
 * A menu item's `keys` (`NbMenuItem.keys`) shows at its end as the platform writes it, and pressing them does what a
 * click on the item does: it follows the item's link, checks a choice, and emits the click. An `nb-menu`'s work while
 * it's on the page. A context menu's work while its menu is closed too: for one a right click opens, while its host has
 * the focus or its menu is open, as the host is a scope of its own; for one a click opens, in the scope its host is in,
 * or anywhere on the page, as a menu bar's do. Hidden and disabled items' don't work. An item's `shortcut` and
 * `keyShortcuts` still set the text shown and the keys assistive tech reads, over `keys`', but only `keys` binds.
 * @stacked-example(Standard actions in a context menu, keys/keys-menu.component)
 *
 * ### Where shortcuts show
 *
 * Shortcuts show where there's a mouse or a trackpad (`any-pointer: fine`), e.g. on a desktop or an iPad with a
 * trackpad, and not on a touch screen alone, where a keyboard is rare, nor on the server. They work either way, e.g.
 * on a phone with a keyboard. The iOS and Android looks hide them on a phone. `NbComponentDefaults.keys.show` decides
 * instead, e.g. `false` in an app whose own menu bar shows them, for the whole app or, with
 * `provideNbComponentDefaults` in a component's providers, for a part of it.
 *
 * ### The platform
 *
 * The keys follow the device, as its keyboard decides which keys there are: `apple` on a Mac, an iPad and an iPhone,
 * `windows` on Windows, and `linux` on Linux, ChromeOS, Android and the rest, from `navigator.userAgentData` or
 * `navigator.platform`. A platform look doesn't change it: a macOS look on a PC still shows the PC's Ctrl keys, which
 * are the ones that work there. An app that knows better, e.g. an Electron app, or that wants its look to decide, sets
 * `NbComponentDefaults.keys.platform`.
 *
 * ### Reserved keys
 *
 * Some keys never reach the page. The system keeps its own, e.g. ⌘Q, ⌘H, ⌘M, ⌘Tab and ⌘Space on a Mac, Alt+F4, Alt+Tab
 * and Alt+Space on Windows and Linux, and any with the Windows or Super key. A browser's tab, but not an installed
 * app's window, keeps the browser's: Mod+N, Mod+T and Mod+W, with or without Shift, and Ctrl+Tab, and outside Apple's
 * platforms Ctrl+F4, Ctrl+Page Up and Ctrl+Page Down too. In development, Lyra warns in the console of a shortcut with
 * such keys on the platform, and binds it all the same.
 * @playground
 * ```html
 * <nb-form-field>
 *   <input nbInput type="search" placeholder="Search" aria-label="Search" nbKeys="Mod+K">
 *   <kbd nbSuffix nbKeysLabel="Mod+K"></kbd>
 * </nb-form-field>
 * ```
 */
@Directive({
    selector: '[nbKeys], [nbTooltipKeys]',
    host: { '[attr.aria-keyshortcuts]': 'aria()' },
    providers: [{ provide: NbKeysRef, useExisting: NbKeysDirective }]
})
export class NbKeysDirective implements NbKeysRef {
    protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef)
    protected readonly context = injectNbKeys()

    /** The shortcut. */
    readonly keys = input<NbKeys | null | undefined>(undefined, { alias: 'nbKeys' })

    /**
     * The shortcut a text tooltip on the element ends with, where it's bound elsewhere, e.g. by `bindNbKeys`: it isn't
     * bound here, and it's the element's `aria-keyshortcuts` without `nbKeys`. With `nbKeys`, `null` leaves the keys out
     * of the tooltip.
     */
    readonly tooltipKeys = input<NbKeys | null | undefined>(undefined, { alias: 'nbTooltipKeys' })

    protected readonly aria = computed(() => this.context().describe(this.keys() ?? this.tooltipKeys())?.aria ?? null)

    /** @internal The keys a tooltip on the element ends with, where shortcuts show. */
    readonly label = computed(() => {
        const context = this.context()
        const tooltipKeys = this.tooltipKeys()
        return context.show ? context.describe(tooltipKeys === undefined ? this.keys() : tooltipKeys)?.label : undefined
    })

    constructor() {
        bindNbKeys(this.keys, () => this.run(), { enabled: () => !this.disabled() })
    }

    protected run() {
        const element = this.host.nativeElement
        if (element.matches('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) {
            element.focus()
            if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
                element.select()
            }
        } else {
            element.click()
        }
    }

    protected disabled(): boolean {
        const element = this.host.nativeElement
        return element.matches(':disabled') || element.getAttribute('aria-disabled') === 'true'
    }
}

/**
 * Shows a shortcut's keys (`NbKeys`) as its platform writes them in its host, e.g. a `kbd` hint in a search field:
 * `⌘K` on a Mac and `Ctrl+K` elsewhere for `Mod+K`, or the first of several. The host is hidden where shortcuts don't
 * show (see `NbComponentDefaults.keys.show`) or the platform has no keys for the shortcut, and always hidden from
 * assistive tech, which reads the keys in the `aria-keyshortcuts` of the element they work on, e.g. `nbKeys`'.
 *
 * ```html
 * <button nbButton [nbKeys]="{ action: 'save' }">
 *   Save <kbd [nbKeysLabel]="{ action: 'save' }"></kbd>
 * </button>
 * ```
 *
 * It only shows the keys; `nbKeys` or `bindNbKeys` binds them.
 *
 * @playground Label
 * ```html
 * <p>Press <kbd nbKeysLabel="Mod+Shift+P"></kbd> for the command palette.</p>
 * ```
 */
@Directive({
    selector: '[nbKeysLabel]',
    host: {
        '[textContent]': 'label() ?? ""',
        '[hidden]': '!label()',
        'aria-hidden': 'true'
    }
})
export class NbKeysLabelDirective {
    protected readonly context = injectNbKeys()

    /** The shortcut. */
    readonly keys = input<NbKeys | null | undefined>(undefined, { alias: 'nbKeysLabel' })

    protected readonly label = computed(() => {
        const context = this.context()
        return context.show ? context.describe(this.keys())?.label : undefined
    })
}

/**
 * Makes its host a scope of keyboard shortcuts, e.g. an editor's: those bound in it, by `nbKeys`, `bindNbKeys` or the
 * items of a menu in it, work only while it's active. Several of them beside each other, e.g. two editors that bind the
 * same keys, each keep their own, so the keys go to the active one alone.
 *
 * A scope is active while the focus is in it, or, while nothing has the focus, after a click in it, e.g. on an editor's
 * text that can't take the focus. The pointer over it doesn't make it active, as keys follow the focus on every
 * platform. A context menu of an element in it counts as in it while it's open, though the menu isn't in its element,
 * so the keys typed with an editor's menu open go to that editor; `NbKeysScope.attach` counts another element of the
 * scope's as in it, e.g. a popover. A context menu a right click opens makes its host a scope of its own, inside the
 * one around it.
 *
 * Scopes nest. The shortcuts of the innermost active scope come first, then those of the scopes it's in, then the
 * page's, so the keys a scope doesn't bind still work in it: an editor's Mod+K, e.g. for a link, wins over the page's
 * Mod+K for search while the editor is active, and the page's runs everywhere else. Within one scope, the shortcut
 * bound last wins. With no scope active, scoped shortcuts don't run, and the page's do.
 *
 * @stacked-example(Two editors with the same shortcuts, keys/keys-scopes.component)
 *
 * ```html
 * <section nbKeysScope>
 *   <textarea aria-label="Text"></textarea>
 *   <button nbButton nbKeys="Mod+B">Bold</button>
 * </section>
 * ```
 *
 * An editor component is a scope with the directive on its host, so the shortcuts it binds work only in the copy
 * that's active:
 *
 * ```ts
 * @Component({
 *   selector: 'app-editor',
 *   hostDirectives: [NbKeysScopeDirective],
 * })
 * export class EditorComponent {
 *   constructor() {
 *     bindNbKeys('Mod+B', () => this.toggleBold());
 *   }
 * }
 * ```
 *
 * `NB_KEYS_SCOPE` injects the closest scope around a component, which `bindNbKeys` binds in by default.
 * @playground Scope
 * ```html
 * <section nbKeysScope>
 *   <button nbButton type="button" nbKeys="Mod+B">Bold <kbd nbKeysLabel="Mod+B"></kbd></button>
 *   <p><textarea nbInput aria-label="Text">The shortcut works while the focus is in this section.</textarea></p>
 * </section>
 * ```
 */
@Directive({
    selector: '[nbKeysScope]',
    exportAs: 'nbKeysScope',
    providers: [{ provide: NB_KEYS_SCOPE, useFactory: () => inject(NbKeysScopeDirective).scope }]
})
export class NbKeysScopeDirective {
    /** The scope, e.g. to `attach` an overlay of the host's to it. */
    readonly scope = new NbKeysScope(
        inject<ElementRef<Element>>(ElementRef).nativeElement,
        inject(NB_KEYS_SCOPE, { optional: true, skipSelf: true }) ?? undefined
    )
}
