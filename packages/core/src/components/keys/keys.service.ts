import { isPlatformBrowser } from '@angular/common'
import { computed, DestroyRef, inject, InjectionToken, isSignal, PLATFORM_ID, Service, Signal, signal } from '@angular/core'

import { NB_DOCUMENT, NB_WINDOW } from '../../theme.options'
import { injectNbDefaults, NbKeysPlatform } from '../component-defaults'
import { describeNbKeys, NbKeyCombo, nbKeyComboMatches, NbKeys, NbKeysLabel, nbReservedKeys } from './keys'

/** The keyboard shortcuts' platform and whether they show, as a component reads them, see `injectNbKeys`. */
export interface NbKeysContext {
    /** The platform whose keys apply. */
    platform: NbKeysPlatform
    /** Whether shortcuts show, e.g. at a menu item's end; they work either way. */
    show: boolean
    /** A shortcut's keys here, as people read them and as assistive tech does; `undefined` where it has none. */
    describe(keys: NbKeys | null | undefined): NbKeysLabel | undefined
}

/**
 * Where keyboard shortcuts work: an element, e.g. an editor, while the focus is in it, or in an overlay it opened, e.g.
 * its context menu, or, with nothing focused, after a click in it. `[nbKeysScope]` makes one; shortcuts bound in it
 * belong to it.
 */
export class NbKeysScope {
    protected readonly attached = new Set<Element>()

    constructor(
        /** The scope's element. */
        readonly element: Element,
        /** The scope it's in, if any. */
        readonly parent?: NbKeysScope
    ) {}

    /** Whether a node is in the scope: in its element, or in an element attached to it or to a scope in it. */
    contains(node: Node): boolean {
        return this.element.contains(node) || [...this.attached].some((element) => element.contains(node))
    }

    /**
     * Counts an element outside the scope's, e.g. an overlay it opened, as in it, and in the scopes it's in, until the
     * returned function is called.
     */
    attach(element: Element): () => void {
        const scopes = new Array<NbKeysScope>()
        for (let scope: NbKeysScope | undefined = this; scope; scope = scope.parent) {
            scope.attached.add(element)
            scopes.push(scope)
        }
        return () => scopes.forEach((scope) => scope.attached.delete(element))
    }

    /** How deep in scopes it is: 1 in none, as the page's shortcuts, outside any, are at 0. */
    get depth(): number {
        return (this.parent?.depth ?? 0) + 1
    }
}

/** The scope of keyboard shortcuts bound in a component, from the closest `[nbKeysScope]` above it. */
export const NB_KEYS_SCOPE = new InjectionToken<NbKeysScope>('Lyra Keys Scope')

/** @internal A shortcut's handler, for the registry: what a key press runs, if it's one of its shortcuts. */
export interface NbKeysHandler {
    /** Where the shortcuts work; the whole page without one. */
    scope?: () => NbKeysScope | null | undefined
    /** What the key press runs, if it's one of the shortcuts; the handler doesn't take it otherwise. */
    match(event: KeyboardEvent, context: NbKeysContext): (() => void) | undefined
}

/** The platform the browser runs on, by its keyboard's conventions; `undefined` on the server. */
function devicePlatform(window: (Window & typeof globalThis) | undefined): NbKeysPlatform | undefined {
    const navigator = window?.navigator as (Navigator & { userAgentData?: { platform?: string } }) | undefined
    if (!navigator) {
        return undefined
    }
    const hinted = navigator.userAgentData?.platform?.toLowerCase()
    const platform = navigator.platform ?? ''
    if (hinted === 'macos' || hinted === 'ios' || /Mac|iPhone|iPad|iPod/.test(platform) || /iPhone|iPad|iPod/.test(navigator.userAgent)) {
        return 'apple'
    }
    if (hinted === 'windows' || /^Win/.test(platform)) {
        return 'windows'
    }
    return 'linux'
}

/**
 * @internal The shortcuts the page has now: one listener on the document runs the handler that takes a key press, the
 * one whose scope has the focus before those of the whole page, the latest first.
 */
@Service()
export class NbKeysRegistry {
    protected readonly document = inject(NB_DOCUMENT)
    protected readonly window = inject(NB_WINDOW)
    protected readonly browser = isPlatformBrowser(inject(PLATFORM_ID))
    protected readonly handlers = new Array<{ handler: NbKeysHandler, context: Signal<NbKeysContext> }>()
    protected listening = false

    /** The platform the browser runs on. */
    readonly device = devicePlatform(this.browser ? this.window : undefined)

    /** Whether there's a mouse or a trackpad, as it changes. */
    readonly finePointer = signal(false)

    constructor() {
        const query = this.browser ? this.window?.matchMedia?.('(any-pointer: fine)') : undefined
        if (query) {
            this.finePointer.set(query.matches)
            query.addEventListener('change', (event) => this.finePointer.set(event.matches))
        }
    }

    /** Runs a handler's shortcuts until the returned function is called. */
    register(handler: NbKeysHandler, context: Signal<NbKeysContext>): () => void {
        const entry = { handler, context }
        this.handlers.push(entry)
        this.listen()
        return () => {
            const index = this.handlers.indexOf(entry)
            if (index >= 0) {
                this.handlers.splice(index, 1)
            }
        }
    }

    /** Warns in development of a shortcut the system or the browser keeps, which won't reach the page. */
    warnReserved(combos: NbKeyCombo[], context: NbKeysContext, label: string) {
        if (typeof ngDevMode !== 'undefined' && !ngDevMode) {
            return
        }
        const tab = !!this.window?.matchMedia?.('(display-mode: browser)').matches
        for (const combo of combos) {
            const reserved = nbReservedKeys(combo, context.platform, tab)
            if (reserved) {
                console.warn(`Lyra: ${label} is kept by the ${reserved === 'system' ? 'system' : 'browser'} on ${context.platform}, so it won't reach the page.`)
            }
        }
    }

    // Where the pointer last went down, which is where keys go while nothing has the focus, e.g. after a click on an
    // editor's text that can't take it.
    protected pointed?: Element

    protected listen() {
        if (this.listening || !this.browser) {
            return
        }
        this.listening = true
        this.document.addEventListener('keydown', (event) => this.onKeydown(event))
        this.document.addEventListener('pointerdown', (event) => {
            this.pointed = event.target instanceof Element ? event.target : undefined
        }, { capture: true })
    }

    protected onKeydown(event: KeyboardEvent) {
        if (event.defaultPrevented || event.isComposing || event.repeat || isModifier(event.key)) {
            return
        }
        let target = event.target instanceof Element ? event.target : null
        if ((!target || target === this.document.body || target === this.document.documentElement) && this.pointed?.isConnected) {
            target = this.pointed
        }
        // Those whose scope has the focus, the innermost first, so a scope's keys win over those of the scopes it's in
        // and the page's, which get the keys it doesn't bind; then the latest first.
        const candidates = this.handlers
            .map((entry, index) => ({ entry, index, scope: entry.handler.scope ? entry.handler.scope() : undefined }))
            .filter(({ entry, scope }) => !entry.handler.scope || scope === undefined || (!!scope && !!target && scope.contains(target)))
            .sort((a, b) => (b.scope?.depth ?? 0) - (a.scope?.depth ?? 0) || b.index - a.index)
        for (const { entry } of candidates) {
            const run = entry.handler.match(event, entry.context())
            if (run) {
                event.preventDefault()
                run()
                return
            }
        }
    }
}

/**
 * @internal Whether a key press stays with the control that has the focus: a text field keeps keys without Ctrl, Alt or ⌘ (but
 * the function keys and Escape), and its editing keys, e.g. ⌘C; a button, a link or a widget keeps the keys that use
 * it, e.g. Enter, Space and the arrows.
 */
export function nbKeysStayWithFocus(event: KeyboardEvent, combo: NbKeyCombo): boolean {
    const target = event.target instanceof HTMLElement ? event.target : null
    if (!target) {
        return false
    }
    const plain = !combo.ctrl && !combo.alt && !combo.meta
    if (isEditable(target)) {
        const editing = /^[ACVXYZ]$/.test(combo.key) || ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp',
            'ArrowDown', 'Home', 'End'].includes(combo.key)
        return (plain && !/^F\d+$/.test(combo.key) && combo.key !== 'Escape') || editing
    }
    const own = ['Enter', 'Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown']
    return plain && own.includes(combo.key) && !!target.closest(INTERACTIVE)
}

const INTERACTIVE = 'button, a[href], select, summary, [role="button"], [role="link"], [role^="menuitem"], [role="option"], ' +
    '[role="tab"], [role="checkbox"], [role="radio"], [role="switch"], [role="gridcell"], [role="treeitem"], [role="slider"]'

function isEditable(element: HTMLElement): boolean {
    if (element.isContentEditable || element instanceof HTMLTextAreaElement) {
        return true
    }
    return element instanceof HTMLInputElement &&
        !['button', 'checkbox', 'radio', 'range', 'color', 'file', 'submit', 'reset', 'image'].includes(element.type)
}

function isModifier(key: string): boolean {
    return ['Control', 'Alt', 'Shift', 'Meta', 'AltGraph'].includes(key)
}

/**
 * The keyboard shortcuts' platform, whether they show, and a function that writes a shortcut's keys there, as a
 * signal: the app's `NbComponentDefaults.keys`, over the browser's platform.
 *
 * The platform is the browser's, which says what keys its keyboard has: ⌘ on a Mac, an iPad or an iPhone, Ctrl
 * elsewhere, from `navigator.userAgentData` or `navigator.platform`; `NbComponentDefaults.keys.platform` overrides it,
 * e.g. in an Electron app. A platform look doesn't change it, so a macOS look on a PC shows the PC's keys, which work
 * there. Shortcuts show where there's a mouse or a trackpad, unless the defaults say; never on the server, where the
 * platform is `windows` unless the defaults say.
 *
 * ```ts
 * protected readonly keys = injectNbKeys()
 * readonly saveLabel = computed(() => this.keys().describe({ action: 'save' })?.label) // ⌘S or Ctrl+S
 * ```
 */
export function injectNbKeys(): Signal<NbKeysContext> {
    const registry = inject(NbKeysRegistry)
    const defaults = injectNbDefaults('keys')
    return computed(() => {
        const { platform: own, show, actions } = defaults()
        const platform = own ?? registry.device ?? 'windows'
        return {
            platform,
            show: !!registry.device && (show ?? registry.finePointer()),
            describe: (keys) => describeNbKeys(keys, platform, actions)
        }
    })
}

/** Options of `bindNbKeys`. */
export interface NbBindKeysOptions {
    /**
     * Where the shortcut works: a scope, e.g. an editor's, or `page` for anywhere on the page; the closest
     * `[nbKeysScope]` around the caller without it, or the page.
     */
    scope?: NbKeysScope | 'page' | (() => NbKeysScope | null | undefined)
    /** Whether the shortcut works now, e.g. while its action is available; always without it. */
    enabled?: () => boolean
}

/**
 * Runs a function when a shortcut's keys are pressed, until the component or service that calls it is destroyed, or
 * the returned function is called. Call it where `inject` works. The keys may be a signal, e.g. an input's.
 *
 * The shortcut works in its scope, the closest `[nbKeysScope]` around the caller unless `scope` says, or anywhere on the
 * page outside any. One in an active scope wins over those of the scopes it's in and the page's, which get the keys it
 * doesn't bind, and the latest bound wins among those of a scope. A shortcut that runs takes the key press from the
 * browser (`preventDefault`), e.g. Ctrl+K from its address bar, but not the keys the focused control uses, e.g. ⌘C in a
 * text field or Enter on a button; a key press already handled, one while an input method composes text, and a held
 * key's repeats run none. The system's keys and a browser tab's, e.g. ⌘Q or Ctrl+T, never reach the page: Lyra warns
 * of them in development.
 *
 * ```ts
 * bindNbKeys('Mod+K', () => this.search().focus())
 * bindNbKeys({ action: 'redo' }, () => this.redo(), { enabled: () => this.canRedo() })
 * ```
 */
export function bindNbKeys(
    keys: NbKeys | Signal<NbKeys | null | undefined>,
    run: (event: KeyboardEvent) => void,
    options: NbBindKeysOptions = {}
): () => void {
    const registry = inject(NbKeysRegistry)
    const context = injectNbKeys()
    const scope = options.scope ?? inject(NB_KEYS_SCOPE, { optional: true }) ?? 'page'
    let warned = ''
    const warn = (described: NbKeysLabel | undefined, current: NbKeysContext) => {
        if (described && warned !== described.aria) {
            warned = described.aria
            registry.warnReserved(described.combos, current, described.label)
        }
    }
    if (!isSignal(keys)) {
        warn(context().describe(keys), context())
    }
    const unregister = registry.register({
        scope: scope === 'page' ? undefined : () => (typeof scope === 'function' ? scope() : scope),
        match: (event, current) => {
            if (options.enabled && !options.enabled()) {
                return undefined
            }
            const described = current.describe(isSignal(keys) ? keys() : keys)
            warn(described, current)
            const combo = described?.combos.find((candidate) => nbKeyComboMatches(candidate, event))
            return combo && !nbKeysStayWithFocus(event, combo) ? () => run(event) : undefined
        }
    }, context)
    inject(DestroyRef).onDestroy(unregister)
    return unregister
}
