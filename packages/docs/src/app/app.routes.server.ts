import { inject } from '@angular/core'
import { RenderMode, ServerRoute } from '@angular/ssr'

import { structure } from '../structure'
import { NGD_DATA_LOADER } from './docs-data'
import type { NgdPlaygroundData } from './playground/playground-data'
import { buildStories, storyPages } from './playground/story-builder'

/**
 * The home page and every docs page are prerendered, so each has its own content and metadata for search engines and
 * link previews. The live examples, which the docs show in frames, and the playground render in the browser only: they're
 * tools, not pages to list, and the playground's canvas compiles its stories there. The playground's first page, where
 * its own address leads, is prerendered too, as it shows nothing until its code and the API data have loaded, which on
 * a slow phone took ten seconds.
 */
export const serverRoutes: ServerRoute[] = [
    { path: '', renderMode: RenderMode.Prerender },
    { path: 'playground', renderMode: RenderMode.Prerender },
    {
        path: 'playground/**',
        renderMode: RenderMode.Prerender,
        // The first component's story, which the playground's own address opens.
        getPrerenderParams: async () => {
            const data = await inject(NGD_DATA_LOADER)<NgdPlaygroundData>('playground.json')
            const [first] = storyPages(structure).flatMap((page) => buildStories(page, data.classes))
            return first ? [{ '**': `story/${first.id}` }] : []
        }
    },
    // Each docs page has a route of its own (see scripts/docs/pages.ts), so they're all found; an address without one
    // isn't a page.
    ...structure.map(({ path }) => ({ path: `${path}/**`, renderMode: RenderMode.Prerender, getPrerenderParams: async () => [] })),
    { path: '**', renderMode: RenderMode.Client }
]
