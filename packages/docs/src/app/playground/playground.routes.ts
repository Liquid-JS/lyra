import { Routes } from '@angular/router'

import { provideDocs } from '../docs-data'

/** The playground, at any address under it: the component or example, e.g. `/playground/story/button`. */
export const PLAYGROUND_ROUTES: Routes = [
    {
        path: '**',
        providers: [provideDocs()],
        loadComponent: () => import('./playground.component').then((m) => m.NgdPlaygroundComponent)
    }
]
