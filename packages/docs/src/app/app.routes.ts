import { Routes } from '@angular/router'

import { NGD_AREAS } from './documentation/generated/areas'
import { loadPlaygroundData, providePlaygroundData } from './docs-data'
import { NGD_AREA } from './app.options'

/** The playground's page. */
const loadPlayground = () => import('./playground/playground.component').then((m) => m.NgdPlaygroundComponent)

export const routes: Routes = [
    {
        path: '',
        // The home page alone.
        pathMatch: 'full',
        loadChildren: () => import('./home/home.routes').then((m) => m.HOME_ROUTES)
    },
    // Each docs area, e.g. /components, with its own sidebar; each of its pages loads its own code, with what it shows.
    ...NGD_AREAS.map((area) => ({
        path: area.path,
        providers: [{ provide: NGD_AREA, useValue: area.path }],
        loadChildren: area.routes
    })),
    // The live examples, in the docs' frames and on their own: the API data isn't needed, so they don't load it.
    {
        path: 'example',
        loadChildren: () => import('./example/example.routes').then((m) => m.EXAMPLE_ROUTES)
    },
    // The playground: the components with controls, and their examples, full screen; it lists them by its part of the
    // API data. At any address under it, e.g. `/playground/story/button`. Its code loads alongside the data, as the
    // router runs the guards together, rather than after it.
    {
        path: 'playground',
        canMatch: [loadPlaygroundData, () => loadPlayground().then(() => true)],
        children: [{ path: '**', providers: [providePlaygroundData()], loadComponent: loadPlayground }]
    },
    {
        path: '**',
        redirectTo: ''
    }
]
