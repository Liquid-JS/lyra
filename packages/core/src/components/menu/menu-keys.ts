import { DestroyRef, inject, InjectionToken } from '@angular/core'
import { Router } from '@angular/router'

import { NB_WINDOW } from '../../theme.options'
import { nbKeyComboMatches } from '../keys/keys'
import { injectNbKeys, NB_KEYS_SCOPE, NbKeysRegistry, NbKeysScope, nbKeysStayWithFocus } from '../keys/keys.service'
import type { NbMenuItem } from './menu.service'

/** @internal Provided where something else runs a menu's items' shortcuts, e.g. a context menu's directive. */
export const NB_MENU_KEYS_ELSEWHERE = new InjectionToken<boolean>('Lyra Menu Keys Elsewhere')

/**
 * @internal Runs the shortcuts (`NbMenuItem.keys`) of a menu's items while the caller lives: `run` does what a click on
 * the item does, after a link's or a URL's item is followed. Hidden and disabled items, and parents of submenus, have
 * none. They work in `scope`, by default the closest `[nbKeysScope]` around the caller, or the page. Call it where
 * `inject` works.
 */
export function bindNbMenuItemKeys(
    items: () => ReadonlyArray<NbMenuItem>,
    run: (item: NbMenuItem) => void,
    scope?: () => NbKeysScope | undefined
) {
    const enclosing = inject(NB_KEYS_SCOPE, { optional: true }) ?? undefined
    const registry = inject(NbKeysRegistry)
    const router = inject(Router)
    const window = inject(NB_WINDOW)
    const context = injectNbKeys()
    const unregister = registry.register({
        scope: scope ?? (enclosing ? () => enclosing : undefined),
        match: (event, current) => {
            const item = findItem(items(), (candidate) => {
                const combo = current.describe(candidate.keys)?.combos.find((each) => nbKeyComboMatches(each, event))
                return !!combo && !nbKeysStayWithFocus(event, combo)
            })
            return item
                ? () => {
                    follow(item, router, window)
                    run(item)
                }
                : undefined
        }
    }, context)
    inject(DestroyRef).onDestroy(unregister)
}

/** The first item, depth first, that can be chosen and passes the test. */
function findItem(items: ReadonlyArray<NbMenuItem>, test: (item: NbMenuItem) => boolean): NbMenuItem | undefined {
    for (const item of items) {
        if (item.hidden || item.disabled || item.divider || item.group) {
            continue
        }
        const children = item.children?.filter((child) => !child.hidden && !child.divider)
        if (children?.length) {
            const found = findItem(children, test)
            if (found) {
                return found
            }
        } else if (item.keys && test(item)) {
            return item
        }
    }
    return undefined
}

/** Goes where a link's or a URL's item leads, as a click on it would. */
function follow(item: NbMenuItem, router: Router, window: (Window & typeof globalThis) | undefined) {
    if (item.link) {
        const tree = router.createUrlTree([item.link], {
            queryParams: item.queryParams,
            fragment: item.fragment,
            queryParamsHandling: item.queryParamsHandling,
            preserveFragment: item.preserveFragment
        })
        void router.navigateByUrl(tree, { skipLocationChange: item.skipLocationChange })
    } else if (item.url) {
        if (item.target && item.target !== '_self') {
            window?.open(item.url, item.target)
        } else {
            window?.location.assign(item.url)
        }
    }
}
