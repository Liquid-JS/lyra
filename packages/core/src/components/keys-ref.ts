import type { Signal } from '@angular/core'

/**
 * The keyboard shortcut on an element (`nbKeys` or `nbTooltipKeys`), as a tooltip on it reads it. Injecting this
 * instead of `NbKeysDirective` keeps the shortcuts' code out of a page whose tooltips have none.
 */
export abstract class NbKeysRef {
    /** The shortcut's keys as the platform writes them, e.g. `⌘B`, where shortcuts show; `undefined` elsewhere. */
    abstract readonly label: Signal<string | undefined>
}
