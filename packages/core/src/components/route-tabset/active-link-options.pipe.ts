import { Pipe, PipeTransform } from '@angular/core'
import { IsActiveMatchOptions, RouterLinkActive } from '@angular/router'

type NbActiveLinkOptions = RouterLinkActive['routerLinkActiveOptions']

/** What a tab's link matches by default: its route's own path, whatever the page's query, matrix and fragment. */
const pathOnly: IsActiveMatchOptions = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' }

/** A tab's `activeLinkOptions` over its tabset's, each `{ exact }` read as the options Angular reads it as. */
@Pipe({ name: 'nbActiveLinkOptions' })
export class NbActiveLinkOptionsPipe implements PipeTransform {
    transform(tabset: NbActiveLinkOptions, tab?: NbActiveLinkOptions): IsActiveMatchOptions {
        return activeLinkOptionsOf(tabset, tab)
    }
}

/** A tab's `activeLinkOptions` over its tabset's, as the pipe gives them. */
export function activeLinkOptionsOf(tabset: NbActiveLinkOptions | undefined, tab?: NbActiveLinkOptions): IsActiveMatchOptions {
    return { ...pathOnly, ...matchOptions(tabset), ...matchOptions(tab) }
}

function matchOptions(options: NbActiveLinkOptions | undefined): Partial<IsActiveMatchOptions> | undefined {
    if (!options || !('exact' in options)) {
        return options ?? undefined
    }
    const match = options.exact ? 'exact' : 'subset'
    return { paths: match, queryParams: match, matrixParams: 'ignored', fragment: 'ignored' }
}
