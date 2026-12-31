import { Routes } from '@angular/router'
import { provideNbMenu } from '@liquid-js/lyr-core'

export const KEYS_ROUTES: Routes = [
    {
        path: '',
        providers: [
            provideNbMenu()
        ],
        children: [
            {
                path: 'keys-search.component',
                loadComponent: () => import('./keys-search.component').then((m) => m.KeysSearchComponent)
            },
            {
                path: 'keys-menu.component',
                loadComponent: () => import('./keys-menu.component').then((m) => m.KeysMenuComponent)
            },
            {
                path: 'keys-scopes.component',
                loadComponent: () => import('./keys-scopes.component').then((m) => m.KeysScopesComponent)
            }
        ]
    }
]
