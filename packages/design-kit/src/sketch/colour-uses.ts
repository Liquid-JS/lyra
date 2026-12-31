/**
 * A place a colour variable colours, e.g. a fill, a text, a shadow or an override: its variable, the colour it has
 * now, and how to give it the variable again.
 */
export interface ColourUse<S extends { id: string, color: unknown }> {
    swatch?: S
    color: unknown
    give(swatch: S): void
}

/**
 * Gives each use its variable again where the variable's colour, as `current` has it, e.g. synced with its library,
 * isn't the colour the use has; returns how many it gave.
 */
export function refreshColourUses<S extends { id: string, color: unknown }>(uses: ReadonlyArray<ColourUse<S>>, current: (swatch: S) => S | undefined): number {
    let given = 0
    for (const use of uses) {
        const swatch = use.swatch && current(use.swatch)
        if (swatch && String(use.color).toLowerCase() !== String(swatch.color).toLowerCase()) {
            use.give(swatch)
            given++
        }
    }
    return given
}
