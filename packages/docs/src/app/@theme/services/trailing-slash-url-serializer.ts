import { DefaultUrlSerializer, type UrlTree } from '@angular/router'

/**
 * The docs' addresses end in a slash, e.g. `/lyra/docs/getting-started/what-is-lyra/`, where GitHub Pages serves a
 * prerendered page's index.html rather than redirecting to it; a sitemap's and a canonical link's URLs end so too. The
 * router reads them without the slash, which would otherwise be an empty last segment.
 */
export class NgdTrailingSlashUrlSerializer extends DefaultUrlSerializer {
    override parse(url: string): UrlTree {
        return super.parse(withoutTrailingSlash(url))
    }

    override serialize(tree: UrlTree): string {
        return withTrailingSlash(super.serialize(tree))
    }
}

/** The URL with a slash after its path, unless it ends in one or in a file's name, e.g. `button-colors.component`. */
export function withTrailingSlash(url: string): string {
    const [path, rest] = split(url)
    const last = path.slice(path.lastIndexOf('/') + 1).split(';')[0]
    return path.endsWith('/') || last.includes('.') ? url : `${path}/${rest}`
}

/** The URL without a slash after its path, other than the root's. */
export function withoutTrailingSlash(url: string): string {
    const [path, rest] = split(url)
    return path.length > 1 && path.endsWith('/') ? `${path.replace(/\/+$/, '')}${rest}` : url
}

/** The URL's path, and its query and fragment. */
function split(url: string): [string, string] {
    const end = url.search(/[?#]/)
    return end < 0 ? [url, ''] : [url.slice(0, end), url.slice(end)]
}
