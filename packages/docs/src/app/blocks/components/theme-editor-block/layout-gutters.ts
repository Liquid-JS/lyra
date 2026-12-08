/** Each layout padding and the gutter that is its sides alone, at each width. */
const PADDINGS: ReadonlyArray<[string, string]> = [
    ['layout-padding', 'layout-gutter'],
    ['layout-medium-padding', 'layout-medium-gutter'],
    ['layout-small-padding', 'layout-small-gutter']
]

/** A CSS value's parts, split at the spaces outside brackets, e.g. `calc(1rem + 2px) 2rem` in two. */
function partsOf(value: string): string[] {
    const parts: string[] = []
    let depth = 0
    let current = ''
    for (const character of value.trim()) {
        depth += character === '(' ? 1 : character === ')' ? -1 : 0
        if (/\s/.test(character) && depth === 0) {
            if (current) {
                parts.push(current)
            }
            current = ''
        } else {
            current += character
        }
    }
    return current ? [...parts, current] : parts
}

/**
 * A theme's variables with the layout's gutters where it sets a padding of more than one value, e.g.
 * `layout-padding: 2rem 4rem 1rem`: a gutter follows its padding by default, which is one length only where the
 * padding is, so a page's sections, header and footer padded with `--nb-layout-gutter` take the padding's side, as CSS
 * reads it, the left of four values. A gutter the theme sets itself stays.
 */
export function withLayoutGutters(variables: Record<string, string>): Record<string, string> {
    const gutters: Record<string, string> = {}
    for (const [padding, gutter] of PADDINGS) {
        const parts = variables[padding] === undefined ? [] : partsOf(variables[padding])
        if (parts.length > 1 && variables[gutter] === undefined) {
            gutters[gutter] = parts.length === 4 ? parts[3] : parts[1]
        }
    }
    return { ...variables, ...gutters }
}
