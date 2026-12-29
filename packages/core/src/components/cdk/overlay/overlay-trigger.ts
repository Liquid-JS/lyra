import { ComponentRef, inject, Service } from '@angular/core'
import { EMPTY, fromEvent as observableFromEvent, merge as observableMerge, Observable, Subject, timer } from 'rxjs'
import {
    debounceTime,
    delay,
    filter,
    ignoreElements,
    map,
    repeat,
    share,
    switchMap,
    takeUntil,
    takeWhile,
    tap
} from 'rxjs/operators'
import { NB_DOCUMENT } from '../../../theme.options'
import { isComposing } from '../keycodes/keycodes'

export type NbTriggerValues = 'noop' | 'click' | 'hover' | 'hint' | 'focus' | 'contextmenu'
export enum NbTrigger {
    NOOP = 'noop',
    CLICK = 'click',
    HOVER = 'hover',
    HINT = 'hint',
    FOCUS = 'focus',
    CONTEXT_MENU = 'contextmenu'
}

/** Whether a key opens a context menu: the ContextMenu key, or Shift+F10. */
export function isContextMenuKey(event: KeyboardEvent): boolean {
    return !isComposing(event) && (event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey))
}

/**
 * When an overlay shows and hides, as two event streams; each trigger (click, hover, hint, focus, noop) has its own
 * strategy.
 */
export interface NbTriggerStrategy {
    show$: Observable<never | Event>
    hide$: Observable<never | Event>
    /**
     * Whether Escape hides the container too: while it's shown, it's then the first overlay to close on Escape (see
     * `NbEscapeStack`), with the focus in it going back to the host.
     */
    readonly closesOnEscape?: boolean
    /**
     * Whether the container opens where the pointer is, at the point of the mouse event `show$` gives, rather than at
     * the host; the event's default, e.g. the browser's own menu, is prevented as it opens.
     */
    readonly opensAtPointer?: boolean

    destroy(): void
}

/**
 * The base of the trigger strategies: it tells events on the host and the container apart, and stops listening when
 * destroyed. The strategies listen through the document, which works on the server too.
 */
export abstract class NbTriggerStrategyBase implements NbTriggerStrategy {
    destroy() {
        this.destroyed$.next()
    }

    protected destroyed$ = new Subject<void>()

    protected isNotOnHostOrContainer(element: Element | null): boolean {
        return !this.isOnHost(element) && !this.isOnContainer(element)
    }

    protected isOnHostOrContainer(element: Element | null): boolean {
        return this.isOnHost(element) || this.isOnContainer(element)
    }

    protected isOnHost(element: Element | null): boolean {
        return this.host.contains(element)
    }

    protected isOnContainer(element: Element | null): boolean {
        const container = this.container()
        return !!container && container.location.nativeElement.contains(element)
    }

    /**
     * Fires when the mouse moves while the container is shown for a host that was removed from the document,
     * e.g. an option of a closed select. A removed element never gets `mouseleave`.
     * */
    protected hostRemoved(): Observable<Event> {
        return observableFromEvent<Event>(this.document, 'mousemove').pipe(
            filter(() => !!this.container() && !this.host.isConnected)
        )
    }

    /**
     * Fires when the page loses focus while the container is shown, as a native select's list closes: e.g. a click in
     * the page around an iframe the page is in, which the page doesn't get, or another window. Focus in the container,
     * e.g. in a form in a popover, keeps it.
     * */
    protected pageBlur(): Observable<Event> {
        const view = this.document.defaultView
        if (!view) {
            return EMPTY
        }
        return observableFromEvent<Event>(view, 'blur').pipe(
            filter(() => !!this.container() && !this.isOnContainer(this.document.activeElement))
        )
    }

    abstract show$: Observable<Event>
    abstract hide$: Observable<Event>

    constructor(
        protected document: Document,
        protected host: HTMLElement,
        protected container: () => ComponentRef<unknown> | undefined
    ) {}
}

/**
 * Shows on a click on the host, and hides on a click anywhere else than the host, the container or an overlay opened
 * from it, when the page loses focus, and on Escape (`closesOnEscape`).
 */
export class NbClickTriggerStrategy extends NbTriggerStrategyBase {
    /** Overlay panes that were open when the container was shown; panes opened later are nested in the container. */
    protected panesBeforeShow?: Set<Element>

    // One stream decides on each click whether it shows or hides, from the container's state at the time of the
    // click; tracking the two separately would show the container and hide it again on the same click.
    protected click$: Observable<[boolean, Event, EventTarget[]]> = observableFromEvent<Event>(this.document, 'click').pipe(
        map((event: Event) => {
            // The composed path reaches into shadow roots, and keeps elements the click removed, such as a select option.
            const path = event.composedPath()
            const shouldShow = !this.container() && path.includes(this.host)
            if (shouldShow) {
                this.panesBeforeShow = new Set(Array.from(this.document.querySelectorAll('.cdk-overlay-pane')))
            }
            return [shouldShow, event, path] as [boolean, Event, EventTarget[]]
        }),
        share(),
        takeUntil(this.destroyed$)
    )

    readonly show$: Observable<Event> = this.click$.pipe(
        filter(([shouldShow]) => shouldShow),
        map(([, event]) => event),
        takeUntil(this.destroyed$)
    )

    readonly closesOnEscape = true

    readonly hide$: Observable<Event> = observableMerge(
        this.click$.pipe(
            filter(([shouldShow, , path]) => !shouldShow && !this.isInContainer(path) && !this.isInNestedOverlay(path)),
            map(([, event]) => event)
        ),
        this.pageBlur()
    ).pipe(takeUntil(this.destroyed$))

    protected isInContainer(path: EventTarget[]): boolean {
        const container = this.container()?.location?.nativeElement
        return !!container && path.includes(container)
    }

    /**
     * A click in an overlay opened while the container is shown, e.g. the options of a select in a popover,
     * is a click in the container.
     * */
    protected isInNestedOverlay(path: EventTarget[]): boolean {
        const container: Element = this.container()?.location?.nativeElement
        const panesBeforeShow = this.panesBeforeShow
        if (!container || !panesBeforeShow) {
            return false
        }

        const ownPane = container.closest('.cdk-overlay-pane')
        return path.some(
            (element) =>
                element instanceof Element &&
        element.classList.contains('cdk-overlay-pane') &&
        element !== ownPane &&
        !panesBeforeShow.has(element)
        )
    }
}

/**
 * Shows once the mouse has been over the host for 100 ms, and hides once it has left the host and the container, or
 * the host is removed from the document.
 */
export class NbHoverTriggerStrategy extends NbTriggerStrategyBase {
    show$: Observable<Event> = observableFromEvent<Event>(this.host, 'mouseenter').pipe(
        filter(() => !this.container()),
        // `delay`, `takeUntil` and `repeat` together: the mouse leaving within 100 ms cancels the show.
        delay(100),
        filter(() => this.host.isConnected),

        takeUntil(observableFromEvent(this.host, 'mouseleave')),
        repeat(),
        takeUntil(this.destroyed$)
    )

    hide$: Observable<Event> = observableMerge(
        observableFromEvent<Event>(this.host, 'mouseleave').pipe(
            switchMap(() =>
                observableFromEvent<Event>(this.document, 'mousemove').pipe(
                    debounceTime(100),
                    takeWhile(() => !!this.container()),
                    filter((event) => this.isNotOnHostOrContainer(event.target as Element))
                )
            )
        ),
        this.hostRemoved()
    ).pipe(takeUntil(this.destroyed$))
}

/**
 * Shows once the mouse has been over the host, or the keyboard focus in it, for 100 ms. Hides when the mouse leaves
 * the host and the keyboard focus isn't in it, when the focus leaves and the mouse isn't over it, when the host is
 * removed from the document, and on Escape (`closesOnEscape`).
 */
export class NbHintTriggerStrategy extends NbTriggerStrategyBase {
    /** Whether the keyboard focus is in the host: a focus a mouse click gives doesn't count. */
    protected hasKeyboardFocus() {
        return this.host.matches(':focus-visible') || !!this.host.querySelector(':focus-visible')
    }

    protected readonly hover$ = observableFromEvent<Event>(this.host, 'mouseenter').pipe(
    // `delay`, `takeUntil` and `repeat` together: the mouse leaving within 100 ms cancels the show.
        delay(100),
        filter(() => this.host.isConnected),

        takeUntil(observableFromEvent(this.host, 'mouseleave')),
        repeat(),
        takeUntil(this.destroyed$)
    )

    protected readonly keyboardFocus$ = observableFromEvent<FocusEvent>(this.host, 'focusin').pipe(
        filter((event) => event.target instanceof Element && event.target.matches(':focus-visible')),
        delay(100),
        filter(() => this.host.isConnected),

        takeUntil(observableFromEvent(this.host, 'focusout')),
        repeat(),
        takeUntil(this.destroyed$)
    )

    show$: Observable<Event> = observableMerge(this.hover$, this.keyboardFocus$).pipe(takeUntil(this.destroyed$))

    hide$: Observable<Event> = observableMerge(
        observableFromEvent(this.host, 'mouseleave').pipe(filter(() => !this.hasKeyboardFocus())),
        observableFromEvent<FocusEvent>(this.host, 'focusout').pipe(
            // Not while the focus moves inside the host, or the mouse is still over it.
            filter((event) => !this.host.contains(event.relatedTarget as Node | null) && !this.host.matches(':hover'))
        ),
        this.hostRemoved()
    ).pipe(takeUntil(this.destroyed$))

    readonly closesOnEscape = true
}

/**
 * Shows 100 ms after the user focuses or clicks the host, unless the focus leaves first. A focus a script gives, such
 * as a dialog's autofocus, doesn't show it. Hides when the focus moves outside the host and the container, when Tab
 * leaves the container, on a click outside both, and when the page loses focus.
 */
export class NbFocusTriggerStrategy extends NbTriggerStrategyBase {
    /**
     * Whether the user is moving the focus, with Tab or a press on the host, until the browser has moved it: a focus
     * that follows neither came from a script. A press elsewhere doesn't count, as a click handler that focuses the host,
     * e.g. to show a field's error, may run before the browser is done with the press.
     */
    protected userMovesFocus = false

    protected userInput$: Observable<never> = observableMerge(
        observableFromEvent<KeyboardEvent>(this.document, 'keydown', { capture: true }).pipe(
            filter((event) => event.key === 'Tab')
        ),
        observableFromEvent<Event>(this.document, 'pointerdown', { capture: true }).pipe(
            filter((event) => event.target instanceof Node && this.host.contains(event.target))
        )
    ).pipe(
        tap(() => {
            this.userMovesFocus = true
            setTimeout(() => (this.userMovesFocus = false))
        }),
        ignoreElements()
    )

    protected focusOut$: Observable<Event> = observableFromEvent<Event>(this.host, 'focusout').pipe(
        switchMap(() =>
            observableFromEvent<Event>(this.document, 'focusin').pipe(
                takeWhile(() => !!this.container()),
                filter((event) => this.isNotOnHostOrContainer(event.target as Element))
            )
        ),
        takeUntil(this.destroyed$)
    )

    protected clickIn$: Observable<Event> = observableFromEvent<Event>(this.host, 'click').pipe(
        filter(() => !this.container()),
        takeUntil(this.destroyed$)
    )

    protected clickOut$: Observable<Event> = observableFromEvent<Event>(this.document, 'click').pipe(
        filter(() => !!this.container()),
        // The click's target may differ from the active element: a click that puts the focus back in the host doesn't
        // hide the container.
        filter((event) => {
            if (this.isNotOnHostOrContainer(event.target as Element)) {
                return this.isNotOnHostOrContainer(this.document.activeElement)
            }
            return false
        }),
        takeUntil(this.destroyed$)
    )

    protected tabKeyPress$: Observable<Event> = observableFromEvent<KeyboardEvent>(this.document, 'keydown').pipe(
        filter((event) => event.key === 'Tab' && !isComposing(event)),
        filter(() => !!this.container()),
        // Tab moves between the container's own controls; leaving it closes it with the focus going out.
        filter((event: Event) => !this.isOnContainer(event.target as Element)),
        takeUntil(this.destroyed$)
    )

    protected userFocusIn$: Observable<Event> = observableFromEvent<Event>(this.host, 'focusin').pipe(
        filter(() => this.userMovesFocus)
    )

    show$: Observable<Event> = observableMerge(this.userInput$, this.userFocusIn$, this.clickIn$).pipe(
        filter(() => !this.container()),
        debounceTime(100),

        takeUntil(observableFromEvent(this.host, 'focusout')),
        repeat(),
        takeUntil(this.destroyed$)
    )

    hide$ = observableMerge(this.focusOut$, this.tabKeyPress$, this.clickOut$, this.pageBlur()).pipe(
        takeUntil(this.destroyed$)
    )
}

/**
 * Shows where the pointer is on a right click on the host (`contextmenu`), and on a touch held still for 500 ms, which
 * moving the finger cancels; at the host with the ContextMenu key or Shift+F10. Hides as the click trigger does: on a
 * click outside the container, when the page loses focus, and on Escape; and on a right click elsewhere.
 */
export class NbContextMenuTriggerStrategy extends NbClickTriggerStrategy {
    readonly opensAtPointer = true

    /**
     * Set as it shows, until the next press: the browser's own `contextmenu` that may follow a long press or a key, and
     * a click that ends the press that showed it, don't show or hide it again.
     */
    protected showing = false

    protected readonly press$: Observable<never> = observableFromEvent<Event>(this.document, 'pointerdown', { capture: true })
        .pipe(
            tap(() => (this.showing = false)),
            ignoreElements()
        )

    protected readonly contextMenu$: Observable<Event> = observableFromEvent<MouseEvent>(this.host, 'contextmenu').pipe(
        filter((event) => !this.isInField(event)),
        filter((event) => {
            if (this.showing && this.container()) {
                event.preventDefault()
                return false
            }
            return true
        })
    )

    protected readonly longPress$: Observable<Event> = observableFromEvent<PointerEvent>(this.host, 'pointerdown').pipe(
        filter((down) => (down.pointerType === 'touch' || down.pointerType === 'pen') && !this.isInField(down)),
        switchMap((down) =>
            timer(500).pipe(
                map(() => down),
                takeUntil(
                    observableMerge(
                        observableFromEvent(this.document, 'pointerup'),
                        observableFromEvent(this.document, 'pointercancel'),
                        // The browser's own, e.g. on Android, shows it first.
                        observableFromEvent(this.host, 'contextmenu'),
                        observableFromEvent<PointerEvent>(this.document, 'pointermove').pipe(
                            filter(
                                (move) =>
                                    move.pointerId === down.pointerId &&
                                    Math.hypot(move.clientX - down.clientX, move.clientY - down.clientY) > 10
                            )
                        )
                    )
                )
            )
        )
    )

    protected readonly key$: Observable<Event> = observableFromEvent<KeyboardEvent>(this.host, 'keydown').pipe(
        filter((event) => isContextMenuKey(event) && !this.isInField(event))
    )

    override readonly show$: Observable<Event> = observableMerge(
        this.press$,
        this.contextMenu$,
        this.longPress$,
        this.key$
    ).pipe(
        tap(() => {
            this.showing = true
            if (!this.container()) {
                this.panesBeforeShow = new Set(Array.from(this.document.querySelectorAll('.cdk-overlay-pane')))
            }
        }),
        takeUntil(this.destroyed$)
    )

    override readonly hide$: Observable<Event> = observableMerge(
        this.click$.pipe(
            filter(([, , path]) => !!this.container() && !this.showing && !this.isInContainer(path) && !this.isInNestedOverlay(path)),
            map(([, event]) => event)
        ),
        observableFromEvent<MouseEvent>(this.document, 'contextmenu').pipe(
            filter((event) => {
                const path = event.composedPath()
                return !!this.container() && !path.includes(this.host) && !this.isInContainer(path)
            })
        ),
        this.pageBlur()
    ).pipe(takeUntil(this.destroyed$))

    /** A text field in the host keeps the browser's own menu, e.g. to paste. */
    protected isInField(event: Event): boolean {
        const field = event.target instanceof Element
            ? event.target.closest(
                'textarea, select, [contenteditable]:not([contenteditable="false"]), ' +
                'input:not([type="button"], [type="checkbox"], [type="radio"], [type="submit"], [type="reset"])'
            )
            : null
        return !!field && field !== this.host && this.host.contains(field)
    }

    constructor(document: Document, host: HTMLElement, container: () => ComponentRef<unknown> | undefined) {
        super(document, host, container)
        // No callout on iOS as a touch is held on a link or a picture.
        host.style.setProperty('-webkit-touch-callout', 'none')
    }

    override destroy() {
        super.destroy()
        this.host.style.removeProperty('-webkit-touch-callout')
    }
}

/** Never shows or hides: the overlay is controlled from code. */
export class NbNoopTriggerStrategy extends NbTriggerStrategyBase {
    show$: Observable<Event> = EMPTY
    hide$: Observable<Event> = EMPTY
}

@Service()
export class NbTriggerStrategyBuilderService {
    protected readonly _document = inject(NB_DOCUMENT)

    protected _host?: HTMLElement
    protected _container: () => ComponentRef<unknown> | undefined = () => undefined
    protected _trigger?: NbTrigger

    trigger(trigger: NbTrigger): this {
        this._trigger = trigger
        return this
    }

    host(host: HTMLElement): this {
        this._host = host
        return this
    }

    container(container: () => ComponentRef<unknown> | undefined): this {
        this._container = container
        return this
    }

    build(): NbTriggerStrategy {
        const host = this._host
        if (!host) {
            throw new Error('Host have to be provided')
        }
        switch (this._trigger) {
            case NbTrigger.CLICK:
                return new NbClickTriggerStrategy(this._document, host, this._container)
            case NbTrigger.HINT:
                return new NbHintTriggerStrategy(this._document, host, this._container)
            case NbTrigger.HOVER:
                return new NbHoverTriggerStrategy(this._document, host, this._container)
            case NbTrigger.FOCUS:
                return new NbFocusTriggerStrategy(this._document, host, this._container)
            case NbTrigger.CONTEXT_MENU:
                return new NbContextMenuTriggerStrategy(this._document, host, this._container)
            case NbTrigger.NOOP:
                return new NbNoopTriggerStrategy(this._document, host, this._container)
            default:
                throw new Error('Trigger have to be provided')
        }
    }
}
