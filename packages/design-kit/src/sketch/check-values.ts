/** The check's own reckoning, without Sketch: what an instance's style adds. */

/** An instance's style, the parts that are its own look rather than its symbol's. */
export interface InstanceLook {
    opacity?: number
    shadows?: ReadonlyArray<{ enabled?: boolean }>
    /** Its blurs, e.g. a background blur, as Sketch's API gives them now. */
    blurs?: ReadonlyArray<{ enabled?: boolean }>
    /** Its one blur, as Sketch's API gave it before it took several. */
    blur?: { enabled?: boolean }
}

/** Whether an instance has a look of its own: an opacity, a shadow or a blur, which its component doesn't have in code. */
export function hasOwnLook(style: InstanceLook): boolean {
    return (style.opacity !== undefined && style.opacity < 1) || !!style.shadows?.some((shadow) => shadow.enabled !== false) || !!style.blurs?.some((blur) => blur.enabled !== false) || !!style.blur?.enabled
}

/** What a colour is on: a text, a fill or a border. */
export type ColourRole = 'text' | 'fill' | 'border'

/** The colour variables' group for each role, e.g. a text's are `Text/…`. */
const ROLE_GROUPS: Record<ColourRole, string> = { text: 'Text', fill: 'Background', border: 'Border' }

/**
 * A colour variable a design can use, by its name, in a colour, `#rrggbbaa`, and the library it has it in, if it isn't
 * the design's: a name may have a colour in each library, e.g. a light and a dark copy of the kit.
 */
export interface NamedColour {
    name: string
    color: string
    library?: string
}

/**
 * The colour variables a design can use, each name in each colour once, those given first first: a name's colour in
 * each library counts, e.g. a light and a dark kit copy's, so a board in either scheme matches its own.
 */
export class ColourVariables {
    readonly list = new Array<NamedColour>()
    private readonly seen = new Set<string>()
    private readonly names = new Set<string>()

    add(name: string, color: string, library?: string): void {
        const key = `${name}\n${color}\n${library ?? ''}`
        if (!this.seen.has(key)) {
            this.seen.add(key)
            this.names.add(name)
            this.list.push({ name, color, ...(library ? { library } : {}) })
        }
    }

    has(name: string): boolean {
        return this.names.has(name)
    }
}

const channelsOf = (hex: string) => [1, 3, 5, 7].map((at) => parseInt(hex.slice(at, at + 2) || 'ff', 16))

/** How near a colour must be to a variable's to be what was meant: one far from all, e.g. an ink of the design's own, is its own. */
const CLOSE = 24

/**
 * The nearest colour variable to a colour, where one is close enough to be what was meant. Of those with the same
 * colour, the one for what the colour is on: a text's `Text/…`, a fill's `Background/…`, a border's `Border/…`; then the
 * palette's, and a component state's last. With the library a board's symbols come from, e.g. the light kit copy, that
 * library's colours and the design's own first, so a light board isn't told a dark copy's colour.
 */
export function nearestColour(variables: ReadonlyArray<NamedColour>, hex: string, role: ColourRole = 'fill', library?: string): NamedColour | undefined {
    if (library) {
        const ours = variables.filter((variable) => !variable.library || variable.library === library)
        const found = ours.length < variables.length ? nearestColour(ours, hex, role) : undefined
        if (found) {
            return found
        }
    }
    const rank = (name: string) => (name.startsWith(`${ROLE_GROUPS[role]}/`) ? 0 : name.startsWith('Palette/') ? 1 : name.startsWith('State/') ? 3 : 2)
    const [r = 0, g = 0, b = 0, a = 0] = channelsOf(hex)
    const measured = variables.map((variable) => {
        const [vr = 0, vg = 0, vb = 0, va = 0] = channelsOf(variable.color)
        // Weighted as the eye weighs the channels, roughly.
        return { variable, distance: 2 * (r - vr) ** 2 + 4 * (g - vg) ** 2 + 3 * (b - vb) ** 2 + 3 * (a - va) ** 2 }
    })
    const distance = Math.min(...measured.map((entry) => entry.distance))
    // As near as the nearest but for a channel's rounding.
    const best = measured.filter((entry) => entry.distance <= distance + 4).sort((x, y) => rank(x.variable.name) - rank(y.variable.name) || x.distance - y.distance)[0]
    return best && Math.sqrt(distance / 3) <= CLOSE ? best.variable : undefined
}

/**
 * The theme ID that starts the classes of a design's own text styles, as theme-files.mjs writes them: the design's
 * own, else, for a design that wasn't themed, that of the library it takes most from that records one, e.g. its kit
 * copy's, else `custom`.
 */
export function themeIdOf(own: string | undefined, libraries: ReadonlyArray<{ uses: number, id: () => string | undefined }>): string {
    if (own) {
        return own
    }
    for (const library of [...libraries].sort((a, b) => b.uses - a.uses)) {
        const id = library.id()
        if (id) {
            return id
        }
    }
    return 'custom'
}
