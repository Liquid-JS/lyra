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
