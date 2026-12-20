import { DestroyRef, inject, Service } from '@angular/core'

import { NB_DOCUMENT } from '../theme.options'
import { isComposing } from './cdk/keycodes/keycodes'

/** An overlay that closes on Escape, while it's open. */
export interface NbEscapeEntry {
    /** Makes it the first to close, e.g. as a window comes to the front. */
    raise(): void
    /** Takes it off the stack, as it closes. */
    remove(): void
}

interface NbEscapeItem {
    close: (event: KeyboardEvent) => void
    enabled: () => boolean
}

/**
 * One Escape closes one overlay: the dialog, window, popover, context menu, tooltip or drawer opened, or brought to
 * the front, last. A control that handles Escape itself, e.g. a select closing its options, prevents its default, and
 * then nothing here closes. Overlays add themselves while they're open; `closeTop()` closes the one on top without a
 * key, e.g. for a phone's back button.
 */
@Service()
export class NbEscapeStack {
    protected readonly document = inject(NB_DOCUMENT)
    protected readonly items = new Array<NbEscapeItem>()

    // Listens on the document, after the controls in the page handled the key, and only while overlays are open.
    protected readonly listener = (event: KeyboardEvent) => {
        if (event.key !== 'Escape' || event.defaultPrevented || isComposing(event)) {
            return
        }
        const item = this.top()
        if (item) {
            event.preventDefault()
            item.close(event)
        }
    }

    constructor() {
        inject(DestroyRef).onDestroy(() => this.document.removeEventListener('keydown', this.listener))
    }

    /**
     * Closes the overlay on top as Escape would, e.g. for a phone's back button in an app built with Capacitor or
     * Cordova. Returns whether one took it, so the back button goes back a page only when none did. A dialog that
     * doesn't close on Escape takes it too, staying open.
     *
     * ```ts
     * App.addListener('backButton', ({ canGoBack }) => {
     *     if (!escapeStack.closeTop()) {
     *         canGoBack ? history.back() : App.exitApp()
     *     }
     * })
     * ```
     */
    closeTop(): boolean {
        const item = this.top()
        item?.close(new KeyboardEvent('keydown', { key: 'Escape' }))
        return !!item
    }

    protected top(): NbEscapeItem | undefined {
        return [...this.items].reverse().find(({ enabled }) => enabled())
    }

    /**
     * Adds an open overlay, `close` closing it on Escape; `enabled` tells whether Escape reaches it now, e.g. not while
     * a window is minimized, when the one below it closes instead.
     */
    add(close: (event: KeyboardEvent) => void, enabled: () => boolean = () => true): NbEscapeEntry {
        const item: NbEscapeItem = { close, enabled }
        if (!this.items.length) {
            this.document.addEventListener('keydown', this.listener)
        }
        this.items.push(item)
        return {
            raise: () => {
                const index = this.items.indexOf(item)
                if (index >= 0) {
                    this.items.splice(index, 1)
                    this.items.push(item)
                }
            },
            remove: () => {
                const index = this.items.indexOf(item)
                if (index >= 0) {
                    this.items.splice(index, 1)
                    if (!this.items.length) {
                        this.document.removeEventListener('keydown', this.listener)
                    }
                }
            }
        }
    }
}
