import { ElementRef, InjectionToken, Signal, ViewContainerRef } from '@angular/core'

import { NbComponentContext } from '../component-context'
import { NbPositionValues } from '../cdk/overlay/overlay-position'
import { NbGlobalPosition } from '../cdk/overlay/position-helper'

/**
 * Where a dialog appears: `center`, `top` or `bottom` (centered horizontally), or a corner, named as for toasts,
 * e.g. `bottom-start` or `top-right`.
 */
export type NbDialogPosition = 'center' | 'top' | 'bottom' | `${NbGlobalPosition}`

/**
 * A height a sheet rests at: a length, e.g. `8rem`, a percentage of the most a sheet can be, e.g. `50%`, or `content`,
 * its content's own height.
 */
export type NbSheetDetent = 'content' | `${number}%` | (string & {})

export const NB_DIALOG_CONFIG = new InjectionToken<NbDialogConfig>('Default dialog options')

/**
 * Dialog options under the app's own `provideNbDialog()` options, e.g. a platform look's from `@liquid-js/lyr-native`,
 * read as each dialog opens: the app's options, then the ones `open` is given, win over them.
 */
export const NB_BASE_DIALOG_CONFIG = new InjectionToken<Signal<Partial<NbDialogConfig>>>('Base dialog options')

/**
 * The options of `NbDialogService.open`, and the defaults given to `provideNbDialog`.
 */
export class NbDialogConfig<D = unknown> {
    /**
     * Shows a backdrop under the dialog, which makes it modal; `true` by default.
     */
    hasBackdrop = true

    /**
     * Class of the backdrop element.
     *
     * @control none
     */
    backdropClass = 'overlay-backdrop'

    /**
     * Class of the overlay pane around the dialog.
     *
     * @control none
     */
    dialogClass = ''

    /**
     * Closes the dialog with a click on the backdrop; `true` by default.
     */
    closeOnBackdropClick = true

    /**
     * Closes the dialog with Escape; `true` by default. Either way the dialog takes Escape from what's under it.
     */
    closeOnEsc = true

    /**
     * Lets the page scroll under the dialog; by default it can't.
     */
    hasScroll = false

    /**
     * Focuses the dialog's first focusable element, or the one marked `cdkFocusInitial`, once it opens, showing the
     * focus ring only if a click or a tap didn't open it; `true` by default. Otherwise a modal dialog takes the focus itself, and one without a backdrop
     * leaves it where it was. A dialog with the focus keeps it while it's open, and returns it where it was when it
     * closes.
     */
    autoFocus = true

    /**
     * Where the attached component should live in Angular's *logical* component tree.
     * This affects what is available for injection and the change detection order for the
     * component instantiated inside of the dialog. This does not affect where the dialog
     * content will be rendered.
     */
    viewContainerRef?: ViewContainerRef

    /**
     * Closes the dialog when a navigation leaves its page, e.g. with the browser's back button; `false` by default.
     * A navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open.
     */
    closeOnNavigation = false

    /**
     * Where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start`;
     * `start` and `end` follow the layout direction.
     */
    position: NbDialogPosition = 'center'

    /**
     * Space between the dialog and the viewport edges it's placed against, e.g. `1rem`.
     */
    positionOffset = ''

    /**
     * Shows the dialog as a sheet along the bottom of the screen, as a phone's: at the bottom whatever its `position`,
     * as wide as the screen up to 36rem, its content's bottom corners square and its end clear of a phone's home bar.
     * The content is what the dialog shows, or the card that a component's template is. Its own bottom padding shares
     * the home bar's space: a card's by the theme's `card-safe-area-overlap`, and a component's host that draws the
     * sheet itself by its `--nb-sheet-safe-area-overlap`, e.g. its bottom padding. A component's own styles on its card
     * win over the sheet's: one that changes the bottom padding of the card or of its last part sets the card's
     * `--nb-sheet-safe-area-overlap` to as much of it as may lie over the home bar, e.g. `0px` for none.
     * With `closeOnBackdropClick`, it's swiped down to close too.
     */
    sheet = false

    /**
     * Space between a sheet and the screen's sides and bottom, e.g. `0.5rem`, as iOS's floating sheets have; with it,
     * the sheet's bottom corners keep their radius. A phone's home bar may lie over the space: the content's bottom
     * padding is what's left of it. A zero, e.g. `0px`, keeps the sheet flush, as without one, e.g. over an app's default.
     */
    sheetOffset = ''

    /**
     * Shows a drag handle at the top of a sheet, as Android's handle and iOS's grabber, over room that the content's top
     * padding makes for it, a card's above its own; it pairs with `closeOnBackdropClick`, which lets the sheet be swiped
     * down. The theme's `dialog-sheet-handle-*` variables draw it. The iOS look's sheets have none unless set, as iOS
     * shows a grabber only on a sheet that resizes.
     */
    sheetHandle = false

    /**
     * The heights a sheet rests at, which it's dragged between by its handle and by its content, e.g.
     * `['8rem', '50%', '100%']`: a length, a percentage of the most a sheet can be (the window, less a phone's status
     * bar and the theme's `dialog-sheet-top-margin`), or `content`, its content's own height. With two or more, the
     * sheet has its handle, which cycles through them, and `NbDialogRef.sheetDetent` says which it's at. Without, it's
     * as tall as its content.
     */
    sheetDetents?: ReadonlyArray<NbSheetDetent>

    /** The detent a sheet opens at, one of `sheetDetents`; the smallest unless set. */
    sheetInitialDetent?: NbSheetDetent

    /**
     * The smallest of `sheetDetents` at which a sheet dims the page and is modal; below it, the page stays usable, as
     * with no backdrop, e.g. a map under a list that peeks. Unset, the backdrop is there at every detent.
     */
    sheetBackdropFrom?: NbSheetDetent

    /**
     * Dragging a sheet's content up grows the sheet to its next detent before the content scrolls, and dragging it down
     * at its top shrinks it, as on iOS and Android; `true` by default. Without, only the handle resizes it.
     */
    sheetExpandsOnScroll = true

    /**
     * Shows the dialog over the whole window, e.g. a task that takes a phone's whole attention, its content (as for
     * `sheet`) filling it with square corners; `position` and `positionOffset` don't apply. The content keeps clear of
     * a phone's notch and home bar itself, e.g. with `env(safe-area-inset-top)`, unless `fullScreenSafeArea` does it.
     */
    fullScreen = false

    /**
     * Pads a `fullScreen` dialog's content clear of a phone's notch, home bar and rounded corners, as a sheet's is of
     * the home bar: its colour reaches the screen's edges, and its own top and bottom padding shares the space, a
     * card's by the theme's `card-safe-area-overlap` and a component's host that draws the dialog itself by its
     * `--nb-sheet-safe-area-overlap`. The padding replaces the content's own, so a host that draws the dialog pads an
     * element inside it.
     */
    fullScreenSafeArea = false

    /**
     * The element the dialog is about, usually the button that opened it: with `anchored`, the dialog shows by it as a
     * popover, unless it's a `sheet` or `fullScreen`. Either way the focus returns to it as the dialog closes, and the
     * dialog grows from it as it opens.
     *
     * @control none
     */
    anchor?: Element | ElementRef<Element>

    /**
     * Shows a dialog that has an `anchor` by it, as a modal popover, e.g. a small confirmation by its button; `true` by
     * default. A `sheet` or a `fullScreen` dialog shows as such all the same, e.g. on a phone. A click beside it
     * reaches its backdrop, which is see-through unless the theme's `dialog-anchored-backdrop-background-color` says.
     */
    anchored = true

    /**
     * Where an anchored dialog shows by its anchor: `bottom` (default), `top`, `start`, `end`, or a corner such as
     * `bottom-start`; it moves to another side where it doesn't fit.
     */
    anchorPlacement: NbPositionValues = 'bottom'

    /**
     * The dialog's ARIA role: `dialog`, or `alertdialog` for one that asks the user to confirm or acknowledge something.
     */
    role: 'dialog' | 'alertdialog' = 'dialog'

    /**
     * Id of the element that names the dialog, usually its title. Without it, the dialog is named by its card's header,
     * or else its first heading.
     *
     * @control none
     */
    ariaLabelledBy?: string

    /**
     * Id of the element that describes the dialog, e.g. its message.
     *
     * @control none
     */
    ariaDescribedBy?: string

    /**
     * Data for the content: a component's inputs, or what a template gets as `$implicit`.
     */
    context?: NbComponentContext<D>

    constructor(config: Partial<NbDialogConfig<D>>) {
        Object.assign(this, config)
    }
}

/**
 * The element a dialog's `anchor` is; none when it's neither an element nor an `ElementRef` of one.
 *
 * @internal
 */
export function nbDialogAnchor(config: Partial<NbDialogConfig<unknown>>): Element | undefined {
    const anchor: unknown = config.anchor instanceof ElementRef ? config.anchor.nativeElement : config.anchor
    return anchor instanceof Element ? anchor : undefined
}

/**
 * Whether a dialog shows by its anchor: it has one, an element, and is `anchored`, and isn't a sheet or full-screen.
 *
 * @internal
 */
export function nbDialogShowsAnchored(config: Partial<NbDialogConfig<unknown>>): boolean {
    return !!nbDialogAnchor(config) && !!config.anchored && !config.sheet && !config.fullScreen
}

/**
 * In dev mode, warns of an `anchor` that's neither an element nor an `ElementRef` of one, e.g. a component a
 * `viewChild` found: the dialog shows as one without an anchor.
 *
 * @internal
 */
export function nbWarnDialogAnchor(config: Partial<NbDialogConfig<unknown>>) {
    const anchor: unknown = config.anchor
    if ((typeof ngDevMode === 'undefined' || ngDevMode) && anchor && !nbDialogAnchor(config)) {
        // A class's name, without a bundler's renaming, e.g. `_NbButtonComponent` or `NbButtonComponent2`; or the type.
        const className = typeof anchor === 'object'
            ? (anchor.constructor as { name?: string } | undefined)?.name?.replace(/^_+|\d+$/g, '')
            : undefined
        const kind = anchor instanceof ElementRef ? 'ElementRef of no element' : className || typeof anchor
        console.warn(
            `NbDialogService: a dialog's anchor is an element or an ElementRef, not ${/^[aeiou]/i.test(kind) ? 'an' : 'a'} `
            + `${kind}, so the dialog shows as one without an anchor. For a component's element, read it from the `
            + 'query: `viewChild(\'saveButton\', { read: ElementRef })`.'
        )
    }
}
