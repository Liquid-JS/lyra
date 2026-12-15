import { Service } from '@angular/core'

/** A URL segment or fragment for a name: `Built-in Themes` is `built-in-themes`, `Modals & Overlays` `modals-overlays`. */
export function createSlag(name: string) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
}

@Service()
export class NgdTextService {
    /** A URL segment or fragment for a name, see {@link createSlag}. */
    createSlag(name: string) {
        return createSlag(name)
    }
}
