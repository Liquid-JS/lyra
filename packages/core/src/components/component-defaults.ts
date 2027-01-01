import { computed, inject, InjectionToken, isSignal, Provider, Signal, signal } from '@angular/core'

import type { NbAlertAppearance, NbButtonAppearance, NbButtonToggleAppearance, NbSelectAppearance, NbTagAppearance } from './component-appearance'
import type { NbComponentShape } from './component-shape'
import type { NbComponentSize } from './component-size'
import type { NbComponentStatus } from './component-status'
import type { NbIconConfig } from './icon/icon.component'
import type { NbProgressBarShape } from './progress-bar/progress-bar.component'
import type { NbSearchType } from './search/search-type'

/** Outline or filled icons, as icon packs like Lyra's have most icons in both (`star-outline` and `star`). */
export type NbIconStyle = 'outline' | 'filled'

/** Any of the components' appearances; each component has some of them. */
export type NbComponentAppearance =
    | NbButtonAppearance
    | NbSelectAppearance
    | NbTagAppearance
    | NbAlertAppearance
    | NbCardAppearance
    | 'outline'
    | 'filled'

/**
 * How a container sits on the page: `outline`, with a border, among other content, or `floating`, with a shadow
 * instead, over the page, e.g. opened from a button.
 */
export type NbContainerAppearance = 'outline' | 'floating'

/** A card's appearance: a container's, or `filled`, tinted without a border, e.g. for cards in a card. */
export type NbCardAppearance = NbContainerAppearance | 'filled'

/**
 * How `nb-spin-buttons` lays out its buttons: `stacked`, two small arrows one above the other at the field's end, or
 * `inline`, a decrease and an increase button side by side.
 */
export type NbSpinButtonsLayout = 'stacked' | 'inline'

/**
 * The keyboard conventions keyboard shortcuts follow: `apple`'s (macOS, iPadOS and iOS), with ⌘ for `Mod` and symbols
 * in Apple's order (⌃⌥⇧⌘K); `windows`', with Ctrl for `Mod`, written `Ctrl+Shift+K`; or `linux`', as Windows' but for
 * the actions whose keys differ there, also for ChromeOS, Android and any other platform.
 */
export type NbKeysPlatform = 'apple' | 'windows' | 'linux'

/**
 * The actions with established keys on each platform, which `NB_STANDARD_KEYS` names, from Apple's, Microsoft's,
 * GNOME's and KDE's guidelines.
 */
export type NbKeysAction =
    | 'new'
    | 'open'
    | 'save'
    | 'saveAs'
    | 'print'
    | 'close'
    | 'undo'
    | 'redo'
    | 'cut'
    | 'copy'
    | 'paste'
    | 'selectAll'
    | 'delete'
    | 'rename'
    | 'find'
    | 'findNext'
    | 'findPrevious'
    | 'refresh'
    | 'back'
    | 'forward'
    | 'preferences'
    | 'help'

/** Keys for each platform, as `NbKeys` writes them; `null` for none on that platform. */
export type NbPlatformKeys = Record<NbKeysPlatform, string | null>

/** How keyboard shortcuts show and which keys an action has, see `NbKeys`. */
export interface NbKeysDefaults {
    /** The platform whose keys apply, over the one the browser runs on, e.g. for an Electron app to say. */
    platform?: NbKeysPlatform
    /**
     * Whether shortcuts show, e.g. at a menu item's end; they work either way. Unset, they show where there's a mouse
     * or a trackpad (`any-pointer: fine`), and not on a touch screen alone, nor on the server.
     */
    show?: boolean
    /** The app's keys for standard actions, on the platforms it names, over `NB_STANDARD_KEYS`. */
    actions?: Partial<Record<NbKeysAction, Partial<NbPlatformKeys>>>
}

/** The shape and size of a control. */
export interface NbControlDefaults {
    shape?: NbComponentShape
    size?: NbComponentSize
}

/**
 * Defaults for the components' `shape`, `size` and `appearance`, which a component's own inputs override. `shape` and
 * `size` at the top apply to the controls (buttons, button groups, fields, selects, tags, checkboxes, radios, toggles,
 * sliders, file drops, swatches), `size` to progress bars and spinners too, `appearance` at the top to each component
 * that has it, and each type's own defaults to that type.
 */
export interface NbComponentDefaults extends NbControlDefaults {
    /**
     * The appearance of each component that has it: buttons, button groups, selects, tags, alerts, and the containers
     * (cards, chats, accordions, tables and tree grids), e.g. `outline` for all of them, `hero` for buttons, selects and
     * tags while the others keep their own, or `floating` for the containers. A type's own `appearance` wins.
     */
    appearance?: NbComponentAppearance
    /**
     * Draws icons in one style: an icon named in the other style uses this one where its pack has both, e.g.
     * `star-outline` is drawn as `star` with `filled`, the components' own icons included. Unset, icons are drawn as
     * named.
     */
    iconStyle?: NbIconStyle
    /**
     * Draws a selected item's icon in this style where its pack has it, e.g. `filled` for the selected tab or menu item,
     * as Android and iOS draw them, over `iconStyle`. An item's own `selectedIcon` is drawn as named. Unset, a selected
     * item's icon is drawn as the others are.
     */
    selectedIconStyle?: NbIconStyle
    /**
     * The icon of the close buttons an alert and a toast draw, e.g. a platform's own; Lyra's `close-outline` unless
     * set.
     */
    closeIcon?: string | NbIconConfig
    /** `nbButton`, and `nbButtonToggle` outside a group (which has no `hero` appearance). */
    button?: NbControlDefaults & { appearance?: NbButtonAppearance }
    buttonGroup?: NbControlDefaults & { appearance?: NbButtonToggleAppearance }
    /** `nbInput`, and fields like it: the phone input and the colour picker; an autocomplete's options match them. */
    input?: NbControlDefaults
    select?: NbControlDefaults & { appearance?: NbSelectAppearance }
    /** Tags and tag lists; tags are always round. */
    tag?: { size?: NbComponentSize, appearance?: NbTagAppearance }
    checkbox?: { size?: NbComponentSize }
    /** Radios and radio groups. */
    radio?: { size?: NbComponentSize }
    toggle?: { size?: NbComponentSize }
    slider?: { size?: NbComponentSize }
    fileDrop?: NbControlDefaults
    /** Swatch groups; their swatches are round unless the app sets another shape. */
    swatch?: NbControlDefaults
    /** A number input's spin buttons, `nb-spin-buttons`; they take the size of their field. */
    spinButtons?: { layout?: NbSpinButtonsLayout }
    /**
     * Alerts; their size is a height, so the controls' size doesn't apply. `statusIcons` gives an alert of a status an
     * icon unless it sets its own, by name or config, e.g. an information sign for `info`; a status it leaves out, or
     * sets to `''`, has none. Defaults closer to an alert replace the map as a whole.
     */
    alert?: { appearance?: NbAlertAppearance, statusIcons?: Partial<Record<NbComponentStatus, string | NbIconConfig>> }
    /** Cards; their size is a height, so the controls' size doesn't apply. */
    card?: { appearance?: NbCardAppearance }
    chat?: { appearance?: NbContainerAppearance }
    /** Accordions, and whether they render their items' lazy content on the server too, `renderOnServer`. */
    accordion?: { appearance?: NbContainerAppearance, renderOnServer?: boolean }
    /** Data tables (`nbTable`); one in a card has the card's appearance. */
    table?: { appearance?: NbContainerAppearance }
    /** Tree grids (`nbTreeGrid`); one in a card has the card's appearance. */
    treeGrid?: { appearance?: NbContainerAppearance }
    /** Avatars; the controls' shape and size don't apply. */
    user?: NbControlDefaults
    /**
     * The controls' size doesn't apply; pagination is `small` by default. `edge` is whether its last button lines up its
     * icon with the end of the row (the default), see `NbPaginationComponent.edge`.
     */
    pagination?: { size?: NbComponentSize, edge?: boolean }
    /**
     * Progress bars: `shape` for those that set none, e.g. `line`, as each platform's linear progress is a thin line,
     * and `size`, over the controls' size, which they take too, as a platform look sets it.
     */
    progressBar?: { shape?: NbProgressBarShape, size?: NbComponentSize }
    /**
     * Spinners (`nb-spinner` and `nbSpinner`): `size`, over the controls' size, which they take too, as a platform
     * look sets it; a spinner on a button or an action takes that control's size instead.
     */
    spinner?: { size?: NbComponentSize }
    /**
     * Breadcrumbs: `separatorIcon` between them instead of a `/`, by name or config, e.g. a chevron; mirrored in
     * right-to-left text. An `nbBreadcrumbSeparator` template wins.
     */
    breadcrumbs?: { separatorIcon?: string | NbIconConfig }
    /**
     * Keyboard shortcuts (`NbKeys`): the platform whose keys apply, whether they show, and the app's own keys for
     * standard actions, e.g. `{ actions: { find: { windows: 'Mod+F F3' } } }`.
     */
    keys?: NbKeysDefaults
    /**
     * `nb-search`: its `type`, e.g. a platform's search bar or field, whether Ctrl+F (⌘F on Apple's platforms) opens
     * it, `findShortcut`, and whether typing anywhere on the page does, `typeToSearch`.
     */
    search?: { type?: NbSearchType, findShortcut?: boolean, typeToSearch?: boolean }
}

/** The types `NbComponentDefaults` has defaults for. */
export type NbComponentDefaultsType = Exclude<
    keyof NbComponentDefaults,
    keyof NbControlDefaults | 'appearance' | 'iconStyle' | 'selectedIconStyle' | 'closeIcon'
>

// The types the controls' shape and size apply to.
const CONTROLS: ReadonlySet<NbComponentDefaultsType> = new Set([
    'button',
    'buttonGroup',
    'input',
    'select',
    'tag',
    'checkbox',
    'radio',
    'toggle',
    'slider',
    'fileDrop',
    'swatch'
])

// The types only the controls' size applies to: their `shape` is another kind, or they have none.
const SIZED: ReadonlySet<NbComponentDefaultsType> = new Set(['progressBar', 'spinner'])

// The appearances each type has, which the appearance at the top reaches. Toggles outside a group take the buttons'.
const APPEARANCES: Partial<Record<NbComponentDefaultsType, ReadonlyArray<NbComponentAppearance>>> = {
    button: ['filled', 'outline', 'ghost', 'hero'],
    buttonGroup: ['filled', 'outline', 'ghost'],
    select: ['outline', 'filled', 'hero', 'ghost'],
    tag: ['filled', 'outline', 'hero'],
    alert: ['filled', 'outline', 'accent'],
    card: ['outline', 'filled', 'floating'],
    chat: ['outline', 'floating'],
    accordion: ['outline', 'floating'],
    table: ['outline', 'floating'],
    treeGrid: ['outline', 'floating']
}

/** The components' defaults, as a signal, so components follow changes to them. */
export const NB_COMPONENT_DEFAULTS = new InjectionToken<Signal<NbComponentDefaults>>('Lyra Component Defaults')

/**
 * Defaults under the app's own: what `provideNbComponentDefaults` builds on, and what the components use where the app
 * provides none, e.g. a platform look's from `@liquid-js/lyr-native`. Where both set a default, the app's wins. As a
 * signal, so components follow it as it changes; provide it where the app's own defaults are provided, or above.
 */
export const NB_BASE_COMPONENT_DEFAULTS = new InjectionToken<Signal<NbComponentDefaults>>('Lyra Base Component Defaults')

const NO_DEFAULTS: Signal<NbComponentDefaults> = signal({}).asReadonly()

/** The defaults closest to the caller: the app's own, over the base defaults; or the base defaults alone. */
function injectDefaults(): Signal<NbComponentDefaults> {
    return inject(NB_COMPONENT_DEFAULTS, { optional: true }) ?? inject(NB_BASE_COMPONENT_DEFAULTS, { optional: true }) ?? NO_DEFAULTS
}

/**
 * Sets the components' default shape, size, appearance and icon style, e.g. round buttons and large fields across an
 * app, or in one part of it when provided by a component:
 *
 * ```ts
 * providers: [
 *   provideNbComponentDefaults({
 *     shape: 'semi-round',
 *     size: 'large',
 *     appearance: 'outline',
 *     button: { shape: 'round' },
 *     select: { appearance: 'filled' },
 *   }),
 * ]
 * ```
 *
 * A component's own inputs still win; defaults provided closer to it override, type by type, the ones further up, and
 * the app's own override `NB_BASE_COMPONENT_DEFAULTS`, e.g. a platform look's.
 * Given a signal, e.g. for a setting users change, the components follow it as it changes, without rendering again.
 */
export function provideNbComponentDefaults(defaults: NbComponentDefaults | Signal<NbComponentDefaults>): Provider {
    return {
        provide: NB_COMPONENT_DEFAULTS,
        useFactory: () => {
            const parent =
                inject(NB_COMPONENT_DEFAULTS, { optional: true, skipSelf: true }) ??
                inject(NB_BASE_COMPONENT_DEFAULTS, { optional: true }) ??
                NO_DEFAULTS
            return computed(() => mergeDefaults(parent(), isSignal(defaults) ? defaults() : defaults))
        }
    }
}

/**
 * The defaults of a type, as a signal: its own, then the controls' shape and size where they apply to it, and the
 * appearance at the top where it's one of the type's. It changes only when they do, not when another type's do.
 */
export function injectNbDefaults<K extends NbComponentDefaultsType>(
    type: K
): Signal<NonNullable<NbComponentDefaults[K]>> {
    const defaults = injectDefaults()
    return computed(
        () => {
            const all = defaults()
            const own = withoutUndefined(all[type] ?? {})
            const appearance = all.appearance && APPEARANCES[type]?.includes(all.appearance) ? all.appearance : undefined
            const merged = {
                ...(CONTROLS.has(type) ? { shape: all.shape, size: all.size } : {}),
                ...(SIZED.has(type) ? { size: all.size } : {}),
                ...(appearance ? { appearance } : {}),
                ...own
            }
            return merged as NonNullable<NbComponentDefaults[K]>
        },
        { equal: shallowEqual }
    )
}

/** The style icons are drawn in, if the app sets one, as a signal. */
export function injectNbIconStyle(): Signal<NbIconStyle | undefined> {
    const defaults = injectDefaults()
    return computed(() => defaults().iconStyle)
}

/** The style a selected item's icon is drawn in, if the app or its look sets one, as a signal. */
export function injectNbSelectedIconStyle(): Signal<NbIconStyle | undefined> {
    const defaults = injectDefaults()
    return computed(() => defaults().selectedIconStyle)
}

/** The icon of the close buttons Lyra draws: the defaults' `closeIcon`, or Lyra's own, as a signal. */
export function injectNbCloseIcon(): Signal<string | NbIconConfig> {
    const defaults = injectDefaults()
    return computed(() => defaults().closeIcon ?? { icon: 'close-outline', pack: 'essentials' })
}

function mergeDefaults(parent: NbComponentDefaults, child: NbComponentDefaults): NbComponentDefaults {
    const merged: Record<string, unknown> = { ...parent, ...withoutUndefined(child) }
    for (const [key, value] of Object.entries(child)) {
        const inherited: unknown = parent[key as keyof NbComponentDefaults]
        if (isObject(value) && isObject(inherited)) {
            merged[key] = { ...inherited, ...withoutUndefined(value) }
        }
    }
    return merged as NbComponentDefaults
}

function withoutUndefined<T extends object>(value: T): Partial<T> {
    return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined)) as Partial<T>
}

function isObject(value: unknown): value is object {
    return typeof value === 'object' && value !== null
}

function shallowEqual(a: object, b: object): boolean {
    const keys = Object.keys(a) as Array<keyof typeof a>
    return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key])
}
