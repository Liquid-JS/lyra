/**
 * A name as a file, class, custom property or theme ID has it, e.g. `Sodalite/Wash` → `sodalite-wash`: letters lose
 * their accents, as `Blåne` → `blane`, rather than leaving a gap.
 */
export const cssNameOf = (name: string): string =>
    name
        .normalize('NFKD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

/**
 * The class of a text style of the design's own, by its name without a size, e.g. `Eyebrow/Hint` in the theme `acme` →
 * `acme-eyebrow-hint`: the theme's ID first, so the app's own classes, e.g. a section's `.eyebrow`, keep theirs.
 */
export const ownClassOf = (themeId: string, style: string): string => {
    const name = cssNameOf(style)
    return name.startsWith(`${themeId}-`) ? name : `${themeId}-${name}`
}
