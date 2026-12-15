import { Routes } from '@angular/router'

import { structure } from '../structure'
import { loadDocs, loadPlaygroundData, providePlaygroundData } from './docs-data'
import { NGD_AREA } from './app.options'

/** The playground's page. */
const loadPlayground = () => import('./playground/playground.component').then((m) => m.NgdPlaygroundComponent)

export const routes: Routes = [
    {
        path: '',
        // The home page alone, without the API data: it shows none, and loading it held up the page's first frames.
        pathMatch: 'full',
        loadChildren: () => import('./home/home.routes').then((m) => m.HOME_ROUTES)
    },
    // Each docs area, e.g. /components, with its own sidebar.
    ...structure.map((area) => ({
        path: area.path,
        canMatch: [loadDocs],
        providers: [{ provide: NGD_AREA, useValue: area.path }],
        loadChildren: () => import('./documentation/documentation.routes').then((m) => m.documentationRoutes(area))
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
